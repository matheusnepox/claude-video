// World building for Ep.1 (3D low-poly): house interior, Elliyah outside, the Beast, dagger set, dream set.
import { THREE, box, at, grp, mat, rng, noise1, lerp, clamp, inv, E } from '/engine3d/lib3d.js';

// ---------- shared textures ----------
export function glowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.45)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function smokeTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const R = rng(5);
  for (let i = 0; i < 14; i++) { const x = 34 + R() * 60, y = 34 + R() * 60, rr = 20 + R() * 26; const r = g.createRadialGradient(x, y, 0, x, y, rr); r.addColorStop(0, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const GLOW = glowTex(), SMOKE = smokeTex();
export function glowSprite(color, size, add = true) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }));
  s.scale.setScalar(size); return s;
}

// ---------- sky dome ----------
export function makeSky() {
  const u = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, bot: { value: new THREE.Color() } };
  const m = new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vp; void main(){ vp = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top,mid,bot; varying vec3 vp; void main(){ float h=vp.y; vec3 c = h>0.12 ? mix(mid,top,smoothstep(0.12,0.55,h)) : mix(bot,mid,smoothstep(-0.02,0.12,h)); gl_FragColor=vec4(c,1.0);\n#include <colorspace_fragment>\n}' });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), m); sky.renderOrder = -10;
  sky.userData.set = (a, b, c) => { u.top.value.set(a); u.mid.value.set(b); u.bot.value.set(c); };
  return sky;
}
// pink low-poly clouds like the reference
export function makeClouds(n, seed, y0, z0, spread) {
  const g = new THREE.Group(), R = rng(seed);
  for (let i = 0; i < n; i++) {
    const c = new THREE.Group(), w = 6 + R() * 10;
    for (let k = 0; k < 5; k++) c.add(at(box(w * (0.4 + R() * 0.4), 1.2 + R() * 1.4, 2 + R() * 2, k % 2 ? '#f6c3c0' : '#f4a9a6', { r: 0.4, cast: false, recv: false, rough: 1 }), (k - 2) * w * 0.22, R() * 0.8, R()));
    c.position.set((R() - 0.5) * spread, y0 + R() * 20, z0 - R() * 60); g.add(c);
  }
  return g;
}

// ---------- outside: Elliyah ----------
export function makeOutside() {
  const g = new THREE.Group(), R = rng(21);
  const ground = box(400, 1, 400, '#c79a62', { r: 0, cast: false }); ground.position.set(0, -0.5, -150); g.add(ground);
  // rolling low-poly fields
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), mat(i % 3 ? '#b98a56' : '#a8794a')); m.scale.set(14 + R() * 20, 2 + R() * 4, 10 + R() * 12); m.position.set((R() - 0.5) * 220, -1, -30 - R() * 120); m.receiveShadow = true; g.add(m); }
  // far hills
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), mat(i % 2 ? '#8a5f7a' : '#7a5270')); m.scale.set(40 + R() * 40, 12 + R() * 14, 20); m.position.set(-200 + i * 36 + R() * 10, -2, -190 - R() * 20); g.add(m); }
  // houses
  const houses = [];
  const spots = [[-18, -12], [-22, -18], [8, -24], [10, -14], [19, -20], [28, -12], [-30, -10], [3, -30], [-18, -34], [24, -34]];
  spots.forEach(([x, z], i) => {
    const h = new THREE.Group(), w = 3.4 + R() * 1.6, d = 3 + R(), hh = 2.6 + R();
    h.add(at(box(w, hh, d, i % 2 ? '#e8d6b8' : '#d9c4a0', { r: 0.1 }), 0, hh / 2, 0));
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.82, 2.2, 4, 1), mat(i % 3 ? '#a8503a' : '#8a4a3a')); roof.rotation.y = Math.PI / 4; roof.position.y = hh + 1.1; roof.castShadow = true; h.add(roof);
    h.add(at(box(0.9, 1.6, 0.1, '#6a4a34', { r: 0.03 }), 0, 0.8, d / 2 + 0.03));
    const win = at(box(0.7, 0.7, 0.1, '#ffcf80', { r: 0.03, emissive: 0xffa040, ei: 0.0 }), w * 0.28, hh * 0.62, d / 2 + 0.03); h.add(win); h.userData.win = win;
    h.position.set(x, 0, z); h.rotation.y = (R() - 0.5) * 0.6; g.add(h); houses.push(h);
  });
  // trees
  for (let i = 0; i < 30; i++) { const tr = new THREE.Group(), s = 0.8 + R() * 0.8; tr.add(at(box(0.4, 1.4, 0.4, '#6a4a34', { r: 0.05 }), 0, 0.7, 0));
    const c = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.8, 6, 1), mat(i % 2 ? '#5f7a4a' : '#6f8a52')); c.position.y = 2.6; c.castShadow = true; tr.add(c);
    const x = (R() - 0.5) * 120, z = -12 - R() * 70; if (Math.abs(x) < 7 && z > -40) continue; tr.position.set(x, 0, z); tr.scale.setScalar(s); g.add(tr); }
  // fence along the field
  for (let x = -40; x < 40; x += 2.2) { g.add(at(box(0.22, 1.2, 0.22, '#7a5a3c', { r: 0.03 }), x, 0.6, -8)); }
  g.add(at(box(80, 0.14, 0.12, '#8a6a48', { r: 0.02 }), 0, 0.85, -8)); g.add(at(box(80, 0.14, 0.12, '#8a6a48', { r: 0.02 }), 0, 0.45, -8));
  // grass tufts near the house
  for (let i = 0; i < 90; i++) { const t2 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5 + R() * 0.5, 3), mat(R() > 0.5 ? '#9a8a4a' : '#8a7a3e')); t2.position.set((R() - 0.5) * 30, 0.25, -5 - R() * 14); t2.rotation.z = (R() - 0.5) * 0.4; g.add(t2); }
  // sun
  const sun = glowSprite('#ffd9a0', 70); sun.position.set(-30, 8, -180); g.add(sun); g.userData.sun = sun;
  const sunDisk = glowSprite('#fff2d0', 18); sunDisk.position.set(-30, 8, -179); g.add(sunDisk); g.userData.sunDisk = sunDisk;
  g.userData.houses = houses;
  // fires & smoke (after the attack)
  const fires = new THREE.Group(); g.add(fires); g.userData.fires = fires;
  [houses[0], houses[3], houses[1], houses[5]].forEach((h, i) => {
    const f = new THREE.Group(); f.position.copy(h.position); f.position.y = 3.6;
    for (let k = 0; k < 6; k++) { const fl = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.8, 5), mat('#ff8a2a', { emissive: 0xff6a10, ei: 2.2, flat: true })); fl.position.set((k - 2.5) * 0.5, 0.6, (k % 2) * 0.4); f.add(fl); }
    const gl = glowSprite('#ff8a3a', 9); gl.position.y = 0.8; f.add(gl);
    const sm = []; for (let k = 0; k < 7; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: SMOKE, color: '#5a4a5a', transparent: true, depthWrite: false, opacity: 0.6 })); f.add(s); sm.push(s); }
    f.userData.smoke = sm; fires.add(f);
  });
  // villagers with torches (seen through the window before the attack)
  const people = [];
  for (let i = 0; i < 6; i++) {
    const p = new THREE.Group(); p.add(at(box(0.6, 0.9, 0.4, i % 2 ? '#5a4a6a' : '#6a4a3a', { r: 0.1 }), 0, 1.1, 0)); p.add(at(box(0.55, 0.55, 0.5, '#e0b48d', { r: 0.1 }), 0, 1.85, 0));
    p.add(at(box(0.18, 0.7, 0.2, '#3a2a20', { r: 0.05 }), -0.15, 0.35, 0)); p.add(at(box(0.18, 0.7, 0.2, '#3a2a20', { r: 0.05 }), 0.15, 0.35, 0));
    if (i % 3 !== 2) { p.add(at(box(0.08, 0.9, 0.08, '#5a3a20', { r: 0.02 }), 0.45, 1.6, 0)); const fl = glowSprite('#ffa040', 1.6); fl.position.set(0.45, 2.15, 0); p.add(fl); p.add(at(box(0.2, 0.3, 0.2, '#ffcc60', { r: 0.06, emissive: 0xff9020, ei: 2 }), 0.45, 2.1, 0)); }
    p.userData.legs = [p.children[2], p.children[3]]; g.add(p); people.push(p); p.visible = false;
  }
  g.userData.people = people;
  // birds on the roof
  const birds = [];
  for (let i = 0; i < 12; i++) { const b = new THREE.Group(); b.add(at(box(0.25, 0.18, 0.4, '#2a2230', { r: 0.05 }), 0, 0, 0));
    const wl = at(box(0.5, 0.04, 0.25, '#2a2230', { r: 0.01 }), -0.3, 0, 0), wr = at(box(0.5, 0.04, 0.25, '#2a2230', { r: 0.01 }), 0.3, 0, 0); b.add(wl, wr); b.userData.w = [wl, wr]; g.add(b); birds.push(b); }
  g.userData.birds = birds;
  return g;
}

