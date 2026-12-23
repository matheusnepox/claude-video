# Prompt 1 — Instalar as ferramentas (uma vez só)

Cole no Claude Code, num chat aberto na pasta `editor-de-video-ia`:

---

Quero montar meu editor de vídeo com IA nesta pasta. Leia o `CLAUDE.md` e o `LEIA-ME.md` e instale o que falta,
me pedindo confirmação antes de cada instalação e sem usar sudo:

1. A skill **claude-video** em `~/.claude/skills/claude-video`. Siga as instruções de
   https://github.com/Felpborges/claude-video/blob/main/INSTALAR.md e rode `scripts/checar.sh` no fim.
2. **FFmpeg** (com ffprobe), **Node 22+** e **Python 3**, se a checagem pedir.
3. As dependências da minha ferramenta de corte e transcrição: `python3 -m pip install -r ferramentas/requirements.txt`.
4. O **yt-dlp**, para baixar referências pelo link: `python3 -m pip install -U yt-dlp`.
5. Teste tudo: rode `python3 ferramentas/preparar_bruto.py --help` e baixe os modelos do Whisper. Se houver
   algum vídeo em `01-video-bruto/`, faça um teste com os primeiros 20 segundos numa pasta `projetos/teste`.

No fim, me diga em uma lista o que ficou pronto e o que falhou.

---
