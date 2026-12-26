// Test scene (~10.5s): night bedroom, Ravi at the window, Noá in bed, the door explodes.
const DURATION = 10.8;

// audio placement (seconds on the timeline) — word times come from ElevenLabs alignment
const A_RAVI = 0.55, A_NOA = 3.0;
const CUES = [
  { who: 'RAVI', color: '#7c5634', t0: A_RAVI + 0.08, t1: A_RAVI + 2.4, text: 'As pessoas lá fora estão agitadas.', keys: ['agitadas'] },
  { who: 'NOÁ', color: '#456f3a', t0: A_NOA + 0.8, t1: A_NOA + 3.28, text: 'Deve ser mais um ladrão de frutas…', keys: ['ladrão', 'frutas'] },
];
const T_RUMBLE = 7.0, T_BOOM = 7.75;

// ---------- static background, painted once ----------
let BG = null;
function paintBG() {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); const r = rng(42);
  // back wall: vertical planks
  const wallG = g.createLinearGradient(0, 0, 0, 1360);
  wallG.addColorStop(0, '#1d1a33'); wallG.addColorStop(1, '#2c2640');
  g.fillStyle = wallG; g.fillRect(0, 0, W, 1360);
  for (let x = -20; x < W; x += 92) {
    const w = 92, tone = r() * 14 - 7;
    g.fillStyle = shadeHex('#2f2944', tone); g.fillRect(x, 120, w - 6, 1240);
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x + w - 6, 120, 6, 1240);
    g.fillStyle = 'rgba(255,255,255,0.04)'; g.fillRect(x + 4, 120, 4, 1240);
    // wood grain
    g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 2;
    for (let k = 0; k < 5; k++) { const gx = x + 12 + r() * (w - 30); g.beginPath(); g.moveTo(gx, 130); g.bezierCurveTo(gx + 8, 500, gx - 8, 900, gx + 4, 1350); g.stroke(); }
    // knots
    if (r() > 0.5) { g.fillStyle = 'rgba(0,0,0,0.25)'; ellipse(g, x + 20 + r() * 50, 300 + r() * 900, 7, 11); g.fill(); }
  }
  // ceiling beam + rafters
  g.fillStyle = '#16121f'; g.fillRect(0, 0, W, 130);
  for (let x = 40; x < W; x += 260) { pathRound(g, x, 0, 70, 150, 6); fillStroke(g, '#3a2a22', 6); g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(x + 8, 0, 8, 140); }
  pathRound(g, -10, 110, W + 20, 56, 4); fillStroke(g, '#4a3428', 6);
  g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(0, 118, W, 8);
  // skirting
  g.fillStyle = '#231b18'; g.fillRect(0, 1330, W, 34);
  // floor (perspective planks)
  const fl = g.createLinearGradient(0, 1360, 0, H);
  fl.addColorStop(0, '#3a2a24'); fl.addColorStop(1, '#22171a');
  g.fillStyle = fl; g.fillRect(0, 1360, W, H - 1360);
  g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 4;
  for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(W / 2 + i * 70, 1360); g.lineTo(W / 2 + i * 260, H); g.stroke(); }
  for (let y = 1400, k = 0; y < H; y += 40 + k * 16, k++) { g.globalAlpha = 0.25; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); g.globalAlpha = 1; }
  // rug
  g.save(); g.translate(560, 1560); g.scale(1, 0.32);
  ellipse(g, 0, 0, 380, 300); fillStroke(g, '#5b2730', 10);
  ellipse(g, 0, 0, 320, 250); g.lineWidth = 10; g.strokeStyle = '#c99a4a'; g.stroke();
  ellipse(g, 0, 0, 220, 170); g.lineWidth = 8; g.strokeStyle = '#7d3a40'; g.stroke();
  g.restore();
  // shelf with pots and fruit bowl
  pathRound(g, 110, 1010, 330, 22, 4); fillStroke(g, '#5a3d2c', 5);
  [[150, 'pot'], [210, 'pot2'], [300, 'bowl'], [400, 'jar']].forEach(([x, k]) => {
    if (k === 'pot') { g.beginPath(); g.moveTo(x - 22, 1010); g.quadraticCurveTo(x - 30, 960, x - 12, 950); g.lineTo(x + 12, 950); g.quadraticCurveTo(x + 30, 960, x + 22, 1010); g.closePath(); fillStroke(g, '#9a5a3a', 5); }
    if (k === 'pot2') { ellipse(g, x, 985, 24, 26); fillStroke(g, '#6f7f8f', 5); g.fillRect(x - 8, 952, 16, 12); }
    if (k === 'bowl') { [[-24, '#c8463a'], [0, '#e2a23a'], [22, '#7aa03a'], [-10, '#b34a8a'], [12, '#c8463a']].forEach(([dx, cc], i) => { ellipse(g, x + dx, 982 - (i > 2 ? 14 : 0), 14, 14); fillStroke(g, cc, 4); }); g.beginPath(); g.moveTo(x - 44, 990); g.quadraticCurveTo(x, 1030, x + 44, 990); g.closePath(); fillStroke(g, '#a8784a', 5); }
    if (k === 'jar') { pathRound(g, x - 16, 962, 32, 48, 8); fillStroke(g, '#8fa8b8', 5); }
  });
  // hanging herbs
  for (let i = 0; i < 3; i++) { const x = 700 + i * 50; g.strokeStyle = '#2a1e18'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 166); g.lineTo(x, 230); g.stroke(); for (let k = 0; k < 6; k++) { ellipse(g, x + (k % 2 ? 8 : -8), 230 + k * 10, 10, 6, k % 2 ? 0.6 : -0.6); fillStroke(g, '#4f6b3a', 3); } }
  BG = c;
}

