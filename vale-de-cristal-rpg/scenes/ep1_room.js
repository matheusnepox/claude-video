// Ep.1 room set: the brothers' house in Elliyah (dawn), its destruction and the ruins.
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


// ---------- timeline marks ----------
const T = { RUMBLE: 14.6, BOOM: 15.6, WALL: 18.0, BEAST: 19.2, RUINS: 22.2, DAGGER: 50.1, CHOICE: 52.6, END: 60.3 };

// ---------- outside: copper dawn over the fields of Elliyah ----------
function drawOutside(ctx, t, x0, y0, x1, y1, opts = {}) {
  const hz = opts.horizon ?? 1060;
  const sky = ctx.createLinearGradient(0, y0, 0, hz);
  sky.addColorStop(0, '#2a1a3a'); sky.addColorStop(0.45, '#8c3a3a'); sky.addColorStop(0.8, '#d9692f'); sky.addColorStop(1, '#f6b25a');
  ctx.fillStyle = sky; ctx.fillRect(x0, y0, x1 - x0, hz - y0 + 2);
  glow(ctx, opts.sunX ?? 520, hz + 10, 520, 'rgba(255,200,110,0.75)');
  // streaky clouds
  ctx.save(); ctx.globalAlpha = 0.5;
  for (let i = 0; i < 6; i++) { const cy = y0 + 120 + i * 70, cx = ((i * 233 + t * 12) % 1400) - 200; ctx.fillStyle = i % 2 ? '#f08a4a' : '#b8503c'; pathRound(ctx, cx, cy, 380 - i * 30, 16, 8); ctx.fill(); }
  ctx.restore();
  // far hills
  ctx.fillStyle = '#5b2a36'; ctx.beginPath(); ctx.moveTo(x0, hz);
  for (let x = x0; x <= x1; x += 40) ctx.lineTo(x, hz - 40 - 30 * Math.sin(x * 0.006) - 18 * Math.sin(x * 0.017));
  ctx.lineTo(x1, hz + 400); ctx.lineTo(x0, hz + 400); ctx.fill();
  // smoke columns from burning houses
  for (let i = 0; i < 3; i++) {
    const sx = 180 + i * 330, base = hz - 20;
    for (let k = 0; k < 9; k++) { const a = ((t * 0.25 + k / 9 + i * 0.3) % 1); ellipse(ctx, sx + a * 90 + Math.sin(a * 6 + i) * 20, base - a * 520, 30 + a * 70, 26 + a * 60); ctx.fillStyle = `rgba(50,30,40,${0.45 * (1 - a)})`; ctx.fill(); }
    glow(ctx, sx, base, 70, 'rgba(255,150,60,0.8)', 0.6 + 0.4 * noise1(t * 5 + i, 3));
  }
  // near field
  const fg = ctx.createLinearGradient(0, hz, 0, y1);
  fg.addColorStop(0, '#6a4a2a'); fg.addColorStop(1, '#3a2a1c');
  ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(x0, hz + 10);
  for (let x = x0; x <= x1; x += 60) ctx.lineTo(x, hz + 10 + 14 * Math.sin(x * 0.01 + 1));
  ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.fill();
  // fence posts
  ctx.fillStyle = '#2a1a14';
  for (let x = x0 + 30; x < x1; x += 110) { ctx.fillRect(x, hz + 30, 10, 60); }
  ctx.fillRect(x0, hz + 46, x1 - x0, 6);
  if (opts.beast) drawBeast(ctx, t, opts.beast.x, hz + 6, opts.beast.s, opts.beast);
}

