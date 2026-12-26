// O Vale de Cristal — Episódio 1 (Cap. I): A Besta de Qayin. ~60s, 1080x1920.
const DURATION = T.END;
CHARS.pai = { skin: '#e2b48d', skinSh: 'rgba(150,80,50,0.3)', blush: 'rgba(220,110,90,0.2)', hair: '#6b4a2a', hairSh: '#4a321c', hairHi: '#8f6a40', hairStyle: 'short', beard: true,
  iris: '#4a3524', brow: '#4a321c', shirt: '#d9cdb4', vest: '#3f5f7a', pants: '#4b3a2b', boots: '#33241a', belt: '#7a5330', cloak: '#456f3a', cloakSh: '#2d4d27', cloakIn: '#33552c', clasp: '#d7a84a' };

const SAY = CUES.filter(c => c.who);
const tk = (t, who) => talk(t, SAY, who);
const blinkAt = (t, seed) => ((t + seed * 1.37) % 3.3 > 3.18 ? 1 : 0);

// ---------- particles for the explosions ----------
const SPL = new Particles(5), DUST = new Particles(11), EMB = new Particles(23), CEIL = new Particles(31), WDUST = new Particles(41), MOTES = new Particles(51);
(function setup() {
  const B = T.BOOM, cx = 785, cy = 1050;
  SPL.burst(B, 7, (r) => ({ x: cx + (r() - 0.5) * 200, y: cy + (r() - 0.5) * 380, vx: -600 - r() * 900, vy: -200 - r() * 500, g: 1500, life: 1.4, rot: r() * 3, vr: (r() - 0.5) * 9, big: true, w: 50 + r() * 30, h: 160 + r() * 140, zs: 1.5 + r() }));
  SPL.burst(B, 70, (r) => ({ x: cx + (r() - 0.5) * 220, y: cy + (r() - 0.5) * 420, vx: (r() - 0.5) * 2400, vy: -300 - r() * 1200, g: 2200, drag: 1.2, life: 1.6 + r(), rot: r() * 6, vr: (r() - 0.5) * 20, w: 8 + r() * 10, h: 20 + r() * 40 }));
  DUST.burst(B, 26, (r) => ({ x: cx + (r() - 0.5) * 300, y: cy + 100 + (r() - 0.5) * 500, vx: (r() - 0.5) * 900, vy: (r() - 0.6) * 400, drag: 1.6, life: 2.4 + r() * 0.8, size: 90 + r() * 120 }));
  EMB.burst(B + 0.05, 70, (r) => ({ x: cx + (r() - 0.5) * 240, y: cy + (r() - 0.5) * 500, vx: (r() - 0.5) * 1600, vy: -200 - r() * 900, g: -60, drag: 0.9, life: 1.8 + r() * 1.6, sz: 3 + r() * 5 }));
  CEIL.burst(T.RUMBLE, 40, (r) => ({ x: r() * W, y: 160, vx: (r() - 0.5) * 30, vy: 60 + r() * 120, g: 300, life: 3.5, t0: T.RUMBLE + r() * 0.8, sz: 2 + r() * 3 }));
  CEIL.burst(B, 80, (r) => ({ x: r() * W, y: 160, vx: (r() - 0.5) * 60, vy: 100 + r() * 200, g: 500, life: 3, t0: B + r() * 0.6, sz: 2 + r() * 4 }));
  WDUST.burst(T.WALL + 0.1, 34, (r) => ({ x: 60 + r() * 520, y: 700 + r() * 650, vx: (r() - 0.2) * 700, vy: (r() - 0.7) * 300, drag: 1.3, life: 2.6 + r(), size: 110 + r() * 150 }));
  MOTES.burst(T.RUINS - 1, 70, (r) => ({ x: r() * W, y: 300 + r() * 1500, vx: 6 + r() * 14, vy: -4 - r() * 10, life: 40, sz: 2 + r() * 3, ph: r() * 6 }));
})();

function boomFX(ctx, t) {
  const a = t - T.BOOM; if (a < 0 || a > 4) return;
  const sw = inv(0, 0.5, a);
  if (sw < 1) { ctx.save(); ctx.globalAlpha = (1 - sw) * 0.6; ctx.lineWidth = 40 * (1 - sw); ctx.strokeStyle = '#ffe2b0'; ellipse(ctx, 785, 1050, 100 + sw * 900, 80 + sw * 700); ctx.stroke(); ctx.restore(); }
  glow(ctx, 785, 1100, 1100, 'rgba(255,130,50,0.5)', 0.5 + 0.5 * Math.exp(-a * 2));
  DUST.each(t, (p, x, y, k) => { ellipse(ctx, x, y, p.size * (0.5 + k * 1.2), p.size * (0.45 + k)); ctx.fillStyle = `rgba(90,70,70,${0.55 * (1 - k)})`; ctx.fill(); });
  SPL.each(t, (p, x, y, k, aa) => {
    ctx.save(); ctx.translate(Math.max(x, 40), y); ctx.rotate(p.rot + p.vr * aa);
    if (p.big) { const zs = 1 + (p.zs - 1) * k; ctx.scale(zs, zs); pathRound(ctx, -p.w / 2, -p.h / 2, p.w, p.h, 4); fillStroke(ctx, '#6a4a34', 5); ctx.fillStyle = '#3c3d48'; ctx.fillRect(-p.w / 2, -p.h * 0.2, p.w, 14); }
    else { ctx.fillStyle = '#7a5638'; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h); }
    ctx.restore();
  });
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  EMB.each(t, (p, x, y, k) => { const fl = 0.6 + 0.4 * Math.sin(t * 30 + p.x); ctx.fillStyle = `rgba(255,${150 + 80 * (1 - k) | 0},60,${(1 - k) * fl})`; ctx.fillRect(x + Math.sin(t * 5 + p.y) * 12, y, p.sz, p.sz); });
  ctx.restore();
}