// ---------- pieces ----------
function drawWindow(ctx, t) {
  const x = 150, y = 420, w = 360, h = 430;
  // sky
  ctx.save(); pathRound(ctx, x, y, w, h, 10); ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#0d1638'); sky.addColorStop(1, '#3b3a6a');
  ctx.fillStyle = sky; ctx.fillRect(x, y, w, h);
  const r = rng(9);
  for (let i = 0; i < 40; i++) { const sx = x + r() * w, sy = y + r() * h * 0.6, tw2 = 0.5 + 0.5 * Math.sin(t * 3 + i); ctx.fillStyle = `rgba(255,255,230,${0.3 + tw2 * 0.6})`; ctx.fillRect(sx, sy, 3, 3); }
  // moon
  glow(ctx, x + 270, y + 100, 120, 'rgba(220,225,255,0.5)');
  ellipse(ctx, x + 270, y + 100, 36, 36); ctx.fillStyle = '#f2f0dc'; ctx.fill();
  ellipse(ctx, x + 258, y + 92, 8, 8); ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fill();
  // unrest outside: orange glow rising
  const unrest = inv(0.2, 2.5, t);
  glow(ctx, x + 120, y + h, 300, 'rgba(255,120,40,0.65)', unrest * (0.7 + 0.3 * noise1(t * 4, 5)));
  // rooftops of Tsala
  ctx.fillStyle = '#121027';
  ctx.beginPath(); ctx.moveTo(x, y + h);
  [[0, 300], [50, 300], [80, 260], [110, 300], [150, 300], [150, 240], [175, 210], [200, 240], [200, 300], [260, 290], [290, 250], [320, 290], [360, 290], [360, h]].forEach(([px, py]) => ctx.lineTo(x + px, y + py));
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  // lit windows in houses
  ctx.fillStyle = `rgba(255,190,90,${0.6 + 0.4 * unrest})`; ctx.fillRect(x + 30, y + 330, 12, 14); ctx.fillRect(x + 176, y + 270, 10, 14); ctx.fillRect(x + 300, y + 320, 12, 14);
  // running silhouettes + torches
  for (let i = 0; i < 4; i++) {
    const st = 0.6 + i * 0.9, ph = (t - st) / 1.6; if (ph < 0 || ph > 1) continue;
    const dir = i % 2 ? -1 : 1, px = dir > 0 ? lerp(x - 40, x + w + 40, ph) : lerp(x + w + 40, x - 40, ph), py = y + h - 40 + Math.abs(Math.sin(ph * 18)) * -8;
    ctx.fillStyle = '#0a0816';
    ellipse(ctx, px, py - 56, 12, 12); ctx.fill(); pathRound(ctx, px - 14, py - 44, 28, 50, 8); ctx.fill();
    if (i !== 2) { ctx.fillRect(px + dir * 14, py - 70, 4, 40); glow(ctx, px + dir * 16, py - 76, 60, 'rgba(255,160,60,0.9)'); ellipse(ctx, px + dir * 16, py - 78, 6, 9); ctx.fillStyle = '#ffd27a'; ctx.fill(); }
  }
  ctx.restore();
  // frame + mullions
  ctx.lineWidth = 18; ctx.strokeStyle = '#4a3428'; pathRound(ctx, x, y, w, h, 10); ctx.stroke();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * 0.45); ctx.lineTo(x + w, y + h * 0.45); ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = OUT; pathRound(ctx, x - 9, y - 9, w + 18, h + 18, 14); ctx.stroke();
  // sill
  pathRound(ctx, x - 30, y + h + 4, w + 60, 26, 6); fillStroke(ctx, '#5a3d2c', 5);
  // curtains swaying
  const sw = Math.sin(t * 1.3) * 6;
  [[x - 40, 1], [x + w + 40, -1]].forEach(([cx, d]) => {
    ctx.beginPath(); ctx.moveTo(cx - d * 10, y - 40); ctx.lineTo(cx + d * 80, y - 40);
    ctx.quadraticCurveTo(cx + d * 40 + sw, y + 240, cx + d * 70 + sw * 1.5, y + h + 20);
    ctx.lineTo(cx - d * 20 + sw, y + h + 30); ctx.quadraticCurveTo(cx - d * 10, y + 200, cx - d * 10, y - 40); ctx.closePath();
    fillStroke(ctx, '#6b2b3a', 5);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx + d * 30, y - 30); ctx.quadraticCurveTo(cx + d * 20 + sw, y + 200, cx + d * 34 + sw, y + h + 20); ctx.stroke();
  });
  pathRound(ctx, x - 70, y - 54, w + 140, 18, 8); fillStroke(ctx, '#3a2a22', 5);
}

