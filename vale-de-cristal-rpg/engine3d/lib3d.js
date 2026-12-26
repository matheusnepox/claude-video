// Low-poly 3D toolkit: blocky chibi rigs, materials, helpers, UI overlay (game-style captions/HUD).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };

export const W = 1080, H = 1920, FPS = 30;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const inv = (a, b, x) => clamp((x - a) / (b - a));
export const E = {
  lin: k => k, inOut: k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2,
  out: k => 1 - Math.pow(1 - k, 3), in: k => k * k * k,
  back: k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
};
export function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
export function noise1(x, seed = 0) { const h = n => { const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return s - Math.floor(s); };
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return (lerp(h(i), h(i + 1), u)) * 2 - 1; }

// ---------- materials ----------
const MATS = new Map();
export function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (MATS.has(key)) return MATS.get(key);
  const m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0, flatShading: o.flat ?? true, emissive: o.emissive ?? 0x000000, emissiveIntensity: o.ei ?? 1, transparent: !!o.opacity, opacity: o.opacity ?? 1, side: o.side ?? THREE.FrontSide });
  MATS.set(key, m); return m;
}
const GEOS = new Map();
export function rbox(w, h, d, r = 0.06, seg = 2) {
  const key = [w, h, d, r, seg].map(v => v.toFixed(3)).join();
  if (!GEOS.has(key)) GEOS.set(key, new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01)));
  return GEOS.get(key);
}
export function box(w, h, d, color, o = {}) {
  const m = new THREE.Mesh(o.r === 0 ? new THREE.BoxGeometry(w, h, d) : rbox(w, h, d, o.r ?? 0.05), typeof color === 'object' ? color : mat(color, o));
  m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true; return m;
}
export function at(obj, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { obj.position.set(x, y, z); obj.rotation.set(rx, ry, rz); return obj; }
export function grp(...kids) { const g = new THREE.Group(); kids.forEach(k => g.add(k)); return g; }
export function pivot(parent, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }

// ---------- characters ----------
export const CH = {
  noa:   { skin: '#f0c39a', hair: '#e8c25a', hairDk: '#c99a3a', style: 'curly', shirt: '#e9dfc6', vest: '#7a5a3c', pants: '#6b5643', boots: '#4a3424', cloak: '#4f7a45', belt: '#5a3a22', h: 1.0, eye: '#1b120c', brow: '#a47a2c' },
  ravi:  { skin: '#f4caa5', hair: '#c0502a', hairDk: '#8f3416', style: 'messy', shirt: '#e6dcc2', vest: '#8a6a48', pants: '#5a4a3a', boots: '#3e2c1e', cloak: '#7a5636', belt: '#4a3020', h: 0.82, kid: true, freckles: true, eye: '#1b120c', brow: '#8f3416' },
  josue: { skin: '#d9a57c', hair: '#3a2416', hairDk: '#24160c', style: 'long', beard: true, armor: '#c99a3a', armorDk: '#8f6420', shirt: '#7a2a24', pants: '#4a3426', boots: '#33231a', cloak: '#b0262a', belt: '#4a2c18', h: 1.18, lion: true, eye: '#1b120c', brow: '#24160c' },
  tenente:{ skin: '#c8956b', hair: '#1f1712', hairDk: '#140e0a', style: 'short', soldier: true, helmet: true, plume: true, stubble: true, h: 1.08, eye: '#1b120c', brow: '#1f1712' },
  soldado:{ skin: '#e0b48d', hair: '#4a3422', hairDk: '#33231a', style: 'short', soldier: true, helmet: true, h: 1.06, eye: '#1b120c', brow: '#33231a' },
  ferido: { skin: '#d7b08f', hair: '#3a2a1c', hairDk: '#2a1c12', style: 'short', soldier: true, helmet: true, blood: true, h: 1.06, eye: '#1b120c', brow: '#2a1c12' },
  pai:   { skin: '#e2b48d', hair: '#6b4a2a', hairDk: '#4a321c', style: 'short', beard: true, shirt: '#d9cdb4', vest: '#3f5f7a', pants: '#4b3a2b', boots: '#33241a', belt: '#7a5330', h: 1.1, eye: '#1b120c', brow: '#4a321c' },
};
const SOLD = { chain: '#8d93a3', tabard: '#a3262a', pants: '#4a3a30', boots: '#2e241c', belt: '#4a2c18' };

export function makeChar(spec) {
  const c = Object.assign({}, spec.soldier ? SOLD : {}, spec);
  const kid = !!c.kid;
  // proportions (head = 1 unit wide). Kids: bigger head-to-body.
  const HW = 1.0, HH = 0.92, HD = 0.88;
  const legL = kid ? 0.62 : 0.78 * c.h, torsoH = kid ? 0.62 : 0.74 * c.h, torsoW = kid ? 0.66 : 0.78 * (c.h > 1.1 ? 1.12 : 1), torsoD = kid ? 0.42 : 0.46;
  const armL = kid ? 0.62 : 0.78 * c.h;
  const root = new THREE.Group();
  const R = { root, spec: c, parts: {} };
  const hips = pivot(root, 0, legL, 0); R.hips = hips;
  const torso = pivot(hips, 0, 0, 0); R.torso = torso;
  // torso
  const shirtCol = c.soldier ? c.chain : (c.armor ? c.shirt : c.shirt);
  const body = at(box(torsoW, torsoH, torsoD, shirtCol, { r: 0.08 }), 0, torsoH / 2, 0); torso.add(body);
  if (c.vest) { torso.add(at(box(torsoW + 0.02, torsoH * 0.9, torsoD + 0.03, c.vest, { r: 0.07 }), 0, torsoH * 0.5, -0.01));
    torso.add(at(box(torsoW * 0.34, torsoH * 0.9, 0.04, shirtCol, { r: 0.01 }), 0, torsoH * 0.5, torsoD / 2 + 0.01)); }
  if (c.armor) {
    torso.add(at(box(torsoW + 0.06, torsoH * 0.78, torsoD + 0.08, c.armor, { r: 0.09, rough: 0.45, metal: 0.35 }), 0, torsoH * 0.56, 0));
    // lion emblem: stylized
    const lion = grp(at(box(0.26, 0.24, 0.04, c.armorDk, { r: 0.04 }), 0, 0, 0), at(box(0.16, 0.14, 0.05, '#e8c46a', { r: 0.03, rough: 0.4, metal: 0.4 }), 0, 0, 0.01));
    torso.add(at(lion, 0, torsoH * 0.6, torsoD / 2 + 0.05));
    // pauldrons
    [-1, 1].forEach(s => torso.add(at(box(0.3, 0.16, 0.42, c.armor, { r: 0.07, rough: 0.45, metal: 0.35 }), s * (torsoW / 2 + 0.06), torsoH * 0.96, 0, 0, 0, s * -0.3)));
  }
  if (c.soldier) {
    torso.add(at(box(torsoW * 0.72, torsoH * 0.95, torsoD + 0.04, c.tabard, { r: 0.04 }), 0, torsoH * 0.47, 0));
    torso.add(at(box(0.16, 0.16, 0.04, '#e8c46a', { r: 0.03 }), 0, torsoH * 0.62, torsoD / 2 + 0.03));
    if (c.blood) { torso.add(at(box(0.3, 0.2, 0.03, '#4a0e10', { r: 0.02 }), -0.1, torsoH * 0.4, torsoD / 2 + 0.035, 0, 0, 0.3)); torso.add(at(box(0.18, 0.26, 0.03, '#5a1214', { r: 0.02 }), 0.14, torsoH * 0.25, torsoD / 2 + 0.035, 0, 0, -0.2)); }
    [-1, 1].forEach(s => torso.add(at(box(0.28, 0.14, 0.4, '#a8adb8', { r: 0.06, rough: 0.4, metal: 0.5 }), s * (torsoW / 2 + 0.04), torsoH * 0.95, 0, 0, 0, s * -0.25)));
  }
  torso.add(at(box(torsoW + 0.04, 0.09, torsoD + 0.04, c.belt, { r: 0.03 }), 0, 0.06, 0));
  torso.add(at(box(0.1, 0.08, 0.03, '#d4b25a', { r: 0.02, rough: 0.4, metal: 0.5 }), 0, 0.06, torsoD / 2 + 0.03));
  // cloak (behind, pivot at shoulders)
  if (c.cloak) {
    const cp = pivot(torso, 0, torsoH * 0.98, -torsoD / 2 - 0.03); R.cloak = cp;
    const clH = torsoH + legL * (kid ? 0.7 : 0.85);
    cp.add(at(box(torsoW + 0.16, clH, 0.06, c.cloak, { r: 0.03 }), 0, -clH / 2, 0));
    torso.add(at(box(torsoW + 0.12, 0.1, torsoD + 0.12, c.cloak, { r: 0.04 }), 0, torsoH * 0.98, 0)); // collar
    torso.add(at(box(0.08, 0.08, 0.04, '#d7a84a', { r: 0.03 }), 0, torsoH * 0.95, torsoD / 2 + 0.07));
  }
  // head
  const neck = pivot(torso, 0, torsoH, 0); R.neck = neck;
  const head = pivot(neck, 0, 0.04, 0); R.head = head;
  head.add(at(box(0.22, 0.12, 0.22, c.skin, { r: 0.04 }), 0, 0.02, 0));
  const hc = pivot(head, 0, HH / 2 + 0.06, 0); R.hc = hc; // head center
  hc.add(at(box(HW, HH, HD, c.skin, { r: 0.12, seg: 3 }), 0, 0, 0));
  // ears
  [-1, 1].forEach(s => hc.add(at(box(0.08, 0.18, 0.12, c.skin, { r: 0.04 }), s * HW / 2, -0.04, 0)));
  // face plane z = HD/2
  const fz = HD / 2 + 0.005;
  const eyeGeo = new THREE.SphereGeometry(0.075, 12, 10);
  const eyes = [-1, 1].map(s => { const e = new THREE.Mesh(eyeGeo, mat(c.eye, { flat: false, rough: 0.3 })); e.scale.set(0.8, 1.6, 0.35); e.position.set(s * 0.2, -0.02, fz); hc.add(e); return e; });
  const shine = [-1, 1].map(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), mat('#ffffff', { flat: false, emissive: 0xffffff, ei: 0.4 })); e.position.set(s * 0.2 + 0.025, 0.04, fz + 0.03); hc.add(e); return e; });
  R.eyes = eyes; R.shine = shine;
  const brows = [-1, 1].map(s => { const b = at(box(0.24, 0.065, 0.05, c.brow, { r: 0.02 }), s * 0.21, 0.17, fz + 0.01); hc.add(b); return b; });
  R.brows = brows;
  hc.add(at(box(0.08, 0.07, 0.06, c.skin, { r: 0.03 }), 0, -0.1, fz + 0.01)); // nose
  // mouth: open (ellipsoid) + smile (arc) + flat line
  const mouthO = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), mat('#7a2626', { flat: false })); mouthO.scale.set(1, 1, 0.3); mouthO.position.set(0, -0.24, fz); hc.add(mouthO);
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 6), mat('#d86060', { flat: false })); tongue.scale.set(1, 0.6, 0.3); tongue.position.set(0, -0.03, 0.01); mouthO.add(tongue);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.016, 6, 14, Math.PI), mat('#5a1e1e')); smile.rotation.z = Math.PI; smile.position.set(0, -0.2, fz + 0.005); hc.add(smile);
  const flat = at(box(0.11, 0.025, 0.02, '#5a1e1e', { r: 0.01 }), 0, -0.25, fz + 0.005); hc.add(flat);
  R.mouthO = mouthO; R.smile = smile; R.flat = flat;
  if (kid || c.freckles) [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.CircleGeometry(0.07, 10), mat('#ff9a8a', { opacity: 0.45, flat: false })); b.position.set(s * 0.3, -0.15, fz + 0.002); hc.add(b); });
  if (c.freckles) { const r = rng(4); for (let i = 0; i < 10; i++) { const s = i < 5 ? -1 : 1; const f = new THREE.Mesh(new THREE.CircleGeometry(0.012, 6), mat('#a0522d')); f.position.set(s * (0.22 + r() * 0.14), -0.08 - r() * 0.1, fz + 0.004); hc.add(f); } }
  // tears (hidden by default)
  R.tears = [-1, 1].map(s => { const t = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), mat('#9fd8ff', { flat: false, emissive: 0x6ab8ff, ei: 0.4 })); t.scale.set(0.7, 1.2, 0.5); t.position.set(s * 0.22, -0.12, fz + 0.02); t.visible = false; hc.add(t); return t; });
  // hair
  buildHair(hc, c, HW, HH, HD);
  if (c.beard) { const bd = c.hairDk; hc.add(at(box(HW * 0.92, 0.26, 0.14, bd, { r: 0.06 }), 0, -0.36, HD / 2 - 0.02)); hc.add(at(box(0.5, 0.2, 0.14, bd, { r: 0.06 }), 0, -0.5, HD / 2 - 0.04));
    [-1, 1].forEach(s => hc.add(at(box(0.14, 0.4, 0.5, bd, { r: 0.05 }), s * (HW / 2 - 0.04), -0.18, 0.12)));
    hc.add(at(box(0.3, 0.05, 0.04, bd, { r: 0.02 }), 0, -0.16, fz + 0.02)); // mustache
    // move mouth onto beard
    mouthO.position.z += 0.1; smile.position.z += 0.1; flat.position.z += 0.1; mouthO.position.y = -0.27; flat.position.y = -0.27; smile.position.y = -0.24;
  }
  if (c.stubble) hc.add(at(box(HW * 0.86, 0.2, 0.03, '#3a2a20', { r: 0.02, opacity: 0.35 }), 0, -0.32, fz - 0.005));
  if (c.helmet) {
    const hm = mat('#9aa0ab', { rough: 0.35, metal: 0.6 });
    hc.add(at(box(HW + 0.1, 0.36, HD + 0.1, hm, { r: 0.12 }), 0, 0.36, 0));
    hc.add(at(box(HW + 0.36, 0.06, HD + 0.36, hm, { r: 0.03 }), 0, 0.2, 0)); // brim (kettle helm)
    hc.add(at(box(0.08, 0.2, 0.06, '#d4b25a', { r: 0.02, rough: 0.4, metal: 0.5 }), 0, 0.42, HD / 2 + 0.05));
    if (c.plume) { const pl = pivot(hc, 0, 0.56, -0.05); R.plume = pl; pl.add(at(box(0.1, 0.4, 0.5, '#c0262a', { r: 0.05 }), 0, 0.12, -0.15, -0.4, 0, 0)); }
  }
  // arms
  R.arms = [-1, 1].map(s => {
    const sh = pivot(torso, s * (torsoW / 2 + 0.09), torsoH * 0.88, 0);
    const up = pivot(sh, 0, 0, 0);
    const sleeve = c.soldier ? c.chain : (c.armor ? c.shirt : c.shirt);
    up.add(at(box(0.2, armL * 0.52, 0.22, sleeve, { r: 0.07 }), 0, -armL * 0.25, 0));
    if (!c.soldier && !c.armor) up.add(at(box(0.23, 0.1, 0.25, '#f4eee0', { r: 0.04 }), 0, -armL * 0.48, 0)); // rolled cuff like the reference
    const el = pivot(up, 0, -armL * 0.5, 0);
    el.add(at(box(0.18, armL * 0.46, 0.2, c.armor ? c.armor : (c.soldier ? '#6b5240' : c.skin), { r: 0.07, rough: c.armor ? 0.45 : 0.85, metal: c.armor ? 0.35 : 0 }), 0, -armL * 0.22, 0));
    const hand = pivot(el, 0, -armL * 0.46, 0);
    hand.add(at(box(0.2, 0.2, 0.2, c.skin, { r: 0.07 }), 0, -0.08, 0));
    hand.add(at(box(0.07, 0.12, 0.08, c.skin, { r: 0.03 }), 0, -0.04, 0.12)); // thumb
    return { sh, up, el, hand };
  });
  // legs
  R.legs = [-1, 1].map(s => {
    const hp = pivot(hips, s * (torsoW * 0.24), 0, 0);
    hp.add(at(box(torsoW * 0.44, legL * 0.55, 0.3, c.pants, { r: 0.07 }), 0, -legL * 0.26, 0));
    const kn = pivot(hp, 0, -legL * 0.5, 0);
    kn.add(at(box(torsoW * 0.4, legL * 0.4, 0.28, c.pants, { r: 0.07 }), 0, -legL * 0.18, 0));
    kn.add(at(box(torsoW * 0.44, legL * 0.2, 0.42, c.boots, { r: 0.07 }), 0, -legL * 0.42, 0.06));
    return { hp, kn };
  });
  R.legL = legL; R.torsoH = torsoH;
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  R.tears.forEach(t => t.castShadow = false);
  return R;
}