// ---------- soldiers storming in ----------
const RAID = [
  { from: [785, 1360], to: [1000, 1780], t0: 0.35, s0: 0.85, s1: 1.25, c: 'soldado' },
  { from: [785, 1360], to: [560, 1790], t0: 0.75, s0: 0.85, s1: 1.3, c: 'soldado' },
  { from: [330, 860], to: [250, 1760], t0: 0.95, s0: 0.95, s1: 1.25, c: 'soldado', jump: true },
  { from: [785, 1360], to: [800, 1560], t0: 1.3, s0: 0.85, s1: 1.05, c: 'tenente' },
  { from: [450, 860], to: [420, 1620], t0: 1.5, s0: 0.95, s1: 1.1, c: 'soldado', jump: true },
];
function drawRaid(ctx, t) {
  const a = t - T.BOOM;
  const list = RAID.map(r => {
    const k = clamp((a - r.t0) / 1.0); if (a < r.t0) return null;
    const e = E.out(k);
    const x = lerp(r.from[0], r.to[0], e);
    const y = r.jump ? lerp(r.from[1], r.to[1], E.in(k)) : lerp(r.from[1], r.to[1], e);
    return { r, k, x, y, s: lerp(r.s0, r.s1, e) };
  }).filter(Boolean).sort((p, q) => p.y - q.y);
  for (const p of list) {
    const run = p.k < 1 ? Math.sin((t - p.r.t0) * 16) : 0;
    drawChar(ctx, CHARS[p.r.c], { x: p.x, y: p.y, s: p.s, face: p.r.to[0] < p.r.from[0] ? -1 : 1, t,
      legF: run * 0.6, legB: -run * 0.6, armF: -0.6 + run * 0.4, armB: 0.5 - run * 0.4, bob: Math.abs(run) * -8, lean: p.k < 1 ? 0.12 : 0,
      brow: -0.8, smile: -0.3, mouth: 0.2, look: [p.r.to[0] < p.r.from[0] ? 1 : -1, 0], prop: null });
    // spear
    ctx.save(); ctx.translate(p.x + 30 * p.s, p.y - 40 * p.s); ctx.rotate(-0.15); ctx.fillStyle = '#4a3020'; ctx.fillRect(-4, -440 * p.s, 8 * p.s, 440 * p.s);
    ctx.beginPath(); ctx.moveTo(-10 * p.s, -440 * p.s); ctx.lineTo(0, -500 * p.s); ctx.lineTo(10 * p.s, -440 * p.s); ctx.closePath(); fillStroke(ctx, '#c9ced8', 4); ctx.restore();
  }
}