// ---------- the Beast of Qayin: a colossal burning bull-shaped silhouette with many fire eyes ----------
function drawBeast(ctx, t, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.face ?? 1), s);
  const step = t * 1.6;
  glow(ctx, 0, -260, 700, 'rgba(255,90,30,0.55)', 0.8 + 0.2 * noise1(t * 3, 9));
  // legs (walking)
  ctx.fillStyle = '#140608';
  [[-230, 0], [-140, 1], [150, 0.5], [240, 1.5]].forEach(([lx, ph]) => {
    const a = Math.sin(step + ph * Math.PI) * 0.25;
    ctx.save(); ctx.translate(lx, -200); ctx.rotate(a); pathRound(ctx, -34, 0, 68, 210, 24); ctx.fill(); ctx.restore();
  });
  // body
  ctx.beginPath();
  ctx.moveTo(-330, -230);
  ctx.bezierCurveTo(-360, -380, -200, -470, -40, -450);   // back
  ctx.bezierCurveTo(80, -520, 230, -500, 290, -420);       // hump
  ctx.bezierCurveTo(360, -420, 430, -380, 450, -320);      // neck to head
  ctx.lineTo(520, -250); ctx.lineTo(470, -190);            // snout
  ctx.bezierCurveTo(400, -200, 330, -200, 300, -190);
  ctx.bezierCurveTo(200, -150, -200, -150, -330, -230);
  ctx.closePath(); ctx.save(); ctx.shadowColor = 'rgba(255,110,30,0.95)'; ctx.shadowBlur = 60; ctx.fillStyle = '#140608'; ctx.fill(); ctx.fill(); ctx.restore();
  // horns
  ctx.beginPath(); ctx.moveTo(420, -380); ctx.bezierCurveTo(440, -470, 520, -500, 560, -470); ctx.bezierCurveTo(510, -470, 470, -430, 450, -360); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(380, -390); ctx.bezierCurveTo(370, -480, 300, -520, 260, -500); ctx.bezierCurveTo(310, -480, 340, -440, 350, -380); ctx.closePath(); ctx.fill();
  // fire veins under the skin
  ctx.save(); ctx.clip(); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const bx = -250 + i * 150, pu = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.3);
    ctx.strokeStyle = `rgba(255,${90 + 60 * pu | 0},30,${0.25 + 0.35 * pu})`; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(bx, -210); ctx.bezierCurveTo(bx + 60, -260 + noise1(t * 2 + i, 4) * 30, bx - 40, -330, bx + 30, -410); ctx.stroke(); }
  ctx.restore();
  // flame tongues along the back
  for (let i = 0; i < 22; i++) {
    const u = i / 21, fx = lerp(-320, 430, u), fy = -440 - Math.sin(u * Math.PI) * 50 + (u > 0.8 ? 80 : 0);
    const h = 60 + 50 * (0.5 + 0.5 * noise1(t * 6 + i * 1.7, 2)), w = 26;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.beginPath(); ctx.moveTo(fx - w, fy + 20); ctx.quadraticCurveTo(fx - w * 0.6 + noise1(t * 8 + i, 5) * 14, fy - h * 0.6, fx + noise1(t * 7 + i, 6) * 18, fy - h); ctx.quadraticCurveTo(fx + w * 0.6, fy - h * 0.4, fx + w, fy + 20); ctx.closePath();
    ctx.fillStyle = `rgba(255,${120 + 60 * (i % 3) | 0},40,0.75)`; ctx.fill();
    ctx.restore();
  }
  // the eyes: dozens of them, opening and looking back
  const open = o.eyes ?? 1, r = rng(1234);
  for (let i = 0; i < 34; i++) {
    const ex = -290 + r() * 700, ey = -420 + r() * 210, sz = 9 + r() * 12, delay = r() * 0.8;
    const op = clamp((open - delay * 0.6) * 2.2) * (0.75 + 0.25 * Math.sin(t * 5 + i));
    if (op <= 0.02) continue;
    glow(ctx, ex, ey, sz * 4, 'rgba(255,140,40,0.9)', op);
    ellipse(ctx, ex, ey, sz, sz * 0.55 * op); ctx.fillStyle = '#ffd27a'; ctx.fill();
    ellipse(ctx, ex - (o.look ?? 0) * sz * 0.35, ey, sz * 0.28, sz * 0.45 * op); ctx.fillStyle = '#2a0500'; ctx.fill();
  }
  ctx.restore();
}