function buildHair(hc, c, HW, HH, HD) {
  const hm = mat(c.hair), hd = mat(c.hairDk);
  const add = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, dark = false) => hc.add(at(box(w, h, d, dark ? hd : hm, { r: 0.05 }), x, y, z, rx, ry, rz));
  const top = HH / 2;
  if (c.style === 'curly') { // blond curls: many chunky cubes
    const r = rng(11);
    add(HW + 0.1, 0.26, HD + 0.1, 0, top + 0.06, 0);
    for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, rr = 0.48 + r() * 0.06; const x = Math.cos(a) * rr * 1.05, z = Math.sin(a) * rr; if (z > 0.2 && Math.abs(x) < 0.3) continue;
      add(0.26, 0.26, 0.26, x, top + 0.02 - (z < 0 ? 0.25 : 0) * r() - (Math.abs(x) > 0.4 ? 0.12 : 0), z, r(), r(), r(), i % 3 === 0); }
    for (let i = 0; i < 9; i++) add(0.28, 0.24, 0.28, (r() - 0.5) * 0.8, top + 0.2 + r() * 0.08, (r() - 0.5) * 0.7, r(), r(), r(), i % 4 === 0);
    [-1, -0.33, 0.33].forEach((x, i) => add(0.3, 0.22, 0.22, x * 0.4 + 0.05, top - 0.04, HD / 2 + 0.02, 0.3, 0, (i - 1) * 0.3)); // bangs
    [-1, 1].forEach(s => add(0.18, 0.4, 0.5, s * (HW / 2 + 0.04), top - 0.22, -0.05, 0, 0, 0, true));
  } else if (c.style === 'messy') { // Ravi: spiky rust hair like the reference boy
    add(HW + 0.08, 0.24, HD + 0.08, 0, top + 0.04, 0);
    const spikes = [[-0.3, 0.2, 0.1, 0.5], [0, 0.26, 0.15, 0], [0.3, 0.2, 0.05, -0.5], [-0.2, 0.22, -0.25, 0.3], [0.2, 0.24, -0.25, -0.3], [0, 0.2, -0.4, 0]];
    spikes.forEach(([x, y, z, rz], i) => add(0.3, 0.34, 0.3, x, top + y, z, -0.2, 0.5 * i, rz, i % 2 === 1));
    add(0.44, 0.22, 0.2, -0.18, top - 0.02, HD / 2 + 0.02, 0.4, 0.1, 0.35); add(0.34, 0.2, 0.2, 0.22, top - 0.04, HD / 2 + 0.02, 0.4, -0.1, -0.4);
    [-1, 1].forEach(s => add(0.16, 0.36, 0.56, s * (HW / 2 + 0.03), top - 0.2, -0.04, 0, 0, 0, true));
    add(HW + 0.06, 0.5, 0.2, 0, top - 0.24, -HD / 2 - 0.04, 0, 0, 0, true);
  } else if (c.style === 'long') { // Josué: wavy shoulder-length
    add(HW + 0.12, 0.24, HD + 0.12, 0, top + 0.06, 0);
    add(0.5, 0.2, 0.2, -0.2, top - 0.02, HD / 2 + 0.03, 0.3, 0, 0.25); add(0.4, 0.18, 0.2, 0.25, top - 0.04, HD / 2 + 0.03, 0.3, 0, -0.3);
    [-1, 1].forEach(s => { add(0.2, 0.9, 0.7, s * (HW / 2 + 0.06), top - 0.48, -0.08, 0, 0, s * 0.05); add(0.22, 0.3, 0.3, s * (HW / 2 + 0.08), top - 0.92, 0.02, 0, 0, s * -0.2, true); });
    add(HW + 0.16, 1.0, 0.24, 0, top - 0.5, -HD / 2 - 0.06, 0, 0, 0, true);
  } else { // short
    add(HW + 0.06, 0.2, HD + 0.06, 0, top + 0.02, 0);
    add(0.7, 0.16, 0.2, 0, top - 0.04, HD / 2 + 0.02, 0.4, 0, 0);
    [-1, 1].forEach(s => add(0.12, 0.3, 0.6, s * (HW / 2 + 0.02), top - 0.16, -0.06, 0, 0, 0, true));
    add(HW + 0.04, 0.4, 0.16, 0, top - 0.18, -HD / 2 - 0.02, 0, 0, 0, true);
  }
}

