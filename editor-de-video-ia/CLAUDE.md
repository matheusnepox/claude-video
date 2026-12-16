# Instruções para o Claude nesta pasta

Esta pasta é o editor de vídeo com IA da **Seven** (agência capixaba, "Comunicação com propósito").
Fale sempre em português do Brasil, simples e direto. Antes de mudar algo grande, mostre o plano e espere o ok.

## Pastas
- `01-video-bruto/`: brutos gravados. Nunca altere nem apague nada aqui.
- `02-referencias/`: vídeos de referência. Para baixar links, use `yt-dlp -o "02-referencias/%(id)s.%(ext)s" <link>`.
- `03-videos-prontos/`: entregas finais, no padrão `AAAA-MM-DD-<tema>-9x16.mp4`, mais uma versão `-leve.mp4` (CRF 23, máx. 4 Mbps).
- `estilos/`: folhas de estilo. Cada edição segue **uma** delas à risca.
- Trabalho em andamento: `projetos/<AAAA-MM-DD-tema>/` (uma pasta por vídeo, copiada de `modelo-projeto/`).

## Marca Seven
- Cores: Verde Seven `#07583F`, Verde Profundo `#043D2D`, Verde Claro `#DCEBE3`, Creme `#F3EFE3`, Branco. Alerta (só selos de erro): `#E0463A`.
- Fonte: Instrument Sans (Google Fonts). Diagonal da marca: 60,5° (faixas inclinadas a -29,5°).
- Logos em `marca/`. Instagram: **@seven.publicidade**.
- Nunca invente dados do cliente (preço, endereço, telefone). Se faltar, pergunte ou deixe claro que é exemplo.

## Fluxo de edição (prompt 3)
1. **Preparar o bruto**: `python3 ferramentas/preparar_bruto.py 01-video-bruto/<arquivo> --saida projetos/<pasta>`.
   Use `--espelhar` se foi gravado com a câmera frontal (o logo da camisa aparece invertido) e `--girar 90`
   se vier deitado. A ferramenta corta as pausas acima de 0,35 s e gera `media/fala.mp4`, `assets/voz.wav`,
   `falas.json`, `cortes.json` e `js/legendas.js`.
2. **Revisar a transcrição**: corrija as palavras erradas em `falas.json` (o Whisper erra termos como "tráfego pago").
   Se houver takes repetidos da mesma frase, fique só com o melhor, o último inteiro e sem tropeço, e diga quais cortou.
   Marque as palavras-chave com `*asteriscos*` e rode `python3 ferramentas/preparar_bruto.py --so-legendas projetos/<pasta>`.
3. **Roteiro**: mostre uma tabela com a fala, o tempo e o grafismo de cada trecho, e espere a aprovação.
4. **Storyboard**: monte a cena (`js/cena.js`, usando `modelo-projeto/js/cena-exemplo-seven.js` como base),
   tire quadros com `bash ~/.claude/skills/claude-video/scripts/frames.sh projetos/<pasta> t1,t2,...`,
   **olhe cada quadro** e mostre a folha de contato. Confira se a imagem não está espelhada, se a legenda não cobre
   o rosto e se o texto cabe na tela.
5. **Trilha**: música sem letra, baixa sob a voz (sidechain). Mixagem final a -14 LUFS:
   `ffmpeg -i assets/voz.wav -i assets/musica.wav -filter_complex "[0:a]apad=whole_dur=<DUR>,asplit=2[v][sc];[1:a][sc]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=400[m];[v][m]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9" -ar 48000 -ac 2 assets/mix.wav`
6. **Render**: `bash ~/.claude/skills/claude-video/scripts/render.sh projetos/<pasta> 03-videos-prontos/<nome>.mp4 high`,
   depois `python3 ~/.claude/skills/claude-video/scripts/ritmo.py <mp4> --end-hold 3` e confira a loudness.
   Diga o que verificou e o que não verificou.

## Ajustes (prompt 4)
Mude só o que foi pedido, renderize de novo e diga exatamente o que mudou. Se o pedido for vago ("ficou corrido"),
diga qual número vai mudar (por exemplo: "cada legenda passa de 0,9 s para 1,5 s") antes de mudar.