// ======================= SCENE A: the house at dawn (0 – T.WALL+1.2) =======================
function sceneHouse(ctx, t) {
  const boom = t >= T.BOOM, a = t - T.BOOM;
  // camera
  let cx = 660, cy = 1300, z = 1.42;
  if (t > 7.0 && t < 10.6) { const k = E.inOut(inv(7.0, 7.8, t)) * (1 - E.inOut(inv(10.0, 10.6, t))); cx -= 70 * k; cy -= 90 * k; z -= 0.14 * k; }
  if (t > T.RUMBLE) { const k = E.inOut(inv(T.RUMBLE, T.BOOM, t)); z -= 0.17 * k; cx += 0 * k; cy -= 80 * k; }
  if (t > T.WALL) { const k = E.in(inv(T.WALL + 0.3, T.BEAST, t)); cx = lerp(cx, 330, k); cy = lerp(cy, 780, k); z = lerp(z, 3.2, k); }
  const shake = (t > T.RUMBLE && !boom ? 7 * inv(T.RUMBLE, T.BOOM, t) : 0) + (boom ? 55 * Math.exp(-a * 3.2) : 0) + (t > T.WALL ? 45 * Math.exp(-(t - T.WALL) * 2.5) : 0) + (boom && t < T.WALL ? 4 : 0);
  const punch = boom ? 0.07 * E.out(inv(0, 0.25, a)) * (1 - inv(0.25, 1.5, a)) : 0;
  ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  applyCamera(ctx, { t, x: cx, y: cy, zoom: z + punch, shake });

  drawRoomBack(ctx, t, { doorBroken: boom, hole: t >= T.WALL + 0.05, beast: { x: 760, s: 0.16, eyes: 1, look: -1 } });
  drawWallCollapse(ctx, t);
  if (!boom) drawPinkShaft(ctx, t);
  drawSideTable(ctx, t);

  // --- RAVI (behind the bed, then at it) ---
  const shaking = t > 0.35 && t < 2.3;
  const pointing = E.inOut(inv(7.1, 7.5, t)) * (1 - E.inOut(inv(10.3, 10.7, t)));
  const toDoor = E.inOut(inv(T.RUMBLE + 0.2, T.RUMBLE + 0.5, t));
  const rv = tk(t, 'RAVI');
  let rp = {
    x: 860, y: 1560, s: 1.32, face: -1, t,
    lean: shaking ? 0.32 + Math.sin(t * 26) * 0.05 : lerp(0.08, 0, pointing),
    turn: lerp(0.2, -0.5, pointing) + toDoor * 0.9, look: [lerp(-0.6, -1, pointing) + toDoor * 1.8, pointing ? -0.6 : 0.4],
    armF: shaking ? -1.35 + Math.sin(t * 26) * 0.18 : lerp(0.05, -2.1, pointing), armB: shaking ? -1.1 - Math.sin(t * 26) * 0.18 : 0.15,
    open: 1.12, blink: blinkAt(t, 1), mouth: rv * 0.7, smile: -0.2, brow: 0.7,
    bob: Math.sin(t * 2.4) * 3, prop: null,
  };
  if (t > 10.6 && t < T.RUMBLE) { rp.brow = 0.2; rp.smile = -0.5; rp.armB = -0.3; rp.armF = -0.3; } // exasperated
  if (boom) {
    const hop = Math.max(0, Math.sin(clamp(a / 0.5) * Math.PI)) * 90;
    const cower = E.inOut(inv(0.4, 1.0, a));
    rp = Object.assign(rp, { x: lerp(860, 900, cower), y: 1560 - hop, lean: -0.15 * (1 - cower), face: 1, turn: -0.5, look: [-1, 0], open: 1.4, blink: 0, mouth: 0.8 * (1 - cower * 0.5), smile: -0.7, brow: 1, armF: -2.3 + cower * 1.0, armB: 2.2 - cower * 1.2, crouch: cower * 0.6 });
  }
  if (t < T.WALL + 1.2) drawChar(ctx, CHARS.ravi, rp);

  // --- NOÁ in bed / jumping out ---
  const nv = tk(t, 'NOÁ');
  const roll = E.inOut(inv(10.5, 11.2, t));
  const woke = inv(2.6, 3.0, t) * (1 - inv(5.0, 5.4, t));
  if (!boom || a < 0.12) {
    drawBedAndNoa(ctx, t, {
      t, tilt: lerp(-0.42, 0.42, roll) + Math.sin(t * 1.6) * 0.02, roll,
      shake: shaking ? Math.sin(t * 26) * 10 : 0,
      turn: lerp(0.25, -0.45, roll), open: boom ? 1.4 : (woke * 0.28 + (t > 13.9 && t < 15.3 ? 0.18 : 0)), blink: 0,
      mouth: boom ? 0.9 : nv * 0.45 + (t > 13.2 && t < 13.9 ? 0.8 * Math.sin(inv(13.2, 13.9, t) * Math.PI) : 0),
      smile: (t > 4.4 && t < 7.2) ? 0.9 : (roll > 0 ? 0.1 : 0.45), brow: boom ? 1 : (t > 4.4 && t < 7.2 ? 0.3 : 0), look: [1, -0.2],
    });
  } else {
    drawBedAndNoa(ctx, t, { out: true });
    const jump = clamp(a / 0.45);
    const nx = lerp(680, 470, E.out(jump)), ny = lerp(1500, 1760, E.in(jump)) - Math.sin(jump * Math.PI) * 140;
    const guard = E.inOut(inv(0.6, 1.1, a));
    drawChar(ctx, CHARS.noa, { x: nx, y: ny, s: 1.38, face: 1, t, turn: 0.4, look: [1, -0.2], open: 1.35, mouth: 0.6 * (1 - guard * 0.6), smile: -0.6, brow: lerp(1, -0.6, guard),
      armF: lerp(-2.2, -1.5, guard), armB: lerp(2.0, 0.4, guard), legF: jump < 1 ? -0.5 : 0, legB: jump < 1 ? 0.5 : 0, lean: -0.08 * guard, bob: 0 });
  }

  // soldiers + wall dust + explosion
  if (boom) drawRaid(ctx, t);
  boomFX(ctx, t);
  CEIL.each(t, (p, x, y, k) => { ctx.fillStyle = `rgba(200,180,160,${0.7 * (1 - k)})`; ctx.fillRect(x, y, p.sz, p.sz * 2); });
  if (t > T.WALL) WDUST.each(t, (p, x, y, k) => { ellipse(ctx, x, y, p.size * (0.6 + k), p.size * (0.5 + k * 0.8)); ctx.fillStyle = `rgba(120,90,80,${0.6 * (1 - k)})`; ctx.fill(); });
  // dream bubble (father smiling in a distant boat)
  dreamBubble(ctx, t);
  ctx.restore();

  // grade
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = boom ? `rgb(255,${205 + 25 * inv(0, 2, a) | 0},175)` : 'rgb(178,168,222)';
  ctx.fillRect(0, 0, W, H); ctx.restore();
  if (!boom) glow(ctx, 380, 1250, 360, 'rgba(255,160,70,0.22)', 0.9 + noise1(t * 9, 8) * 0.1);
  if (boom) { const f = Math.exp(-a * 7); ctx.fillStyle = `rgba(255,245,225,${f})`; ctx.fillRect(0, 0, W, H); }
  if (t > T.WALL) { const f = Math.exp(-(t - T.WALL) * 6) * 0.8; ctx.fillStyle = `rgba(255,220,180,${f})`; ctx.fillRect(0, 0, W, H); }
  finish(ctx, t, { vignette: 0.55 });
  if (boom && a < 0.07) { ctx.save(); ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  // white-out into the beast shot
  const wo = inv(T.BEAST - 0.45, T.BEAST, t); if (wo > 0) { ctx.fillStyle = `rgba(255,236,210,${wo})`; ctx.fillRect(0, 0, W, H); }
}

function drawPinkShaft(ctx, t) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.14;
  const g = ctx.createLinearGradient(330, 640, 600, 1600);
  g.addColorStop(0, 'rgba(255,180,200,1)'); g.addColorStop(1, 'rgba(255,180,200,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(150, 640); ctx.lineTo(510, 640); ctx.lineTo(980, 1700); ctx.lineTo(380, 1760); ctx.closePath(); ctx.fill();
  ctx.restore();
  const r = rng(77);
  for (let i = 0; i < 40; i++) {
    const bx = 250 + r() * 500, by = 700 + r() * 900, sp = 8 + r() * 14;
    const px = bx + Math.sin(t * 0.6 + i) * 30 + (by - 700) * 0.35, py = by + ((t * sp) % 120) - 60;
    ctx.fillStyle = `rgba(255,230,240,${0.2 + 0.3 * Math.sin(t * 2 + i * 3)})`; ctx.fillRect(px, py, 3, 3);
  }
}

function dreamBubble(ctx, t) {
  const k = E.back(inv(4.3, 4.8, t)) * (1 - E.in(inv(7.0, 7.4, t)));
  if (k <= 0.01) return;
  const bx = 540, by = 1060;
  ctx.save(); ctx.globalAlpha = clamp(k);
  // trailing puffs
  [[690, 1330, 14], [650, 1270, 22], [600, 1200, 30]].forEach(([x, y, r]) => { ellipse(ctx, x, y, r * k, r * k); fillStroke(ctx, '#f7f1ff', 5); });
  ctx.translate(bx, by); ctx.scale(k, k);
  // cloud shape
  ctx.beginPath();
  const lobes = 11;
  for (let i = 0; i <= lobes; i++) { const an = i / lobes * TAU; const rx = 250 + 18 * Math.sin(i * 2.3), ry = 160 + 12 * Math.cos(i * 1.7); ctx.arc(Math.cos(an) * rx, Math.sin(an) * ry, 64, an - 1.2, an + 1.2); }
  ctx.closePath(); fillStroke(ctx, '#f7f1ff', 6);
  // dream picture: sea, sun, distant boat with father waving
  ctx.save(); ellipse(ctx, 0, 0, 240, 150); ctx.clip();
  const sky = ctx.createLinearGradient(0, -150, 0, 150); sky.addColorStop(0, '#ffd9a8'); sky.addColorStop(0.55, '#ff9f7a'); sky.addColorStop(0.56, '#4f86b8'); sky.addColorStop(1, '#2f5a8a');
  ctx.fillStyle = sky; ctx.fillRect(-260, -160, 520, 320);
  glow(ctx, 90, -10, 140, 'rgba(255,240,200,0.9)'); ellipse(ctx, 90, -10, 34, 34); ctx.fillStyle = '#fff2c8'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) { const wy = 20 + i * 20, off = (t * 30 + i * 40) % 80; ctx.beginPath(); ctx.moveTo(-240 + off, wy); ctx.lineTo(-200 + off, wy); ctx.moveTo(-60 + off, wy + 6); ctx.lineTo(-10 + off, wy + 6); ctx.moveTo(100 + off, wy); ctx.lineTo(140 + off, wy); ctx.stroke(); }
  const bob = Math.sin(t * 2.2) * 5;
  ctx.save(); ctx.translate(-40, 52 + bob); ctx.rotate(Math.sin(t * 2.2) * 0.04);
  // boat + sail
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(90, 0); ctx.lineTo(60, 34); ctx.lineTo(-60, 34); ctx.closePath(); fillStroke(ctx, '#7a4a2a', 4);
  ctx.fillStyle = '#4a2a1a'; ctx.fillRect(18, -130, 6, 130);
  ctx.beginPath(); ctx.moveTo(26, -126); ctx.lineTo(86, -20); ctx.lineTo(26, -16); ctx.closePath(); fillStroke(ctx, '#f3ead6', 4);
  drawChar(ctx, CHARS.pai, { x: -30, y: 10, s: 0.36, t, upperOnly: true, noShadow: true, armF: -2.6 + Math.sin(t * 6) * 0.35, smile: 1, open: 0.9, blink: blinkAt(t, 5), turn: 0.2 });
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

// ======================= SCENE B: the beast on the horizon =======================
function sceneBeast(ctx, t) {
  const a = t - T.BEAST, d = T.RUINS - T.BEAST;
  ctx.save();
  applyCamera(ctx, { t, x: W / 2 + a * 10, y: H / 2, zoom: 1.0 + 0.05 * (a / d), shake: 3 + 2 * Math.sin(a * 2) });
  drawOutside(ctx, t, -100, -100, W + 100, H + 100, { horizon: 1180, sunX: 300, beast: { x: 560 + a * 40, s: 1.25 - a * 0.05, eyes: inv(0.5, 1.8, a), look: -1, face: 1 } });
  // foreground grass + embers
  const r = rng(3);
  for (let i = 0; i < 90; i++) {
    const gx = r() * (W + 200) - 100, gh = 60 + r() * 120, gy = H - r() * 260, sw = Math.sin(t * 2 + gx * 0.01) * 14;
    ctx.strokeStyle = r() > 0.5 ? '#2a1a12' : '#3d2616'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.quadraticCurveTo(gx + sw * 0.5, gy - gh * 0.5, gx + sw, gy - gh); ctx.stroke();
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) { const ex = (r() * W + t * 40) % W, ey = H - ((t * (30 + r() * 50) + r() * H) % H); ctx.fillStyle = `rgba(255,160,60,${0.4 + 0.4 * Math.sin(t * 7 + i)})`; ctx.fillRect(ex, ey, 4, 4); }
  ctx.restore();
  ctx.restore();
  // heat haze tint + title
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,215,190)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  finish(ctx, t, { vignette: 0.6 });
  const ti = inv(0.6, 1.1, a) * (1 - inv(d - 0.4, d, a));
  if (ti > 0) {
    ctx.save(); ctx.globalAlpha = ti; ctx.textAlign = 'center';
    ctx.font = '700 40px Pixelify'; ctx.fillStyle = '#ffd9a0'; ctx.fillText('CAPÍTULO I', W / 2, 300);
    ctx.font = '700 92px Pixelify'; ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(20,8,10,0.9)'; ctx.strokeText('A Besta de Qayin', W / 2, 400);
    const g = ctx.createLinearGradient(0, 340, 0, 410); g.addColorStop(0, '#ffe7a0'); g.addColorStop(1, '#ff8a3a'); ctx.fillStyle = g; ctx.fillText('A Besta de Qayin', W / 2, 400);
    ctx.restore();
  }
  const fi = 1 - inv(0, 0.5, a); if (fi > 0) { ctx.fillStyle = `rgba(255,236,210,${fi})`; ctx.fillRect(0, 0, W, H); }
  const fo = inv(d - 0.3, d, a); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
}

