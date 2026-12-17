# Estilo: Seven — especialista falando pra câmera

**Mecanismo em uma frase:** uma tomada só de fala para a câmera, que ganha energia com troca de enquadramento a
cada 1,5–2 s, flash branco nos cortes, legenda palavra a palavra com a palavra-chave numa pílula verde, e
grafismos que ilustram literalmente o que está sendo dito.

Origem: perícia de um Reels de referência (fala + grafismos, 57 s, 9:16) e o vídeo "Seus anúncios não estão caros"
aprovado em 16/12/2026 (`video-seven-atendimento/` no repositório).

## Ritmo
- Duração-alvo: 45–70 s. Sem pausas acima de 0,35 s entre frases.
- **Punch-in:** alterna enquadramento aberto (escala 1,04) e fechado (escala 1,28) a cada troca de frase ou a cada
  1,5–2 s, com um "soco" de +0,05 que assenta em 0,18 s. Zoom lento contínuo de +0,03 em cada enquadramento.
  Âncora no rosto (cerca de 55% x 30%).
- **Flash branco** de 0,04 s de subida e 0,2 s de descida, com pico a 90%, em todo corte entre tomadas e na
  entrada e saída das telas cheias.
- Nenhum trecho parado por mais de 1 s (o checador `ritmo.py` precisa passar).

## Legenda
- Instrument Sans 700. Palavra comum: 68 px, branca, com sombra verde-profunda (0 3px 0) e sombra suave.
- Palavra-chave: 92 px, branca, numa pílula `#07583F` com cantos de 22 px. Máximo de 1 a 2 por frase.
- Blocos de até 3 palavras ou 17 caracteres. Cada palavra entra no instante em que é falada: sobe 30 px e
  cresce de 0,75 para 1 (a palavra-chave cresce de 0,5 para 1, com back.out).
- Posição: y = 1430 px sobre o vídeo, y = 1640 px nas telas creme, onde a legenda fica verde-profunda.
  Esconda a legenda quando a tela já mostra a mesma palavra em grande.

## Grafismos (ilustrar a fala, nunca enfeitar)
- **Cards brancos** (raio de 36 px, sombra suave) no topo, em y ≈ 230 px: notificação de WhatsApp, checklist,
  dado ou métrica.
- **Selos de alerta** inclinados de -5 a -7°, com borda de 8 px `#E0463A` sobre branco ("3 ERROS", "SEM RESPOSTA").
  Entram grandes (1,6–1,8x) e "carimbam".
- **Pílulas verdes** para resultado positivo ("✓ venda fechada", "resultado ↑").
- **Chips** com ícone num círculo verde para listar conceitos (Vendedor, Ferramenta...).
- **Telas cheias creme** `#F3EFE3` com faixa diagonal `#DCEBE3`, de 3 a 6 s cada, no máximo 3 por vídeo:
  tipografia grande em `#07583F` (100–190 px), tabelas, celular com conversa de WhatsApp, lista numerada 01/02/03.
- Sem emoji (não renderiza). Ícones em SVG simples.

## Final (3,4 s)
Fundo `#043D2D`, brilho radial verde pulsando, logo horizontal branco com glow, traço verde-claro, "Siga no
Instagram", pílula branca "@seven.publicidade" e botão azul "Seguir" pulsando.

## Áudio
Voz tratada (passa-alta de 80 Hz, redução de ruído, compressor 3:1, -16 LUFS). Trilha instrumental leve
(lo-fi ou corporativa a ~100 BPM) com sidechain sob a voz. Mix final a -14 LUFS.
