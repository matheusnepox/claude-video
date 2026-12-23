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
  div(ui, { inset: 0, background: `radial-gradient(120% 70% at 50% 45%, #10211B 0%, #07100D 75%)` });
  // faixas diagonais da marca, bem sutis
  for (const [x, y] of [[-300, -200], [760, 900]]) div(ui, { left: x + 'px', top: y + 'px', width: '620px', height: '1800px', background: VS, opacity: 0.12, transform: 'skewX(-29.5deg)' });

  const marcaTopo = div(ui, { left: '400px', top: '150px', width: '280px', opacity: 1 }, '<img src="assets/seven-horizontal-branco.svg" style="width:280px;display:block">');
  // ---------------- painéis ----------------
  function painel(top, rotulo) {
    const box = div(ui, { left: '140px', top: top + 'px', width: '1000px', height: '720px', transformOrigin: '0 0', transform: 'scale(0.8)' });
    const moldura = div(box, { inset: 0, borderRadius: '34px', overflow: 'hidden', border: `4px solid #6FD6A0`, background: `linear-gradient(180deg, #16291F 0%, #10201A 78%, #0B1612 78%, #08110E 100%)`, boxShadow: '0 0 0 2px rgba(111,214,160,0.25), 0 0 34px rgba(111,214,160,0.45)' });
    const tab = div(box, { left: '50%', top: '-26px', transform: 'translateX(-50%)', padding: '12px 30px', borderRadius: '999px', background: '#07100D', color: '#6FD6A0', font: "700 30px/1 'Instrument Sans'", letterSpacing: '0.12em', whiteSpace: 'nowrap', border: '3px solid #6FD6A0', boxShadow: '0 0 18px rgba(111,214,160,0.55)' }, rotulo);
    // estante, mesa, monitor
    div(moldura, { left: '60px', top: '300px', width: '210px', height: '10px', background: '#2E4A40', borderRadius: '4px' });
    div(moldura, { left: '60px', top: '380px', width: '210px', height: '10px', background: '#2E4A40', borderRadius: '4px' });
    [[80, 252, 40, 48], [130, 262, 30, 38], [175, 246, 52, 54], [90, 330, 60, 50], [170, 340, 38, 40]].forEach(([x, y, w, h]) => div(moldura, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', background: '#56786B', borderRadius: '6px' }));
    const luz = div(moldura, { left: '230px', top: '40px', width: '540px', height: '560px', background: 'radial-gradient(60% 80% at 50% 0%, rgba(255,226,160,0.62) 0%, rgba(255,226,160,0) 72%)', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)' });
    div(moldura, { left: '492px', top: '0', width: '4px', height: '40px', background: '#2E4A40' });
    const lamp = div(moldura, { left: '462px', top: '36px', width: '64px', height: '22px', borderRadius: '32px 32px 6px 6px', background: CR });
    div(moldura, { left: '300px', top: '470px', width: '430px', height: '18px', background: '#3F5F53', borderRadius: '6px' });
    div(moldura, { left: '318px', top: '488px', width: '12px', height: '90px', background: '#2E4A40' });
    div(moldura, { left: '700px', top: '488px', width: '12px', height: '90px', background: '#2E4A40' });
    const tela = div(moldura, { left: '480px', top: '320px', width: '210px', height: '130px', background: '#0B1712', border: `6px solid #3F5F53`, borderRadius: '10px', overflow: 'hidden' });
    for (let i = 0; i < 4; i++) div(tela, { left: '16px', top: (18 + i * 24) + 'px', width: (120 - i * 18) + 'px', height: '10px', background: 'rgba(111,214,160,0.75)', borderRadius: '5px' });
    div(moldura, { left: '574px', top: '456px', width: '22px', height: '16px', background: '#3F5F53' });
    const telaSeven = div(tela, { inset: 0, background: VS, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0 }, '<img src="assets/seven-simbolo-verde-claro.svg" style="height:78px;display:block">');
    // porta da loja
    const porta = div(moldura, { left: '858px', top: '318px', width: '112px', height: '258px', background: '#0C0E0D', border: '7px solid #2E4A40', borderBottom: 'none', borderRadius: '8px 8px 0 0', overflow: 'hidden' });
    div(porta, { left: '10px', top: '14px', width: '78px', height: '90px', background: 'linear-gradient(180deg,#2C302E,#0C0E0D)' });
    const folha = div(porta, { inset: 0, background: '#2E4A40', transformOrigin: '100% 50%' });
    div(folha, { left: '12px', top: '18px', width: '74px', height: '86px', border: '4px solid #2E4A40', borderRadius: '6px' });
    div(folha, { left: '14px', top: '128px', width: '14px', height: '14px', borderRadius: '50%', background: CR });
    // relógio e tarefas
    const relogio = div(moldura, { right: '26px', top: '22px', padding: '10px 18px', borderRadius: '14px', background: 'rgba(4,14,10,0.78)', color: CR, font: "700 30px/1 'Instrument Sans'", letterSpacing: '0.04em' }, '08:00');
    const TAREFAS = ['Atendimento', 'Pedidos', 'Estoque', 'Financeiro', 'Marketing'];
    const lista = div(moldura, { left: '26px', top: '22px', width: '250px', padding: '16px 18px', borderRadius: '16px', background: 'rgba(4,14,10,0.78)' },
      `<div style="font:700 20px/1 'Instrument Sans';color:${VC};letter-spacing:.12em;margin-bottom:12px">TAREFAS</div>` +
      TAREFAS.map((n) => `<div class="tf" style="display:flex;align-items:center;gap:12px;margin:9px 0;font:600 24px/1 'Instrument Sans';color:${CR}"><span class="cx" style="width:24px;height:24px;border-radius:6px;border:3px solid ${VC};display:flex;align-items:center;justify-content:center;font:700 18px/1 sans-serif;color:${VP}"></span>${n}</div>`).join(''));
    const caixas = [...lista.querySelectorAll('.cx')];
    const escuro = div(moldura, { inset: 0, background: '#000', opacity: 0, pointerEvents: 'none' });
    div(moldura, { inset: 0, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.13) 0 2px, transparent 2px 4px)', pointerEvents: 'none' });
    const camada = div(moldura, { inset: 0 }); // grafismos do painel
    return { box, moldura, tab, luz, lamp, relogio, caixas, escuro, camada, folha, telaSeven };
  }
  const A = painel(310, 'FAZ TUDO SOZINHO');
  const B = painel(1044, 'TEM A SEVEN');
  const UC = div(ui, { left: '140px', top: '310px', width: '1000px', height: '720px', transformOrigin: '0 0', transform: 'scale(0.8)' }); // telas do 2º negócio sobre o painel de cima
  const UB = div(ui, { left: '140px', top: '1044px', width: '1000px', height: '720px', transformOrigin: '0 0', transform: 'scale(0.8)' }); // telas do 1º negócio sobre o painel de baixo

  // ---------------- faixa de legenda ----------------
  const faixa = div(ui, { left: '40px', top: '875px', width: '1000px', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' });
  const legendas = TM.L.map(([t0, txt], i) => {
    const e = div(faixa, { left: 0, top: 0, width: '1000px', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 30px', font: "700 58px/1.12 'Instrument Sans'", color: '#fff', letterSpacing: '0.01em' },
      '<div>' + txt.replace(/\*(.+?)\*/g, `<span style="color:#fff;background:${VS};padding:0 10px;border-radius:12px">$1</span>`) + '</div>');
    return { e, t0, t1: i + 1 < TM.L.length ? TM.L[i + 1][0] : T.s14 };
  });

  // ---------------- grafismos do painel A ----------------
  const card = (p, css, html) => div(p, Object.assign({ borderRadius: '24px', background: CR, color: VP, boxShadow: '0 20px 50px rgba(0,0,0,0.35)', transformOrigin: '50% 50%' }, css), html);
  // mensagens pipocando
  const bolhasA = [0, 1, 2].map((i) => card(A.camada, { left: (560 + i * 26) + 'px', top: (64 + i * 58) + 'px', padding: '14px 22px', borderRadius: '18px', font: "700 24px/1 'Instrument Sans'", display: 'flex', alignItems: 'center', gap: '12px', whiteSpace: 'nowrap' },
    `<span style="width:16px;height:16px;border-radius:50%;background:${ZAP}"></span>${['Nova mensagem', 'Pedido #2381', 'Cliente aguardando'][i]}`));
  // nova publicação
  const post = card(UB, { left: '190px', top: '110px', width: '620px', height: '500px', padding: '26px' },
    `<div style="font:700 28px/1 'Instrument Sans';letter-spacing:.06em;margin-bottom:22px">NOVA PUBLICAÇÃO</div>
     <div style="display:flex;gap:26px"><div style="width:250px;height:250px;border:5px dashed #9BB8AC;border-radius:18px;display:flex;align-items:center;justify-content:center;font:700 140px/1 'Instrument Sans';color:#9BB8AC">?</div>
     <div style="flex:1;display:flex;flex-direction:column;gap:18px;padding-top:6px">${['Legenda', 'Público', 'Orçamento'].map((n) => `<div><div style="font:600 20px/1 'Instrument Sans';opacity:.6;margin-bottom:8px">${n}</div><div style="height:44px;border-radius:10px;background:#E2DCCB"></div></div>`).join('')}</div></div>
     <div class="anun" style="margin-top:26px;display:flex;align-items:center;gap:18px"><span style="font:700 24px/1 'Instrument Sans'">Criar anúncio</span><div style="flex:1;height:18px;border-radius:9px;background:#E2DCCB;overflow:hidden"><div class="barra" style="width:0;height:100%;background:${ALERTA}"></div></div><span class="pct" style="font:700 22px/1 'Instrument Sans';color:${ALERTA}">0%</span></div>`);
  const postBarra = post.querySelector('.barra'), postPct = post.querySelector('.pct'), postAnun = post.querySelector('.anun');
  const carimbo = div(UB, { left: '170px', top: '300px', padding: '18px 34px', borderRadius: '16px', border: `8px solid ${ALERTA}`, color: ALERTA, font: "700 58px/1 'Instrument Sans'", letterSpacing: '0.04em', background: 'rgba(243,239,227,0.9)', whiteSpace: 'nowrap' }, 'MARKETING: PENDENTE');
  // calendário + whatsapp esvaziando
  const cal = card(UB, { left: '90px', top: '150px', width: '250px', height: '270px', overflow: 'hidden', padding: 0 },
    `<div style="height:70px;background:${ALERTA};color:#fff;font:700 30px/70px 'Instrument Sans';text-align:center;letter-spacing:.1em" class="mes">SEMANA 1</div><div class="dia" style="font:700 150px/200px 'Instrument Sans';text-align:center;color:${VP}">1</div>`);
  const calDia = cal.querySelector('.dia'), calMes = cal.querySelector('.mes');
  const zapA = card(UB, { left: '420px', top: '90px', width: '520px', height: '560px', padding: 0, overflow: 'hidden', background: '#fff' });
  div(zapA, { left: 0, top: 0, right: 0, height: '86px', background: '#075E54', color: '#fff', font: "700 32px/86px 'Instrument Sans'", padding: '0 28px' }, 'WhatsApp');
  const NOMES = ['Juliana', 'Carlos', 'Fernanda', 'Rafael', 'Beatriz', 'Marcos'];
  const chatsA = NOMES.map((n, i) => div(zapA, { left: '0', top: (96 + i * 76) + 'px', width: '520px', height: '72px', display: 'flex', alignItems: 'center', gap: '18px', padding: '0 24px', borderBottom: '2px solid #eee' },
    `<span style="width:52px;height:52px;border-radius:50%;background:#CFD8D4"></span><span style="flex:1;font:700 26px/1.2 'Instrument Sans';color:#222">${n}<br><span style="font:500 20px/1 'Instrument Sans';color:#888">Oi, queria um orçamento</span></span><span style="width:30px;height:30px;border-radius:50%;background:${ZAP};color:#fff;font:700 18px/30px sans-serif;text-align:center">1</span>`));
  const vazioA = div(zapA, { left: 0, top: '230px', width: '520px', textAlign: 'center', color: '#999' },
    `<svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#bbb" stroke-width="1.6"><path d="M4 5h16v11H8l-4 4z"/></svg><div style="font:700 30px/1.3 'Instrument Sans';margin-top:10px">Nenhuma mensagem nova</div>`);
  // gráfico caindo + selos
  const grafA = card(UB, { left: '90px', top: '90px', width: '600px', height: '400px', padding: '24px 30px' },
    `<div style="font:700 26px/1 'Instrument Sans';letter-spacing:.06em">CONTATOS POR SEMANA</div>` +
    [92, 80, 64, 50, 34, 22, 12].map((h, i) => `<div class="gb" style="position:absolute;bottom:40px;left:${40 + i * 76}px;width:52px;height:${h * 2.8}px;border-radius:10px 10px 4px 4px;background:${i < 2 ? VS : ALERTA};transform-origin:50% 100%"></div>`).join(''));
  const grafABarras = [...grafA.querySelectorAll('.gb')];
  const selosA = ['sem previsibilidade', 'sem recorrência', 'movimento caindo'].map((s, i) => div(UB, { left: '470px', top: (150 + i * 120) + 'px', padding: '14px 22px', borderRadius: '14px', border: `5px solid ${ALERTA}`, background: 'rgba(243,239,227,0.95)', color: ALERTA, font: "700 27px/1 'Instrument Sans'", whiteSpace: 'nowrap' }, s.toUpperCase()));

  // ---------------- grafismos do painel B ----------------
  const desafios = card(UB, { left: '300px', top: '90px', width: '640px', height: '430px', padding: '26px 34px' },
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
  const benCard = card(UB, { left: '300px', top: '40px', width: '660px', height: '640px', padding: '24px 26px', background: 'rgba(243,239,227,0.97)' },
    `<div style="font:700 26px/1 'Instrument Sans';letter-spacing:.08em;margin-bottom:16px;color:${VS}">PACOTE DE TRÁFEGO PAGO</div>`);
  const benLinhas = BEN.map(([t, s, ic], i) => div(benCard, { left: '22px', top: (66 + i * 140) + 'px', width: '616px', height: '124px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '22px', padding: '0 22px', transformOrigin: '0 50%' },
    `<span class="ic" style="flex:none;width:76px;height:76px;border-radius:20px;display:flex;align-items:center;justify-content:center"><svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></span>
     <span style="flex:1"><b style="display:block;font:700 36px/1.1 'Instrument Sans'">${t}</b><span class="sb" style="font:500 23px/1.25 'Instrument Sans'">${s}</span></span>
     <span class="ok" style="flex:none;width:44px;height:44px;border-radius:50%;background:${VS};color:#fff;display:flex;align-items:center;justify-content:center;font:700 26px/1 sans-serif">✓</span>`));
  const CHIPS = [['Ideias', 'ideias'], ['Copys', 'copys'], ['Roteiros', 'roteiros'], ['Quem grava*', 'profissional']];
  const chips = CHIPS.map(([n, k], i) => div(UB, { left: '40px', top: (250 + i * 58) + 'px', padding: '10px 18px', borderRadius: '999px', background: VS, color: '#fff', font: "700 24px/1 'Instrument Sans'", whiteSpace: 'nowrap' }, '✓ ' + n));
  const notaChip = div(UB, { left: '40px', top: '488px', width: '250px', font: "500 18px/1.3 'Instrument Sans'", color: VC }, '*se não tivermos alguém da equipe disponível no dia');
  // whatsapp enchendo + gráfico estável
  const zapB = card(UB, { left: '420px', top: '60px', width: '520px', height: '600px', padding: 0, overflow: 'hidden', background: '#fff' });
  div(zapB, { left: 0, top: 0, right: 0, height: '86px', background: '#075E54', color: '#fff', font: "700 32px/86px 'Instrument Sans'", padding: '0 28px' }, 'WhatsApp');
  const NOMESB = ['Novo contato', 'Patrícia', 'Loja Vitória', 'André', 'Camila', 'Novo contato', 'Roberto'];
  const chatsB = NOMESB.map((n, i) => div(zapB, { left: '0', top: (96 + i * 72) + 'px', width: '520px', height: '68px', display: 'flex', alignItems: 'center', gap: '18px', padding: '0 24px', borderBottom: '2px solid #eee' },
    `<span style="width:48px;height:48px;border-radius:50%;background:${VC}"></span><span style="flex:1;font:700 25px/1.2 'Instrument Sans';color:#222">${n}<br><span style="font:500 19px/1 'Instrument Sans';color:#888">Vi o anúncio, quero saber mais</span></span><span style="width:30px;height:30px;border-radius:50%;background:${ZAP};color:#fff;font:700 18px/30px sans-serif;text-align:center">1</span>`));
  const grafB = card(UB, { left: '50px', top: '120px', width: '330px', height: '300px', padding: '20px 22px' },
    `<div style="font:700 22px/1.1 'Instrument Sans';letter-spacing:.05em">CONTATOS<br>POR MÊS</div>` +
    [40, 50, 58, 66, 74].map((h, i) => `<div class="gb" style="position:absolute;bottom:30px;left:${26 + i * 58}px;width:40px;height:${h * 2.4}px;border-radius:8px 8px 3px 3px;background:${VS};transform-origin:50% 100%"></div>`).join(''));
  const grafBBarras = [...grafB.querySelectorAll('.gb')];
  const seloB = div(B.camada, { left: '60px', top: '470px', padding: '16px 26px', borderRadius: '999px', background: DEST, color: VP, font: "700 34px/1 'Instrument Sans'", display: 'flex', alignItems: 'center', gap: '12px', whiteSpace: 'nowrap' },
    `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${VP}" stroke-width="3" stroke-linecap="round"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg>CRESCENDO`);

  // ---------------- final ----------------
  const fim = div(ui, { inset: 0, background: `radial-gradient(90% 60% at 50% 40%, #242927 0%, #141716 75%)`, overflow: 'hidden' });
  div(fim, { left: '-200px', top: '1600px', width: '1600px', height: '90px', background: VC, opacity: 0.12, transform: 'rotate(-29.5deg)' });
  const fLogo = div(fim, { left: '330px', top: '320px', width: '420px' }, `<img src="assets/seven-horizontal-branco.svg" style="width:420px;display:block">`);
  const fTit = div(fim, { left: 0, top: '450px', width: '1080px', textAlign: 'center', font: "700 70px/1.08 'Instrument Sans'", color: CR, letterSpacing: '-0.01em' }, 'Pacote completo de<br>tráfego pago');
  const fBen = div(fim, { left: '90px', top: '610px', width: '900px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px' },
    BEN.map(([t, , ic]) => `<div class="fb" style="display:flex;align-items:center;gap:18px;padding:24px 22px;border-radius:24px;background:rgba(255,255,255,0.06);border:3px solid rgba(255,255,255,0.12)"><span style="flex:none;width:64px;height:64px;border-radius:18px;background:${VC};color:${VP};display:flex;align-items:center;justify-content:center"><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></span><b style="font:700 34px/1.1 'Instrument Sans';color:${CR}">${t}</b></div>`).join(''));
  const fBens = [...fBen.querySelectorAll('.fb')];
  const fPreco = div(fim, { left: 0, top: '930px', width: '1080px', textAlign: 'center', color: CR },
    `<div style="font:600 46px/1 'Instrument Sans';color:${DEST}">por apenas</div><div style="font:700 230px/1 'Instrument Sans';letter-spacing:-0.04em;margin-top:6px">R$ 750<span style="font:700 70px/1 'Instrument Sans';letter-spacing:0;color:${DEST}">/mês</span></div>`);
  const fReaj = div(fim, { left: 0, top: '1225px', width: '1080px', display: 'flex', justifyContent: 'center' },
    `<div style="padding:18px 34px;border-radius:999px;background:${VS};color:#fff;font:700 40px/1 'Instrument Sans'">reajuste só após o 1º trimestre</div>`);
  const fCta = div(fim, { left: 0, top: '1335px', width: '1080px', display: 'flex', justifyContent: 'center' },
    `<div style="display:flex;align-items:center;gap:22px;padding:30px 60px;border-radius:999px;background:${ZAP};color:#fff;font:700 58px/1 'Instrument Sans';box-shadow:0 18px 40px rgba(0,0,0,0.3)"><svg width="62" height="62" viewBox="0 0 32 32" fill="#fff"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.8 2 6.8L3.3 29l6.6-1.7c1.9 1 4 1.6 6.1 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3z"/></svg>CHAMA NO WHATSAPP</div>`);
  const fNota = div(fim, { left: 0, top: '1490px', width: '1080px', textAlign: 'center', font: "500 30px/1.3 'Instrument Sans'", color: '#9AA59F', opacity: 0.9 }, '+ verba de anúncios (paga direto na plataforma)');

  // ---------------- animação ----------------
  const fmtHora = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
  // ---------------- personagens articulados ----------------
  const NS = 'http://www.w3.org/2000/svg', RAD = Math.PI / 180, PISO = 578;
  const DESK = 400, SHELF = 185, COUNTER = 690, DOOR_X = 914, VIS_X = 806, VEL = 560;
  const sv = (p, tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); p.appendChild(e); return e; };
  const cl = (v) => Math.max(0, Math.min(1, v));
  function figura(g, cor) {
    const grp = sv(g, 'g', {});
    const ct = sv(grp, 'path', { fill: 'none', stroke: '#050B08', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const cf = sv(grp, 'path', { fill: 'none', stroke: '#050B08', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const tras = sv(grp, 'path', { fill: 'none', stroke: cor, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.7 });
    const frente = sv(grp, 'path', { fill: 'none', stroke: cor, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const cab = sv(grp, 'circle', { r: 30, fill: cor, stroke: '#050B08', 'stroke-width': 3.5 });
    const o1 = sv(grp, 'circle', { r: 3.8, fill: VP }), o2 = sv(grp, 'circle', { r: 3.8, fill: VP });
    const boca = sv(grp, 'path', { fill: 'none', stroke: VP, 'stroke-width': 3.5, 'stroke-linecap': 'round' });
    // objetos
    const caixa = sv(grp, 'g', {}); sv(caixa, 'rect', { x: -28, y: -24, width: 56, height: 46, rx: 4, fill: '#D8B57C' }); sv(caixa, 'rect', { x: -5, y: -24, width: 10, height: 46, fill: '#B48F55' });
    const cel = sv(grp, 'rect', { x: -9, y: -16, width: 18, height: 32, rx: 4, fill: '#0B1712', stroke: VC, 'stroke-width': 3 });
    const papel = sv(grp, 'g', {}); sv(papel, 'rect', { x: -22, y: -30, width: 44, height: 56, rx: 3, fill: '#fff' }); const tp = sv(papel, 'text', { x: 0, y: 6, 'text-anchor': 'middle', 'font-family': 'Instrument Sans', 'font-weight': 700, 'font-size': 20, fill: ALERTA }); tp.textContent = 'R$';
    const cam = sv(grp, 'g', {}); sv(cam, 'rect', { x: -26, y: -18, width: 52, height: 36, rx: 6, fill: '#0B1712', stroke: VC, 'stroke-width': 3 }); sv(cam, 'circle', { cx: 18, cy: 0, r: 10, fill: '#3F5F53', stroke: VC, 'stroke-width': 3 });
    const pens = sv(grp, 'g', {});
    [[0, 0, 7], [16, -22, 10]].forEach(([x, y, r]) => sv(pens, 'circle', { cx: x, cy: y, r, fill: CR }));
    sv(pens, 'circle', { cx: 44, cy: -62, r: 30, fill: CR });
    const tq = sv(pens, 'text', { x: 44, y: -50, 'text-anchor': 'middle', 'font-family': 'Instrument Sans', 'font-weight': 700, 'font-size': 38, fill: ALERTA }); tq.textContent = '?';
    const P2 = (a, b) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`;
    return function draw(p) {
      if (!p) { grp.style.display = 'none'; return; }
      grp.style.display = ''; grp.setAttribute('opacity', (p.op == null ? 1 : p.op).toFixed(2));
      const f = p.face, L1 = 52, L2 = 50, T1 = 62, T2 = 60, TOR = 112;
      const perna = (a) => { const k = [f * Math.sin(a[0] * RAD) * T1, Math.cos(a[0] * RAD) * T1]; const b = (a[0] - a[1]) * RAD; return [k, [k[0] + f * Math.sin(b) * T2, k[1] + Math.cos(b) * T2]]; };
      const pf = perna(p.lF), pb = perna(p.lB);
      const hy = -Math.max(pf[1][1], pb[1][1]);
      const add = (a, b) => [a[0] + b[0], a[1] + b[1] + hy];
      const hip = [0, hy], l = p.lean * RAD;
      const neck = [f * Math.sin(l) * TOR, hy - Math.cos(l) * TOR];
      const sh = [neck[0] - f * Math.sin(l) * 16, neck[1] + Math.cos(l) * 16];
      const braco = (a) => { const a0 = a[0] * RAD + l; const e = [sh[0] + f * Math.sin(a0) * L1, sh[1] + Math.cos(a0) * L1]; const b = a0 + a[1] * RAD; return [e, [e[0] + f * Math.sin(b) * L2, e[1] + Math.cos(b) * L2]]; };
      const bf = braco(p.aF), bb = braco(p.aB);
      const ht = l + p.tilt * RAD; const hc = [neck[0] + f * Math.sin(ht) * 34, neck[1] - Math.cos(ht) * 34];
      const dT = `M${P2(sh)} L${P2(bb[0])} L${P2(bb[1])} M${P2(hip)} L${P2(add([0, 0], pb[0]))} L${P2(add([0, 0], pb[1]))}`;
      tras.setAttribute('d', dT); ct.setAttribute('d', dT);
      const dF = `M${P2(hip)} L${P2(neck)} M${P2(sh)} L${P2(bf[0])} L${P2(bf[1])} M${P2(hip)} L${P2(add([0, 0], pf[0]))} L${P2(add([0, 0], pf[1]))}`;
      frente.setAttribute('d', dF); cf.setAttribute('d', dF);
      cab.setAttribute('cx', hc[0]); cab.setAttribute('cy', hc[1]);
      const ey = hc[1] - 3 + p.tilt * 0.15;
      o1.setAttribute('cx', hc[0] + f * 3); o1.setAttribute('cy', ey); o2.setAttribute('cx', hc[0] + f * 17); o2.setAttribute('cy', ey);
      const my = hc[1] + 12 + p.tilt * 0.12, mx0 = hc[0] + f * 2, mx1 = hc[0] + f * 19;
      const curva = { feliz: 8, ok: 3, triste: -6, preoc: -3 }[p.mood] ?? 3;
      boca.setAttribute('d', p.fala ? `M${mx0} ${my} Q${(mx0 + mx1) / 2} ${my + 10} ${mx1} ${my} Z` : `M${mx0} ${my} Q${(mx0 + mx1) / 2} ${my + curva} ${mx1} ${my}`);
      boca.setAttribute('fill', p.fala ? VP : 'none');
      const wr = bf[1], wb = bb[1];
      const em = (g, x, y, r) => { g.setAttribute('visibility', 'visible'); g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r || 0})`); };
      [caixa, cel, papel, cam].forEach((g) => g.setAttribute('visibility', 'hidden'));
      if (p.hold === 'caixa') em(caixa, (wr[0] + wb[0]) / 2 + f * 14, (wr[1] + wb[1]) / 2 - 16);
      if (p.hold === 'cel') em(cel, wr[0] + f * 4, wr[1] - 12, f * 10);
      if (p.hold === 'papel') em(papel, wr[0] + f * 8, wr[1] - 20, f * 8);
      if (p.hold === 'cam') em(cam, sh[0] + f * 30, sh[1] - 18, f > 0 ? 0 : 180);
      if (p.pensa) { pens.setAttribute('visibility', 'visible'); pens.setAttribute('transform', `translate(${(hc[0] + f * 30).toFixed(1)} ${(hc[1] - 40).toFixed(1)}) scale(${p.pensa.toFixed(3)})`); }
      else pens.setAttribute('visibility', 'hidden');
      grp.setAttribute('transform', `translate(${p.x.toFixed(1)} ${PISO})`);
    };
  }
  const POSE = (x, f) => ({ x, face: f, lean: 0, tilt: 0, aF: [8, 6], aB: [-6, 6], lF: [4, 4], lB: [-4, 4], mood: 'ok', hold: null, fala: false, pensa: 0 });
  function anda(p, ph, carrega) {
    p.lF = [24 * Math.sin(ph), 8 + 30 * cl(Math.cos(ph))]; p.lB = [-24 * Math.sin(ph), 8 + 30 * cl(-Math.cos(ph))];
    if (carrega) { p.aF = [62, 28]; p.aB = [58, 32]; p.hold = 'caixa'; } else { p.aF = [-22 * Math.sin(ph), 18]; p.aB = [22 * Math.sin(ph), 18]; }
    p.lean = 6;
  }
  const FACE = { reach: -1 };
  function acao(p, k, u, t) {
    const s1 = Math.sin(t * 2.2);
    p.tilt = 2 * s1;
    switch (k) {
      case 'type': p.aF = [72 + 4 * Math.sin(t * 19), 34]; p.aB = [66 + 4 * Math.sin(t * 16 + 1), 38]; p.lean = 5; p.tilt = 6; break;
      case 'idle': p.aF = [10, 8]; p.aB = [-8, 8]; break;
      case 'talk': p.aF = [55 + 22 * Math.sin(u * 5), 45]; p.aB = [6, 10]; p.fala = Math.sin(u * 13) > 0; break;
      case 'happyTalk': p.aF = [60 + 25 * Math.sin(u * 4.5), 40]; p.aB = [10, 10]; p.mood = 'feliz'; p.fala = Math.sin(u * 11) > 0.2; break;
      case 'paper': p.aF = [78, 62]; p.aB = [150, 125]; p.hold = 'papel'; p.mood = 'preoc'; p.tilt = 8; break;
      case 'reach': { const r = cl(u / 0.35); p.aF = [S.mix(10, 158, r), S.mix(8, 6, r)]; p.aB = [S.mix(-6, 120, r), 30]; p.tilt = -18 * r; if (u > 0.3) { p.hold = 'caixa'; p.aF = [158, 4]; p.aB = [150, 10]; } break; }
      case 'carry': p.aF = [62, 28]; p.aB = [58, 32]; p.hold = 'caixa'; break;
      case 'phone': p.aF = [70, 75 + 6 * Math.sin(u * 14)]; p.aB = [64, 80]; p.hold = 'cel'; p.tilt = 16; break;
      case 'phoneEar': p.aF = [28, 150]; p.aB = [50 + 25 * Math.sin(u * 4), 50]; p.hold = 'cel'; p.fala = Math.sin(u * 12) > 0; p.mood = 'preoc'; p.x += 18 * Math.sin(u * 1.6); p.face = Math.cos(u * 1.6) >= 0 ? p.face : -p.face; break;
      case 'scratch': p.aF = [152, 128 + 12 * Math.sin(u * 14)]; p.aB = [4, 8]; p.mood = 'preoc'; p.tilt = -6; p.pensa = S.ease ? cl(u / 0.4) : cl(u / 0.4); break;
      case 'hands': p.aF = [158, 132]; p.aB = [150, 130]; p.mood = 'triste'; p.pensa = 1; p.tilt = 4 + 4 * Math.sin(u * 3); break;
      case 'slump': p.aF = [2, 4]; p.aB = [-2, 4]; p.lean = 14; p.tilt = 26 + 3 * s1; p.mood = 'triste'; break;
      case 'phoneLook': p.aF = [52, 70]; p.aB = [-2, 6]; p.hold = 'cel'; p.tilt = 22; p.mood = u > 1.6 ? 'triste' : 'ok'; break;
      case 'slumpPhone': p.aF = [10, 40]; p.aB = [-2, 4]; p.hold = 'cel'; p.lean = 14; p.tilt = 28 + 3 * s1; p.mood = 'triste'; break;
      case 'wave': p.aF = [165 + 14 * Math.sin(u * 11), 22]; p.aB = [6, 10]; p.mood = 'feliz'; p.fala = true; break;
      case 'thumbs': p.aF = [S.mix(40, 120, cl(u / 0.25)), 95]; p.aB = [6, 10]; p.mood = 'feliz'; p.tilt = -4; break;
      case 'callSeven': p.aF = [58 + 16 * Math.sin(u * 4), 52]; p.aB = [8, 10]; p.mood = 'feliz'; p.fala = Math.sin(u * 10) > 0.3; p.tilt = 2 + 5 * Math.sin(u * 3); break;
    }
    return p;
  }
  function donoPose(beats, t) {
    let i = 0; while (i + 1 < beats.length && t >= beats[i + 1].t) i++;
    const b = beats[i], x0 = i > 0 ? beats[i - 1].at : b.at, d = Math.abs(b.at - x0), dur = d / VEL, lt = t - b.t;
    if (lt < dur) { const u = lt / dur, p = POSE(x0 + (b.at - x0) * u, b.at > x0 ? 1 : -1); anda(p, (d * u) / 34, b.carry); return p; }
    const p = POSE(b.at, b.face || FACE[b.act] || 1); acao(p, b.act, lt - dur, t);
    if (b.carry && lt - dur < 0.25) { p.hold = 'caixa'; p.aF = [62, 28]; p.aB = [58, 32]; }
    return p;
  }
  function visitaPose(vis, t) {
    for (const v of vis) {
      const ent = v.ent || 0.8, te = v.t, ts = te + ent, tx = v.sai, tf = tx + 0.8;
      if (t < te || t >= tf) continue;
      let p;
      if (t < ts) { const u = (t - te) / ent; p = POSE(S.mix(DOOR_X, VIS_X, u), -1); anda(p, (t - te) * 11, false); }
      else if (t < tx) { p = POSE(VIS_X, -1); p.aF = [12 + 6 * Math.sin(t * 3), 8]; p.mood = 'feliz'; p.fala = v.fala && Math.sin(t * 12) > 0.4; p.tilt = 3 * Math.sin(t * 2); }
      else { const u = (t - tx) / 0.8; p = POSE(S.mix(VIS_X, DOOR_X, u), 1); anda(p, (t - tx) * 11, false); }
      if (v.kind === 'video') { p.hold = 'cam'; p.aF = [118, 100]; }
      if (v.kind === 'cliente' && t >= ts && t < tx && v.compra) { p.hold = 'caixa'; p.aF = [55, 30]; p.aB = [50, 34]; }
      p.op = cl(Math.min((t - te) / 0.2, (tf - t) / 0.2));
      const porta = cl(Math.min((t - te + 0.25) / 0.25, (tf + 0.2 - t) / 0.25));
      return { p, porta };
    }
    return { p: null, porta: 0 };
  }
  function rig(P) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', 1000); svg.setAttribute('height', 720); svg.setAttribute('viewBox', '0 0 1000 720');
    Object.assign(svg.style, { position: 'absolute', left: 0, top: 0, overflow: 'visible' });
    P.moldura.insertBefore(svg, P.escuro);
    const desenhaVis = figura(svg, VC), desenhaDono = figura(svg, CR);
    return { draw(t, beats, vis, Pn) {
      const v = visitaPose(vis, t); desenhaVis(v.p);
      Pn.folha.style.transform = `scaleX(${(1 - 0.86 * v.porta).toFixed(3)})`;
      desenhaDono(donoPose(beats, t));
    } };
  }
  const rigA = rig(A), rigB = rig(B);
  // roteiro de ações (mesmo começo nos dois negócios)
  const INTRO = [
    { t: 0, at: DESK, act: 'type' },
    { t: K.clientes, at: COUNTER, act: 'talk' },
    { t: K.contas, at: DESK, act: 'paper' },
    { t: K.produtos, at: SHELF, act: 'reach' },
    { t: K.divulgar, at: DESK, act: 'phone', carry: true },
  ];
  const BEATS_A = INTRO.concat([
    { t: T.s2, at: SHELF, act: 'reach' },
    { t: T.s2 + 1.05, at: COUNTER, act: 'idle', carry: true },
    { t: K.atende - 0.25, at: COUNTER, act: 'talk' },
    { t: K.responde + 0.1, at: COUNTER, act: 'phone' },
    { t: K.organiza - 0.3, at: SHELF, act: 'reach' },
    { t: K.resolve, at: DESK, act: 'phoneEar', carry: true },
    { t: T.s3, at: DESK, act: 'type' },
    { t: K.naoSabe, at: DESK, act: 'scratch' },
    { t: K.comecar, at: DESK, act: 'hands' },
    { t: T.s4, at: DESK, act: 'slump' },
    { t: T.s5, at: SHELF, act: 'reach' },
    { t: T.s5 + 0.85, at: COUNTER, act: 'carry', carry: true },
    { t: T.s5 + 1.95, at: SHELF, act: 'reach' },
    { t: K.vazio - 2.0, at: DESK, act: 'phoneLook', carry: true },
    { t: K.vazio + 0.3, at: DESK, act: 'slumpPhone' },
  ]);
  const VIS_INTRO = [{ t: K.clientes - 0.35, sai: K.contas, kind: 'cliente', fala: true }];
  const VIS_A = VIS_INTRO.concat([{ t: K.atende - 0.6, sai: K.organiza - 0.3, kind: 'cliente', fala: true }]);
  const TB = [T.s8, T.s9, T.s10, T.s11];
  const BEATS_B = INTRO.concat([
    { t: T.s2, at: DESK, act: 'type' },
    { t: T.s7, at: SHELF, act: 'reach' },
    { t: T.s7 + 1.0, at: COUNTER, act: 'talk', carry: true },
    { t: K.temSeven - 1.1, at: DESK, act: 'type' },
    { t: K.temSeven + 0.1, at: DESK, act: 'wave' },
    { t: K.temSeven + 1.2, at: DESK, act: 'callSeven' },
  ]);
  TB.forEach((tb) => { BEATS_B.push({ t: tb + 0.25, at: DESK, act: 'thumbs' }, { t: tb + 1.1, at: DESK, act: 'callSeven' }); });
  BEATS_B.push({ t: K.seNao + 0.4, at: COUNTER, act: 'wave' }, { t: K.seNao + 1.6, at: COUNTER, act: 'talk' }, { t: T.s12 - 0.1, at: COUNTER, act: 'happyTalk' });
  BEATS_B.sort((a, b) => a.t - b.t);
  const VIS_B = VIS_INTRO.concat([
    { t: T.s7 + 1.2, sai: K.temSeven - 1.4, kind: 'cliente', fala: true, compra: true },
    { t: K.seNao + 0.2, sai: T.s12 - 0.6, kind: 'video' },
  ]);
  for (let tv = T.s12 + 0.3; tv < T.s14 - 1.5; tv += 2.45) VIS_B.push({ t: tv, sai: tv + 1.55, kind: 'cliente', fala: true, compra: true });
  window.__timelines = window.__timelines || {};
  S.play(function render(t) {
    // ---- foco dos painéis
    const focoA = t < T.s7 ? 1 : (t < T.s13 ? 0.35 : 1);
    const focoB = t < T.s2 ? 1 : (t < T.s7 ? 0.35 : 1);
    const suave = (v, a) => S.mix(a === 1 ? 0.35 : 1, v, 1);
    const sobe = (t >= T.s7 && t < T.s13) ? 1 : 0; // 2º negócio fica em cima nos exemplos
    const troca = (c) => Math.max(0, 1 - Math.abs(t - c) / 0.25); // esmaece 0,25 s antes e depois da troca
    const dip = 1 - Math.max(troca(T.s7), troca(T.s13));
    const desl = (t >= T.s7 - 0.25 && t < T.s7 + 0.25) ? (t < T.s7 ? 0 : 40 * (1 - (t - T.s7) / 0.25)) : 0;
    A.box.style.opacity = ((1 - sobe) * dip).toFixed(3); B.box.style.opacity = dip.toFixed(3);
    const br = (f) => (f >= 1 ? 'none' : `brightness(${S.mix(0.42, 1, (f - 0.35) / 0.65).toFixed(3)})`);
    A.box.style.filter = br(focoA); B.box.style.filter = br(sobe ? 1 : focoB);
    vis(A.box, t < T.s14); vis(B.box, t < T.s14); vis(faixa, t < T.s14);
    // entrada dos painéis
    const ent = seg(t, 0, 0.8);
    A.box.style.transform = `translateY(${((1 - ent) * -80).toFixed(1)}px) scale(0.8)`; B.box.style.transform = `translateY(${((1 - ent) * 80 - 734 * sobe + desl).toFixed(1)}px) scale(0.8)`;

    // ---- relógios
    const horaA = t < T.s5 ? 8 * 60 + t * 9 : (t < T.s6 ? 8 * 60 + T.s5 * 9 + (t - T.s5) * 900 : 8 * 60 + T.s5 * 9 + (T.s6 - T.s5) * 900);
    A.relogio.textContent = fmtHora(horaA); B.relogio.textContent = fmtHora(8 * 60 + t * 9);

    // ---- tarefas: no 2º bloco as 4 primeiras se marcam; marketing fica vazio (A) ou marca com a Seven (B)
    const marca = (P, i, quando) => { const on = t >= quando; P.caixas[i].style.background = on ? VC : 'transparent'; P.caixas[i].textContent = on ? '✓' : ''; };
    [0, 1, 2, 3].forEach((i) => { marca(A, i, K.msgs + i * 0.45); marca(B, i, K.msgs + i * 0.45); });
    A.caixas[4].style.borderColor = t >= T.s3 ? ALERTA : VC;
    marca(B, 4, K.temSeven + 0.4);

    // ---- bonecos
    // ---- personagens
    rigA.draw(t, BEATS_A, VIS_A, A); rigB.draw(t, BEATS_B, VIS_B, B);
    B.telaSeven.style.opacity = seg(t, K.temSeven, 0.6).toFixed(2);
    // ---- luzes
    const apaga = seg(t, K.carimbo, 0.6, 'power2.out') * (1 - seg(t, T.s5, 0.5)) * 0.55 + seg(t, K.vazio, 0.8, 'power2.out') * 0.35;
    A.escuro.style.opacity = apaga.toFixed(3);
    const cinza = seg(t, T.s13, 0.8, 'power2.out');
    A.moldura.style.filter = cinza > 0 ? `grayscale(${cinza.toFixed(2)})` : 'none';
    const verde = seg(t, K.temSeven, 0.8, 'power2.out');
    B.luz.style.background = `radial-gradient(60% 80% at 50% 0%, rgba(${Math.round(S.mix(255, 111, verde))},${Math.round(S.mix(222, 214, verde))},${Math.round(S.mix(150, 160, verde))},${(0.62 + 0.05 * verde).toFixed(2)}) 0%, rgba(111,214,160,0) 70%)`;
    B.lamp.style.background = verde > 0.5 ? DEST : CR;
    B.moldura.style.borderColor = DEST;
    B.moldura.style.boxShadow = `0 0 0 2px rgba(111,214,160,0.25), 0 0 ${(34 + 40 * verde).toFixed(0)}px rgba(111,214,160,${(0.45 + 0.25 * verde).toFixed(2)})`;
    B.tab.style.background = verde > 0.5 ? DEST : '#07100D'; B.tab.style.color = verde > 0.5 ? VP : DEST;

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
      const ok = l.querySelector('.ok'); ok.style.visibility = t >= (TB[i + 1] || T.s12) ? 'inherit' : 'hidden';
    });
    CHIPS.forEach(([, k], i) => pop(chips[i], t, K[k] - 0.05, T.s12));
    { const p = seg(t, K.profissional, 0.5); vis(notaChip, t >= K.profissional && t < T.s12); notaChip.style.opacity = p.toFixed(2); }
    pop(zapB, t, T.s12 - 0.05, T.s13);
    chatsB.forEach((c, i) => { const p = seg(t, T.s12 + 0.3 + i * 0.45, 0.4, 'back.out(1.6)'); c.style.opacity = Math.min(1, p * 2).toFixed(2); c.style.transform = `translateY(${((1 - p) * -40).toFixed(1)}px)`; });
    pop(grafB, t, T.s12 + 0.2, T.s13);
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
