#!/usr/bin/env python3
"""Prepara o vídeo bruto de fala para a edição.

Faz, em ordem:
  1. acha os trechos com voz (VAD) e corta as pausas maiores que --pausa (padrão 0,35 s);
  2. deixa o vídeo em 9:16 (1080x1920), com limpeza de ruído, nitidez e cor;
  3. trata o áudio da voz (corta graves, tira chiado, comprime, -16 LUFS);
  4. transcreve cada frase com Whisper (rodando no seu computador, sem custo);
  5. grava falas.json (frases com tempo já no vídeo cortado) e legendas.js (palavras com tempo).

Uso:
  python3 preparar_bruto.py BRUTO.mp4 [BRUTO2.mp4 ...] --saida PASTA_DO_PROJETO [--espelhar] [--pausa 0.35]
  python3 preparar_bruto.py --so-legendas PASTA_DO_PROJETO
      (depois de corrigir falas.json à mão: refaz só legendas.js. Marque destaques com *asteriscos*.)

Na primeira vez baixa os modelos (Whisper small multilíngue, ~600 MB, e o detector de voz) do GitHub
do projeto sherpa-onnx para ~/.cache/editor-video-ia/.
"""
import argparse, json, os, re, shutil, subprocess, sys, tarfile, urllib.request, wave
from pathlib import Path

import numpy as np

CACHE = Path.home() / '.cache' / 'editor-video-ia'
BASE = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/'
FPS = 30


def baixar_modelos():
    CACHE.mkdir(parents=True, exist_ok=True)
    vad = CACHE / 'silero_vad.onnx'
    if not vad.exists():
        print('baixando detector de voz...'); urllib.request.urlretrieve(BASE + 'silero_vad.onnx', vad)
    pasta = CACHE / 'sherpa-onnx-whisper-small'
    if not (pasta / 'small-tokens.txt').exists():
        tar = CACHE / 'whisper-small.tar.bz2'
        print('baixando Whisper small (~600 MB, só na primeira vez)...')
        urllib.request.urlretrieve(BASE + 'sherpa-onnx-whisper-small.tar.bz2', tar)
        with tarfile.open(tar) as t:
            try:
                t.extractall(CACHE, filter='data')
            except TypeError:  # Python antigo, sem o parâmetro filter
                t.extractall(CACHE)
        tar.unlink()
    return vad, pasta


def ff(*args):
    subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', *args], check=True)


def dur(arq):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(arq)], capture_output=True, text=True)
    return float(r.stdout.strip())


def ler_wav(arq):
    w = wave.open(str(arq)); sr = w.getframerate()
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768, sr


def reconhecedor(pasta):
    import sherpa_onnx
    return sherpa_onnx.OfflineRecognizer.from_whisper(
        encoder=str(pasta / 'small-encoder.int8.onnx'), decoder=str(pasta / 'small-decoder.int8.onnx'),
        tokens=str(pasta / 'small-tokens.txt'), language='pt', task='transcribe', num_threads=os.cpu_count() or 4)


def trechos_de_voz(a, sr, vad_modelo, silencio, max_fala):
    import sherpa_onnx
    cfg = sherpa_onnx.VadModelConfig(); cfg.sample_rate = sr
    cfg.silero_vad.model = str(vad_modelo); cfg.silero_vad.min_silence_duration = silencio
    cfg.silero_vad.min_speech_duration = 0.2; cfg.silero_vad.max_speech_duration = max_fala
    vad = sherpa_onnx.VoiceActivityDetector(cfg, buffer_size_in_seconds=max(60, int(len(a) / sr) + 10))
    out = []
    def tira():
        while not vad.empty():
            s = vad.front; out.append((s.start / sr, (s.start + len(s.samples)) / sr, np.array(s.samples, dtype=np.float32))); vad.pop()
    for i in range(0, len(a), 512):
        vad.accept_waveform(a[i:i + 512]); tira()
    vad.flush(); tira()
    return out


def transcrever(rec, sr, amostras):
    s = rec.create_stream(); s.accept_waveform(sr, amostras); rec.decode_stream(s)
    return s.result.text.strip()


