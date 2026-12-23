// Seven — "Dois pequenos negócios": tela dividida (faz tudo sozinho x tem a Seven), didático, narrado.
(function () {
  const S = STUDIO, TM = window.TEMPOS, T = TM.S, K = TM.K, FIM = TM.FIM;
  const VS = '#07583F', VP = '#043D2D', VC = '#DCEBE3', CR = '#F3EFE3', FUNDO = '#022019', ALERTA = '#E0463A', DEST = '#6FD6A0', ZAP = '#25D366';
  const vis = (el, on) => { el.style.visibility = on ? 'visible' : 'hidden'; };
  const seg = (t, a, d, e) => S.seg(t, a, d, e || 'expo.out');
  const div = (p, css, html) => { const e = document.createElement('div'); Object.assign(e.style, { position: 'absolute' }, css || {}); if (html != null) e.innerHTML = html; p.appendChild(e); return e; };
  const pop = (el, t, a, b, base) => { // entra com back.out e sai encolhendo
    const on = t >= a && t < b; vis(el, on); if (!on) return 0;
    const i = seg(t, a, 0.5, 'back.out(1.8)'), o = seg(t, b - 0.3, 0.3, 'power3.in');
    el.style.opacity = (Math.min(1, i * 2) * (1 - o)).toFixed(3);
    el.style.transform = `${base || ''} scale(${(S.mix(0.6, 1, i) * (1 - 0.3 * o)).toFixed(4)})`; return i;
  };
  const ui = document.getElementById('ui');
  div(ui, { inset: 0, background: `radial-gradient(120% 70% at 50% 50%, ${VP} 0%, ${FUNDO} 75%)` });
  // faixas diagonais da marca, bem sutis
  for (const [x, y] of [[-300, -200], [760, 900]]) div(ui, { left: x + 'px', top: y + 'px', width: '620px', height: '1800px', background: VC, opacity: 0.035, transform: 'skewX(-29.5deg)' });

  // ---------------- painéis ----------------
  function painel(top, rotulo) {
    const box = div(ui, { left: '40px', top: top + 'px', width: '1000px', height: '720px' });
    const moldura = div(box, { inset: 0, borderRadius: '34px', overflow: 'hidden', border: `4px solid ${VS}`, background: `linear-gradient(180deg, #0B3A2D 0%, #072B21 78%, #05231B 78%, #041C16 100%)` });
    const tab = div(box, { left: '50%', top: '-26px', transform: 'translateX(-50%)', padding: '12px 30px', borderRadius: '999px', background: VS, color: CR, font: "700 30px/1 'Instrument Sans'", letterSpacing: '0.12em', whiteSpace: 'nowrap', border: `3px solid ${VP}` }, rotulo);
    // estante, mesa, monitor
    div(moldura, { left: '60px', top: '300px', width: '210px', height: '10px', background: '#0F4B3A', borderRadius: '4px' });
    div(moldura, { left: '60px', top: '380px', width: '210px', height: '10px', background: '#0F4B3A', borderRadius: '4px' });
    [[80, 252, 40, 48], [130, 262, 30, 38], [175, 246, 52, 54], [90, 330, 60, 50], [170, 340, 38, 40]].forEach(([x, y, w, h]) => div(moldura, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', background: '#125A45', borderRadius: '6px' }));
    const luz = div(moldura, { left: '230px', top: '40px', width: '540px', height: '560px', background: 'radial-gradient(60% 80% at 50% 0%, rgba(243,239,227,0.30) 0%, rgba(243,239,227,0) 70%)', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)' });
    div(moldura, { left: '492px', top: '0', width: '4px', height: '40px', background: '#0F4B3A' });
    const lamp = div(moldura, { left: '462px', top: '36px', width: '64px', height: '22px', borderRadius: '32px 32px 6px 6px', background: CR });
    div(moldura, { left: '380px', top: '470px', width: '520px', height: '18px', background: '#1A6B53', borderRadius: '6px' });
    div(moldura, { left: '400px', top: '488px', width: '12px', height: '90px', background: '#145A45' });
    div(moldura, { left: '868px', top: '488px', width: '12px', height: '90px', background: '#145A45' });
    const tela = div(moldura, { left: '640px', top: '320px', width: '210px', height: '130px', background: '#0E1F1A', border: `6px solid #1A6B53`, borderRadius: '10px', overflow: 'hidden' });
    for (let i = 0; i < 4; i++) div(tela, { left: '16px', top: (18 + i * 24) + 'px', width: (120 - i * 18) + 'px', height: '10px', background: VS, borderRadius: '5px' });
    div(moldura, { left: '734px', top: '456px', width: '22px', height: '16px', background: '#1A6B53' });
    // boneco
    const boneco = div(moldura, { left: '410px', top: '250px', width: '200px', height: '330px' },
      `<svg width="200" height="330" viewBox="0 0 200 330" fill="none" stroke="${CR}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
        <g class="cab"><circle cx="100" cy="46" r="34" fill="${CR}" stroke="none"/><circle class="o1" cx="90" cy="44" r="4" fill="${VP}" stroke="none"/><circle class="o2" cx="112" cy="44" r="4" fill="${VP}" stroke="none"/><path class="boca" d="M90 60 Q101 66 112 60" stroke="${VP}" stroke-width="4"/></g>
        <path class="corpo" d="M100 82 L100 200"/>
        <g class="bracoD"><path d="M100 110 L150 150 L200 140"/></g>
        <g class="bracoE"><path d="M100 110 L64 160 L70 200"/></g>
        <path d="M100 200 L72 320 M100 200 L128 320"/></svg>`);
    const sv = boneco.querySelector('svg');
    // relógio e tarefas
    const relogio = div(moldura, { right: '26px', top: '22px', padding: '10px 18px', borderRadius: '14px', background: 'rgba(2,32,25,0.75)', color: CR, font: "700 30px/1 'Instrument Sans'", letterSpacing: '0.04em' }, '08:00');
    const TAREFAS = ['Atendimento', 'Pedidos', 'Estoque', 'Financeiro', 'Marketing'];
    const lista = div(moldura, { left: '26px', top: '22px', width: '250px', padding: '16px 18px', borderRadius: '16px', background: 'rgba(2,32,25,0.75)' },
      `<div style="font:700 20px/1 'Instrument Sans';color:${VC};letter-spacing:.12em;margin-bottom:12px">TAREFAS</div>` +
      TAREFAS.map((n) => `<div class="tf" style="display:flex;align-items:center;gap:12px;margin:9px 0;font:600 24px/1 'Instrument Sans';color:${CR}"><span class="cx" style="width:24px;height:24px;border-radius:6px;border:3px solid ${VC};display:flex;align-items:center;justify-content:center;font:700 18px/1 sans-serif;color:${VP}"></span>${n}</div>`).join(''));
    const caixas = [...lista.querySelectorAll('.cx')];
    const escuro = div(moldura, { inset: 0, background: '#000', opacity: 0, pointerEvents: 'none' });
    const camada = div(moldura, { inset: 0 }); // grafismos do painel
    return { box, moldura, tab, luz, lamp, boneco, sv, relogio, caixas, escuro, camada };
  }
  const A = painel(150, 'FAZ TUDO SOZINHO');
  const B = painel(1110, 'TEM A SEVEN');

  // ---------------- faixa de legenda ----------------
  const faixa = div(ui, { left: '40px', top: '900px', width: '1000px', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' });
  const legendas = TM.L.map(([t0, txt], i) => {
    const e = div(faixa, { left: 0, top: 0, width: '1000px', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 30px', font: "700 58px/1.12 'Instrument Sans'", color: '#fff', letterSpacing: '0.01em' },
      '<div>' + txt.replace(/\*(.+?)\*/g, `<span style="color:${DEST}">$1</span>`) + '</div>');
    return { e, t0, t1: i + 1 < TM.L.length ? TM.L[i + 1][0] : T.s14 };
  });

  // ---------------- grafismos do painel A ----------------
  const card = (p, css, html) => div(p, Object.assign({ borderRadius: '24px', background: CR, color: VP, boxShadow: '0 20px 50px rgba(0,0,0,0.35)', transformOrigin: '50% 50%' }, css), html);
  // mensagens pipocando
  const bolhasA = [0, 1, 2].map((i) => card(A.camada, { left: (600 + i * 26) + 'px', top: (150 + i * 62) + 'px', padding: '14px 22px', borderRadius: '18px', font: "700 24px/1 'Instrument Sans'", display: 'flex', alignItems: 'center', gap: '12px', whiteSpace: 'nowrap' },
    `<span style="width:16px;height:16px;border-radius:50%;background:${ZAP}"></span>${['Nova mensagem', 'Pedido #2381', 'Cliente aguardando'][i]}`));
  // nova publicação
  const post = card(A.camada, { left: '190px', top: '110px', width: '620px', height: '500px', padding: '26px' },
    `<div style="font:700 28px/1 'Instrument Sans';letter-spacing:.06em;margin-bottom:22px">NOVA PUBLICAÇÃO</div>
     <div style="display:flex;gap:26px"><div style="width:250px;height:250px;border:5px dashed #9BB8AC;border-radius:18px;display:flex;align-items:center;justify-content:center;font:700 140px/1 'Instrument Sans';color:#9BB8AC">?</div>
     <div style="flex:1;display:flex;flex-direction:column;gap:18px;padding-top:6px">${['Legenda', 'Público', 'Orçamento'].map((n) => `<div><div style="font:600 20px/1 'Instrument Sans';opacity:.6;margin-bottom:8px">${n}</div><div style="height:44px;border-radius:10px;background:#E2DCCB"></div></div>`).join('')}</div></div>
     <div class="anun" style="margin-top:26px;display:flex;align-items:center;gap:18px"><span style="font:700 24px/1 'Instrument Sans'">Criar anúncio</span><div style="flex:1;height:18px;border-radius:9px;background:#E2DCCB;overflow:hidden"><div class="barra" style="width:0;height:100%;background:${ALERTA}"></div></div><span class="pct" style="font:700 22px/1 'Instrument Sans';color:${ALERTA}">0%</span></div>`);
  const postBarra = post.querySelector('.barra'), postPct = post.querySelector('.pct'), postAnun = post.querySelector('.anun');
  const carimbo = div(A.camada, { left: '230px', top: '300px', padding: '18px 34px', borderRadius: '16px', border: `8px solid ${ALERTA}`, color: ALERTA, font: "700 58px/1 'Instrument Sans'", letterSpacing: '0.04em', background: 'rgba(243,239,227,0.9)', whiteSpace: 'nowrap' }, 'MARKETING: PENDENTE');
  // calendário + whatsapp esvaziando
  const cal = card(A.camada, { left: '90px', top: '150px', width: '250px', height: '270px', overflow: 'hidden', padding: 0 },
    `<div style="height:70px;background:${ALERTA};color:#fff;font:700 30px/70px 'Instrument Sans';text-align:center;letter-spacing:.1em" class="mes">SEMANA 1</div><div class="dia" style="font:700 150px/200px 'Instrument Sans';text-align:center;color:${VP}">1</div>`);
  const calDia = cal.querySelector('.dia'), calMes = cal.querySelector('.mes');
  const zapA = card(A.camada, { left: '420px', top: '90px', width: '520px', height: '560px', padding: 0, overflow: 'hidden', background: '#fff' });
  div(zapA, { left: 0, top: 0, right: 0, height: '86px', background: '#075E54', color: '#fff', font: "700 32px/86px 'Instrument Sans'", padding: '0 28px' }, 'WhatsApp');
  const NOMES = ['Juliana', 'Carlos', 'Fernanda', 'Rafael', 'Beatriz', 'Marcos'];
  const chatsA = NOMES.map((n, i) => div(zapA, { left: '0', top: (96 + i * 76) + 'px', width: '520px', height: '72px', display: 'flex', alignItems: 'center', gap: '18px', padding: '0 24px', borderBottom: '2px solid #eee' },
    `<span style="width:52px;height:52px;border-radius:50%;background:#CFD8D4"></span><span style="flex:1;font:700 26px/1.2 'Instrument Sans';color:#222">${n}<br><span style="font:500 20px/1 'Instrument Sans';color:#888">Oi, queria um orçamento</span></span><span style="width:30px;height:30px;border-radius:50%;background:${ZAP};color:#fff;font:700 18px/30px sans-serif;text-align:center">1</span>`));
  const vazioA = div(zapA, { left: 0, top: '230px', width: '520px', textAlign: 'center', color: '#999' },
    `<svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#bbb" stroke-width="1.6"><path d="M4 5h16v11H8l-4 4z"/></svg><div style="font:700 30px/1.3 'Instrument Sans';margin-top:10px">Nenhuma mensagem nova</div>`);
  // gráfico caindo + selos
  const grafA = card(A.camada, { left: '90px', top: '90px', width: '600px', height: '400px', padding: '24px 30px' },
    `<div style="font:700 26px/1 'Instrument Sans';letter-spacing:.06em">CONTATOS POR SEMANA</div>` +
    [92, 80, 64, 50, 34, 22, 12].map((h, i) => `<div class="gb" style="position:absolute;bottom:40px;left:${40 + i * 76}px;width:52px;height:${h * 2.8}px;border-radius:10px 10px 4px 4px;background:${i < 2 ? VS : ALERTA};transform-origin:50% 100%"></div>`).join(''));
  const grafABarras = [...grafA.querySelectorAll('.gb')];
  const selosA = ['sem previsibilidade', 'sem recorrência', 'movimento caindo'].map((s, i) => div(A.camada, { left: '470px', top: (150 + i * 120) + 'px', padding: '14px 22px', borderRadius: '14px', border: `5px solid ${ALERTA}`, background: 'rgba(243,239,227,0.95)', color: ALERTA, font: "700 27px/1 'Instrument Sans'", whiteSpace: 'nowrap' }, s.toUpperCase()));

  // ---------------- grafismos do painel B ----------------
  const desafios = card(B.camada, { left: '300px', top: '90px', width: '640px', height: '430px', padding: '26px 34px' },
    `<div style="font:700 28px/1 'Instrument Sans';letter-spacing:.06em;margin-bottom:24px">MESMOS DESAFIOS</div>` +
    ['Atendimento', 'Pedidos', 'Estoque', 'Financeiro', 'Marketing'].map((n, i) => `<div style="display:flex;align-items:center;gap:20px;margin:16px 0"><span style="width:190px;font:600 26px/1 'Instrument Sans'">${n}</span><div style="flex:1;height:22px;border-radius:11px;background:#E2DCCB;overflow:hidden"><div class="db" style="height:100%;width:0;border-radius:11px;background:${i === 4 ? ALERTA : VS}"></div></div></div>`).join(''));
  const desBarras = [...desafios.querySelectorAll('.db')];
  const chipSeven = div(B.camada, { left: '40px', top: '580px', padding: '16px 26px', borderRadius: '999px', background: VS, display: 'flex', alignItems: 'center', gap: '14px', boxShadow: `0 0 0 6px rgba(111,214,160,0.25), 0 16px 40px rgba(0,0,0,0.35)` },
    `<img src="assets/seven-horizontal-branco.svg" style="height:46px;display:block">`);
  // lista de benefícios
  const BEN = [
    ['Estratégia', 'pra quem anunciar, o que falar, quanto investir', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'],
    ['Gestão e otimização', 'campanhas acompanhadas todos os dias', '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'],
    ['Criativos', 'vídeos em motion e artes estáticas', '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>'],
    ['Conteúdo gravado', 'ideias, copys, roteiros e quem grava', '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3z"/>'],
  ];
  const benCard = card(B.camada, { left: '300px', top: '40px', width: '660px', height: '640px', padding: '24px 26px', background: 'rgba(243,239,227,0.97)' },
    `<div style="font:700 26px/1 'Instrument Sans';letter-spacing:.08em;margin-bottom:16px;color:${VS}">PACOTE DE TRÁFEGO PAGO</div>`);
  const benLinhas = BEN.map(([t, s, ic], i) => div(benCard, { left: '22px', top: (66 + i * 140) + 'px', width: '616px', height: '124px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '22px', padding: '0 22px', transformOrigin: '0 50%' },
    `<span class="ic" style="flex:none;width:76px;height:76px;border-radius:20px;display:flex;align-items:center;justify-content:center"><svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></span>
     <span style="flex:1"><b style="display:block;font:700 36px/1.1 'Instrument Sans'">${t}</b><span class="sb" style="font:500 23px/1.25 'Instrument Sans'">${s}</span></span>
     <span class="ok" style="flex:none;width:44px;height:44px;border-radius:50%;background:${VS};color:#fff;display:flex;align-items:center;justify-content:center;font:700 26px/1 sans-serif">✓</span>`));
  const CHIPS = [['Ideias', 'ideias'], ['Copys', 'copys'], ['Roteiros', 'roteiros'], ['Quem grava*', 'profissional']];
  const chips = CHIPS.map(([n, k], i) => div(B.camada, { left: '40px', top: (250 + i * 58) + 'px', padding: '10px 18px', borderRadius: '999px', background: VS, color: '#fff', font: "700 24px/1 'Instrument Sans'", whiteSpace: 'nowrap' }, '✓ ' + n));
  const notaChip = div(B.camada, { left: '40px', top: '488px', width: '250px', font: "500 18px/1.3 'Instrument Sans'", color: VC }, '*se não tivermos alguém da equipe disponível no dia');
  // whatsapp enchendo + gráfico estável
  const zapB = card(B.camada, { left: '420px', top: '60px', width: '520px', height: '600px', padding: 0, overflow: 'hidden', background: '#fff' });
  div(zapB, { left: 0, top: 0, right: 0, height: '86px', background: '#075E54', color: '#fff', font: "700 32px/86px 'Instrument Sans'", padding: '0 28px' }, 'WhatsApp');
  const NOMESB = ['Novo contato', 'Patrícia', 'Loja Vitória', 'André', 'Camila', 'Novo contato', 'Roberto'];
  const chatsB = NOMESB.map((n, i) => div(zapB, { left: '0', top: (96 + i * 72) + 'px', width: '520px', height: '68px', display: 'flex', alignItems: 'center', gap: '18px', padding: '0 24px', borderBottom: '2px solid #eee' },
    `<span style="width:48px;height:48px;border-radius:50%;background:${VC}"></span><span style="flex:1;font:700 25px/1.2 'Instrument Sans';color:#222">${n}<br><span style="font:500 19px/1 'Instrument Sans';color:#888">Vi o anúncio, quero saber mais</span></span><span style="width:30px;height:30px;border-radius:50%;background:${ZAP};color:#fff;font:700 18px/30px sans-serif;text-align:center">1</span>`));
  const grafB = card(B.camada, { left: '50px', top: '120px', width: '330px', height: '300px', padding: '20px 22px' },
    `<div style="font:700 22px/1.1 'Instrument Sans';letter-spacing:.05em">CONTATOS<br>POR MÊS</div>` +
    [40, 50, 58, 66, 74].map((h, i) => `<div class="gb" style="position:absolute;bottom:30px;left:${26 + i * 58}px;width:40px;height:${h * 2.4}px;border-radius:8px 8px 3px 3px;background:${VS};transform-origin:50% 100%"></div>`).join(''));
  const grafBBarras = [...grafB.querySelectorAll('.gb')];
  const seloB = div(B.camada, { left: '60px', top: '470px', padding: '16px 26px', borderRadius: '999px', background: DEST, color: VP, font: "700 34px/1 'Instrument Sans'", display: 'flex', alignItems: 'center', gap: '12px', whiteSpace: 'nowrap' },
    `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${VP}" stroke-width="3" stroke-linecap="round"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg>CRESCENDO`);

  // ---------------- final ----------------
  const fim = div(ui, { inset: 0, background: `radial-gradient(90% 60% at 50% 40%, ${VS} 0%, ${VP} 55%, ${FUNDO} 100%)`, overflow: 'hidden' });
  div(fim, { left: '-200px', top: '1600px', width: '1600px', height: '90px', background: VC, opacity: 0.12, transform: 'rotate(-29.5deg)' });
  const fLogo = div(fim, { left: '290px', top: '170px', width: '500px' }, `<img src="assets/seven-horizontal-branco.svg" style="width:500px;display:block">`);
  const fTit = div(fim, { left: 0, top: '360px', width: '1080px', textAlign: 'center', font: "700 70px/1.08 'Instrument Sans'", color: '#fff', letterSpacing: '-0.01em' }, 'Pacote completo de<br>tráfego pago');
  const fBen = div(fim, { left: '90px', top: '560px', width: '900px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px' },
    BEN.map(([t, , ic]) => `<div class="fb" style="display:flex;align-items:center;gap:18px;padding:24px 22px;border-radius:24px;background:rgba(220,235,227,0.12);border:3px solid rgba(220,235,227,0.3)"><span style="flex:none;width:64px;height:64px;border-radius:18px;background:${VC};color:${VP};display:flex;align-items:center;justify-content:center"><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></span><b style="font:700 34px/1.1 'Instrument Sans';color:#fff">${t}</b></div>`).join(''));
  const fBens = [...fBen.querySelectorAll('.fb')];
  const fPreco = div(fim, { left: 0, top: '930px', width: '1080px', textAlign: 'center', color: '#fff' },
    `<div style="font:600 46px/1 'Instrument Sans';color:${VC}">por apenas</div><div style="font:700 230px/1 'Instrument Sans';letter-spacing:-0.04em;margin-top:6px">R$ 750<span style="font:700 70px/1 'Instrument Sans';letter-spacing:0;color:${VC}">/mês</span></div>`);
  const fReaj = div(fim, { left: 0, top: '1250px', width: '1080px', display: 'flex', justifyContent: 'center' },
    `<div style="padding:18px 34px;border-radius:999px;background:${VC};color:${VP};font:700 40px/1 'Instrument Sans'">reajuste só após o 1º trimestre</div>`);
  const fCta = div(fim, { left: 0, top: '1400px', width: '1080px', display: 'flex', justifyContent: 'center' },
    `<div style="display:flex;align-items:center;gap:22px;padding:30px 60px;border-radius:999px;background:${ZAP};color:#fff;font:700 58px/1 'Instrument Sans';box-shadow:0 18px 40px rgba(0,0,0,0.3)"><svg width="62" height="62" viewBox="0 0 32 32" fill="#fff"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.8 2 6.8L3.3 29l6.6-1.7c1.9 1 4 1.6 6.1 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3z"/></svg>CHAMA NO WHATSAPP</div>`);
  const fNota = div(fim, { left: 0, top: '1580px', width: '1080px', textAlign: 'center', font: "500 30px/1.3 'Instrument Sans'", color: VC, opacity: 0.85 }, '+ verba de anúncios (paga direto na plataforma)');

  // ---------------- animação ----------------
  const fmtHora = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
  function animaBoneco(P, t, modo) { // modo: 'trab' (digitando), 'cansado', 'feliz'
    const sv = P.sv, bd = sv.querySelector('.bracoD'), be = sv.querySelector('.bracoE'), cab = sv.querySelector('.cab'), boca = sv.querySelector('.boca');
    if (modo === 'cansado') {
      bd.setAttribute('transform', 'rotate(48 100 110)'); be.setAttribute('transform', 'rotate(-8 100 110)');
      cab.setAttribute('transform', 'translate(0 10) rotate(14 100 46)'); boca.setAttribute('d', 'M90 64 Q101 58 112 64');
    } else {
      const amp = modo === 'feliz' ? 4 : 7;
      bd.setAttribute('transform', `rotate(${(amp * Math.sin(t * 14)).toFixed(2)} 100 110)`);
      be.setAttribute('transform', modo === 'feliz' ? `rotate(${(-110 + 10 * Math.sin(t * 6)).toFixed(1)} 100 110)` : `rotate(${(4 * Math.sin(t * 9)).toFixed(2)} 100 110)`);
      cab.setAttribute('transform', `rotate(${(2 * Math.sin(t * 2)).toFixed(2)} 100 80)`);
      boca.setAttribute('d', modo === 'feliz' ? 'M86 58 Q101 74 116 58' : 'M90 60 Q101 66 112 60');
    }
  }

  window.__timelines = window.__timelines || {};
  S.play(function render(t) {
    // ---- foco dos painéis
    const focoA = t < T.s7 ? 1 : (t < T.s13 ? 0.35 : 1);
    const focoB = t < T.s2 ? 1 : (t < T.s7 ? 0.35 : 1);
    const suave = (v, a) => S.mix(a === 1 ? 0.35 : 1, v, 1);
    A.box.style.opacity = focoA; B.box.style.opacity = focoB;
    vis(A.box, t < T.s14); vis(B.box, t < T.s14); vis(faixa, t < T.s14);
    // entrada dos painéis
    const ent = seg(t, 0, 0.8);
    A.box.style.transform = `translateY(${((1 - ent) * -80).toFixed(1)}px)`; B.box.style.transform = `translateY(${((1 - ent) * 80).toFixed(1)}px)`;

    // ---- relógios
    const horaA = t < T.s5 ? 8 * 60 + t * 9 : (t < T.s6 ? 8 * 60 + T.s5 * 9 + (t - T.s5) * 900 : 8 * 60 + T.s5 * 9 + (T.s6 - T.s5) * 900);
    A.relogio.textContent = fmtHora(horaA); B.relogio.textContent = fmtHora(8 * 60 + t * 9);

    // ---- tarefas: no 2º bloco as 4 primeiras se marcam; marketing fica vazio (A) ou marca com a Seven (B)
    const marca = (P, i, quando) => { const on = t >= quando; P.caixas[i].style.background = on ? VC : 'transparent'; P.caixas[i].textContent = on ? '✓' : ''; };
    [0, 1, 2, 3].forEach((i) => { marca(A, i, K.msgs + i * 0.45); marca(B, i, K.msgs + i * 0.45); });
    A.caixas[4].style.borderColor = t >= T.s3 ? ALERTA : VC;
    marca(B, 4, K.temSeven + 0.4);

    // ---- bonecos
    const cansadoA = (t >= K.carimbo && t < T.s5 + 1.2) || t >= K.vazio;
    animaBoneco(A, t, cansadoA ? 'cansado' : 'trab');
    animaBoneco(B, t, t >= T.s12 ? 'feliz' : 'trab');
    // ---- luzes
    const apaga = seg(t, K.carimbo, 0.6, 'power2.out') * (1 - seg(t, T.s5, 0.5)) * 0.55 + seg(t, K.vazio, 0.8, 'power2.out') * 0.35;
    A.escuro.style.opacity = apaga.toFixed(3);
    const cinza = seg(t, T.s13, 0.8, 'power2.out');
    A.moldura.style.filter = cinza > 0 ? `grayscale(${cinza.toFixed(2)})` : 'none';
    const verde = seg(t, K.temSeven, 0.8, 'power2.out');
    B.luz.style.background = `radial-gradient(60% 80% at 50% 0%, rgba(${Math.round(S.mix(243, 111, verde))},${Math.round(S.mix(239, 214, verde))},${Math.round(S.mix(227, 160, verde))},${(0.30 + 0.15 * verde).toFixed(2)}) 0%, rgba(111,214,160,0) 70%)`;
    B.lamp.style.background = verde > 0.5 ? DEST : CR;
    B.moldura.style.borderColor = verde > 0.5 ? DEST : VS;
    B.moldura.style.boxShadow = verde > 0 ? `0 0 ${(60 * verde).toFixed(0)}px rgba(111,214,160,${(0.35 * verde).toFixed(2)})` : 'none';
    B.tab.style.background = verde > 0.5 ? DEST : VS; B.tab.style.color = verde > 0.5 ? VP : CR;

    // ---- legendas
    legendas.forEach((l) => {
      const on = t >= l.t0 && t < l.t1; vis(l.e, on); if (!on) return;
      const p = seg(t, l.t0, 0.45, 'back.out(1.6)');
      l.e.style.opacity = Math.min(1, p * 2).toFixed(2); l.e.style.transform = `translateY(${((1 - p) * 26).toFixed(1)}px)`;
    });

    // ---- painel A
    bolhasA.forEach((b, i) => pop(b, t, K.msgs + i * 0.5, T.s3));
    const pp = pop(post, t, K.insta - 0.3, T.s5);
    if (pp) {
      const pa = seg(t, K.anuncio, 1.2, 'power2.out'); postAnun.style.opacity = t >= K.anuncio - 0.2 ? 1 : 0.25;
      const pct = Math.round(12 * pa); postBarra.style.width = pct + '%'; postPct.textContent = pct + '%';
    }
    { const on = t >= K.carimbo && t < T.s5; vis(carimbo, on); if (on) { const p = seg(t, K.carimbo, 0.3, 'power3.in'); carimbo.style.opacity = Math.min(1, p * 3).toFixed(2); carimbo.style.transform = `rotate(-9deg) scale(${S.mix(2, 1, p).toFixed(3)})`; } }
    pop(cal, t, T.s5 + 0.1, T.s6);
    { const d = Math.min(30, 1 + Math.floor(Math.max(0, t - T.s5 - 0.3) * 6)); calDia.textContent = d; calMes.textContent = 'SEMANA ' + Math.min(5, 1 + Math.floor((d - 1) / 7)); }
    pop(zapA, t, T.s5 + 0.3, T.s6);
    chatsA.forEach((c, i) => { const sai = seg(t, T.s5 + 1.0 + i * ((K.vazio - T.s5 - 1.0) / NOMES.length), 0.35, 'power2.in'); c.style.opacity = (1 - sai).toFixed(2); c.style.transform = `translateX(${(sai * 60).toFixed(1)}px)`; });
    { const p = seg(t, K.vazio - 0.1, 0.5); vazioA.style.opacity = p.toFixed(2); }
    pop(grafA, t, T.s6 + 0.1, T.s7);
    grafABarras.forEach((b, i) => { b.style.transform = `scaleY(${seg(t, T.s6 + 0.3 + i * 0.12, 0.5).toFixed(3)})`; });
    [K.previs, K.recorr, K.cai].forEach((k, i) => pop(selosA[i], t, k - 0.1, T.s7, 'rotate(-4deg)'));

    // ---- painel B
    pop(desafios, t, T.s7 + 0.1, T.s8);
    desBarras.forEach((b, i) => { const base = i === 4 ? 0.18 : 0.92; const extra = i === 4 ? seg(t, K.temSeven + 0.3, 0.8) * 0.74 : 0; b.style.width = ((base + extra) * 100 * seg(t, T.s7 + 0.4 + i * 0.12, 0.7)).toFixed(1) + '%'; b.style.background = i === 4 && t >= K.temSeven + 0.3 ? VS : (i === 4 ? ALERTA : VS); });
    pop(chipSeven, t, K.temSeven - 0.05, T.s12);
    pop(benCard, t, T.s8 - 0.1, T.s12);
    const TB = [T.s8, T.s9, T.s10, T.s11];
    benLinhas.forEach((l, i) => {
      const p = seg(t, TB[i], 0.5, 'back.out(1.5)'); const ativo = t >= TB[i] && (i === 3 || t < TB[i + 1]);
      l.style.opacity = (t >= TB[i] ? Math.min(1, p * 2) : 0.0).toFixed(2);
      l.style.transform = `translateX(${((1 - p) * -60).toFixed(1)}px) scale(${ativo ? 1.02 : 1})`;
      l.style.background = ativo ? VS : 'transparent'; l.style.color = ativo ? '#fff' : VP;
      const ic = l.querySelector('.ic'); ic.style.background = ativo ? DEST : VC; ic.style.color = VP;
      l.querySelector('.sb').style.color = ativo ? VC : '#557';
      const ok = l.querySelector('.ok'); ok.style.visibility = t >= (TB[i + 1] || T.s12) ? 'visible' : 'hidden';
    });
    CHIPS.forEach(([, k], i) => pop(chips[i], t, K[k] - 0.05, T.s12));
    { const p = seg(t, K.profissional, 0.5); vis(notaChip, t >= K.profissional && t < T.s12); notaChip.style.opacity = p.toFixed(2); }
    pop(zapB, t, T.s12 - 0.05, T.s14);
    chatsB.forEach((c, i) => { const p = seg(t, T.s12 + 0.3 + i * 0.45, 0.4, 'back.out(1.6)'); c.style.opacity = Math.min(1, p * 2).toFixed(2); c.style.transform = `translateY(${((1 - p) * -40).toFixed(1)}px)`; });
    pop(grafB, t, T.s12 + 0.2, T.s14);
    grafBBarras.forEach((b, i) => { b.style.transform = `scaleY(${seg(t, T.s12 + 0.5 + i * 0.15, 0.5).toFixed(3)})`; });
    pop(seloB, t, T.s13 + 1.5, T.s14);

    // ---- final
    vis(fim, t >= T.s14);
    if (t >= T.s14) {
      const f0 = T.s14;
      const pl = seg(t, f0, 0.8); fLogo.style.opacity = pl.toFixed(2); fLogo.style.transform = `translateY(${((1 - pl) * -30).toFixed(1)}px)`;
      const pt = seg(t, f0 + 0.3, 0.7); fTit.style.opacity = pt.toFixed(2); fTit.style.transform = `translateY(${((1 - pt) * 40).toFixed(1)}px)`;
      fBens.forEach((b, i) => { const p = seg(t, f0 + 0.8 + i * 0.25, 0.5, 'back.out(1.6)'); b.style.opacity = Math.min(1, p * 2).toFixed(2); b.style.transform = `scale(${S.mix(0.7, 1, p).toFixed(3)})`; });
      const pr = seg(t, f0 + 2.2, 0.6, 'back.out(1.8)'); fPreco.style.opacity = Math.min(1, pr * 2).toFixed(2); fPreco.style.transform = `scale(${S.mix(0.6, 1, pr).toFixed(3)})`;
      const rj = seg(t, f0 + 3.6, 0.5, 'back.out(1.8)'); fReaj.style.opacity = Math.min(1, rj * 2).toFixed(2); fReaj.style.transform = `scale(${S.mix(0.6, 1, rj).toFixed(3)})`;
      const ct = seg(t, f0 + 5.0, 0.5, 'back.out(2)'); const pulso = 1 + 0.035 * Math.max(0, Math.sin(Math.PI * 2 * Math.max(0, t - f0 - 5.6) / 0.9));
      fCta.style.opacity = Math.min(1, ct * 2).toFixed(2); fCta.style.transform = `scale(${(S.mix(0.6, 1, ct) * pulso).toFixed(4)})`;
      fNota.style.opacity = (0.85 * seg(t, f0 + 5.4, 0.5)).toFixed(2);
    }
  }, { loop: false });
})();
