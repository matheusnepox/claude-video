// Shared animation helpers: easing, tweens, noise, particles, camera, captions.
const W = 1080, H = 1920, FPS = 30;
const OUT = '#1b1424';           // outline colour used everywhere
const TAU = Math.PI * 2;

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const inv = (a, b, v) => clamp((v - a) / (b - a));
const E = {
  lin: t => t,
  inOut: t => t * t * (3 - 2 * t),
  out: t => 1 - Math.pow(1 - t, 3),
  in: t => t * t * t,
  back: t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  elastic: t => t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1,
};
// value that goes from a to b between times t0..t1 with easing
const tw = (t, t0, t1, a, b, ease = E.inOut) => lerp(a, b, ease(inv(t0, t1, t)));

// deterministic pseudo random
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
}
// smooth 1-D value noise
function noise1(x, seed = 0) {
  const i = Math.floor(x), f = x - i;
  const h = n => { const v = Math.sin((n + seed * 57.13) * 127.1) * 43758.5453; return v - Math.floor(v); };
  const u = f * f * (3 - 2 * f);
  return lerp(h(i), h(i + 1), u) * 2 - 1;
}

// ---------- drawing helpers ----------
function pathRound(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function fillStroke(ctx, fill, lw = 5, stroke = OUT) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
}
function ellipse(ctx, x, y, rx, ry, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU);
}
// shade the current path: darker band on one side (clip-based)
function shade(ctx, color, x0, y0, x1, y1, stop = 0.55) {
  ctx.save(); ctx.clip();
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(stop, 'rgba(0,0,0,0)');
  g.addColorStop(Math.min(1, stop + 0.01), color); g.addColorStop(1, color);
  ctx.fillStyle = g; ctx.fillRect(-4000, -4000, 8000, 8000);
  ctx.restore();
}
function glow(ctx, x, y, r, color, alpha = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}

// ---------- particles ----------
class Particles {
  constructor(seed = 1) { this.r = rng(seed); this.list = []; }
  // spawn n particles at time t0 using a factory(r) returning {x,y,vx,vy,life,...}
  burst(t0, n, factory) { for (let i = 0; i < n; i++) this.list.push(Object.assign({ t0, rot: 0, vr: 0, g: 0, drag: 0 }, factory(this.r, i))); }
  // stateless evaluation at time t (closed-form with drag + gravity)
  each(t, fn) {
    for (const p of this.list) {
      const a = t - p.t0; if (a < 0 || a > p.life) continue;
      const k = p.drag || 0;
      const d = k ? (1 - Math.exp(-k * a)) / k : a;
      const x = p.x + p.vx * d;
      const y = p.y + p.vy * d + 0.5 * p.g * a * a;
      fn(p, x, y, a / p.life, a);
    }
  }
}

// ---------- camera ----------
function applyCamera(ctx, cam) {
  // cam: {x, y, zoom, rot, shake}
  ctx.translate(W / 2, H / 2);
  if (cam.shake) {
    ctx.translate(noise1(cam.t * 38, 1) * cam.shake, noise1(cam.t * 41, 2) * cam.shake);
    ctx.rotate(noise1(cam.t * 30, 3) * cam.shake * 0.0009);
  }
  ctx.rotate(cam.rot || 0);
  ctx.scale(cam.zoom || 1, cam.zoom || 1);
  ctx.translate(-(cam.x ?? W / 2), -(cam.y ?? H / 2));
}

// ---------- captions (word-by-word, like the reference) ----------
// cue: {t0, t1, text, who, color} ; words appear progressively across t0..t1
function drawCaption(ctx, t, cues, y = H * 0.70) {
  for (const c of cues) {
    if (t < c.t0 - 0.05 || t > c.t1 + (c.hold ?? 0.45)) continue;
    const words = c.text.split(' ');
    // per-word reveal times proportional to word length
    const total = words.reduce((s, w) => s + w.length + 1, 0);
    let acc = 0; const times = c.times || words.map(w => { const tt = c.t0 + (acc / total) * (c.t1 - c.t0); acc += w.length + 1; return tt; });
    const fade = 1 - inv(c.t1 + (c.hold ?? 0.45) - 0.18, c.t1 + (c.hold ?? 0.45), t);
    ctx.save();
    ctx.font = `700 64px Pixelify`;
    ctx.textBaseline = 'middle';
    // wrap into lines of max width
    const maxW = W * 0.82, lines = [[]]; let lw = 0;
    const sp = ctx.measureText(' ').width;
    words.forEach((w, i) => {
      const ww = ctx.measureText(w).width;
      if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; }
      lines[lines.length - 1].push(i); lw += ww + sp;
    });
    const lh = 78, y0 = y - (lines.length - 1) * lh / 2;
    lines.forEach((ln, li) => {
      const full = ln.reduce((s, i) => s + ctx.measureText(words[i]).width, 0) + sp * (ln.length - 1);
      let x = W / 2 - full / 2;
      ln.forEach(i => {
        const w = words[i], ww = ctx.measureText(w).width;
        const a = inv(times[i] - 0.02, times[i] + 0.10, t);
        if (a > 0) {
          const s = lerp(0.6, 1, E.back(a));
          ctx.save();
          ctx.globalAlpha = a * fade;
          ctx.translate(x + ww / 2, y0 + li * lh);
          ctx.scale(s, s);
          ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(16,10,24,0.95)'; ctx.lineJoin = 'round';
          ctx.strokeText(w, -ww / 2, 4);
          const key = c.keys && c.keys.includes(w.replace(/[.,!?…"]/g, ''));
          ctx.fillStyle = key ? (c.keyColor || '#ffd35a') : '#ffffff';
          ctx.fillText(w, -ww / 2, 0);
          ctx.restore();
        }
        x += ww + sp;
      });
    });
    // speaker tag
    if (c.who) {
      const a = inv(c.t0 - 0.05, c.t0 + 0.15, t) * fade;
      ctx.globalAlpha = a;
      ctx.font = `700 40px Pixelify`;
      const tw2 = ctx.measureText(c.who).width + 36;
      const ty = y0 - 76;
      pathRound(ctx, W / 2 - tw2 / 2, ty - 26, tw2, 52, 14);
      fillStroke(ctx, c.color || '#3b2f55', 5, 'rgba(16,10,24,0.95)');
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(c.who, W / 2, ty + 2);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }
}

// mouth-flap value for a speaking cue (0..1), deterministic
function talk(t, cues, who) {
  for (const c of cues) if (c.who === who && t >= c.t0 && t <= c.t1) {
    const v = 0.5 + 0.5 * Math.sin(t * 23) * Math.sin(t * 9.7 + 1.3);
    return clamp(v * 1.4 - 0.15);
  }
  return 0;
}

// film finish: vignette + grain + colour grade overlay
function finish(ctx, t, opts = {}) {
  const v = ctx.createRadialGradient(W / 2, H * 0.48, H * 0.28, W / 2, H * 0.5, H * 0.78);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(8,4,18,${opts.vignette ?? 0.55})`);
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  if (opts.tint) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = opts.tint; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  // grain
  const r = rng(Math.floor(t * FPS) + 7);
  ctx.save(); ctx.globalAlpha = 0.05;
  for (let i = 0; i < 900; i++) { ctx.fillStyle = r() > 0.5 ? '#fff' : '#000'; ctx.fillRect(r() * W, r() * H, 2, 2); }
  ctx.restore();
}