// ======================= SCENE C: the ruins — Josué =======================
function ruinsPoses(t) {
  const jv = tk(t, 'JOSUÉ'), tv = tk(t, 'TENENTE'), nv = tk(t, 'NOÁ'), rv = tk(t, 'RAVI'), sv = tk(t, 'SOLDADO');
  // tenente walks to the back when Noá arrives
  const tw2 = E.inOut(inv(31.0, 32.6, t));
  const ten = { x: lerp(650, 230, tw2), y: lerp(1720, 1470, tw2), s: lerp(1.28, 0.95, tw2), face: tw2 > 0.05 ? -1 : -1, t, turn: -0.2, look: [-1, 0],
    mouth: tv * 0.5, brow: 0.9, smile: -0.3, open: 1.05, blink: blinkAt(t, 2), armF: tv ? -0.5 : -0.1, armB: 0.1,
    legF: tw2 > 0 && tw2 < 1 ? Math.sin(t * 12) * 0.5 : 0, legB: tw2 > 0 && tw2 < 1 ? -Math.sin(t * 12) * 0.5 : 0 };
  // Noá walks in from the right
  const nw = E.inOut(inv(30.9, 32.2, t));
  const noa = { x: lerp(1180, 660, nw), y: 1740, s: 1.38, face: -1, t, turn: -0.2, look: [-1, -0.4], mouth: nv * 0.5, brow: 0.7, smile: -0.2, open: 1.05, blink: blinkAt(t, 3),
    legF: nw > 0 && nw < 1 ? Math.sin(t * 12) * 0.5 : 0, legB: nw > 0 && nw < 1 ? -Math.sin(t * 12) * 0.5 : 0, armF: 0.1, armB: 0.1 };
  // Ravi follows, wiping tears in secret
  const rw = E.inOut(inv(31.3, 32.8, t));
  const wipe = t > 33.6 && t < 39.8;
  const brave = E.inOut(inv(48.3, 48.7, t));
  const ravi = { x: lerp(1240, 930, rw) - brave * 60, y: 1700, s: 1.32, face: -1, t, turn: wipe ? 0.3 : -0.2, look: [-1, 0.2], mouth: rv * 0.7, open: wipe ? 0.4 : 1.1, blink: 0,
    tears: wipe ? 0.9 : 0, brow: brave ? -0.7 : 0.9, smile: brave ? -0.1 : -0.5,
    armF: wipe ? -2.95 + Math.sin(t * 5) * 0.15 : lerp(0.1, -0.6, brave), armB: brave ? 0.6 : 0.1,
    legF: rw > 0 && rw < 1 ? Math.sin(t * 13) * 0.5 : 0, legB: rw > 0 && rw < 1 ? -Math.sin(t * 13) * 0.5 : 0 };
  // Josué
  const kneel = E.inOut(inv(33.4, 34.0, t)) * (1 - E.inOut(inv(40.0, 40.6, t)));
  const toSoldier = E.inOut(inv(40.1, 40.6, t)) * (1 - E.inOut(inv(45.5, 45.9, t)));
  const toHorizon = E.inOut(inv(45.6, 46.0, t)) * (1 - E.inOut(inv(47.4, 47.8, t)));
  const toKids = E.inOut(inv(30.9, 31.5, t));
  const jos = { x: 380, y: 1740, s: 1.3, face: toHorizon > 0.5 ? -1 : 1, t,
    turn: t < 30.9 ? -0.55 : lerp(0.3, 0.1, kneel) + toSoldier * 0.5, look: t < 30.9 ? [-1, -0.2] : [toHorizon > 0.5 ? -1 : 1, kneel ? 0.3 : -0.1],
    mouth: jv * 0.5, brow: t < 31 ? 0.6 : (toHorizon > 0.3 ? -1 : (kneel ? 0.2 : 0.4)), smile: kneel ? 0.45 : (toHorizon ? -0.4 : -0.1), open: toHorizon > 0.3 ? 0.75 : 1, blink: blinkAt(t, 4),
    crouch: kneel, armF: kneel ? -1.35 + Math.sin(t * 2) * 0.03 : (jv && t < 30 ? -0.4 + Math.sin(t * 3) * 0.1 : -0.05), armB: 0.12, wind: 0.5 + 0.3 * Math.sin(t * 1.2) };
  // wounded soldier staggering in
  const sw = clamp((t - 39.6) / 3.6);
  const sol = t > 39.6 ? { x: lerp(790, 760, sw), y: lerp(1370, 1640, E.out(sw)), s: lerp(0.95, 1.22, E.out(sw)), face: -1, t, turn: -0.2, look: [-1, 0],
    lean: 0.16 + Math.sin(t * 4) * 0.08, legF: sw < 1 ? Math.sin(t * 6) * 0.35 : 0, legB: sw < 1 ? -Math.sin(t * 6) * 0.25 : 0, crouch: E.inOut(inv(44.6, 45.4, t)) * 0.8,
    mouth: sv * 0.5, open: 0.55, brow: 0.9, smile: -0.6, armF: -0.9, armB: 0.7, blink: blinkAt(t, 6) } : null;
  return { jos, ten, noa, ravi, sol };
}