// ---------- window at dawn ----------
function drawDawnWindow(ctx, t) {
  const x = 150, y = 420, w = 360, h = 430;
  ctx.save(); pathRound(ctx, x, y, w, h, 10); ctx.clip();
  const copper = inv(T.BOOM - 0.5, T.BOOM + 0.5, t);
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, copper ? '#4a2440' : '#1c2452'); sky.addColorStop(0.6, copper ? '#c4572a' : '#6c4a7c'); sky.addColorStop(1, copper ? '#f2a24a' : '#e89a72');
  ctx.fillStyle = sky; ctx.fillRect(x, y, w, h);
  const r = rng(9);
  for (let i = 0; i < 26; i++) { const sx = x + r() * w, sy = y + r() * h * 0.45, tw2 = 0.5 + 0.5 * Math.sin(t * 3 + i); ctx.fillStyle = `rgba(255,255,230,${(0.2 + tw2 * 0.4) * (1 - copper)})`; ctx.fillRect(sx, sy, 3, 3); }
  glow(ctx, x + 250, y + h, 260, 'rgba(255,190,120,0.6)');
  const unrest = inv(6.8, 9.0, t);
  glow(ctx, x + 120, y + h, 300, 'rgba(255,120,40,0.7)', unrest * (0.7 + 0.3 * noise1(t * 4, 5)));
  ctx.fillStyle = '#231833';
  ctx.beginPath(); ctx.moveTo(x, y + h);
  [[0, 300], [50, 300], [80, 260], [110, 300], [150, 300], [150, 240], [175, 210], [200, 240], [200, 300], [260, 290], [290, 250], [320, 290], [360, 290], [360, h]].forEach(([px, py]) => ctx.lineTo(x + px, y + py));
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = `rgba(255,190,90,${0.5 + 0.5 * unrest})`; ctx.fillRect(x + 30, y + 330, 12, 14); ctx.fillRect(x + 176, y + 270, 10, 14); ctx.fillRect(x + 300, y + 320, 12, 14);
  // villagers running with torches (start when Ravi warns)
  for (let i = 0; i < 6; i++) {
    const st = 6.6 + i * 0.75, ph = (t - st) / 1.5; if (ph < 0 || ph > 1) continue;
    const dir = i % 2 ? -1 : 1, px = dir > 0 ? lerp(x - 40, x + w + 40, ph) : lerp(x + w + 40, x - 40, ph), py = y + h - 40 + Math.abs(Math.sin(ph * 18)) * -8;
    ctx.fillStyle = '#120c1c';
    ellipse(ctx, px, py - 56, 12, 12); ctx.fill(); pathRound(ctx, px - 14, py - 44, 28, 50, 8); ctx.fill();
    if (i % 3 !== 2) { ctx.fillRect(px + dir * 14, py - 70, 4, 40); glow(ctx, px + dir * 16, py - 76, 60, 'rgba(255,160,60,0.9)'); ellipse(ctx, px + dir * 16, py - 78, 6, 9); ctx.fillStyle = '#ffd27a'; ctx.fill(); }
  }
  // birds fleeing the roof
  if (t > 14.75 && t < 17.5) {
    const r2 = rng(55);
    for (let i = 0; i < 14; i++) {
      const a = t - 14.75 - r2() * 0.4; if (a < 0) continue;
      const bx = x + 40 + r2() * 300 + a * (60 + r2() * 120) * (r2() > 0.5 ? 1 : -1), by = y + 200 - a * (220 + r2() * 160);
      const fl = Math.sin(t * 30 + i) * 8;
      ctx.strokeStyle = '#1a1020'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx - 12, by - fl); ctx.lineTo(bx, by); ctx.lineTo(bx + 12, by - fl); ctx.stroke();
    }
  }
  ctx.restore();
  ctx.lineWidth = 18; ctx.strokeStyle = '#4a3428'; pathRound(ctx, x, y, w, h, 10); ctx.stroke();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * 0.45); ctx.lineTo(x + w, y + h * 0.45); ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = OUT; pathRound(ctx, x - 9, y - 9, w + 18, h + 18, 14); ctx.stroke();
  pathRound(ctx, x - 30, y + h + 4, w + 60, 26, 6); fillStroke(ctx, '#5a3d2c', 5);
  const sw = Math.sin(t * 1.3) * 6;
  [[x - 40, 1], [x + w + 40, -1]].forEach(([cx, d]) => {
    ctx.beginPath(); ctx.moveTo(cx - d * 10, y - 40); ctx.lineTo(cx + d * 80, y - 40);
    ctx.quadraticCurveTo(cx + d * 40 + sw, y + 240, cx + d * 70 + sw * 1.5, y + h + 20);
    ctx.lineTo(cx - d * 20 + sw, y + h + 30); ctx.quadraticCurveTo(cx - d * 10, y + 200, cx - d * 10, y - 40); ctx.closePath();
    fillStroke(ctx, '#6b2b3a', 5);
  });
  pathRound(ctx, x - 70, y - 54, w + 140, 18, 8); fillStroke(ctx, '#3a2a22', 5);
}

