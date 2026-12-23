// Tempos do vídeo (s). Estimados; depois são trocados pelos tempos reais da locução (ferramentas/tempos.py).
window.TEMPOS = {
  FIM: 78,
  S: { s1: 0, s2: 8.0, s3: 13.0, s4: 20.0, s5: 23.0, s6: 27.5, s7: 33.5, s8: 39.0, s9: 43.5, s10: 47.8, s11: 51.5, s12: 59.0, s13: 63.0, s14: 70.0 },
  // legendas da faixa central: [início, texto]; *palavra* = destaque
  L: [
    [0.1, 'DOIS PEQUENOS *NEGÓCIOS*'], [2.0, 'CLIENTES PRA *ATENDER*'], [3.4, 'CONTAS PRA *PAGAR*'], [4.6, 'PRODUTOS PRA *VENDER*'],
    [5.9, 'E OS DOIS PRECISAM *DIVULGAR*'],
    [8.0, 'NO PRIMEIRO, O DONO FAZ *TUDO SOZINHO*'], [10.0, 'ATENDE, RESPONDE, ORGANIZA E *RESOLVE*'],
    [13.0, 'QUANDO SOBRA UM TEMPO PRO *MARKETING*'], [15.6, 'NÃO SABE *O QUE POSTAR*'], [17.5, 'NÃO SABE *POR ONDE COMEÇAR*'],
    [20.0, 'O DIA *TERMINA*'], [21.4, 'O MARKETING FICA *PRA AMANHÃ*'],
    [23.0, 'ELE TRABALHA, *TRABALHA*'], [25.0, 'ATÉ QUE O WHATSAPP FICA *VAZIO*'],
    [27.5, 'SEM ANÚNCIO COM *CONSTÂNCIA*'], [29.2, 'SEM *PREVISIBILIDADE*'], [30.6, 'SEM *RECORRÊNCIA* DE CLIENTES'], [32.2, 'O MOVIMENTO *CAI*'],
    [33.5, 'NO SEGUNDO, OS *MESMOS DESAFIOS*'], [36.0, 'MAS EXISTE UMA *DIFERENÇA*'], [37.6, 'ELE TEM A *SEVEN*'],
    [39.0, '*ESTRATÉGIA*'], [40.6, 'PRA QUEM, O QUE E *QUANTO INVESTIR*'],
    [43.5, '*GESTÃO E OTIMIZAÇÃO*'], [45.4, 'TODO DIA, DE OLHO NO *RESULTADO*'],
    [47.8, '*CRIATIVOS*'], [49.0, 'MOTION E *ARTE ESTÁTICA*'],
    [51.5, 'ASSESSORIA PRO *CONTEÚDO GRAVADO*'], [54.0, 'IDEIAS, *COPYS* E *ROTEIROS*'], [56.0, 'E O *PROFISSIONAL* PRA GRAVAR, SE PRECISAR'],
    [59.0, 'ANÚNCIO RODANDO O *MÊS INTEIRO*'], [61.0, 'CLIENTE NOVO COM *RECORRÊNCIA*'],
    [63.0, 'PERCEBE A *DIFERENÇA*?'], [64.8, 'UM TENTA RESOLVER *TUDO SOZINHO*'], [67.0, 'O OUTRO TEM A *SEVEN* NO CRESCIMENTO'],
  ],
  // instantes de apoio (palavras-chave), usados pelos grafismos
  K: { msgs: 10.0, insta: 14.6, anuncio: 17.0, carimbo: 21.4, vazio: 25.6, previs: 29.2, recorr: 30.6, cai: 32.2, temSeven: 37.6,
       ideias: 54.0, copys: 54.7, roteiros: 55.3, profissional: 56.6 },
};