export function animateOutside(O, t, st) {
  const R = rng(3);
  O.userData.fires.visible = !!st.fire;
  if (st.fire) O.userData.fires.children.forEach((f, i) => {
    f.children.forEach((c, k) => { if (c.isMesh) { const s = 0.7 + 0.5 * (0.5 + 0.5 * noise1(t * 7 + k * 1.3 + i, 2)); c.scale.set(1, s, 1); c.position.y = 0.4 + s * 0.4; } });
    f.userData.smoke.forEach((s, k) => { const a = ((t * 0.18 + k / 7 + i * 0.3) % 1); s.position.set(a * 3 + Math.sin(a * 5 + k) * 0.6, 1 + a * 14, 0); s.scale.setScalar(2 + a * 7); s.material.opacity = 0.55 * (1 - a); });
  });
  O.userData.houses.forEach((h, i) => { h.userData.win.material.emissiveIntensity = st.windows ?? 0; });
  // villagers
  O.userData.people.forEach((p, i) => {
    const st0 = 6.5 + i * 0.7, ph = (t - st0) / 2.0;
    p.visible = st.people && ph > 0 && ph < 1;
    if (!p.visible) return;
    const dir = i % 2 ? -1 : 1; p.position.set(dir > 0 ? lerp(-12, 4, ph) : lerp(4, -12, ph), Math.abs(Math.sin(ph * 30)) * 0.1, -9 - (i % 3) * 1.2);
    p.rotation.y = dir * Math.PI / 2; p.userData.legs[0].rotation.x = Math.sin(t * 14) * 0.7; p.userData.legs[1].rotation.x = -Math.sin(t * 14) * 0.7;
  });
  O.userData.birds.forEach((b, i) => {
    const tb = t - (st.birdT ?? 99) - (i % 5) * 0.06;
    const bx = -3.5 + (i % 6) * 0.7, bz = -4.6 - Math.floor(i / 6) * 0.4;
    if (tb < 0) { b.position.set(bx, 5.75, bz); b.rotation.set(0, i, 0); b.userData.w.forEach(w => w.rotation.z = 0); b.visible = st.birdsOn ?? true; return; }
    b.visible = tb < 4;
    b.position.set(bx + tb * (i % 2 ? 2.5 : -2) , 5.75 + tb * 3.2 + tb * tb * 0.6, bz - tb * 3);
    b.userData.w.forEach((w, k) => w.rotation.z = (k ? -1 : 1) * Math.sin(t * 28 + i) * 0.9);
  });
}