function drawDoorway(ctx, t, broken) {
  const x = 650, y = 760, w = 270, h = 590;
  pathRound(ctx, x - 26, y - 26, w + 52, h + 26, 10); fillStroke(ctx, '#3e2c22', 6);
  if (!broken) {
    const leak = inv(T.RUMBLE, T.BOOM, t), rattle = t > T.RUMBLE ? noise1(t * 60, 4) * 5 * leak : 0;
    ctx.save(); ctx.translate(rattle, 0);
    for (let i = 0; i < 4; i++) { pathRound(ctx, x + i * (w / 4), y, w / 4, h, 3); fillStroke(ctx, shadeHex('#6a4a34', (i % 2) * 8 - 4), 5); }
    if (leak > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,150,60,${leak * 0.9})`; for (let i = 1; i < 4; i++) ctx.fillRect(x + i * (w / 4) - 2, y, 4, h); ctx.fillRect(x, y + h - 4, w, 6); ctx.restore(); }
    [y + 90, y + h - 120].forEach(by => { pathRound(ctx, x - 6, by, w + 12, 26, 5); fillStroke(ctx, '#3c3d48', 5); for (let k = 0; k < 5; k++) { ellipse(ctx, x + 20 + k * 58, by + 13, 5, 5); ctx.fillStyle = '#8e909c'; ctx.fill(); } });
    ellipse(ctx, x + w - 50, y + h / 2, 22, 22); ctx.lineWidth = 7; ctx.strokeStyle = '#2a2a33'; ctx.stroke();
    ctx.restore();
  } else {
    ctx.save(); pathRound(ctx, x, y, w, h, 3); ctx.clip();
    drawOutside(ctx, t, x - 200, y, x + w + 200, y + h, { horizon: y + h * 0.62, sunX: x + 200 });
    ctx.restore();
    pathRound(ctx, x - 4, y + 60, 30, 160, 3); fillStroke(ctx, '#5a3e2c', 5);
    ctx.beginPath(); ctx.moveTo(x - 4, y + h - 200); ctx.lineTo(x + 40, y + h - 220); ctx.lineTo(x + 22, y + h - 150); ctx.lineTo(x + 50, y + h - 120); ctx.lineTo(x - 4, y + h - 90); ctx.closePath(); fillStroke(ctx, '#5a3e2c', 5);
  }
}

// hole left by the collapsed wall (field side)
const HOLE = [[0, 330], [90, 250], [170, 300], [260, 220], [360, 290], [450, 240], [560, 330], [600, 520], [585, 760], [610, 980], [590, 1200], [604, 1345], [0, 1345]];
function holePath(ctx) { ctx.beginPath(); HOLE.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); }

// wall chunks that fall when the wall gives way
const CHUNKS = (() => {
  const r = rng(777), out = [];
  for (let gx = 0; gx < 600; gx += 92) for (let gy = 260; gy < 1340; gy += 150 + r() * 80) {
    out.push({ x: gx + 46, y: gy + 70, w: 86, h: 130 + r() * 60, d: (1340 - gy) / 1340 * 0.25 + r() * 0.12, vx: (r() - 0.3) * 260, vr: (r() - 0.5) * 3, tone: r() * 14 - 7 });
  }
  return out;
})();

function drawWallCollapse(ctx, t) {
  const a = t - T.WALL;
  if (a < 0) {
    // cracks of light just before
    const k = inv(T.WALL - 0.6, T.WALL, t);
    if (k > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,170,80,${k})`; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(300, 1340); ctx.lineTo(330, 1100); ctx.lineTo(280, 900); ctx.lineTo(360, 640); ctx.lineTo(320, 380); ctx.moveTo(330, 1100); ctx.lineTo(500, 1000); ctx.moveTo(280, 900); ctx.lineTo(120, 820); ctx.stroke(); ctx.restore(); }
    return;
  }
  for (const c of CHUNKS) {
    const ta = a - c.d; if (ta < -0.02 || ta > 1.6) continue;
    const tt = Math.max(0, ta);
    const x = c.x + c.vx * tt, y = c.y + 0.5 * 2600 * tt * tt;
    if (y > 1900) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(c.vr * tt);
    pathRound(ctx, -c.w / 2, -c.h / 2, c.w, c.h, 4); fillStroke(ctx, shadeHex('#2f2944', c.tone), 5);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(c.w / 2 - 8, -c.h / 2, 6, c.h);
    ctx.restore();
  }
  // the window frame tumbling
  if (a < 1.4) {
    const tt = Math.max(0, a - 0.12);
    ctx.save(); ctx.translate(330 - tt * 80, 640 + 0.5 * 2600 * tt * tt); ctx.rotate(-tt * 1.6);
    ctx.lineWidth = 18; ctx.strokeStyle = '#4a3428'; pathRound(ctx, -180, -215, 360, 430, 10); ctx.stroke();
    ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -215); ctx.lineTo(0, 215); ctx.moveTo(-180, -20); ctx.lineTo(180, -20); ctx.stroke();
    ctx.restore();
  }
}

