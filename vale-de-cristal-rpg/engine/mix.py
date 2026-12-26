"""Audio mixer: places clips on a timeline, adds synthesized ambience, ducks music under voices.
Usage: python3 mix.py timeline.json out.wav
timeline.json: {"duration": s, "clips": [{"file":..., "at": s, "gain": dB, "kind": "voice|music|sfx", "fade_in":s, "fade_out":s}],
                "synth": [{"type": "night|rumble|wind|fire", "t0":s, "t1":s, "gain": dB}]}
"""
import json, subprocess, sys
import numpy as np

SR = 48000

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()

def db(x): return 10 ** (x / 20)

def lowpass(x, a):  # one-pole, a in (0,1): smaller = darker
    y = np.empty_like(x); acc = 0.0
    # vectorised via scipy-free IIR using cumulative trick is unstable; loop in chunks with numpy
    from numpy import frompyfunc  # noqa
    out = np.zeros_like(x)
    acc = np.zeros(x.shape[1]) if x.ndim > 1 else 0.0
    for i in range(len(x)):
        acc = acc + a * (x[i] - acc); out[i] = acc
    return out

def iir_lp(x, cutoff):
    """fast one-pole lowpass using scipy if present, else FFT brickwall-ish"""
    try:
        from scipy.signal import butter, lfilter
        b, a = butter(2, cutoff / (SR / 2))
        return lfilter(b, a, x, axis=0)
    except ImportError:
        X = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1 / SR)
        X *= (1 / (1 + (f / cutoff) ** 4))[:, None] if x.ndim > 1 else 1 / (1 + (f / cutoff) ** 4)
        return np.fft.irfft(X, n=len(x), axis=0)

def env(n, t0, t1, fi=0.3, fo=0.3):
    t = np.arange(n) / SR
    e = np.clip((t - t0) / max(fi, 1e-3), 0, 1) * np.clip((t1 - t) / max(fo, 1e-3), 0, 1)
    return e

def synth(kind, n, rng):
    t = np.arange(n) / SR
    if kind == 'night':  # soft wind + crickets
        wind = iir_lp(rng.standard_normal((n, 2)), 400) * 0.25
        wind *= (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t))[:, None]
        cr = np.zeros(n)
        for f0, rate, ph in [(4300, 2.7, 0), (4700, 3.1, 1.3), (3900, 2.2, 2.1)]:
            gate = (np.sin(2 * np.pi * rate * t + ph) > 0.6) * (np.sin(2 * np.pi * 38 * t) > 0)
            cr += np.sin(2 * np.pi * f0 * t) * gate * 0.025
        return wind + np.stack([cr, np.roll(cr, 900)], 1)
    if kind == 'rumble':
        r = iir_lp(rng.standard_normal((n, 2)), 90) * 3.0
        return r * (1 + 0.5 * np.sin(2 * np.pi * 7 * t))[:, None]
    if kind == 'fire':
        crackle = (rng.random((n, 2)) > 0.9993) * rng.standard_normal((n, 2)) * 0.8
        roar = iir_lp(rng.standard_normal((n, 2)), 700) * 0.35
        return roar + iir_lp(crackle, 3000)
    if kind == 'boom':  # sub drop + noise burst, starts at t=0 of its window (envelope handles placement)
        return None
    if kind == 'tinnitus':
        return np.stack([np.sin(2 * np.pi * 6200 * t)] * 2, 1) * 0.04
    raise ValueError(kind)

def main(tl_path, out):
    tl = json.load(open(tl_path))
    n = int(tl['duration'] * SR)
    voice = np.zeros((n, 2)); music = np.zeros((n, 2)); fx = np.zeros((n, 2))
    rng = np.random.default_rng(3)
    for c in tl['clips']:
        a = load(c['file'])
        g = c.get('gain', 0)
        if 'normalize' in c:  # match the clip's active-signal RMS to a target level
            m = np.abs(a).max(1); act = a[m > m.max() * 0.05]
            rms = np.sqrt((act ** 2).mean()) if len(act) else 1e-6
            g += c['normalize'] - 20 * np.log10(rms + 1e-9)
        a = a * db(g)
        s = int(c['at'] * SR); src0 = int(c.get('trim', 0) * SR)
        a = a[src0:]
        L = min(len(a), n - s)
        if 'until' in c: L = min(L, int(c['until'] * SR) - s)
        if L <= 0: continue
        a = a[:L]
        fi, fo = c.get('fade_in', 0.0), c.get('fade_out', 0.0)
        if fi or fo:
            e = env(L, 0, L / SR, fi or 1e-3, fo or 1e-3); a = a * e[:, None]
        {'voice': voice, 'music': music, 'sfx': fx}[c.get('kind', 'sfx')][s:s + L] += a
    for sy in tl.get('synth', []):
        if sy['type'] == 'boom':
            L = int(2.5 * SR); tt = np.arange(L) / SR
            f = 30 + 70 * np.exp(-tt * 6)
            sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 2.2)
            burst = iir_lp(rng.standard_normal((L, 2)), 1200) * np.exp(-tt * 9)[:, None] * 1.5
            b = (sub[:, None] * 0.9 + burst) * db(sy.get('gain', 0))
            s0 = int(sy['t0'] * SR); L2 = min(L, n - s0); fx[s0:s0 + L2] += b[:L2]
            continue
        s = synth(sy['type'], n, rng) * db(sy.get('gain', 0))
        fx += s * env(n, sy['t0'], sy['t1'], sy.get('fade_in', 0.4), sy.get('fade_out', 0.4))[:, None]
    # duck music under voice (smoothed envelope)
    ve = np.abs(voice).max(1)
    k = int(0.25 * SR); cs = np.concatenate([[0], np.cumsum(ve)]); ve = np.pad((cs[k:] - cs[:-k]) / k, (k // 2, k - 1 - k // 2), mode='edge')
    duck = 1 - np.clip(ve * 6, 0, 1) * (1 - db(tl.get('duck_db', -8)))
    mix = voice + music * duck[:, None] + fx
    peak = np.abs(mix).max()
    # soft limiter: loud peaks get compressed, normal levels pass ~untouched
    mix = 0.95 * np.tanh(mix / 0.95)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', out],
                   input=mix.astype(np.float32).tobytes(), check=True)
    print('mixed', out, 'peak', peak)

if __name__ == '__main__':
    main(*sys.argv[1:])