// ---------- the house (interior) ----------
export const WALLZ = -4;
export function makeHouse() {
  const g = new THREE.Group(), R = rng(7);
  const wood = ['#8a5a3a', '#7e5234', '#946240', '#86573a'];
  // floor planks
  for (let i = 0; i < 20; i++) g.add(at(box(14.2, 0.2, 0.62, wood[i % 4], { r: 0.03, cast: false }), 0, -0.1, -4.2 + i * 0.64));
  // rug
  const rug = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.04, 10), mat('#8a3a4a')); rug.scale.set(1.3, 1, 0.8); rug.position.set(-0.3, 0.02, 0.6); rug.receiveShadow = true; g.add(rug);
  const rug2 = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.045, 10), mat('#c9a35a')); rug2.scale.set(1.3, 1, 0.8); rug2.position.set(-0.3, 0.025, 0.6); g.add(rug2);
  // back wall: left (collapsible, with window) + right (with door)
  const planks = [], wallMat = ['#6b5a7a', '#625270', '#73607f'];
  const WIN = { x0: -4.0, x1: -1.3, y0: 1.9, y1: 4.2 }, DOOR = { x0: 3.4, x1: 5.5, y1: 3.7 };
  const addPlank = (x, y0, y1, collapsible) => {
    const h = y1 - y0; if (h < 0.05) return;
    const m = at(box(0.7, h, 0.32, wallMat[Math.floor(R() * 3)], { r: 0.04 }), x, y0 + h / 2, WALLZ); g.add(m);
    if (collapsible) planks.push({ m, p0: m.position.clone(), h, v: new THREE.Vector3((R() - 0.5) * 3, 2 + R() * 3, R() < 0.25 ? 3 + R() * 4 : -(4 + R() * 6)), rv: new THREE.Vector3((R() - 0.5) * 4, (R() - 0.5) * 2, (R() - 0.5) * 3), d: (5.6 - (y0 + y1) / 2) * 0.05 + R() * 0.15 });
  };
  for (let x = -6.65; x < 7; x += 0.7) {
    const coll = x < 0.8;
    if (x > WIN.x0 - 0.3 && x < WIN.x1 + 0.3) { addPlank(x, 0, WIN.y0, coll); addPlank(x, WIN.y1, 5.6, coll); }
    else if (x > DOOR.x0 - 0.3 && x < DOOR.x1 + 0.3) { addPlank(x, DOOR.y1 + 0.2, 5.6, false); }
    else addPlank(x, 0, 5.6, coll);
  }
  // horizontal beams on the wall
  const beamL = at(box(7.6, 0.3, 0.4, '#4a3a4a', { r: 0.04 }), -2.95, 0.9, WALLZ + 0.1); g.add(beamL); planks.push({ m: beamL, p0: beamL.position.clone(), h: 0.3, v: new THREE.Vector3(0, 1, 4), rv: new THREE.Vector3(0.5, 0.3, 0.6), d: 0.22 });
  // window frame + shutters
  const frame = new THREE.Group();
  frame.add(at(box(WIN.x1 - WIN.x0 + 0.3, 0.22, 0.5, '#4a3428', { r: 0.04 }), 0, -(WIN.y1 - WIN.y0) / 2 - 0.05, 0.1));
  frame.add(at(box(WIN.x1 - WIN.x0 + 0.3, 0.22, 0.45, '#4a3428', { r: 0.04 }), 0, (WIN.y1 - WIN.y0) / 2 + 0.05, 0.05));
  [-1, 1].forEach(s => frame.add(at(box(0.2, WIN.y1 - WIN.y0 + 0.3, 0.45, '#4a3428', { r: 0.04 }), s * (WIN.x1 - WIN.x0) / 2, 0, 0.05)));
  frame.add(at(box(0.12, WIN.y1 - WIN.y0, 0.14, '#4a3428', { r: 0.03 }), 0, 0, 0.05)); frame.add(at(box(WIN.x1 - WIN.x0, 0.12, 0.14, '#4a3428', { r: 0.03 }), 0, 0.1, 0.05));
  frame.position.set((WIN.x0 + WIN.x1) / 2, (WIN.y0 + WIN.y1) / 2, WALLZ); g.add(frame);
  planks.push({ m: frame, p0: frame.position.clone(), h: 0.3, v: new THREE.Vector3(1, 3, -3), rv: new THREE.Vector3(-1.4, 0.4, 0.8), d: 0.1 });
  // curtains
  [-1, 1].forEach(s => { const c = at(box(0.5, 2.6, 0.08, '#8a3a4a', { r: 0.03 }), (WIN.x0 + WIN.x1) / 2 + s * 1.65, 3.1, WALLZ + 0.3); g.add(c); planks.push({ m: c, p0: c.position.clone(), h: 0.08, v: new THREE.Vector3(s, 1, 2), rv: new THREE.Vector3(1, 0, 0.5), d: 0.15 }); });
  // door (4 boards + iron bands) — pieces explode inward
  const doorPieces = [];
  const dw = (DOOR.x1 - DOOR.x0) / 4;
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Group(); p.add(at(box(dw - 0.02, DOOR.y1, 0.2, i % 2 ? '#7a5234' : '#6e4a2e', { r: 0.03 }), 0, 0, 0));
    p.add(at(box(dw, 0.2, 0.26, '#3c3d48', { r: 0.02, metal: 0.5, rough: 0.5 }), 0, 1.0, 0)); p.add(at(box(dw, 0.2, 0.26, '#3c3d48', { r: 0.02, metal: 0.5, rough: 0.5 }), 0, -1.0, 0));
    p.position.set(DOOR.x0 + dw * (i + 0.5), DOOR.y1 / 2, WALLZ); g.add(p);
    doorPieces.push({ m: p, p0: p.position.clone(), v: new THREE.Vector3((i - 1.5) * 2.2, 3 + R() * 2, 11 + R() * 5), rv: new THREE.Vector3(-3 - R() * 3, (R() - 0.5) * 4, (R() - 0.5) * 5) });
  }
  // door frame
  g.add(at(box(DOOR.x1 - DOOR.x0 + 0.5, 0.35, 0.5, '#4a3428', { r: 0.04 }), (DOOR.x0 + DOOR.x1) / 2, DOOR.y1 + 0.1, WALLZ + 0.05));
  [DOOR.x0 - 0.15, DOOR.x1 + 0.15].forEach(x => g.add(at(box(0.3, DOOR.y1, 0.5, '#4a3428', { r: 0.04 }), x, DOOR.y1 / 2, WALLZ + 0.05)));
  // side walls, ceiling, beams
  [-7.1, 7.1].forEach(x => g.add(at(box(0.3, 5.8, 12, '#5f4f6e', { r: 0.02 }), x, 2.9, 1.8)));
  const ceil = at(box(14.6, 0.3, 12.6, '#4a3a48', { r: 0 }), 0, 5.75, 2.0); g.add(ceil);
  for (let i = 0; i < 5; i++) g.add(at(box(14.4, 0.35, 0.4, '#3e2e30', { r: 0.04 }), 0, 5.45, -3.4 + i * 2.4));
  // shelf on the right wall-side of the back wall
  const shelf = new THREE.Group(); shelf.add(at(box(2.4, 0.14, 0.6, '#5a3d2c', { r: 0.03 }), 0, 0, 0));
  shelf.add(at(box(0.4, 0.5, 0.4, '#a85a3a', { r: 0.12 }), -0.8, 0.32, 0)); shelf.add(at(box(0.32, 0.36, 0.32, '#5a7aa0', { r: 0.1 }), -0.25, 0.25, 0));
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.22, 0.2, 8), mat('#8a6a48')); bowl.position.set(0.5, 0.17, 0); shelf.add(bowl);
  [['#d9503a', 0.4], ['#e8a030', 0.6], ['#8ab04a', 0.5]].forEach(([c, x], i) => { const f = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13, 0), mat(c)); f.position.set(x, 0.32, (i - 1) * 0.1); shelf.add(f); });
  shelf.position.set(1.9, 3.2, WALLZ + 0.45); g.add(shelf);
  // hanging herbs
  for (let i = 0; i < 3; i++) g.add(at(box(0.2, 0.7, 0.2, '#7a8a4a', { r: 0.08 }), 0.4 + i * 0.5, 4.9, WALLZ + 0.5));
  // bed (frame, mattress, pillow, blanket, headboard)
  const bed = new THREE.Group();
  bed.add(at(box(4.0, 0.4, 1.9, '#6a4a34', { r: 0.06 }), 1.3, 0.3, -1.7));
  bed.add(at(box(3.9, 0.3, 1.8, '#efe4cc', { r: 0.12 }), 1.3, 0.6, -1.7));
  bed.add(at(box(0.3, 1.5, 2.0, '#5a3d2c', { r: 0.06 }), -0.75, 0.75, -1.7));
  bed.add(at(box(0.26, 0.9, 2.0, '#5a3d2c', { r: 0.06 }), 3.35, 0.45, -1.7));
  [-0.6, 3.2].forEach(x => [-2.55, -0.85].forEach(z => bed.add(at(box(0.22, 0.4, 0.22, '#4a3424', { r: 0.04 }), x, 0.2, z))));
  const pillow = at(box(1.1, 0.2, 1.4, '#f6f0e0', { r: 0.09 }), 0.15, 0.84, -1.7); bed.add(pillow);
  g.add(bed);
  const blanket = new THREE.Group();
  blanket.add(at(box(2.6, 0.8, 1.95, '#4f7a55', { r: 0.3 }), 0, 0, 0));
  blanket.add(at(box(2.62, 0.12, 1.97, '#efe4cc', { r: 0.05 }), -1.2, 0.08, 0));
  for (let i = 0; i < 4; i++) blanket.add(at(box(0.06, 0.82, 1.97, '#3f6a4a', { r: 0.02 }), -0.8 + i * 0.6, 0, 0));
  blanket.position.set(2.0, 1.32, -1.7); g.add(blanket);
  // side table + candle + cup
  const table = new THREE.Group();
  table.add(at(box(1.0, 0.12, 0.8, '#5a3d2c', { r: 0.03 }), 0, 1.1, 0));
  [-0.4, 0.4].forEach(x => [-0.3, 0.3].forEach(z => table.add(at(box(0.1, 1.1, 0.1, '#47301f', { r: 0.02 }), x, 0.55, z))));
  table.add(at(box(0.3, 0.06, 0.3, '#a08040', { r: 0.03, metal: 0.4, rough: 0.5 }), -0.15, 1.19, 0));
  table.add(at(box(0.14, 0.5, 0.14, '#f4ead0', { r: 0.05 }), -0.15, 1.47, 0));
  const flame = at(box(0.08, 0.16, 0.08, '#ffd76a', { r: 0.04, emissive: 0xffb030, ei: 3 }), -0.15, 1.8, 0); table.add(flame);
  const fglow = glowSprite('#ffb050', 1.4); fglow.position.set(-0.15, 1.82, 0); table.add(fglow);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.24, 8), mat('#8090a8')); cup.position.set(0.25, 1.28, 0.05); cup.castShadow = true; table.add(cup);
  table.position.set(-1.6, 0, -3.1); g.add(table);
  const candle = new THREE.PointLight('#ffae60', 6, 9, 1.6); candle.position.set(-1.75, 2.0, -2.9); g.add(candle);
  // floor debris (only in the ruins)
  const debris = new THREE.Group(); const RD = rng(66);
  for (let i = 0; i < 26; i++) { const d = at(box(0.3 + RD() * 0.4, 0.12, 1 + RD() * 1.4, RD() > 0.4 ? '#6b5a7a' : '#7a5234', { r: 0.03 }), (RD() - 0.6) * 11, 0.06, -3.5 + RD() * 6, 0, RD() * 3, 0); debris.add(d); }
  debris.visible = false; g.add(debris);
  // broken door slab on floor (ruins)
  const slab = new THREE.Group(); for (let i = 0; i < 2; i++) slab.add(at(box(0.5, 0.18, 3.4, i ? '#7a5234' : '#6e4a2e', { r: 0.03 }), i * 0.52, 0, 0)); slab.position.set(3.2, 0.1, 2.6); slab.rotation.y = 0.5; slab.visible = false; g.add(slab);
  Object.assign(g.userData, { planks, doorPieces, blanket, pillow, table, flame, fglow, candle, cup, debris, slab, WIN, DOOR, bed });
  return g;
}