function drawRoomBack(ctx, t, st) {
  // st: {doorBroken, hole(bool)}; extend wall + floor past the painted frame so camera moves never show black
  ctx.fillStyle = '#2c2640'; ctx.fillRect(-800, -800, W + 1600, 2160 + 800);
  ctx.fillStyle = '#22171a'; ctx.fillRect(-800, 1360, W + 1600, 1400);
  ctx.drawImage(BG, 0, 0);
  if (st.hole) {
    ctx.save(); holePath(ctx); ctx.clip();
    drawOutside(ctx, t, -200, 0, 900, 1400, { beast: st.beast });
    ctx.restore();
    // splintered edge
    holePath(ctx); ctx.lineWidth = 10; ctx.strokeStyle = '#2a1e1a'; ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke();
    // god rays
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const g = ctx.createLinearGradient(300, 600, 900, 1800);
      g.addColorStop(0, `rgba(255,170,90,${0.10 + 0.04 * Math.sin(t * 0.8 + i)})`); g.addColorStop(1, 'rgba(255,170,90,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(120 + i * 110, 300 + i * 120); ctx.lineTo(200 + i * 110, 300 + i * 120); ctx.lineTo(1100, 1500 + i * 120); ctx.lineTo(900, 1800); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  } else {
    drawDawnWindow(ctx, t);
  }
  drawDoorway(ctx, t, st.doorBroken);
}

function drawDebrisFloor(ctx) {
  const r = rng(99);
  for (let i = 0; i < 16; i++) {
    const x = r() * W, y = 1400 + r() * 480, rot = r() * 3;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); pathRound(ctx, -40 - r() * 30, -9, 80 + r() * 60, 18, 3); fillStroke(ctx, i % 3 ? '#5a3e2c' : '#3a3352', 4); ctx.restore();
  }
}