// ---------- posing ----------
// p: {x,y,z, ry, s, lean, twist, crouch, head:[yaw,pitch,roll], armL:[fwd, side, elbow], armR, legL:[fwd, knee], legR,
//     brow(-1 angry..+1 worried), open(eyes 0..1.3), blink, mouth(0..1), smile(-1..1), tears, wind, bob}
export function pose(R, p, t = 0) {
  const s = (p.s ?? 1);
  R.root.position.set(p.x ?? 0, p.y ?? 0, p.z ?? 0); R.root.rotation.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0); R.root.scale.setScalar(s);
  const cr = p.crouch ?? 0, breathe = Math.sin(t * 2.1 + (p.phase ?? 0)) * 0.012;
  R.hips.position.y = R.legL * (1 - cr * 0.42) + (p.bob ?? 0);
  R.torso.rotation.set((p.lean ?? 0) + cr * 0.25, p.twist ?? 0, p.tilt ?? 0);
  R.torso.scale.set(1, 1 + breathe, 1);
  const hd = p.head ?? [0, 0, 0];
  R.neck.rotation.set(hd[1] - cr * 0.2, hd[0], hd[2]);
  const arm = (A, v, side) => { v = v ?? [0, 0, 0]; A.up.rotation.set(-(v[0] ?? 0), 0, side * (0.12 + (v[1] ?? 0))); A.el.rotation.set(-(v[2] ?? 0), 0, 0); A.hand.rotation.set(v[3] ?? 0, 0, 0); };
  arm(R.arms[0], p.armR, -1); arm(R.arms[1], p.armL, 1);
  const leg = (L, v) => { v = v ?? [0, 0]; L.hp.rotation.set(-(v[0] ?? 0) - cr * 1.1, 0, 0); L.kn.rotation.set((v[1] ?? 0) + cr * 1.9, 0, 0); };
  leg(R.legs[0], p.legR); leg(R.legs[1], p.legL);
  // face
  const open = p.open ?? 1, blink = p.blink ?? 0;
  R.eyes.forEach((e, i) => { e.scale.y = 1.6 * Math.max(0.08, open * (1 - blink)); e.position.x = (i ? 1 : -1) * 0.2 + (p.look?.[0] ?? 0) * 0.04; e.position.y = -0.02 + (p.look?.[1] ?? 0) * 0.03; });
  R.shine.forEach((e, i) => { e.visible = false; e.position.x = R.eyes[i].position.x + 0.025; });
  const b = p.brow ?? 0;
  R.brows.forEach((br, i) => { const sd = i ? 1 : -1; br.rotation.z = sd * b * -0.35; br.position.y = 0.17 + b * 0.03 + (open > 1.1 ? 0.04 : 0) - (blink > 0.5 ? 0.02 : 0); });
  const m = p.mouth ?? 0, sm = p.smile ?? 0;
  R.mouthO.visible = m > 0.08; R.mouthO.scale.set(0.7 + m * 0.6, 0.25 + m * 1.2, 0.3);
  R.smile.visible = m <= 0.08 && sm > 0.25; R.smile.rotation.z = Math.PI;
  R.flat.visible = m <= 0.08 && sm <= 0.25; R.flat.rotation.z = sm < -0.3 ? 0 : 0; R.flat.scale.x = sm < -0.3 ? 0.8 : 1;
  R.tears.forEach((tr, i) => { tr.visible = (p.tears ?? 0) > 0; tr.position.y = -0.12 - ((t * 0.5 + i * 0.4) % 1) * 0.25; });
  if (R.cloak) R.cloak.rotation.x = 0.08 + (p.wind ?? 0.2) * (0.15 + 0.1 * Math.sin(t * 2.3 + (p.phase ?? 0))) + (p.cloakX ?? 0);
  if (R.plume) R.plume.rotation.x = Math.sin(t * 3) * 0.1;
}
export const blinkAt = (t, seed) => ((t + seed * 1.37) % 3.4 > 3.27 ? 1 : 0);
export function walkCycle(t, speed = 9, amp = 0.55) { const s = Math.sin(t * speed); return { legL: [s * amp, Math.max(0, -s) * 0.6], legR: [-s * amp, Math.max(0, s) * 0.6], armL: [-s * amp * 0.8, 0, 0.3], armR: [s * amp * 0.8, 0, 0.3], bob: Math.abs(Math.cos(t * speed)) * 0.05 }; }

