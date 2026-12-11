// Anúncio do espaço da Kelly Martins: o vídeo dela com legendas em motion e CTA de agendamento pelo WhatsApp.
// Cortes do vídeo (s): 1.48, 2.45, 4.34, 6.92; o vídeo acaba em 9.93 e o cartão final segura até 11.4.
(function () {
  const S = STUDIO;
  const ui = document.getElementById('ui');
  const vis = (el, on) => { el.style.visibility = on ? 'visible' : 'hidden'; };
  const div = (parent, css, html) => { const e = document.createElement('div'); Object.assign(e.style, { position: 'absolute' }, css || {}); if (html != null) e.innerHTML = html; parent.appendChild(e); return e; };
  const seg = (t, a, d, e) => S.seg(t, a, d, e || 'expo.out');
  const CR = '#F6EFE4', VD = '#1F4D3F', OURO = '#C9A46A', ZAP = '#25D366';
  const CORTES = [0, 1.48, 2.45, 4.34, 6.92, 11.4];
  const FIM = 11.4;

  const video = document.querySelector('#tVideo video');
  // sombra para leitura das legendas (só embaixo, onde elas ficam)
  div(ui, { left: 0, top: '980px', width: '1080px', height: '940px', background: 'linear-gradient(180deg, rgba(10,18,14,0) 0%, rgba(10,18,14,0.55) 55%, rgba(10,18,14,0.75) 100%)' });

  // ---------- legenda em motion: palavras sobem de dentro de uma máscara, uma a uma ----------
  // linhas: [[palavra, estilo]], estilo: 's' sans bold, 'i' serifa itálica, 'p' pílula creme
  function Legenda(linhas, top, tin, tout, tam) {
    const box = div(ui, { left: '60px', top: top + 'px', width: '960px', textAlign: 'center' });
    const pal = [];
    linhas.forEach((linha) => {
      const l = document.createElement('div');
      Object.assign(l.style, { display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: (tam * 0.26).toFixed(0) + 'px', marginBottom: '6px', flexWrap: 'wrap' });
      box.appendChild(l);
      linha.forEach(([w, est]) => {
        const m = document.createElement('span');
        Object.assign(m.style, { display: 'inline-block', overflow: 'hidden', padding: '0.08em 0.04em 0.14em', verticalAlign: 'bottom' });
        const i = document.createElement('span');
        i.textContent = w;
        Object.assign(i.style, { display: 'inline-block' });
        if (est === 'i') Object.assign(i.style, { font: `italic 600 ${tam * 1.25}px/1 'Cormorant Garamond'`, color: CR });
        else if (est === 'p') Object.assign(i.style, { font: `700 ${tam * 0.92}px/1 'Instrument Sans'`, color: VD, background: CR, borderRadius: '999px', padding: '0.14em 0.42em 0.18em' });
        else Object.assign(i.style, { font: `700 ${tam}px/1 'Instrument Sans'`, color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,0.45)' });
        m.appendChild(i); l.appendChild(m); pal.push(i);
      });
    });
    this.set = (t) => {
      const on = t >= tin - 0.05 && t < tout + 0.4;
      vis(box, on);
      if (!on) return;
      const sai = seg(t, tout, 0.35, 'power3.in');
      pal.forEach((i, k) => {
        const p = seg(t, tin + k * 0.07, 0.55, 'expo.out');
        i.style.transform = `translateY(${((1 - p) * 110 + sai * -110).toFixed(1)}%)`;
      });
      // respiro leve enquanto está na tela
      box.style.transform = `scale(${(1 + 0.015 * seg(t, tin, tout - tin, 'none')).toFixed(4)})`;
    };
  }
  const LEG = [
    new Legenda([[['Seu', 's'], ['momento', 's']], [['de', 's'], ['cuidado', 'p']]], 1280, 0.15, 1.3, 84),
    new Legenda([[['começa', 'i'], ['aqui.', 'i']]], 1330, 1.55, 2.3, 90),
    new Legenda([[['Um', 's'], ['ambiente', 's'], ['acolhedor', 'i']], [['pensado', 's'], ['para', 's'], ['você', 'p']]], 1260, 2.55, 4.15, 76),
    new Legenda([[['Atendimento', 's'], ['com', 's']], [['hora', 'p'], ['marcada', 'p']]], 1270, 4.45, 6.7, 82),
  ];

  // ---------- assinatura: nome da Kelly ----------
  const nome = div(ui, { left: '60px', top: '1180px', width: '960px', textAlign: 'center' });
  const nomeL = div(nome, { position: 'relative', overflow: 'hidden', padding: '0.06em 0 0.12em' }, `<div style="font:italic 600 150px/1 'Cormorant Garamond';color:${CR};text-shadow:0 6px 24px rgba(0,0,0,0.4)">Kelly Martins</div>`);
  const nomeIn = nomeL.firstChild;
  const fio = div(nome, { position: 'relative', left: '330px', width: '300px', height: '3px', background: OURO, margin: '18px 0 20px', transformOrigin: '50% 50%' });
  const sub = div(nome, { position: 'relative', font: "600 30px/1 'Instrument Sans'", letterSpacing: '0.42em', color: CR }, 'BELEZA E BEM-ESTAR');

  // ---------- CTA: cartão de agendamento ----------
  const cta = div(ui, { left: '90px', top: '1380px', width: '900px', borderRadius: '44px', background: 'rgba(246,239,228,0.96)', padding: '46px 50px 50px', boxShadow: '0 30px 60px rgba(0,0,0,0.35)', textAlign: 'center' });
  div(cta, { position: 'relative', font: "italic 600 66px/1 'Cormorant Garamond'", color: VD }, 'Agende seu horário');
  const botao = div(cta, { position: 'relative', margin: '30px auto 0', width: '760px', height: '128px', borderRadius: '64px', background: ZAP, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '22px', boxShadow: '0 12px 26px rgba(37,211,102,0.35)' },
    `<svg width="64" height="64" viewBox="0 0 32 32" fill="#fff"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.8 2 6.8L3.3 29l6.6-1.7c1.9 1 4 1.6 6.1 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-3.9 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.3 10 10.1 5.3 16 5.3S26.7 10 26.7 15.8 21.9 26.4 16 26.4zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>
     <span style="font:700 46px/1 'Instrument Sans';color:#fff;letter-spacing:0.01em">Agendar pelo WhatsApp</span>`);
  div(cta, { position: 'relative', margin: '24px 0 0', font: "500 28px/1 'Instrument Sans'", color: VD, opacity: 0.8 }, 'Toque no botão e fale com a Kelly');
  const seta = div(ui, { left: '510px', top: '1810px', width: '60px', height: '60px' }, `<svg width="60" height="60" viewBox="0 0 60 60" fill="none" stroke="${CR}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22 L30 40 L48 22"/></svg>`);

  window.__timelines = window.__timelines || {};
  S.play(function render(t) {
    // vídeo: um leve zoom contínuo por cena (cada corte recomeça), e a pausa final sobre a imagem desfocada
    let k = 0; CORTES.forEach((c, i) => { if (t >= c) k = i; });
    const ini = CORTES[k], fim = CORTES[Math.min(k + 1, CORTES.length - 1)];
    const z = t < 11.4 ?  1.0 + 0.045 * Math.min(1, (t - ini) / Math.max(0.5, fim - ini)) : 1.045 + 0.02 * seg(t, 9.93, 1.5, 'none');
    video.style.transform = `scale(${z.toFixed(4)})`;
    const bl = seg(t, 8.3, 1.2, 'power2.out');
    video.style.filter = bl > 0 ? `blur(${(bl * 14).toFixed(1)}px) brightness(${(1 - bl * 0.12).toFixed(3)})` : 'none';

    LEG.forEach((l) => l.set(t));

    // nome
    const pn = seg(t, 7.0, 0.9);
    const sn = seg(t, 8.15, 0.35, 'power3.in');
    vis(nome, t >= 6.95 && t < 8.55);
    nomeIn.style.transform = `translateY(${((1 - pn) * 110 - sn * 40).toFixed(1)}%)`;
    fio.style.transform = `scaleX(${seg(t, 7.35, 0.8, 'power3.out').toFixed(3)})`;
    sub.style.opacity = (seg(t, 7.55, 0.6) * (1 - sn)).toFixed(2);
    fio.style.opacity = (1 - sn).toFixed(2);
    nome.style.transform = `translateY(${(-sn * 60).toFixed(1)}px)`;

    // CTA: o cartão sobe, o botão estala e pulsa; seta indicando o botão do anúncio
    const pc = seg(t, 8.35, 0.8, 'back.out(1.3)');
    vis(cta, t >= 8.3);
    cta.style.transform = `translateY(${((1 - pc) * 700).toFixed(1)}px)`;
    const pb = seg(t, 8.8, 0.55, 'back.out(2.2)');
    const pulso = 1 + 0.035 * Math.max(0, Math.sin(Math.PI * 2 * Math.max(0, t - 9.4) / 0.9));
    botao.style.transform = `scale(${(S.mix(0.7, 1, pb) * pulso).toFixed(4)})`;
    vis(seta, t >= 9.6);
    seta.style.transform = `translateY(${(12 * Math.abs(Math.sin((t - 9.6) * 3.2))).toFixed(1)}px)`;
    seta.style.opacity = seg(t, 9.6, 0.4).toFixed(2);
  }, { loop: false });
})();