// closed-form falling with floor landing; settles flat
export function fallPiece(pc, tt, gY = 0, gravity = 14) {
  if (tt <= 0) { pc.m.position.copy(pc.p0); pc.m.rotation.set(0, 0, 0); return; }
  const v = pc.v; let t2 = tt;
  const yAt = s => pc.p0.y + v.y * s - 0.5 * gravity * s * s;
  // landing time
  const floorY = gY + (pc.h ? Math.min(pc.h, 0.3) / 2 : 0.15);
  const a = 0.5 * gravity, b = -v.y, c = floorY - pc.p0.y; const disc = b * b - 4 * a * c; const tl = disc > 0 ? (-b + Math.sqrt(disc)) / (2 * a) : 99;
  const s = Math.min(t2, tl);
  pc.m.position.set(pc.p0.x + v.x * s * (1 - 0.2 * s), yAt(s), pc.p0.z + v.z * s * (1 - 0.2 * s));
  const k = clamp(s / Math.max(0.3, tl));
  pc.m.rotation.set(lerp(0, Math.PI / 2 * Math.sign(v.z || 1), k) + pc.rv.x * 0.15 * s, pc.rv.y * s, pc.rv.z * s * 0.3);
}

// ---------- the Beast of Qayin ----------
export function makeBeast() {
  const g = new THREE.Group();
  const dark = mat('#2a1014', { rough: 0.85 }), crack = mat('#ff6a1a', { emissive: 0xff5010, ei: 2.5 });
  const body = new THREE.Group(); g.add(body);
  body.add(at(box(9, 4.6, 4.4, dark, { r: 0.9 }), 0, 7.0, 0));            // barrel
  body.add(at(box(4.6, 5.8, 4.9, dark, { r: 1.0 }), 3.0, 7.9, 0));        // shoulder hump
  body.add(at(box(2.6, 3.6, 3.6, dark, { r: 0.8 }), 5.4, 6.6, 0, 0, 0, -0.5)); // neck sloping down
  const head = new THREE.Group(); head.position.set(6.9, 6.0, 0); body.add(head);
  const bone = mat('#efe0bc', { rough: 0.6 }), snout = mat('#3a1818', { rough: 0.8 }), red = mat('#ff1a08', { emissive: 0xff1000, ei: 1.6 });
  head.add(at(box(2.8, 2.6, 2.7, dark, { r: 0.6 }), 0.6, 0, 0));          // skull
  head.add(at(box(1.8, 1.7, 2.1, dark, { r: 0.5 }), 2.2, -0.75, 0));      // muzzle
  head.add(at(box(0.4, 1.0, 1.7, snout, { r: 0.2 }), 3.1, -0.85, 0));     // nose
  [-1, 1].forEach(s => {
    head.add(at(box(0.1, 0.3, 0.3, '#100404', { r: 0.05 }), 3.32, -0.75, s * 0.45)); // nostril
    head.add(at(box(0.9, 0.55, 0.14, red, { r: 0.12 }), 1.2, 0.35, s * 1.36, 0, 0, -0.25)); // glowing eye
    head.add(at(box(0.5, 0.9, 0.5, dark, { r: 0.2 }), 0.0, 0.7, s * 1.55, s * 0.7, 0, 0)); // ear
    // big horns: out, then up and forward
    head.add(at(box(0.75, 0.75, 1.6, bone, { r: 0.3 }), 0.5, 1.1, s * 1.9, 0, 0, 0));
    head.add(at(box(0.75, 2.4, 0.75, bone, { r: 0.3 }), 0.85, 2.1, s * 2.75, s * -0.35, 0, -0.35));
    head.add(at(box(0.5, 1.8, 0.5, bone, { r: 0.2 }), 1.75, 3.6, s * 2.7, s * 0.25, 0, -0.9));
  });
  // legs with knees and hooves
  const hoof = mat('#0a0303', { rough: 0.6 });
  const legs = [[-3.3, 1.5], [-3.3, -1.5], [3.4, 1.5], [3.4, -1.5]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 5.4, z);
    p.add(at(box(1.6, 3.2, 1.6, dark, { r: 0.5 }), 0, -1.4, 0)); p.add(at(box(1.15, 2.6, 1.15, dark, { r: 0.35 }), 0, -3.8, 0));
    p.add(at(box(1.45, 0.75, 1.45, hoof, { r: 0.2 }), 0.1, -5.05, 0)); body.add(p); return p; });
  // tail with a flame tip
  const tail = new THREE.Group(); tail.position.set(-4.4, 8.0, 0); body.add(tail);
  tail.add(at(box(0.4, 3.2, 0.4, dark, { r: 0.15 }), -0.5, -1.4, 0, 0, 0, -0.35));
  const tf = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.6, 5), mat('#ffb040', { emissive: 0xff7010, ei: 3 })); tf.position.set(-1.1, -3.4, 0); tf.rotation.z = Math.PI; tail.add(tf);
  // glowing cracks
  const R = rng(8);
  for (let i = 0; i < 14; i++) body.add(at(box(0.18, 1.2 + R() * 2, 0.1, crack, { r: 0.04, cast: false }), -4 + R() * 8, 6 + R() * 2.8, 2.27, 0, 0, (R() - 0.5) * 1.2));
  // flames along the back
  const flames = [];
  for (let i = 0; i < 18; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.7, 3, 5), mat(i % 3 ? '#ff8a2a' : '#ffc04a', { emissive: i % 3 ? 0xff5a10 : 0xffa020, ei: 2.5 })); f.position.set(-4 + i * 0.5 + R() * 0.3, 9.8 + Math.sin(i / 17 * Math.PI) * 1.4, (R() - 0.5) * 3); g.add(f); flames.push(f); }
  // dozens of eyes (on the side facing back toward the camera)
  const eyes = [];
  for (let i = 0; i < 30; i++) { const e = new THREE.Group(); const w = 0.5 + R() * 0.4;
    e.add(at(box(w, w * 0.6, 0.12, '#ffd27a', { r: 0.1, emissive: 0xffa030, ei: 3 }), 0, 0, 0)); e.add(at(box(w * 0.3, w * 0.5, 0.14, '#1a0500', { r: 0.05 }), 0, 0, 0.03));
    e.position.set(-4.0 + R() * 8.2, 5.6 + R() * 3.8, 2.3); body.add(e); eyes.push(e); e.userData.d = R(); }
  const key = new THREE.PointLight('#ff9a70', 380, 60, 1.6); key.position.set(5, 9, 14); g.add(key);
  const halo = glowSprite('#ff6a2a', 34); halo.position.set(1, 8, 0); g.add(halo);
  g.userData = { legs, flames, eyes, halo, body, head, tail };
  return g;
}
export function animateBeast(B, t, eyesOpen) {
  B.userData.legs.forEach((l, i) => l.rotation.z = Math.sin(t * 2.2 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * 0.3);
  B.userData.body.position.y = Math.abs(Math.sin(t * 2.2)) * 0.3;
  B.userData.flames.forEach((f, i) => { const s = 0.6 + 0.6 * (0.5 + 0.5 * noise1(t * 6 + i * 1.7, 1)); f.scale.set(1, s, 1); f.position.y = 9.6 + Math.sin(i / 17 * Math.PI) * 1.4 + s * 1.2 + B.userData.body.position.y; });
  B.userData.eyes.forEach((e, i) => { const k = clamp((eyesOpen - e.userData.d * 0.6) * 2.5); e.scale.set(1, Math.max(0.05, k), 1); e.children[1].position.x = -0.12 * k; });
  B.userData.halo.material.opacity = 0.7 + 0.3 * noise1(t * 3, 4);
  B.userData.head.rotation.y = -0.15 * eyesOpen; B.userData.head.rotation.z = Math.sin(t * 2.2) * 0.06;
  B.userData.tail.rotation.z = Math.sin(t * 3.1) * 0.35;
}

// ---------- dream: father smiling in a distant boat ----------
export function makeDream(makeChar, CH) {
  const s = new THREE.Scene();
  const sky = makeSky(); sky.userData.set('#7f78d0', '#f2a0a8', '#ffd09a'); s.add(sky);
  s.fog = new THREE.Fog('#f4b8a8', 30, 140);
  s.add(new THREE.HemisphereLight('#ffd8e0', '#406a90', 1.6));
  const sun = new THREE.DirectionalLight('#ffd0a0', 2.4); sun.position.set(-10, 8, -20); s.add(sun);
  const geo = new THREE.PlaneGeometry(300, 300, 60, 60); geo.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(geo, mat('#2fb3b0', { rough: 0.35 })); s.add(sea);
  const base = geo.attributes.position.array.slice();
  const sunS = glowSprite('#fff0c8', 40); sunS.position.set(0, 6, -150); s.add(sunS);
  s.add(makeClouds(10, 9, 18, -60, 160));
  const boat = new THREE.Group();
  boat.add(at(box(3.6, 0.7, 1.4, '#8a5a3a', { r: 0.2 }), 0, 0.2, 0)); boat.add(at(box(3.0, 0.2, 1.1, '#6a4a2e', { r: 0.05 }), 0, 0.55, 0));
  boat.add(at(box(0.12, 4.4, 0.12, '#4a2a1a', { r: 0.03 }), 0.6, 2.6, 0));
  const sail = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0.68, 4.6, 0), new THREE.Vector3(0.68, 1.0, 0), new THREE.Vector3(2.4, 1.1, 0)]), mat('#f6ecd8', { side: THREE.DoubleSide })); sail.geometry.computeVertexNormals(); boat.add(sail);
  const pai = makeChar(CH.pai); boat.add(pai.root);
  boat.position.set(0, 0, -14); s.add(boat);
  const cam = new THREE.PerspectiveCamera(32, 1.5, 0.1, 500); cam.position.set(0, 2.4, -4); cam.lookAt(0, 1.6, -14);
  return { scene: s, cam, update(t, pose) {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = base[i * 3], z = base[i * 3 + 2]; p.array[i * 3 + 1] = Math.sin(x * 0.3 + t * 1.6) * 0.25 + Math.cos(z * 0.25 + t * 1.2) * 0.25; }
    p.needsUpdate = true; geo.computeVertexNormals();
    boat.position.y = Math.sin(t * 1.6) * 0.2; boat.rotation.z = Math.sin(t * 1.3) * 0.05; boat.rotation.y = 0.5;
    pose(pai, { x: -0.6, y: 0.35, s: 0.55, ry: -0.3, armR: [2.8 + Math.sin(t * 7) * 0.3, 0.4, 0.3], smile: 1, open: 1, head: [0.2, 0.1, 0] }, t);
  } };
}