// ---------- UI overlay (2D canvas, game style like the reference) ----------
export function caption(ctx, t, cues, y = 1340, italic = false) {
  const c = cues.find((q, i) => t >= q.t0 - 0.05 && t < (q.t1 + (q.hold ?? 0.35)) && !(cues[i + 1] && t >= cues[i + 1].t0));
  if (!c) return;
  const words = c.text.split(/\s+/), times = c.times || words.map((_, i) => c.t0 + (c.t1 - c.t0) * i / words.length);
  // show a rolling window of ~5 words (like the reference: short phrases)
  let k = 0; while (k + 1 < words.length && t >= times[k + 1]) k++;
  const chunk = 5, start = Math.floor(k / chunk) * chunk;
  const vis = words.slice(start, Math.min(words.length, start + chunk)).map((w, i) => ({ w, i: start + i })).filter(o => t >= times[o.i] - 0.02);
  if (!vis.length) return;
  ctx.save(); ctx.font = (italic ? 'italic ' : '') + '600 50px Inter'; ctx.textBaseline = 'middle';
  const sp = 14, widths = vis.map(o => ctx.measureText(o.w).width), total = widths.reduce((a, b) => a + b, 0) + sp * (vis.length - 1);
  let x = W / 2 - total / 2;
  const keys = (c.keys || []).map(s => s.toLowerCase());
  vis.forEach((o, i) => {
    const age = t - times[o.i], pop = E.back(clamp(age / 0.18));
    const clean = o.w.toLowerCase().replace(/[^\p{L}]/gu, '');
    const isKey = keys.some(k2 => clean === k2.replace(/[^\p{L}]/gu, ''));
    ctx.save(); ctx.translate(x + widths[i] / 2, y); ctx.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop); ctx.globalAlpha = clamp(age / 0.08);
    ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(20,20,30,0.55)'; ctx.textAlign = 'center'; ctx.strokeText(o.w, 0, 0);
    ctx.shadowColor = 'transparent'; ctx.fillStyle = isKey ? '#f2c14e' : '#ffffff'; ctx.fillText(o.w, 0, 0);
    ctx.restore(); x += widths[i] + sp;
  });
  ctx.restore();
}
export function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
export function hud(ctx, vals, alpha = 1) { // circular meters like the reference
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  const items = [['♥', 'Vida', vals[0]], ['☀', 'Coragem', vals[1]], ['✦', 'Fé', vals[2]]];
  items.forEach(([ic, lb, v], i) => {
    const cx = W / 2 + (i - 1) * 170, cy = 250, r = 58;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(25,35,40,0.72)'; ctx.fill();
    ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(cx, cy, r - 4, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = v < 0.35 ? '#ff6b5a' : '#9fe0c8'; ctx.beginPath(); ctx.arc(cx, cy, r - 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '600 26px Inter'; ctx.fillText(ic, cx, cy - 16); ctx.font = '700 28px Inter'; ctx.fillText(Math.round(v * 100) + '%', cx, cy + 16);
    ctx.font = '600 24px Inter'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 6; ctx.fillText(lb, cx, cy + r + 26); ctx.shadowBlur = 0;
  });
  ctx.restore();
}