function drawRuins(ctx, t, cam) {
  ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  applyCamera(ctx, cam);
  drawRoomBack(ctx, t, { doorBroken: true, hole: true });
  drawDebrisFloor(ctx);
  // background guards
  drawChar(ctx, CHARS.soldado, { x: 120, y: 1420, s: 0.8, face: 1, t, turn: 0.2, blink: blinkAt(t, 7), brow: -0.3 });
  drawChar(ctx, CHARS.soldado, { x: 960, y: 1400, s: 0.78, face: -1, t, turn: -0.3, blink: blinkAt(t, 8), brow: -0.3 });
  const P = ruinsPoses(t);
  const chars = [[CHARS.tenente, P.ten], [CHARS.josue, P.jos], [CHARS.noa, P.noa], [CHARS.ravi, P.ravi]];
  if (P.sol) chars.push([CHARS.ferido, P.sol]);
  chars.sort((p, q) => p[1].y - q[1].y).forEach(([c, p]) => drawChar(ctx, c, p));
  // floating dust motes in the light
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  MOTES.each(t, (p, x, y) => { ctx.fillStyle = `rgba(255,210,160,${0.25 + 0.25 * Math.sin(t * 2 + p.ph)})`; ctx.fillRect(x % W, y, p.sz, p.sz); });
  ctx.restore();
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,214,186)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  glow(ctx, 200, 700, 900, 'rgba(255,150,80,0.18)', 0.9 + 0.1 * noise1(t * 3, 2));
  finish(ctx, t, { vignette: 0.55 });
}