// ---------- dagger set (floor close-up) ----------
export function makeDaggerSet() {
  const g = new THREE.Group(), R = rng(12);
  for (let i = 0; i < 9; i++) { if (i === 4) continue; g.add(at(box(0.6, 0.2, 8, ['#8a5a3a', '#7e5234', '#946240'][i % 3], { r: 0.03 }), -2.4 + i * 0.62, 0, 0)); }
  const hole = at(box(0.6, 0.1, 2.4, '#140c08', { r: 0 }), 0.08, -0.12, 0); g.add(hole);
  const cloth = at(box(0.42, 0.18, 1.9, '#6b2b3a', { r: 0.08 }), 0.08, -0.05, 0); g.add(cloth);
  // loose board on a hinge (left edge)
  const hinge = new THREE.Group(); hinge.position.set(-0.22, 0.1, 0); g.add(hinge);
  hinge.add(at(box(0.6, 0.2, 2.4, '#8a5a3a', { r: 0.03 }), 0.3, -0.1, 0));
  // Noá's arm (moss-green cloak sleeve) and hand
  const arm = new THREE.Group(); g.add(arm);
  arm.add(at(box(0.5, 0.5, 2.6, '#4f7a45', { r: 0.12 }), 0, 0, 1.3)); arm.add(at(box(0.56, 0.3, 0.3, '#f4eee0', { r: 0.08 }), 0, 0, 0));
  arm.add(at(box(0.42, 0.36, 0.5, '#f0c39a', { r: 0.12 }), 0, 0, -0.35)); arm.add(at(box(0.12, 0.2, 0.25, '#f0c39a', { r: 0.05 }), -0.22, 0.05, -0.3));
  // dagger: blued steel blade, guard, grip, bronze lion pommel
  const dagger = new THREE.Group();
  const steel = mat('#bcd2ea', { metal: 0.9, rough: 0.18, emissive: 0x2a4a80, ei: 0.4 });
  dagger.add(at(box(0.16, 0.04, 1.3, steel, { r: 0.015 }), 0, 0, -0.75));
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.3, 4), steel); tip.rotation.set(-Math.PI / 2, 0, Math.PI / 4); tip.scale.set(1, 1, 0.25); tip.position.z = -1.5; dagger.add(tip);
  dagger.add(at(box(0.6, 0.1, 0.1, '#b0823a', { r: 0.03, metal: 0.7, rough: 0.35 }), 0, 0, -0.05));
  dagger.add(at(box(0.1, 0.1, 0.45, '#4a2a1a', { r: 0.03 }), 0, 0, 0.22));
  const pommel = new THREE.Group(); pommel.position.z = 0.55; dagger.add(pommel);
  pommel.add(at(box(0.26, 0.22, 0.24, '#c08a3a', { r: 0.08, metal: 0.8, rough: 0.3 }), 0, 0, 0)); // lion head
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; pommel.add(at(box(0.08, 0.08, 0.08, '#a87428', { r: 0.02, metal: 0.8, rough: 0.3 }), Math.cos(a) * 0.15, 0.05, Math.sin(a) * 0.15)); }
  dagger.position.set(0.08, 0.05, 0.3); g.add(dagger);
  const blue = new THREE.PointLight('#7ab8ff', 0, 4, 1.5); blue.position.set(0.1, 0.6, -0.2); g.add(blue);
  const sparkle = glowSprite('#ffffff', 0.6); g.add(sparkle);
  g.userData = { hinge, arm, dagger, blue, sparkle, cloth };
  return g;
}