# ---------------- legendas palavra a palavra ----------------
def silabas(w):
    return max(1, len(re.findall(r'[aeiouáéíóúâêôãõà]+', w.lower())))


def gerar_legendas(falas, voz16, saida_js, max_palavras=3, max_letras=17):
    a, sr = ler_wav(voz16)
    hop = int(sr * 0.01)
    env = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a) - hop, hop)])
    grupos = []
    for f in falas:
        t0, t1, txt = f['inicio'], f['fim'], f['texto']
        toks, hl = [], False
        for raw in txt.split():
            ini = raw.startswith('*'); fim = raw.rstrip('.,:;!?').endswith('*')
            if ini: hl = True
            toks.append([raw.replace('*', ''), hl])
            if fim: hl = False
        if not toks: continue
        i0, i1 = int(t0 * 100), max(int(t0 * 100) + 1, int(t1 * 100))
        seg = env[i0:i1]
        thr = max(0.012, float(np.percentile(seg, 30))) if len(seg) else 0.012
        cum = np.cumsum((seg > thr).astype(float)) if len(seg) else np.array([1.0])
        tot = cum[-1] if cum[-1] > 0 else 1
        pesos = [silabas(w) + 0.4 for w, _ in toks]; W = sum(pesos); acc = 0; palavras = []
        for (w, h), p in zip(toks, pesos):
            k = int(np.searchsorted(cum, acc / W * tot)); palavras.append({'w': w, 't': round(t0 + k / 100, 2), 'h': h}); acc += p
        g, cur = [], []
        for n, x in enumerate(palavras):
            cur.append(x)
            nx = palavras[n + 1] if n + 1 < len(palavras) else None
            if x['h'] and nx and nx['h'] and x['w'][-1] not in '.,:;' and len(cur) < 4:
                continue
            if len(cur) >= max_palavras or sum(len(y['w']) + 1 for y in cur) >= max_letras or x['w'][-1] in '.,:;!?':
                g.append(cur); cur = []
        if cur: g.append(cur)
        for j, gg in enumerate(g):
            fim = g[j + 1][0]['t'] if j + 1 < len(g) else t1 + 0.25
            grupos.append({'t0': gg[0]['t'], 't1': round(fim, 2),
                           'w': [{'w': x['w'].rstrip('.,:;') if not x['w'].endswith(('?', '!')) else x['w'], 't': x['t'], 'h': x['h']} for x in gg]})
    Path(saida_js).write_text('window.LEGENDAS = ' + json.dumps(grupos, ensure_ascii=False) + ';\n', encoding='utf-8')
    return len(grupos)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('brutos', nargs='*')
    ap.add_argument('--saida', help='pasta do projeto (cria media/, assets/, js/)')
    ap.add_argument('--pausa', type=float, default=0.35, help='pausa máxima mantida, em segundos')
    ap.add_argument('--folga', type=float, default=0.08, help='margem antes/depois de cada fala, em segundos')
    ap.add_argument('--espelhar', action='store_true', help='desespelha (câmera frontal)')
    ap.add_argument('--girar', choices=['0', '90', '180', '270'], default='0', help='gira o vídeo (graus, horário)')
    ap.add_argument('--so-legendas', metavar='PASTA', help='refaz só js/legendas.js a partir de falas.json corrigido')
    o = ap.parse_args()

    if o.so_legendas:
        p = Path(o.so_legendas)
        falas = json.loads((p / 'falas.json').read_text(encoding='utf-8'))
        n = gerar_legendas(falas, p / 'assets' / 'voz16.wav', p / 'js' / 'legendas.js')
        print(f'legendas.js refeito: {n} blocos'); return
    if not o.brutos or not o.saida:
        ap.error('passe o(s) bruto(s) e --saida')
    for exe in ('ffmpeg', 'ffprobe'):
        if not shutil.which(exe): sys.exit(f'falta o {exe}. Instale e rode de novo.')

    vad_modelo, pasta_w = baixar_modelos()
    rec = reconhecedor(pasta_w)
    out = Path(o.saida); tmp = out / '.tmp'
    for d in ('media', 'assets', 'js', '.tmp'): (out / d).mkdir(parents=True, exist_ok=True)

    vf_base = {'0': '', '90': 'transpose=1,', '180': 'hflip,vflip,', '270': 'transpose=2,'}[o.girar] + ('hflip,' if o.espelhar else '')
    vf = vf_base + ('scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,'
                    'hqdn3d=1.5:1.5:4:4,unsharp=5:5:0.6,eq=contrast=1.04:saturation=1.06,fps=30,format=yuv420p')
    lista, falas, cortes, T, n = [], [], [], 0.0, 0
    for b in o.brutos:
        wav = tmp / (Path(b).stem + '.wav')
        ff('-i', b, '-vn', '-ac', '1', '-ar', '16000', str(wav))
        a, sr = ler_wav(wav); D = len(a) / sr
        # 1) trechos com voz (pausas curtas já unidas)
        tre = trechos_de_voz(a, sr, vad_modelo, o.pausa, 30)
        blocos = []
        for s0, s1, _ in tre:
            s0 = max(0, s0 - o.folga); s1 = min(D, s1 + o.folga)
            if blocos and s0 - blocos[-1][1] <= o.pausa: blocos[-1][1] = s1
            else: blocos.append([s0, s1])
        print(f'{Path(b).name}: {len(blocos)} trechos com fala, {sum(y - x for x, y in blocos):.1f}s de {D:.1f}s')
        for s0, s1 in blocos:
            d = round(round((s1 - s0) * FPS) / FPS, 4)
            if d < 0.3: continue
            seg = tmp / f'seg{n:03d}.mkv'
            ff('-ss', f'{s0:.3f}', '-i', b, '-t', f'{d}', '-vf', vf,
               '-af', f'aresample=48000,apad=whole_dur={d},afade=t=in:d=0.02,afade=t=out:st={d - 0.03:.3f}:d=0.03',
               '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-c:a', 'pcm_s16le', str(seg))
            lista.append(seg)
            # 2) transcreve em frases (pausas de 0,1 s) dentro do trecho
            i0, i1 = int(s0 * sr), int((s0 + d) * sr)
            for f0, f1, am in trechos_de_voz(a[i0:i1], sr, vad_modelo, 0.1, 6):
                txt = transcrever(rec, sr, am)
                if txt: falas.append({'inicio': round(T + f0, 2), 'fim': round(T + f1, 2), 'texto': txt})
            cortes.append({'bruto': Path(b).name, 'de': round(s0, 3), 'ate': round(s0 + d, 3), 'no_video': round(T, 4)})
            T = round(T + d, 4); n += 1

    (tmp / 'lista.txt').write_text(''.join(f"file '{p.name}'\n" for p in lista))
    ff('-f', 'concat', '-safe', '0', '-i', str(tmp / 'lista.txt'), '-an', '-c:v', 'copy', str(out / 'media' / 'fala.mp4'))
    ff('-f', 'concat', '-safe', '0', '-i', str(tmp / 'lista.txt'), '-vn',
       '-af', 'highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-1.5:LRA=7',
       '-ar', '48000', '-ac', '2', str(out / 'assets' / 'voz.wav'))
    ff('-i', str(out / 'assets' / 'voz.wav'), '-ac', '1', '-ar', '16000', str(out / 'assets' / 'voz16.wav'))
    (out / 'falas.json').write_text(json.dumps(falas, ensure_ascii=False, indent=1), encoding='utf-8')
    (out / 'cortes.json').write_text(json.dumps(cortes, ensure_ascii=False, indent=1), encoding='utf-8')
    ng = gerar_legendas(falas, out / 'assets' / 'voz16.wav', out / 'js' / 'legendas.js')
    shutil.rmtree(tmp)
    print(f'\npronto: media/fala.mp4 ({dur(out / "media" / "fala.mp4"):.1f}s), assets/voz.wav, falas.json ({len(falas)} frases), '
          f'cortes.json ({len(cortes)} cortes), js/legendas.js ({ng} blocos)')
    print('confira falas.json (a transcrição erra nomes e termos), marque destaques com *asteriscos* e rode --so-legendas.')
    for f in falas: print(f"{f['inicio']:7.2f}  {f['texto']}")


if __name__ == '__main__':
    main()