// bed + sleeping Noá; noa = {tilt, roll, shake, open, mouth, smile, brow, out}
function drawBedAndNoa(ctx, t, noa) {
  const bx = 820, by = 1700;
  pathRound(ctx, bx - 260, by - 330, 40, 330, 8); fillStroke(ctx, '#5a3d2c', 6);
  pathRound(ctx, bx - 280, by - 350, 80, 30, 10); fillStroke(ctx, '#6a4a34', 6);
  pathRound(ctx, bx - 250, by - 110, 520, 110, 12); fillStroke(ctx, '#6a4a34', 6);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(bx - 244, by - 40, 508, 30);
  pathRound(ctx, bx - 240, by - 170, 500, 80, 30); fillStroke(ctx, '#e8dcc0', 6);
  ctx.save(); ctx.translate(bx - 150, by - 200); ctx.rotate(-0.12); ellipse(ctx, 0, 0, 104, 48); fillStroke(ctx, '#f3ecd8', 6); ctx.restore();
  if (!noa.out) {
    ctx.save();
    ctx.translate(bx - 150 + (noa.shake || 0), by - 262);
    ctx.rotate(noa.tilt);
    ctx.scale(0.9, 0.9);
    drawHead(ctx, CHARS.noa, noa);
    ctx.restore();
  }
  const breathe = noa.out ? 0 : Math.sin(t * 1.6) * 6, roll = noa.roll || 0, thrown = noa.out ? 1 : 0;
  ctx.beginPath();
  ctx.moveTo(bx - 200 + thrown * 120, by - 180 + thrown * 20);
  ctx.bezierCurveTo(bx - 120, by - 250 - breathe - roll * 25 + thrown * 60, bx + 80, by - 240 - breathe + roll * 10 + thrown * 50, bx + 268, by - 160);
  ctx.lineTo(bx + 268, by - 70); ctx.quadraticCurveTo(bx + 10, by - 40, bx - 230, by - 80); ctx.closePath();
  fillStroke(ctx, '#3f6a4a', 6);
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 4;
  for (let i = -4; i < 12; i++) { ctx.beginPath(); ctx.moveTo(bx - 260 + i * 60, by - 260); ctx.lineTo(bx - 140 + i * 60, by - 40); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx - 140 + i * 60, by - 260); ctx.lineTo(bx - 260 + i * 60, by - 40); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(bx - 260, by - 110, 560, 80);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(bx - 200 + thrown * 120, by - 180 + thrown * 20); ctx.bezierCurveTo(bx - 120, by - 250 - breathe - roll * 25 + thrown * 60, bx + 80, by - 240 - breathe + thrown * 50, bx + 268, by - 160);
  ctx.lineWidth = 16; ctx.strokeStyle = '#e8dcc0'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
  if (!noa.out && roll < 0.5) { ellipse(ctx, bx - 50, by - 232 - breathe, 17, 14); fillStroke(ctx, CHARS.noa.skin, 5); }
  pathRound(ctx, bx + 250, by - 250, 36, 250, 8); fillStroke(ctx, '#5a3d2c', 6);
}

function drawSideTable(ctx, t) {
  const x = 520, y = 1440;
  pathRound(ctx, x - 70, y - 120, 140, 22, 5); fillStroke(ctx, '#5a3d2c', 5);
  pathRound(ctx, x - 60, y - 100, 16, 100, 3); fillStroke(ctx, '#47301f', 5);
  pathRound(ctx, x + 44, y - 100, 16, 100, 3); fillStroke(ctx, '#47301f', 5);
  const fall = inv(T.BOOM, T.BOOM + 0.5, t), jig = t > T.RUMBLE && t < T.BOOM ? Math.abs(noise1(t * 50, 6)) * 6 : 0;
  ctx.save(); ctx.translate(x + 40 + fall * 60, y - 120 - jig + fall * fall * 120); ctx.rotate(fall * 2.4);
  pathRound(ctx, -14, -34, 28, 34, 6); fillStroke(ctx, '#7f8fa0', 4); ctx.restore();
  pathRound(ctx, x - 30, y - 128, 44, 10, 4); fillStroke(ctx, '#8a6a3a', 4);
  pathRound(ctx, x - 18, y - 190, 20, 64, 4); fillStroke(ctx, '#efe2c0', 4);
  if (t < T.BOOM) {
    const fl = noise1(t * 9, 8);
    glow(ctx, x - 8, y - 214, 240, 'rgba(255,170,70,0.5)', 0.85 + fl * 0.15);
    ctx.beginPath(); ctx.moveTo(x - 8, y - 236 - fl * 6); ctx.quadraticCurveTo(x + 4, y - 210, x - 8, y - 196); ctx.quadraticCurveTo(x - 20, y - 210, x - 8, y - 236 - fl * 6); ctx.fillStyle = '#ffd76a'; ctx.fill();
  }
}