function drawMoonShaft(ctx, t, dim) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.16 * dim;
  const g = ctx.createLinearGradient(330, 640, 600, 1600);
  g.addColorStop(0, 'rgba(170,190,255,1)'); g.addColorStop(1, 'rgba(170,190,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(150, 640); ctx.lineTo(510, 640); ctx.lineTo(980, 1700); ctx.lineTo(380, 1760); ctx.closePath(); ctx.fill();
  ctx.restore();
  // dust motes inside shaft
  const r = rng(77);
  for (let i = 0; i < 45; i++) {
    const bx = 250 + r() * 500, by = 700 + r() * 900, sp = 8 + r() * 14;
    const px = bx + Math.sin(t * 0.6 + i) * 30 + (by - 700) * 0.35, py = by + ((t * sp) % 120) - 60;
    ctx.fillStyle = `rgba(220,230,255,${(0.25 + 0.35 * Math.sin(t * 2 + i * 3)) * dim})`; ctx.fillRect(px, py, 3, 3);
  }
}

function drawDoor(ctx, t) {
  const x = 650, y = 760, w = 270, h = 590;
  // frame
  pathRound(ctx, x - 26, y - 26, w + 52, h + 26, 10); fillStroke(ctx, '#3e2c22', 6);
  if (t < T_BOOM) {
    const rattle = t > T_RUMBLE ? noise1(t * 60, 4) * 5 * inv(T_RUMBLE, T_BOOM, t) : 0;
    ctx.save(); ctx.translate(rattle, 0);
    // planks
    for (let i = 0; i < 4; i++) { pathRound(ctx, x + i * (w / 4), y, w / 4, h, 3); fillStroke(ctx, shadeHex('#6a4a34', (i % 2) * 8 - 4), 5); }
    // light leaking through cracks before blast
    const leak = inv(T_RUMBLE, T_BOOM, t);
    if (leak > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,150,60,${leak * 0.9})`; for (let i = 1; i < 4; i++) ctx.fillRect(x + i * (w / 4) - 2, y, 4, h); ctx.fillRect(x, y + h - 4, w, 6); ctx.restore(); }
    // iron bands + ring
    [y + 90, y + h - 120].forEach(by => { pathRound(ctx, x - 6, by, w + 12, 26, 5); fillStroke(ctx, '#3c3d48', 5); for (let k = 0; k < 5; k++) { ellipse(ctx, x + 20 + k * 58, by + 13, 5, 5); ctx.fillStyle = '#8e909c'; ctx.fill(); } });
    ellipse(ctx, x + w - 50, y + h / 2, 22, 22); ctx.lineWidth = 7; ctx.strokeStyle = '#2a2a33'; ctx.stroke();
    ctx.restore();
  } else {
    // blown open: copper fire-lit outside, smoke, soldiers stepping in
    ctx.save(); pathRound(ctx, x, y, w, h, 3); ctx.clip();
    const sky = ctx.createLinearGradient(0, y, 0, y + h);
    sky.addColorStop(0, '#c4572a'); sky.addColorStop(0.6, '#e8913f'); sky.addColorStop(1, '#5a2a1e');
    ctx.fillStyle = sky; ctx.fillRect(x, y, w, h);
    // burning houses far away
    ctx.fillStyle = '#3a1612'; ctx.beginPath(); ctx.moveTo(x, y + h * 0.7); [[0, 0.62], [60, 0.55], [90, 0.64], [150, 0.5], [200, 0.6], [270, 0.56]].forEach(([px, py]) => ctx.lineTo(x + px, y + h * py)); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.fill();
    for (let i = 0; i < 6; i++) glow(ctx, x + 30 + i * 45, y + h * 0.56 + Math.sin(t * 8 + i) * 4, 50, 'rgba(255,200,80,0.8)');
    // soldiers
    const st = inv(T_BOOM + 0.6, T_BOOM + 2.2, t);
    drawSoldierSil(ctx, x + 70 + st * 30, y + h + 30, 1.0 + st * 0.25, t, 0);
    drawSoldierSil(ctx, x + 200 - st * 10, y + h + 10, 0.85 + st * 0.2, t, 2);
    // drifting smoke in doorway
    for (let i = 0; i < 8; i++) { const a = (t * 0.4 + i / 8) % 1; ellipse(ctx, x + w * ((i * 0.37) % 1) + a * 40, y + h * (1 - a), 60 + a * 50, 50 + a * 40); ctx.fillStyle = `rgba(60,40,40,${0.35 * (1 - a)})`; ctx.fill(); }
    ctx.restore();
    // broken plank stubs on hinges
    pathRound(ctx, x - 4, y + 60, 30, 160, 3); fillStroke(ctx, '#5a3e2c', 5);
    ctx.beginPath(); ctx.moveTo(x - 4, y + h - 200); ctx.lineTo(x + 40, y + h - 220); ctx.lineTo(x + 22, y + h - 150); ctx.lineTo(x + 50, y + h - 120); ctx.lineTo(x - 4, y + h - 90); ctx.closePath(); fillStroke(ctx, '#5a3e2c', 5);
  }
}

function drawTable(ctx, t, blast) {
  // small bedside table with candle
  const x = 560, y = 1440;
  pathRound(ctx, x - 70, y - 120, 140, 22, 5); fillStroke(ctx, '#5a3d2c', 5);
  pathRound(ctx, x - 60, y - 100, 16, 100, 3); fillStroke(ctx, '#47301f', 5);
  pathRound(ctx, x + 44, y - 100, 16, 100, 3); fillStroke(ctx, '#47301f', 5);
  // cup that rattles then falls
  const fall = inv(T_BOOM, T_BOOM + 0.5, t);
  const jig = t > T_RUMBLE && t < T_BOOM ? Math.abs(noise1(t * 50, 6)) * 6 : 0;
  ctx.save(); ctx.translate(x + 40 + fall * 60, y - 120 - jig + fall * fall * 120); ctx.rotate(fall * 2.4);
  pathRound(ctx, -14, -34, 28, 34, 6); fillStroke(ctx, '#7f8fa0', 4); ctx.restore();
  // candle
  pathRound(ctx, x - 30, y - 128, 44, 10, 4); fillStroke(ctx, '#8a6a3a', 4);
  pathRound(ctx, x - 18, y - 190, 20, 64, 4); fillStroke(ctx, '#efe2c0', 4);
  const out = blast > 0.02; // blast blows the candle out
  if (!out) {
    const fl = noise1(t * 9, 8);
    glow(ctx, x - 8, y - 214, 260, 'rgba(255,170,70,0.55)', 0.85 + fl * 0.15);
    ctx.beginPath(); ctx.moveTo(x - 8, y - 236 - fl * 6); ctx.quadraticCurveTo(x + 4, y - 210, x - 8, y - 196); ctx.quadraticCurveTo(x - 20, y - 210, x - 8, y - 236 - fl * 6); ctx.fillStyle = '#ffd76a'; ctx.fill();
    ellipse(ctx, x - 8, y - 206, 3, 6); ctx.fillStyle = '#fff6d8'; ctx.fill();
  } else {
    // smoke wisp
    for (let i = 0; i < 5; i++) { const a = clamp((t - T_BOOM) * 0.8 - i * 0.12); if (a <= 0) continue; ellipse(ctx, x - 8 + Math.sin(a * 6 + i) * 12, y - 200 - a * 140, 6 + a * 14, 6 + a * 14); ctx.fillStyle = `rgba(190,190,200,${0.3 * (1 - a)})`; ctx.fill(); }
  }
}

function drawBed(ctx, t, noaPose) {
  const bx = 820, by = 1700;
  // headboard
  pathRound(ctx, bx - 260, by - 330, 40, 330, 8); fillStroke(ctx, '#5a3d2c', 6);
  pathRound(ctx, bx - 280, by - 350, 80, 30, 10); fillStroke(ctx, '#6a4a34', 6);
  // frame
  pathRound(ctx, bx - 250, by - 110, 520, 110, 12); fillStroke(ctx, '#6a4a34', 6);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(bx - 244, by - 40, 508, 30);
  // mattress
  pathRound(ctx, bx - 240, by - 170, 500, 80, 30); fillStroke(ctx, '#e8dcc0', 6);
  // pillow
  const sit = noaPose.sit;
  ctx.save(); ctx.translate(bx - 150, by - 200); ctx.rotate(-0.12);
  ellipse(ctx, 0, 0, 100, 46); fillStroke(ctx, '#f3ecd8', 6); ctx.restore();
  // Noá's head on pillow (sleeping) -> sits up on boom
  ctx.save();
  ctx.translate(bx - 150 + sit * 30, by - 250 - sit * 70);
  ctx.rotate(lerp(noaPose.tilt, 0.05, sit));
  ctx.scale(0.72, 0.72);
  if (sit > 0.05) { ctx.save(); ctx.translate(0, 250); drawTorso(ctx, CHARS.noa, {}); drawArm(ctx, CHARS.noa, 44, -0.9 * sit, false, {}); drawArm(ctx, CHARS.noa, -44, 0.9 * sit, true, {}); ctx.restore(); }
  drawHead(ctx, CHARS.noa, noaPose);
  ctx.restore();
  // blanket (green quilt) with breathing bump
  const breathe = Math.sin(t * 1.6) * 6 * (1 - sit);
  const turn = noaPose.roll;
  ctx.beginPath();
  ctx.moveTo(bx - 200 + sit * 60, by - 180 - sit * 10);
  ctx.bezierCurveTo(bx - 120, by - 240 - breathe - turn * 20 + sit * 50, bx + 80, by - 230 - breathe + turn * 10 + sit * 40, bx + 268, by - 160);
  ctx.lineTo(bx + 268, by - 70); ctx.quadraticCurveTo(bx + 10, by - 40, bx - 230, by - 80); ctx.closePath();
  fillStroke(ctx, '#3f6a4a', 6);
  // quilt pattern
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 4;
  for (let i = -4; i < 12; i++) { ctx.beginPath(); ctx.moveTo(bx - 260 + i * 60, by - 260); ctx.lineTo(bx - 140 + i * 60, by - 40); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx - 140 + i * 60, by - 260); ctx.lineTo(bx - 260 + i * 60, by - 40); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(bx - 260, by - 110, 560, 80);
  ctx.restore();
  // blanket fold
  ctx.beginPath(); ctx.moveTo(bx - 200 + sit * 60, by - 180 - sit * 10); ctx.bezierCurveTo(bx - 120, by - 240 - breathe - turn * 20 + sit * 50, bx + 80, by - 230 - breathe + sit * 40, bx + 268, by - 160);
  ctx.lineWidth = 16; ctx.strokeStyle = '#e8dcc0'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
  // little hand over blanket while asleep
  if (sit < 0.3) { ellipse(ctx, bx - 60, by - 222 - breathe, 16, 13); fillStroke(ctx, CHARS.noa.skin, 5); }
  // footboard
  pathRound(ctx, bx + 250, by - 250, 36, 250, 8); fillStroke(ctx, '#5a3d2c', 6);
}

// ---------- particles ----------
const SPL = new Particles(5), DUST = new Particles(11), EMB = new Particles(23), CEIL = new Particles(31);
function setupParticles() {
  const cx = 785, cy = 1050;
  // big door planks flying toward camera
  SPL.burst(T_BOOM, 7, (r, i) => ({ x: cx + (r() - 0.5) * 200, y: cy + (r() - 0.5) * 380, vx: (r() - 0.5) * 1400 - 200, vy: -200 - r() * 600, g: 1600, life: 2.2, rot: r() * 3, vr: (r() - 0.5) * 9, big: true, w: 50 + r() * 30, h: 160 + r() * 140, zs: 1.6 + r() * 1.2 }));
  SPL.burst(T_BOOM, 60, (r) => ({ x: cx + (r() - 0.5) * 220, y: cy + (r() - 0.5) * 420, vx: (r() - 0.5) * 2400, vy: -300 - r() * 1200, g: 2200, drag: 1.2, life: 1.6 + r(), rot: r() * 6, vr: (r() - 0.5) * 20, w: 8 + r() * 10, h: 20 + r() * 40 }));
  DUST.burst(T_BOOM, 26, (r) => ({ x: cx + (r() - 0.5) * 300, y: cy + 100 + (r() - 0.5) * 500, vx: (r() - 0.5) * 900, vy: (r() - 0.6) * 400, drag: 1.6, life: 2.6 + r() * 0.8, size: 90 + r() * 120 }));
  EMB.burst(T_BOOM + 0.05, 70, (r) => ({ x: cx + (r() - 0.5) * 240, y: cy + (r() - 0.5) * 500, vx: (r() - 0.5) * 1600, vy: -200 - r() * 900, g: -60, drag: 0.9, life: 1.8 + r() * 1.6, sz: 3 + r() * 5 }));
  // ceiling dust falling during rumble + after boom
  CEIL.burst(T_RUMBLE, 40, (r) => ({ x: r() * W, y: 160, vx: (r() - 0.5) * 30, vy: 60 + r() * 120, g: 300, life: 3.5, t0: T_RUMBLE + r() * 0.8, sz: 2 + r() * 3 }));
  CEIL.burst(T_BOOM, 80, (r) => ({ x: r() * W, y: 160, vx: (r() - 0.5) * 60, vy: 100 + r() * 200, g: 500, life: 3, t0: T_BOOM + r() * 0.6, sz: 2 + r() * 4 }));
}

// ---------- main draw ----------
function drawScene(ctx, t) {
  if (!BG) { paintBG(); setupParticles(); }
  const boom = t >= T_BOOM;
  const sinceBoom = t - T_BOOM;
  const blast = boom ? 1 : 0;

  // camera: slow push, then shake + punch on explosion
  const shake = (t > T_RUMBLE && t < T_BOOM ? 6 * inv(T_RUMBLE, T_BOOM, t) : 0) + (boom ? 55 * Math.exp(-sinceBoom * 3.2) : 0);
  const zoom = 1.22 + 0.06 * E.inOut(inv(0, T_RUMBLE, t)) + (boom ? 0.07 * E.out(inv(0, 0.25, sinceBoom)) - 0.03 * inv(0.25, 2, sinceBoom) : 0);
  const cam = { t, x: 600 + (boom ? 30 * E.inOut(inv(0, 2, sinceBoom)) : 0), y: 1180, zoom, shake };

  ctx.save();
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  applyCamera(ctx, cam);
  ctx.drawImage(BG, 0, 0);
  drawWindow(ctx, t);
  drawDoor(ctx, t);
  drawMoonShaft(ctx, t, boom ? 0.3 : 1);

  drawTable(ctx, t, blast);
  // RAVI: peeks out the window, then walks to the bed whispering
  const rTalk = talk(t, CUES, 'RAVI');
  const toNoa = E.inOut(inv(A_RAVI - 0.1, A_RAVI + 0.35, t)) * (1 - E.inOut(inv(T_RUMBLE, T_RUMBLE + 0.3, t)));
  const toDoor = E.inOut(inv(T_RUMBLE, T_RUMBLE + 0.3, t));
  const jump = boom ? Math.max(0, Math.sin(clamp(sinceBoom / 0.45) * Math.PI)) * 70 : 0;
  const recoil = boom ? E.out(inv(0, 0.4, sinceBoom)) : 0;
  const blinkR = (t % 3.1 > 3.0) ? 1 : 0;
  const wk = inv(A_RAVI + 0.1, A_RAVI + 1.7, t), walking = wk > 0 && wk < 1;
  const step = walking ? Math.sin(wk * Math.PI * 6) : 0;
  const rx = lerp(300, 470, E.inOut(wk));
  drawChar(ctx, CHARS.ravi, {
    x: rx - recoil * 70, y: 1450 - jump - (walking ? Math.abs(step) * 10 : 0), s: 1.05,
    face: toNoa > 0.5 || toDoor > 0.5 ? 1 : -1,
    turn: lerp(lerp(-0.7, 0.6, toNoa), 0.9, toDoor) * (toNoa > 0.5 || toDoor > 0.5 ? 1 : 1),
    look: [lerp(-1, 1, Math.max(toNoa, toDoor)), toDoor > 0.5 ? -0.4 : 0.3],
    lean: Math.sin(t * 1.4) * 0.02 - recoil * 0.12 + (toNoa * 0.04),
    bob: Math.sin(t * 2.2) * 3,
    open: boom ? 1.35 : (toDoor > 0.2 ? 1.15 : 1), blink: boom ? 0 : blinkR,
    mouth: boom ? 0.9 * E.out(inv(0, 0.2, sinceBoom)) : rTalk * 0.55,
    smile: boom ? -0.6 : (toDoor > 0.2 ? -0.3 : 0.1),
    brow: boom ? 1 : (toDoor > 0.2 ? 0.8 : 0.5),
    armF: boom ? -2.3 : lerp(-0.1, -0.5, rTalk > 0 ? 1 : 0) + Math.sin(t * 7) * 0.1 * (rTalk > 0 ? 1 : 0),
    armB: boom ? 2.2 : (toNoa > 0.5 ? 0.5 : 0.08),
    legF: boom ? -0.3 : step * 0.45, legB: boom ? 0.3 : -step * 0.45,
    prop: 'notebook',
  });

  // NOÁ in bed
  const nTalk = talk(t, CUES, 'NOÁ');
  const roll = E.inOut(inv(A_NOA, A_NOA + 0.6, t));
  const sit = boom ? E.back(inv(0.05, 0.45, sinceBoom)) : 0;
  drawBed(ctx, t, {
    tilt: lerp(-0.5, 0.35, roll) + Math.sin(t * 1.6) * 0.02, roll, sit: clamp(sit, 0, 1.1),
    turn: lerp(0.2, -0.4, roll) + sit * 0.6,
    open: boom ? 1.4 : (roll > 0.2 && t < A_NOA + 3.6 ? 0.32 : 0), blink: 0,
    mouth: boom ? 0.85 : nTalk * 0.4, smile: boom ? -0.6 : (roll > 0 ? 0.1 : 0.5),
    brow: boom ? 1 : 0, look: [1, -0.2],
  });

  // ---- explosion FX (world space) ----
  if (boom) {
    // shockwave ring
    const sw = inv(0, 0.5, sinceBoom);
    if (sw < 1) { ctx.save(); ctx.globalAlpha = (1 - sw) * 0.6; ctx.lineWidth = 40 * (1 - sw); ctx.strokeStyle = '#ffe2b0'; ellipse(ctx, 785, 1050, 100 + sw * 900, 80 + sw * 700); ctx.stroke(); ctx.restore(); }
    // fire light flooding the room
    glow(ctx, 785, 1100, 1100, 'rgba(255,130,50,0.55)', 0.6 + 0.4 * Math.exp(-sinceBoom * 2) + noise1(t * 6, 12) * 0.08);
    DUST.each(t, (p, x, y, k) => { ellipse(ctx, x, y, p.size * (0.5 + k * 1.2), p.size * (0.45 + k)); ctx.fillStyle = `rgba(90,70,70,${0.55 * (1 - k)})`; ctx.fill(); });
    SPL.each(t, (p, x, y, k, a) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(p.rot + p.vr * a);
      if (p.big) { const zs = 1 + (p.zs - 1) * k; ctx.scale(zs, zs); pathRound(ctx, -p.w / 2, -p.h / 2, p.w, p.h, 4); fillStroke(ctx, '#6a4a34', 5); ctx.fillStyle = '#3c3d48'; ctx.fillRect(-p.w / 2, -p.h * 0.2, p.w, 14); }
      else { ctx.fillStyle = '#7a5638'; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h); }
      ctx.restore();
    });
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    EMB.each(t, (p, x, y, k) => { const fl = 0.6 + 0.4 * Math.sin(t * 30 + p.x); ctx.fillStyle = `rgba(255,${150 + 80 * (1 - k) | 0},60,${(1 - k) * fl})`; ctx.fillRect(x + Math.sin(t * 5 + p.y) * 12, y, p.sz, p.sz); });
    ctx.restore();
  }
  CEIL.each(t, (p, x, y, k) => { ctx.fillStyle = `rgba(200,180,160,${0.7 * (1 - k)})`; ctx.fillRect(x, y, p.sz, p.sz * 2); });

  ctx.restore();

  // ---- screen-space post ----
  // night grade before boom, warm after
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = boom ? `rgba(255,${200 + 30 * inv(0, 2, sinceBoom) | 0},170,1)` : 'rgb(150,160,215)';
  ctx.fillRect(0, 0, W, H); ctx.restore();
  if (!boom) glow(ctx, 470, 1330, 380, 'rgba(255,160,70,0.25)', 0.9 + noise1(t * 9, 8) * 0.1); // candle bounce
  // white flash
  if (boom) { const f = Math.exp(-sinceBoom * 7); ctx.fillStyle = `rgba(255,245,225,${f})`; ctx.fillRect(0, 0, W, H); }
  finish(ctx, t, { vignette: 0.6 });
  // impact frame: 2 frames of inverted silhouette, anime style
  if (boom && sinceBoom < 0.07) { ctx.save(); ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }

  drawCaption(ctx, t, CUES, 330);

  // fade in / out
  const fi = 1 - inv(0, 0.5, t), fo = inv(DURATION - 0.6, DURATION, t);
  if (fi + fo > 0) { ctx.fillStyle = `rgba(0,0,0,${Math.max(fi, fo)})`; ctx.fillRect(0, 0, W, H); }
}
