// Seven — "Seus anúncios não estão caros": fala para a câmera no estilo da referência
// (punch-ins, flash branco nos cortes, legenda palavra a palavra com destaque, grafismos e telas creme).
(function () {
  const S = STUDIO;
  const ui = document.getElementById('ui');
  const VS = '#07583F', VP = '#043D2D', VC = '#DCEBE3', CR = '#F3EFE3', ALERTA = '#E0463A', ZAP = '#25D366';
  const FIM = 69.6, FIM_FALA = 66.2;
  const vis = (el, on) => { el.style.visibility = on ? 'visible' : 'hidden'; };
  const seg = (t, a, d, e) => S.seg(t, a, d, e || 'expo.out');
  const div = (p, css, html) => { const e = document.createElement('div'); Object.assign(e.style, { position: 'absolute' }, css || {}); if (html != null) e.innerHTML = html; p.appendChild(e); return e; };
  const L = window.LEGENDAS;
  // instante em que uma palavra é falada (n-ésima ocorrência)
  const tw = (palavra, n) => { let k = 0; for (const g of L) for (const w of g.w) if (w.w.toLowerCase() === palavra.toLowerCase()) { if (k === (n || 0)) return w.t; k++; } throw new Error('palavra ' + palavra); };
  // entra (pop) e sai (encolhe) entre a e b
  const popio = (t, a, b) => { const i = seg(t, a, 0.45, 'back.out(2)'); const o = seg(t, b - 0.25, 0.25, 'power3.in'); return { s: S.mix(0.4, 1, i) * (1 - 0.4 * o), o: Math.min(1, i * 2) * (1 - o), on: t >= a && t < b }; };
  const aplica = (el, p, extra) => { vis(el, p.on); if (!p.on) return; el.style.opacity = p.o.toFixed(3); el.style.transform = `${extra || ''} scale(${p.s.toFixed(4)})`; };

  // ---------------- vídeo: cortes, punch-ins e flash ----------------
  const video = document.querySelector('#tVideo video');
  const CORTES = [0, 7.6333, 11.8, 14.9333, 20.0, 26.4667, 32.5667, 37.9, 45.7333, 54.0333];
  // trocas de enquadramento dentro da mesma tomada (sem flash)
  const ZOOMS = [0, 1.98, 7.6333, 9.54, 11.8, 14.9333, 17.0, 20.0, 24.47, 26.4667, 30.1, 32.5667, 35.0, 37.9, 41.43, 45.7333, 49.3, 51.9, 54.0333, 58.07, 61.59, 63.6];
  const flash = div(ui, { inset: 0, background: '#fff', pointerEvents: 'none' });

  // ---------------- telas cheias em creme ----------------
  const tela = (a, b) => { const e = div(ui, { inset: 0, background: CR, overflow: 'hidden' }); e._a = a; e._b = b; return e; };
  const grafismoCreme = (e) => div(e, { left: '-200px', top: '1500px', width: '1600px', height: '90px', background: VC, transform: 'rotate(-29.5deg)' });

  // D) tabela de comparação -> leilão
  const tTab = tela(20.05, 26.42); grafismoCreme(tTab);
  div(tTab, { left: '90px', top: '300px', font: "600 44px/1.1 'Instrument Sans'", color: VP, opacity: 0.75 }, 'quem só manda preço vira');
  const tabTit = div(tTab, { left: '90px', top: '360px', font: "700 104px/1 'Instrument Sans'", color: VS, letterSpacing: '-0.02em' }, 'comparação');
  const LIN = [['Empresa A', 'R$ 180'], ['Empresa B', 'R$ 165'], ['Você', 'R$ 150']];
  const linhas = LIN.map(([n, v], i) => {
    const l = div(tTab, { left: '90px', top: (560 + i * 150) + 'px', width: '900px', height: '124px', background: i === 2 ? VS : '#fff', borderRadius: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 48px', boxShadow: '0 10px 30px rgba(4,61,45,0.10)' },
      `<span style="font:600 46px/1 'Instrument Sans';color:${i === 2 ? '#fff' : VP}">${n}</span><span class="v" style="position:relative;font:700 56px/1 'Instrument Sans';color:${i === 2 ? '#fff' : VP}">${v}<i style="position:absolute;left:-8px;right:-8px;top:50%;height:7px;background:${ALERTA};border-radius:4px;transform-origin:0 50%;transform:scaleX(0)"></i></span>`);
    l._risco = l.querySelector('i'); return l;
  });
  const leilao = div(tTab, { left: 0, top: '1130px', width: '1080px', textAlign: 'center' },
    `<div style="font:700 190px/0.9 'Instrument Sans';color:${VS};letter-spacing:-0.03em">leilão</div>`);

  // F) celular com WhatsApp bem atendido
  const tZap = tela(32.6, 37.85); grafismoCreme(tZap);
  div(tZap, { left: 0, top: '150px', width: '1080px', textAlign: 'center', font: "600 44px/1.1 'Instrument Sans'", color: VP, opacity: 0.75 }, 'antes de aumentar o orçamento,');
  div(tZap, { left: 0, top: '210px', width: '1080px', textAlign: 'center', font: "700 96px/1 'Instrument Sans'", color: VS, letterSpacing: '-0.02em' }, 'arruma o WhatsApp');
  const cel = div(tZap, { left: '200px', top: '380px', width: '680px', height: '1180px', background: '#111', borderRadius: '80px', padding: '22px', boxShadow: '0 40px 80px rgba(4,61,45,0.25)' });
  const celTela = div(cel, { left: '22px', top: '22px', right: '22px', bottom: '22px', background: '#ECE5DD', borderRadius: '60px', overflow: 'hidden' });
  div(celTela, { left: 0, top: 0, right: 0, height: '150px', background: VP, display: 'flex', alignItems: 'flex-end', padding: '0 36px 26px', gap: '20px' },
    `<div style="width:68px;height:68px;border-radius:50%;background:${VC};display:flex;align-items:center;justify-content:center"><img src="assets/seven-simbolo-verde-claro.svg" style="width:40px;filter:brightness(0.35)"></div><div style="font:600 36px/1.2 'Instrument Sans';color:#fff">Seven<br><span style="font:500 24px/1 'Instrument Sans';opacity:0.8">online</span></div>`);
  const BOL = [
    ['c', 'Oi! Quanto custa 1.000 cartões de visita?', 0],
    ['s', 'Oi, Ana! Tudo bem? Vou te ajudar 😊'.replace(' 😊', ''), 0],
    ['s', 'É pra qual uso? Assim te indico o papel e o acabamento ideais.', 0],
    ['c', 'Pra minha loja nova! Pode fechar então 🙌'.replace(' 🙌', ''), 0],
  ];
  let yb = 190;
  const bolhas = BOL.map(([q, txt]) => {
    const b = div(celTela, { [q === 'c' ? 'left' : 'right']: '26px', top: yb + 'px', maxWidth: '470px', padding: '22px 28px', borderRadius: '26px', background: q === 'c' ? '#fff' : '#D9FDD3', font: "500 32px/1.3 'Instrument Sans'", color: '#111', boxShadow: '0 2px 4px rgba(0,0,0,0.08)', transformOrigin: q === 'c' ? '0 100%' : '100% 100%' }, txt);
    yb += txt.length > 40 ? 170 : 128; return b;
  });
  const fechou = div(celTela, { left: '50%', top: '880px', marginLeft: '-190px', width: '380px', padding: '20px 0', borderRadius: '999px', background: VS, color: '#fff', textAlign: 'center', font: "700 36px/1 'Instrument Sans'" }, 'venda fechada ✓');

  // J) pilares
  const tPil = tela(58.0, 61.5); grafismoCreme(tPil);
  div(tPil, { left: '90px', top: '360px', font: "600 44px/1.1 'Instrument Sans'", color: VP, opacity: 0.75 }, 'os fundamentos do bom resultado');
  const PIL = ['Estrutura', 'processo', 'organização'];
  const pilares = PIL.map((p, i) => div(tPil, { left: '90px', top: (520 + i * 250) + 'px', overflow: 'hidden', padding: '10px 0 20px' },
    `<div style="display:flex;align-items:baseline;gap:30px"><span style="font:700 54px/1 'Instrument Sans';color:${VC};-webkit-text-stroke:2px ${VS}">0${i + 1}</span><span style="font:700 150px/1 'Instrument Sans';color:${VS};letter-spacing:-0.03em">${p[0].toUpperCase() + p.slice(1)}</span></div>`));

  const TELAS = [tTab, tZap, tPil];

  // ---------------- legendas palavra a palavra ----------------
  const leg = div(ui, { left: '60px', top: '1430px', width: '960px', textAlign: 'center' });
  const grupos = L.map((g) => {
    const box = document.createElement('div');
    Object.assign(box.style, { position: 'absolute', left: 0, top: 0, width: '960px', display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '6px 20px' });
    const ws = g.w.map((w) => {
      const s = document.createElement('span');
      s.textContent = w.w;
      Object.assign(s.style, { display: 'inline-block', transformOrigin: '50% 70%' });
      if (w.h) Object.assign(s.style, { font: "700 92px/1.1 'Instrument Sans'", color: '#fff', background: VS, borderRadius: '22px', padding: '2px 22px 10px' });
      else Object.assign(s.style, { font: "700 68px/1.1 'Instrument Sans'", color: '#fff', textShadow: '0 3px 0 rgba(4,61,45,0.85), 0 6px 22px rgba(0,0,0,0.55)' });
      box.appendChild(s); return { el: s, t: w.t, h: w.h };
    });
    leg.appendChild(box); return { box, ws, t0: g.t0, t1: g.t1 };
  });

  // ---------------- grafismos sobre a fala ----------------
  // A) notificação ignorada
  const notif = div(ui, { left: '110px', top: '210px', width: '860px', background: 'rgba(255,255,255,0.97)', borderRadius: '36px', padding: '30px 36px', boxShadow: '0 20px 50px rgba(0,0,0,0.25)', display: 'flex', gap: '26px', alignItems: 'center', transformOrigin: '50% 0' },
    `<div style="flex:none;width:96px;height:96px;border-radius:24px;background:${ZAP};display:flex;align-items:center;justify-content:center"><svg width="60" height="60" viewBox="0 0 32 32" fill="#fff"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.8 2 6.8L3.3 29l6.6-1.7c1.9 1 4 1.6 6.1 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3z"/></svg></div>
     <div style="flex:1"><div style="font:600 28px/1 'Instrument Sans';color:#667">WhatsApp · há 3 h</div><div style="font:700 40px/1.25 'Instrument Sans';color:#111;margin-top:10px">Cliente: Oi! Qual o valor?</div></div>`);
  const semResp = div(ui, { left: '560px', top: '400px', padding: '16px 30px', borderRadius: '16px', border: `6px solid ${ALERTA}`, color: ALERTA, font: "700 44px/1 'Instrument Sans'", letterSpacing: '0.04em', background: 'rgba(255,255,255,0.92)' }, 'SEM RESPOSTA');
  // B) selo 3 erros
  const selo3 = div(ui, { left: '300px', top: '260px', padding: '22px 46px', borderRadius: '20px', border: `8px solid ${ALERTA}`, color: ALERTA, font: "700 96px/1 'Instrument Sans'", letterSpacing: '0.02em', background: 'rgba(255,255,255,0.94)' }, '3 ERROS');
  // C) checklist dos erros
  const ITENS = [['Demorar pra responder', 'responder'], ['Só mandar o preço', 'preço'], ['Não fazer perguntas', 'pergunta']];
  const check = div(ui, { left: '110px', top: '230px', width: '860px', background: 'rgba(255,255,255,0.97)', borderRadius: '36px', padding: '26px 40px', boxShadow: '0 20px 50px rgba(0,0,0,0.22)' });
  const itens = ITENS.map(([txt, w], i) => {
    const r = div(check, { position: 'relative', display: 'flex', alignItems: 'center', gap: '28px', padding: '20px 0', borderTop: i ? '2px solid #eee' : 'none' },
      `<div class="x" style="flex:none;width:72px;height:72px;border-radius:18px;background:${ALERTA};display:flex;align-items:center;justify-content:center"><svg width="40" height="40" viewBox="0 0 40 40" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M10 10L30 30M30 10L10 30"/></svg></div><span style="font:700 48px/1.1 'Instrument Sans';color:#111">${txt}</span>`);
    r._x = r.querySelector('.x'); r._t = tw(w); return r;
  });
  // E) venda fechada
  const venda = div(ui, { left: '290px', top: '300px', padding: '24px 44px', borderRadius: '999px', background: VS, color: '#fff', font: "700 60px/1 'Instrument Sans'", boxShadow: '0 16px 40px rgba(4,61,45,0.35)' }, '✓ venda fechada');
  // G) atendimento = investimento
  const invest = div(ui, { left: '140px', top: '230px', width: '800px', background: 'rgba(255,255,255,0.97)', borderRadius: '36px', padding: '34px 40px', boxShadow: '0 20px 50px rgba(0,0,0,0.22)', display: 'flex', alignItems: 'center', gap: '30px' },
    `<svg width="150" height="110" viewBox="0 0 150 110"><g fill="${VC}"><rect x="0" y="70" width="30" height="40" rx="6"/><rect x="40" y="50" width="30" height="60" rx="6"/><rect x="80" y="30" width="30" height="80" rx="6"/></g><rect x="120" y="5" width="30" height="105" rx="6" fill="${VS}"/></svg>
     <div><div style="font:600 34px/1 'Instrument Sans';color:#667">atendimento não é custo</div><div style="font:700 66px/1.05 'Instrument Sans';color:${VS};margin-top:12px">é investimento</div></div>`);
  // H) vendedor / ferramenta
  const chip = (txt, icone, top) => div(ui, { left: '50%', top: top + 'px', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '20px', padding: '20px 38px 20px 24px', borderRadius: '999px', background: 'rgba(255,255,255,0.97)', boxShadow: '0 14px 36px rgba(0,0,0,0.2)', font: "700 50px/1 'Instrument Sans'", color: VP, whiteSpace: 'nowrap' },
    `<span style="width:76px;height:76px;border-radius:50%;background:${VS};display:flex;align-items:center;justify-content:center">${icone}</span>${txt}`);
  const icPessoa = `<svg width="44" height="44" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="8" r="4.5"/><path d="M3 22c0-5 4-8 9-8s9 3 9 8z"/></svg>`;
  const icEngr = `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>`;
  const chipV = chip('Vendedor', icPessoa, 230), chipF = chip('Ferramenta qualificada', icEngr, 370);
  // I) tirador de pedidos
  const tirador = div(ui, { left: '120px', top: '280px', width: '840px', textAlign: 'center', padding: '24px 0', borderRadius: '20px', border: `8px solid ${ALERTA}`, color: ALERTA, font: "700 76px/1 'Instrument Sans'", background: 'rgba(255,255,255,0.94)' }, 'TIRADOR DE PEDIDOS');
  // K) resultado
  const result = div(ui, { left: '290px', top: '260px', display: 'flex', alignItems: 'center', gap: '22px', padding: '22px 44px', borderRadius: '999px', background: VS, color: '#fff', font: "700 64px/1 'Instrument Sans'", boxShadow: '0 16px 40px rgba(4,61,45,0.35)' },
    `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="${VC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg>resultado`);

  // ---------------- final: logo + @ ----------------
  const fim = div(ui, { inset: 0, background: VP, overflow: 'hidden' });
  const brilho = div(fim, { left: '140px', top: '560px', width: '800px', height: '800px', borderRadius: '50%', background: `radial-gradient(circle, rgba(7,88,63,0.95) 0%, rgba(7,88,63,0) 70%)` });
  div(fim, { left: '-200px', top: '1560px', width: '1600px', height: '90px', background: VS, transform: 'rotate(-29.5deg)' });
  const logo = div(fim, { left: '240px', top: '700px', width: '600px' }, `<img src="assets/seven-horizontal-branco.svg" style="width:600px;display:block">`);
  const logoTraco = div(fim, { left: '390px', top: '900px', width: '300px', height: '5px', background: VC, borderRadius: '3px' });
  const siga = div(fim, { left: 0, top: '1010px', width: '1080px', textAlign: 'center', font: "600 46px/1 'Instrument Sans'", color: VC }, 'Siga no Instagram');
  const arroba = div(fim, { left: 0, top: '1085px', width: '1080px', display: 'flex', justifyContent: 'center' },
    `<div style="display:flex;align-items:center;gap:22px;padding:26px 46px;border-radius:999px;background:#fff;font:700 58px/1 'Instrument Sans';color:${VP}"><svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="${VS}" stroke-width="2.4"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.2" fill="${VS}" stroke="none"/></svg>@seven.publicidade</div>`);
  const botaoSeguir = div(fim, { left: '390px', top: '1240px', width: '300px', padding: '24px 0', borderRadius: '20px', background: '#0095F6', textAlign: 'center', font: "700 44px/1 'Instrument Sans'", color: '#fff' }, 'Seguir');

  window.__timelines = window.__timelines || {};
  S.play(function render(t) {
    // ---- vídeo
    let z = 0; ZOOMS.forEach((c, i) => { if (t >= c) z = i; });
    const fechado = z % 2 === 1;
    const zt = t - ZOOMS[z];
    const zoom = (fechado ? 1.28 : 1.04) + 0.03 * Math.min(1, zt / 2.5) + (seg(t, ZOOMS[z], 0.18, 'power2.out') < 1 ? 0.05 * (1 - seg(t, ZOOMS[z], 0.18, 'power2.out')) : 0);
    const naGancho = t < CORTES[1];
    const oy = naGancho ? '50% 36%' : '55% 30%';
    video.style.transformOrigin = oy;
    video.style.transform = `scale(${zoom.toFixed(4)})`;
    let fl = 0; CORTES.slice(1).forEach((c) => { const d = t - c; if (d >= -0.04 && d < 0.2) fl = Math.max(fl, d < 0 ? 1 - Math.abs(d) / 0.04 : 1 - d / 0.2); });
    TELAS.forEach((e) => { [e._a, e._b].forEach((c) => { const d = t - c; if (d >= -0.04 && d < 0.2) fl = Math.max(fl, d < 0 ? 1 - Math.abs(d) / 0.04 : 1 - d / 0.2); }); });
    { const d = t - FIM_FALA; if (d >= -0.04 && d < 0.25) fl = Math.max(fl, d < 0 ? 1 - Math.abs(d) / 0.04 : 1 - d / 0.25); }
    flash.style.opacity = (0.9 * fl).toFixed(3); vis(flash, fl > 0);

    // ---- telas creme
    TELAS.forEach((e) => vis(e, t >= e._a && t < e._b));
    // tabela
    tabTit.style.transform = `translateY(${((1 - seg(t, 20.1, 0.6)) * 60).toFixed(1)}px)`; tabTit.style.opacity = seg(t, 20.1, 0.4).toFixed(2);
    linhas.forEach((l, i) => { const p = seg(t, 20.4 + i * 0.35, 0.6, 'back.out(1.6)'); l.style.transform = `translateX(${((1 - p) * -1100).toFixed(1)}px)`; l._risco.style.transform = `scaleX(${seg(t, 24.3 + i * 0.12, 0.35, 'power2.out').toFixed(3)})`; });
    const pl = seg(t, tw('leilão') - 0.05, 0.5, 'back.out(2.2)');
    leilao.style.opacity = Math.min(1, pl * 2).toFixed(2); leilao.style.transform = `scale(${S.mix(0.5, 1, pl).toFixed(3)}) rotate(${(-4 * (1 - pl)).toFixed(2)}deg)`;
    // whatsapp
    cel.style.transform = `translateY(${((1 - seg(t, 32.65, 0.7)) * 900).toFixed(1)}px)`;
    const TB = [33.3, 34.4, 35.3, 36.5];
    bolhas.forEach((b, i) => { const p = seg(t, TB[i], 0.4, 'back.out(1.8)'); b.style.opacity = Math.min(1, p * 2).toFixed(2); b.style.transform = `scale(${S.mix(0.6, 1, p).toFixed(3)})`; });
    { const p = seg(t, 37.0, 0.4, 'back.out(2.2)'); fechou.style.opacity = Math.min(1, p * 2).toFixed(2); fechou.style.transform = `scale(${S.mix(0.5, 1, p).toFixed(3)})`; }
    // pilares
    const TP = [tw('Estrutura'), tw('processo'), tw('organização')];
    pilares.forEach((e, i) => { const p = seg(t, TP[i] - 0.05, 0.5); e.firstChild.style.transform = `translateY(${((1 - p) * 110).toFixed(1)}%)`; });

    // ---- legendas (escuras sobre as telas creme)
    const creme = TELAS.some((e) => t >= e._a && t < e._b);
    leg.style.top = creme ? '1640px' : '1430px';
    vis(leg, t < FIM_FALA && !(t >= tPil._a && t < tPil._b) && !(t >= tw('leilão') - 0.05 && t < tTab._b));
    grupos.forEach((g) => {
      const on = t >= g.t0 - 0.02 && t < g.t1;
      g.box.style.visibility = on ? 'visible' : 'hidden';
      if (!on) return;
      g.ws.forEach((w) => {
        const p = seg(t, w.t - 0.03, w.h ? 0.35 : 0.22, w.h ? 'back.out(2.6)' : 'back.out(1.8)');
        w.el.style.opacity = Math.min(1, p * 3).toFixed(2);
        w.el.style.transform = `translateY(${((1 - p) * 30).toFixed(1)}px) scale(${S.mix(w.h ? 0.5 : 0.75, 1, p).toFixed(3)})`;
        if (!w.h) { w.el.style.color = creme ? VP : '#fff'; w.el.style.textShadow = creme ? 'none' : '0 3px 0 rgba(4,61,45,0.85), 0 6px 22px rgba(0,0,0,0.55)'; }
      });
    });

    // ---- grafismos
    aplica(notif, popio(t, 2.9, 7.55));
    { const p = popio(t, tw('espantando') + 0.6, 7.55); vis(semResp, p.on); if (p.on) { semResp.style.opacity = p.o.toFixed(2); semResp.style.transform = `rotate(-7deg) scale(${(p.s * (1 + 0.25 * (1 - seg(t, tw('espantando') + 0.6, 0.3, 'power2.out')))).toFixed(3)})`; } }
    { const a = tw('três') - 0.05; const p = popio(t, a, 14.85); vis(selo3, p.on); if (p.on) { selo3.style.opacity = p.o.toFixed(2); selo3.style.transform = `rotate(-6deg) scale(${(S.mix(1.8, 1, seg(t, a, 0.3, 'power3.in')) * (1 - 0.4 * seg(t, 14.6, 0.25, 'power3.in'))).toFixed(3)})`; } }
    aplica(check, popio(t, 15.0, 19.95));
    itens.forEach((r) => { const p = seg(t, r._t - 0.1, 0.35, 'back.out(2.4)'); r._x.style.transform = `scale(${p.toFixed(3)}) rotate(${((1 - p) * -90).toFixed(1)}deg)`; r.style.opacity = (0.35 + 0.65 * Math.min(1, p * 2)).toFixed(2); });
    aplica(venda, popio(t, tw('vender') - 0.05, 32.5));
    aplica(invest, popio(t, tw('investimentos') - 0.1, 45.6));
    aplica(chipV, popio(t, tw('vendedor') - 0.1, 53.95), 'translateX(-50%)');
    aplica(chipF, popio(t, tw('ferramenta') - 0.1, 53.95), 'translateX(-50%)');
    { const a = tw('tirador') - 0.08; const p = popio(t, a, 57.95); vis(tirador, p.on); if (p.on) { tirador.style.opacity = p.o.toFixed(2); tirador.style.transform = `rotate(-5deg) scale(${(S.mix(1.6, 1, seg(t, a, 0.3, 'power3.in')) * (1 - 0.4 * seg(t, 57.7, 0.25, 'power3.in'))).toFixed(3)})`; } }
    aplica(result, popio(t, tw('resultado') - 0.08, 66.1));

    // ---- final
    vis(fim, t >= FIM_FALA);
    if (t >= FIM_FALA) {
      const pl2 = seg(t, FIM_FALA + 0.15, 0.9);
      logo.style.opacity = pl2.toFixed(2); logo.style.transform = `scale(${S.mix(0.85, 1, pl2).toFixed(3)})`;
      logo.style.filter = `drop-shadow(0 0 ${(30 + 20 * Math.sin(t * 2.4)).toFixed(1)}px rgba(220,235,227,0.45))`;
      brilho.style.opacity = (0.6 + 0.4 * Math.sin(t * 1.6)).toFixed(2);
      logoTraco.style.transform = `scaleX(${seg(t, FIM_FALA + 0.6, 0.7, 'power3.out').toFixed(3)})`;
      siga.style.opacity = seg(t, FIM_FALA + 0.8, 0.5).toFixed(2);
      const pa = seg(t, FIM_FALA + 1.0, 0.55, 'back.out(1.8)');
      arroba.style.opacity = Math.min(1, pa * 2).toFixed(2); arroba.style.transform = `translateY(${((1 - pa) * 60).toFixed(1)}px)`;
      const pb = seg(t, FIM_FALA + 1.5, 0.45, 'back.out(2.4)');
      const pulso = 1 + 0.04 * Math.max(0, Math.sin(Math.PI * 2 * Math.max(0, t - FIM_FALA - 2.1) / 0.9));
      botaoSeguir.style.opacity = Math.min(1, pb * 2).toFixed(2); botaoSeguir.style.transform = `scale(${(S.mix(0.5, 1, pb) * pulso).toFixed(3)})`;
    }
  }, { loop: false });
})();
