# Editor de vídeo com IA — operação da Seven

Montagem do fluxo do vídeo de referência ("Tudo que você precisa pra editar vídeo com IA"), já adaptada para a Seven:
você grava, joga o bruto numa pasta, cola um prompt e o Claude devolve o vídeo cortado, legendado, com grafismos,
trilha e o final da marca. Roda no **seu computador**, no app do Claude Code. Assim ele lê seus arquivos, baixa
vídeos do Instagram e não tem os bloqueios da versão na nuvem.

```
editor-de-video-ia/
├── 01-video-bruto/       ← você joga aqui o que gravou
├── 02-referencias/       ← vídeos de referência (3 a 5 por estilo)
├── 03-videos-prontos/    ← o Claude entrega aqui
├── estilos/              ← folhas de estilo "travadas" (já vem a seven-especialista.md)
├── prompts/              ← os prompts de cada passo, prontos pra colar
├── ferramentas/          ← preparar_bruto.py: corta pausas, transcreve e gera legendas
├── modelo-projeto/       ← projeto-base da edição (HTML + GSAP, renderizado pelo HyperFrames)
├── marca/                ← logos da Seven
└── CLAUDE.md             ← regras que o Claude segue sozinho nesta pasta
```

## Passo 1. Monta o ambiente (uma vez só)

1. Baixe e instale o **app do Claude Code para desktop** (Mac ou Windows). Não use pelo navegador.
2. Copie esta pasta `editor-de-video-ia` para o seu computador (por exemplo, em Documentos).
   Ela está no repositório `matheusnepox/claude-video`, no branch `claude/install-claude-video-skill-wn0pwz`.
3. No app, abra um **chat novo → Local → escolha a pasta `editor-de-video-ia`**. Agora o Claude lê os seus arquivos.

## Passo 2. Instala as ferramentas (uma vez só)

Cole o prompt de `prompts/1-instalar-ferramentas.md`. O Claude confere e instala, pedindo sua confirmação:

| Ferramenta | Pra quê |
|---|---|
| **skill claude-video** (HyperFrames + GSAP) | monta e renderiza a edição, os grafismos e as legendas animadas |
| **FFmpeg** | corta, junta, trata cor e áudio |
| **Whisper** (via `sherpa-onnx`, roda local e grátis) | transcreve a fala para as legendas |
| **yt-dlp** | baixa as referências do Instagram, do TikTok e do YouTube pelo link |
| **Node 22+ e Python 3** | o que as ferramentas acima usam por baixo |

## Passo 3. Trava o seu estilo

O estilo **"Seven — especialista falando pra câmera"** já está travado em `estilos/seven-especialista.md`. Ele saiu
da referência que você mandou e da edição que aprovamos.

Para criar outro estilo, imitando outro criador ou o seu próprio jeito, cole o prompt de
`prompts/2-travar-estilo.md` com 3 a 5 links ou vídeos. O Claude estuda o ritmo, a legenda, o zoom, as transições
e o som, e escreve uma folha de estilo nova para você aprovar.

## Passo 4. Grava e edita (toda vez)

1. Grave do jeito de sempre. Siga as dicas de gravação abaixo, porque fazem muita diferença.
2. Jogue o bruto em `01-video-bruto/`.
3. Cole o prompt de `prompts/3-editar-video.md`, trocando o nome do arquivo e a CTA.
4. O Claude corta as pausas, transcreve, mostra o **roteiro e o storyboard** (quadros parados) para você revisar,
   e só então renderiza.
5. Não gostou de algo? Use `prompts/4-ajustes.md` ou peça com as suas palavras ("deixa o gancho maior",
   "tira a cena 3", "legenda mais lenta").

## Dicas de gravação (a edição não recupera o que a câmera não captou)

- **Câmera traseira**, em **1080p ou 4K a 30 fps**. Coloque o texto logo abaixo da lente.
- **De frente para a janela**: luz no rosto, nunca atrás de você. Limpe a lente antes.
- Celular **apoiado**, na altura dos olhos, a uns 60 a 80 cm. Vertical.
- Pode errar e repetir a frase: o Claude escolhe o melhor take e corta as pausas.
- Passe o arquivo **original** (cabo, AirDrop ou Google Drive). O WhatsApp comprime e estraga a imagem.