function sceneRuins(ctx, t) {
  let cam;
  if (t < 30.8) cam = { t, x: 520 + (t - 22.2) * 6, y: 1340, zoom: 1.34 + (t - 22.2) * 0.006 };                    // C1 Josué + tenente
  else if (t < 39.7) cam = { t, x: 660, y: 1380, zoom: 1.16 + E.inOut(inv(33.4, 36, t)) * 0.12 };                 // C2 Noá & Josué
  else if (t < 45.6) cam = { t, x: 600 + (t - 39.7) * 8, y: 1300, zoom: 1.12 };                                     // C3 wounded soldier
  else if (t < 48.3) cam = { t, x: 380, y: 1380, zoom: 2.35 + (t - 45.6) * 0.05, shake: t < 46.3 ? 6 : 0 };        // C4 close-up "Qayin"
  else cam = { t, x: 900, y: 1430, zoom: 2.1 + (t - 48.3) * 0.08 };                                                  // C5 close-up Ravi
  drawRuins(ctx, t, cam);
  if (t >= 45.6 && t < 48.3) { // ember light + red pulse on "Qayin"
    const p = Math.exp(-Math.max(0, t - 45.86) * 2.5);
    ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = `rgba(255,60,20,${0.35 * p})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  const fi = 1 - inv(T.RUINS, T.RUINS + 0.5, t); if (fi > 0) { ctx.fillStyle = `rgba(0,0,0,${fi})`; ctx.fillRect(0, 0, W, H); }
}

// ======================= SCENE D: the lion dagger under the floorboard =======================
function sceneDagger(ctx, t) {
  const a = t - T.DAGGER;
  ctx.save();
  applyCamera(ctx, { t, x: W / 2, y: H / 2 - a * 20, zoom: 1.0 + a * 0.03 });
  // big floor planks, top-down
  ctx.fillStyle = '#2a1c16'; ctx.fillRect(-100, -100, W + 200, H + 200);
  for (let i = 0; i < 6; i++) { const x = -40 + i * 200; pathRound(ctx, x, -100, 190, H + 200, 6); fillStroke(ctx, shadeHex('#5a3e2c', (i % 2) * 10 - 5), 6);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + 30 + k * 40, -100); ctx.bezierCurveTo(x + 40 + k * 40, 600, x + 20 + k * 40, 1200, x + 30 + k * 40, H + 100); ctx.stroke(); }
    ellipse(ctx, x + 30, 300, 6, 6); ctx.fillStyle = '#2a2a33'; ctx.fill(); ellipse(ctx, x + 160, 1500, 6, 6); ctx.fill(); }
  // the loose board lifts
  const lift = E.out(inv(0.1, 0.7, a));
  const hx = 360, hy = 640, hw = 190, hh = 760;
  ctx.fillStyle = '#0d0806'; ctx.fillRect(hx, hy, hw, hh);
  // cloth bundle in the hollow
  ellipse(ctx, hx + hw / 2, hy + hh * 0.55, 80, 260); fillStroke(ctx, '#6b2b3a', 5);
  // board hinged on its left edge, swinging up toward the camera
  const ang = lift * 1.3, wv = hw * Math.cos(ang), lift3 = Math.sin(ang);
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + wv, hy - lift3 * 60); ctx.lineTo(hx + wv, hy + hh + lift3 * 60); ctx.lineTo(hx, hy + hh); ctx.closePath();
  fillStroke(ctx, shadeHex('#6a4a34', lift3 * 30), 6);
  ctx.beginPath(); ctx.moveTo(hx + wv, hy - lift3 * 60); ctx.lineTo(hx + wv + 22 * lift3, hy - lift3 * 60 + 10); ctx.lineTo(hx + wv + 22 * lift3, hy + hh + lift3 * 60 - 10); ctx.lineTo(hx + wv, hy + hh + lift3 * 60); ctx.closePath(); fillStroke(ctx, '#3a2618', 4);
  // Noá's hand gripping the board's free edge; moss-green sleeve reaching in from the right
  const handX = hx + wv + 26, handY = hy + hh - 90;
  ctx.beginPath(); ctx.moveTo(handX - 20, handY + 40); ctx.lineTo(handX + 330, H + 140); ctx.lineTo(handX + 620, H + 140); ctx.lineTo(handX + 90, handY - 20); ctx.closePath(); fillStroke(ctx, '#456f3a', 6);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(handX + 60, handY + 60); ctx.lineTo(handX + 420, H + 100); ctx.stroke();
  ellipse(ctx, handX + 20, handY, 62, 58, 0.2); fillStroke(ctx, CHARS.noa.skin, 6);
  for (let q = 0; q < 4; q++) { pathRound(ctx, handX - 50, handY - 46 + q * 26, 70, 24, 12); fillStroke(ctx, CHARS.noa.skin, 5); }
  ellipse(ctx, handX + 10, handY - 58, 34, 18, -0.5); fillStroke(ctx, CHARS.noa.skin, 5);
  // the dagger rises out of the cloth with a blue gleam
  const rise = E.out(inv(0.8, 1.6, a));
  if (rise > 0) {
    const dx = hx + hw / 2, dy = lerp(hy + hh * 0.7, hy + hh * 0.35, rise);
    glow(ctx, dx, dy - 150, 420, 'rgba(120,190,255,0.5)', rise);
    drawDagger(ctx, dx, dy, 0, 5.2);
    // gleam sweep along the blade
    const g = inv(1.4, 2.0, a);
    if (g > 0 && g < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gy = dy - 80 - g * 330; glow(ctx, dx, gy, 90, 'rgba(220,240,255,0.95)'); ctx.restore(); }
    // sparkle star
    const s2 = Math.sin(clamp(inv(1.8, 2.3, a)) * Math.PI);
    if (s2 > 0) { ctx.save(); ctx.translate(dx + 4, dy - 400); ctx.rotate(t); ctx.fillStyle = `rgba(255,255,255,${s2})`; for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, -90 * s2); ctx.lineTo(8, 0); ctx.lineTo(-8, 0); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  }
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,220,195)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  finish(ctx, t, { vignette: 0.7 });
  const fl = Math.exp(-a * 10); ctx.fillStyle = `rgba(255,255,255,${fl * 0.6})`; ctx.fillRect(0, 0, W, H);
}

// ======================= SCENE E: the choice =======================
function sceneChoice(ctx, t) {
  const a = t - T.CHOICE;
  // background: the ruins, Josué facing the two brothers, dimmed
  drawRuins(ctx, t, { t, x: 640, y: 1400, zoom: 1.1 });
  ctx.fillStyle = `rgba(8,4,16,${0.62 * E.out(inv(0, 0.5, a))})`; ctx.fillRect(0, 0, W, H);
  const pin = E.back(inv(0.15, 0.6, a));
  ctx.save(); ctx.translate(W / 2, 980); ctx.scale(pin, pin);
  // header
  ctx.textAlign = 'center';
  ctx.font = '700 46px Pixelify'; ctx.fillStyle = '#ffd35a'; ctx.fillText('O QUE VOCÊ FARIA?', 0, -430);
  ctx.font = '700 70px Pixelify'; ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(10,6,20,0.95)';
  ctx.strokeText('Se você fosse Josué…', 0, -340); ctx.fillStyle = '#fff'; ctx.fillText('Se você fosse Josué…', 0, -340);
  // options (RPG menu)
  const hiA = t > 54.8 && t < 55.9, hiB = t > 56.2 && t < 57.6, both = t > 57.6;
  [['A', 'Levar os dois', -150, hiA], ['B', 'Ir sozinho', 60, hiB]].forEach(([k, txt, y, hi], i) => {
    const on = hi || (both && Math.sin(t * 6 + i * Math.PI) > 0);
    const bw = 760, bh = 150;
    ctx.save(); ctx.translate(0, y); const sc = on ? 1.06 : 1; ctx.scale(sc, sc);
    pathRound(ctx, -bw / 2, -bh / 2, bw, bh, 18); fillStroke(ctx, on ? '#3b2a12' : '#1d1530', 8, on ? '#ffd35a' : '#c9a35a');
    pathRound(ctx, -bw / 2 + 12, -bh / 2 + 12, bw - 24, bh - 24, 12); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,211,90,0.5)'; ctx.stroke();
    ellipse(ctx, -bw / 2 + 90, 0, 48, 48); fillStroke(ctx, on ? '#ffd35a' : '#c9a35a', 5);
    ctx.font = '700 64px Pixelify'; ctx.fillStyle = '#1b1424'; ctx.fillText(k, -bw / 2 + 90, 22);
    ctx.textAlign = 'left'; ctx.font = '700 62px Pixelify'; ctx.fillStyle = on ? '#ffe9a8' : '#fff'; ctx.fillText(txt, -bw / 2 + 170, 22); ctx.textAlign = 'center';
    if (on) { ctx.fillStyle = '#ffd35a'; const bx = -bw / 2 - 50 + Math.sin(t * 10) * 8; ctx.beginPath(); ctx.moveTo(bx, -26); ctx.lineTo(bx + 34, 0); ctx.lineTo(bx, 26); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  });
  // call to action
  const cta = E.back(inv(57.6, 58.0, t));
  if (cta > 0) {
    ctx.save(); ctx.translate(0, 300); ctx.scale(cta, cta);
    pathRound(ctx, -330, -60, 660, 120, 60); fillStroke(ctx, '#ffd35a', 6, '#1b1424');
    ctx.font = '700 58px Pixelify'; ctx.fillStyle = '#1b1424'; ctx.fillText('Comente A ou B', 0, 20);
    ctx.restore();
    ctx.globalAlpha = cta; ctx.font = '700 36px Pixelify'; ctx.fillStyle = '#e8dcc0'; ctx.fillText('A resposta do livro chega no Ep. 2', 0, 440); ctx.globalAlpha = 1;
  }
  ctx.restore();
  // series badge
  ctx.textAlign = 'center'; ctx.font = '700 34px Pixelify'; ctx.fillStyle = 'rgba(255,230,180,0.85)'; ctx.fillText('O VALE DE CRISTAL · EP. 1', W / 2, 1640); ctx.textAlign = 'left';
  const fi = Math.exp(-a * 8); ctx.fillStyle = `rgba(255,255,255,${fi * 0.7})`; ctx.fillRect(0, 0, W, H);
  const fo = inv(T.END - 0.5, T.END, t); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
}

// ======================= main =======================
let _init = false;
function drawScene(ctx, t) {
  if (!_init) { paintBG(); _init = true; }
  if (t < T.BEAST) sceneHouse(ctx, t);
  else if (t < T.RUINS) sceneBeast(ctx, t);
  else if (t < T.DAGGER) sceneRuins(ctx, t);
  else if (t < T.CHOICE) sceneDagger(ctx, t);
  else sceneChoice(ctx, t);
  if (t < T.CHOICE) drawCaption(ctx, t, SAY.filter((c, i) => !(SAY[i + 1] && t >= SAY[i + 1].t0)), 330);
  // opening badge
  const b = inv(0.2, 0.6, t) * (1 - inv(3.2, 3.6, t));
  if (b > 0) { ctx.save(); ctx.globalAlpha = b; ctx.textAlign = 'center'; ctx.font = '700 38px Pixelify'; ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(10,6,20,0.9)';
    ctx.strokeText('O VALE DE CRISTAL · EP. 1', W / 2, 170); ctx.fillStyle = '#ffd9a0'; ctx.fillText('O VALE DE CRISTAL · EP. 1', W / 2, 170); ctx.restore(); }
  const fi = 1 - inv(0, 0.4, t); if (fi > 0) { ctx.fillStyle = `rgba(0,0,0,${fi})`; ctx.fillRect(0, 0, W, H); }
}
