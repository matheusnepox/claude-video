// O Vale de Cristal — Ep.1 v2 (3D low-poly, Noá protagonist, group choice). 60s, 1080x1920.
import { THREE, W, H, clamp, lerp, inv, E, rng, noise1, makeChar, CH, pose, box, at, mat, blinkAt, walkCycle, caption, roundRect } from '/engine3d/lib3d.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { makeSky, makeClouds, makeOutside, animateOutside, makeHouse, fallPiece, makeBeast, animateBeast, makeDream, makeDaggerSet, glowSprite, SMOKE, WALLZ } from './sets.js';
import { CUES, M as NM } from './ep1_data.js';
// staging was authored on the first cut's timeline (M); WARP maps the new (longer-context) timeline onto it
const M = { HOOK_END: 4.25, RUMBLE: 17.8, BOOM: 18.6, WALL: 21.0, BEAST: 21.7, RUINS: 24.2, DAGGER: 48.8, RESOLVE: 52.6, CHOICE: 56.0, END: 60.0 };
const WARP = [[0, 0], [4.6, 4.4], [6.2, 5.8], [11.5, 11.0], [13.7, 13.1], [19.0, 17.8], [20.0, 18.6], [23.2, 21.0], [23.9, 21.7], [28.4, 24.2], [28.6, 24.3], [33.4, 29.1], [35.8, 31.5], [42.1, 37.8], [45.6, 44.0], [48.8, 47.0], [50.6, 48.8], [52.4, 52.6], [55.6, 56.0], [60, 60]];
function warp(t) { for (let i = 1; i < WARP.length; i++) { const [a0, b0] = WARP[i - 1], [a1, b1] = WARP[i]; if (t <= a1) return b0 + (b1 - b0) * (t - a0) / (a1 - a0); } return t; }
export const DURATION = NM.END;

let renderer, composer, bokeh, scene, cam, sky, hemi, sun, house, outside, beast, dagger, dream, out, octx, dreamCv, dctx;
let C = {}, soldiers = [], spears = [], fireLight, doorLight, roof, embers, dust, splinters, smokeIn, nDagger;

const talk = (t, who) => { for (const c of CUES) if (c.who === who && !c.thought && t >= c.t0 - 0.04 && t <= c.t1 + 0.08) return 0.2 + 0.6 * Math.abs(Math.sin(t * 16.5)) * (0.65 + 0.35 * Math.sin(t * 5.1)); return 0; };
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

export async function init() {
  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H); renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
  scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#d9a0a8', 40, 210);
  sky = makeSky(); scene.add(sky);
  scene.add(makeClouds(16, 3, 30, -120, 300));
  hemi = new THREE.HemisphereLight('#c8c0ff', '#8a6048', 1.0); scene.add(hemi);
  sun = new THREE.DirectionalLight('#ffc89a', 2.6); sun.position.set(-9, 9, -18); sun.target.position.set(0, 1, 0); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 60 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
  outside = makeOutside(); scene.add(outside);
  house = makeHouse(); scene.add(house);
  // roof (for the exterior shot)
  roof = new THREE.Group();
  const rf = at(box(15.2, 0.35, 7.4, '#7a4a36', { r: 0.05 }), 0, 6.9, -1.0, -0.36, 0, 0); roof.add(rf);
  for (let i = 0; i < 8; i++) roof.add(at(box(15.3, 0.1, 0.2, '#5a3424', { r: 0.02 }), 0, 7.0 + i * 0.0, 0, 0, 0, 0));
  roof.children.slice(1).forEach((b, i) => { b.position.set(0, 5.92 + i * 0.32, -4.3 + i * 0.86); b.rotation.x = -0.36; });
  scene.add(roof);
  beast = makeBeast(); scene.add(beast);
  dagger = makeDaggerSet(); dagger.position.set(200, 0, 0); scene.add(dagger);
  const dl = new THREE.PointLight('#ffc08a', 30, 12, 1.5); dl.position.set(201.5, 3, 1.5); scene.add(dl);
  fireLight = new THREE.PointLight('#ff8a3a', 0, 16, 1.4); fireLight.position.set(-3, 2.2, -5.5); scene.add(fireLight);
  doorLight = new THREE.PointLight('#ffa050', 0, 14, 1.3); doorLight.position.set(4.4, 2.0, -5); scene.add(doorLight);
  // characters
  for (const k of ['noa', 'ravi', 'josue', 'tenente', 'ferido']) { C[k] = makeChar(CH[k]); scene.add(C[k].root); }
  for (let i = 0; i < 5; i++) { const s = makeChar(CH.soldado); scene.add(s.root); soldiers.push(s);
    const sp = new THREE.Group(); sp.add(at(box(0.1, 3.4, 0.1, '#5a3a22', { r: 0.02 }), 0, 0, 0)); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.5, 4), mat('#c9ced8', { metal: 0.6, rough: 0.3 })); tip.position.y = 1.9; sp.add(tip);
    s.arms[0].hand.add(sp); sp.position.set(0, -0.1, 0.05); sp.rotation.x = Math.PI / 2 - 0.1; spears.push(sp); }
  // Noá's dagger prop (for the decision shot)
  nDagger = new THREE.Group();
  const steel = mat('#bcd2ea', { metal: 0.9, rough: 0.18, emissive: 0x2a4a80, ei: 0.5 });
  nDagger.add(at(box(0.07, 0.6, 0.02, steel, { r: 0.008 }), 0, 0.42, 0)); nDagger.add(at(box(0.26, 0.05, 0.05, '#b0823a', { r: 0.02, metal: 0.7, rough: 0.35 }), 0, 0.1, 0));
  nDagger.add(at(box(0.05, 0.2, 0.05, '#4a2a1a', { r: 0.02 }), 0, -0.02, 0)); nDagger.add(at(box(0.11, 0.1, 0.1, '#c08a3a', { r: 0.03, metal: 0.8, rough: 0.3 }), 0, -0.15, 0));
  C.noa.arms[0].hand.add(nDagger); nDagger.position.set(0, -0.1, 0.06); nDagger.rotation.x = Math.PI; nDagger.visible = false;
  // particles
  splinters = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.06, 0.32), mat('#8a5a3a'), 90); splinters.castShadow = true; scene.add(splinters);
  embers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), mat('#ffb050', { emissive: 0xff8020, ei: 3 }), 160); scene.add(embers);
  dust = []; for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: SMOKE, color: '#a89090', transparent: true, depthWrite: false, opacity: 0 })); scene.add(s); dust.push(s); }
  smokeIn = []; for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: SMOKE, color: '#806878', transparent: true, depthWrite: false, opacity: 0 })); scene.add(s); smokeIn.push(s); }
  dream = makeDream(makeChar, CH);
  cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 600);
  composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, cam));
  bokeh = new BokehPass(scene, cam, { focus: 4, aperture: 0.0025, maxblur: 0.006 }); composer.addPass(bokeh);
  composer.addPass(new OutputPass());
  out = document.createElement('canvas'); out.width = W; out.height = H; octx = out.getContext('2d');
  dreamCv = document.createElement('canvas'); dreamCv.width = W; dreamCv.height = H; dctx = dreamCv.getContext('2d');
}

// ---------------- camera direction ----------------
// shot kinds: absolute {p0,l0,p1,l1}; on-character {on, rel, elev, d0, d1, side}; two-shot {two:[a,b], yaw, elev, d0, d1}
const SH = [];
const abs = (t0, t1, p0, l0, p1, l1, o = {}) => SH.push({ t0, t1, kind: 'abs', p0: v3(...p0), l0: v3(...l0), p1: v3(...(p1 || p0)), l1: v3(...(l1 || l0)), ...o });
const on = (t0, t1, who, o) => SH.push({ t0, t1, kind: 'on', who, ...o });
const two = (t0, t1, a, b, o) => SH.push({ t0, t1, kind: 'two', a, b, ...o });
// ESTABLISHING — Elliyah before dawn, push into the brothers' house
abs(0, 2.5, [-16, 13, -44], [-3, 2.5, -6], [-7, 6.5, -20], [-2.4, 3.0, -4], { fov: 46, ap: 0.2, ease: E.lin });
two(2.5, M.HOOK_END, 'ravi', 'noa', { yaw: 0.35, elev: 0.32, d0: 4.2, d1: 3.6, fov: 46 });
// A — house at dawn
two(M.HOOK_END, 6.5, 'ravi', 'noa', { yaw: 0.3, elev: 0.22, d0: 4.0, d1: 3.6, fov: 48 });
on(6.5, 11.0, 'noa', { yaw: 0.25, elev: 1.6, d0: 1.7, d1: 1.5, fov: 46 });
on(11.0, 13.1, 'ravi', { yaw: -0.45, elev: 0.1, d0: 3.0, d1: 2.7, fov: 48 });
two(13.1, M.RUMBLE, 'ravi', 'noa', { yaw: 0.5, elev: 0.3, d0: 5.6, d1: 5.0, fov: 48 });
abs(M.RUMBLE, 18.25, [-0.9, 1.8, -1.2], [-1.75, 1.45, -3.1], [-1.0, 1.75, -1.35], [-1.75, 1.45, -3.1], { fov: 44, shake: 3 });
abs(18.25, M.BOOM, [-2.0, 3.0, -14.5], [-1.5, 5.4, -4.0], null, null, { fov: 44, shake: 3 });
abs(M.BOOM, 19.7, [0.9, 2.3, 4.2], [4.2, 1.9, -4.0], [0.6, 2.4, 4.8], [4.0, 1.9, -4.0], { fov: 48, shake: 6 });
abs(19.7, M.WALL, [-2.4, 3.3, 7.6], [0.6, 1.6, -1.6], [-2.0, 3.2, 7.0], [0.4, 1.7, -1.8], { fov: 48, shake: 2 });
abs(M.WALL, M.BEAST, [1.2, 2.6, 5.4], [-2.6, 2.8, -4.0], [-0.6, 2.7, 1.6], [-3.0, 3.4, -6.0], { fov: 50, shake: 6, ease: E.in });
// B — the beast on the horizon
SH.push({ t0: M.BEAST, t1: M.RUINS, kind: 'beast', fov: 60, ap: 0.15 });
// C — ruins
on(M.RUINS, 29.1, 'josue', { rel: -0.5, elev: 0.08, d0: 3.4, d1: 3.0, fov: 42 });
two(29.1, 30.2, 'josue', 'noa', { yaw: 0.3, elev: 0.25, d0: 5.0, d1: 4.7, fov: 46 });
on(30.2, 31.5, 'noa', { rel: 0.5, elev: 0.04, d0: 3.4, d1: 3.2, fov: 42 });
on(31.5, 34.6, 'josue', { rel: 0.6, elev: 0.12, d0: 2.9, d1: 2.6, fov: 42 });
on(34.6, 37.9, 'ravi', { rel: 0.25, elev: 0.05, d0: 2.4, d1: 2.2, fov: 42 });
on(37.9, 44.0, 'ferido', { rel: -0.6, elev: 0.1, d0: 4.2, d1: 3.4, fov: 50 });
on(44.0, 45.9, 'josue', { rel: 0.0, elev: -0.06, d0: 3.2, d1: 2.9, fov: 48, shake: 1.5 });
two(45.9, 47.0, 'josue', 'noa', { yaw: 0.55, elev: 0.2, d0: 5.6, d1: 5.2, fov: 44 });
on(47.0, M.DAGGER, 'ravi', { rel: 0.2, elev: 0.0, d0: 2.4, d1: 2.2, fov: 42 });
// D — the dagger under the loose floorboard (top-down)
abs(M.DAGGER, M.RESOLVE, [200.1, 4.4, 1.6], [200.1, 0.1, -0.2], [200.1, 3.9, 1.3], [200.1, 0.2, -0.2], { fov: 46, ap: 0.3 });
// RESOLVE — Noá decides who he is
on(M.RESOLVE, M.CHOICE, 'noa', { rel: 0.3, elev: 0.0, d0: 3.0, d1: 2.5, fov: 42, up: -0.3 });
// CHOICE — Noá faces us
on(M.CHOICE, M.END, 'noa', { rel: 0.0, elev: 0.03, d0: 3.0, d1: 2.7, fov: 42, up: -0.2 });

const _h = new THREE.Vector3();
function headOf(k) { const R = C[k]; R.hc.getWorldPosition(_h); return _h.clone(); }
function setCamera(t) {
  scene.updateMatrixWorld(true);
  const s = SH.find(q => t >= q.t0 && t < q.t1) || SH[SH.length - 1];
  const k = (s.ease || E.inOut)(clamp((t - s.t0) / (s.t1 - s.t0)));
  let p, l;
  if (s.kind === 'abs') { p = s.p0.clone().lerp(s.p1, k); l = s.l0.clone().lerp(s.l1, k); }
  else if (s.kind === 'beast') { beast.updateMatrixWorld(true); l = beast.localToWorld(v3(2.2, 6.0, 0)); p = v3(-2.6 - k * 0.4, 1.9 + k * 0.2, -3.0 - k * 1); }
  else {
    let target, yaw;
    if (s.kind === 'on') { target = headOf(s.who); yaw = s.yaw ?? (C[s.who].root.rotation.y + (s.rel ?? 0)); }
    else { target = headOf(s.a).add(headOf(s.b)).multiplyScalar(0.5); yaw = s.yaw; }
    target.y += s.up ?? 0;
    const d = lerp(s.d0, s.d1 ?? s.d0, k) * (s.kind === 'on' ? 1.3 : 1.1);
    p = target.clone().add(v3(Math.sin(yaw) * d, (s.elev ?? 0) * d, Math.cos(yaw) * d)); l = target;
  }
  const hh = 0.012 * (s.shake ?? 1); p.x += noise1(t * 0.9, 1) * hh * 3; p.y += noise1(t * 0.8, 2) * hh * 2; l = l.clone(); l.x += noise1(t * 0.7, 3) * hh * 2;
  const quake = shakeAmt(t); p.x += noise1(t * 40, 5) * quake; p.y += noise1(t * 38, 6) * quake;
  cam.position.copy(p); cam.lookAt(l); cam.fov = (s.fov ?? 42) + (s.kind === 'on' || s.kind === 'two' ? 4 : 0); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = p.distanceTo(l); bokeh.uniforms.aperture.value = 0.002 * (s.ap ?? 1);
  return s;
}
function shakeAmt(t) {
  let q = 0;
  if (t > M.RUMBLE && t < M.BOOM) q += 0.03 * inv(M.RUMBLE, M.BOOM, t);
  if (t > M.BOOM) q += 0.22 * Math.exp(-(t - M.BOOM) * 3);
  if (t > M.WALL) q += 0.18 * Math.exp(-(t - M.WALL) * 2.5);
  return q;
}

// ---------------- lighting & world state ----------------
function setWorld(t) {
  const boom = t >= M.BOOM, hook = false;
  const copper = hook || boom ? (hook ? 1 : inv(M.BOOM, M.BOOM + 2, t)) : 0;
  const dawn = ['#2f3170', '#8a5f9a', '#e89a8a'], cop = ['#5a4a90', '#e0889a', '#ffb070'];
  const mix = (a, b) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), copper).getHexString();
  sky.userData.set(mix(dawn[0], cop[0]), mix(dawn[1], cop[1]), mix(dawn[2], cop[2]));
  scene.fog.color.set(mix('#7a6a9a', '#e8a890'));
  const ruins = t >= M.RUINS;
  hemi.color.set(mix('#9a90e0', '#ffd8c0')); hemi.groundColor.set(mix('#5a4048', '#a06848'));
  hemi.intensity = lerp(1.55, 1.3, copper);
  sun.color.set(mix('#ffb0c0', '#ffc080')); sun.intensity = lerp(1.8, 3.0, copper);
  house.userData.candle.intensity = t < M.BOOM ? 9 + noise1(t * 9, 3) * 1.2 : 0;
  house.userData.flame.visible = house.userData.fglow.visible = t < M.BOOM;
  doorLight.intensity = boom ? (ruins ? 8 : 30 * Math.exp(-(t - M.BOOM) * 1.5) + 8) : (t > M.RUMBLE ? 6 * inv(M.RUMBLE, M.BOOM, t) : 0);
  fireLight.intensity = (t >= M.WALL ? 14 : 0) * (0.85 + 0.15 * noise1(t * 6, 2));
  outside.userData.sun.position.y = lerp(4, 10, copper);
  animateOutside(outside, t, { fire: boom || hook, windows: t < M.BOOM && !hook ? 1.2 : 0, people: !hook && t > 10.6 && t < M.BOOM, birdT: M.RUMBLE + 0.55, birdsOn: !hook });
  // the house: door, wall, debris
  const H2 = house.userData;
  H2.doorPieces.forEach((pc, i) => {
    if (t < M.BOOM) { pc.m.position.copy(pc.p0); pc.m.rotation.set(0, 0, 0); if (t > M.RUMBLE) { pc.m.position.x += noise1(t * 50 + i, 7) * 0.03 * inv(M.RUMBLE, M.BOOM, t); pc.m.rotation.z = noise1(t * 40 + i, 9) * 0.02; } }
    else { const tt = t - M.BOOM; const v = pc.v; const tl = 0.9; const s = Math.min(tt, tl);
      pc.m.position.set(pc.p0.x + v.x * s * 0.5, Math.max(0.12, pc.p0.y + v.y * s - 7 * s * s), pc.p0.z + Math.min(v.z * s * 0.55, 6.5)); pc.m.rotation.set(-Math.PI / 2 * clamp(s / tl) + pc.rv.x * 0.04, pc.rv.y * s * 0.4, pc.rv.z * s * 0.3); }
  });
  H2.planks.forEach(pc => fallPiece(pc, t - M.WALL - pc.d));
  H2.debris.visible = ruins; H2.slab.visible = ruins;
  // blanket: on Noá until the boom, then thrown
  const bl = H2.blanket, ta = t - M.BOOM - 0.1;
  if (ta < 0) { bl.position.set(2.0, 1.15 + Math.sin(t * 1.6) * 0.02, -1.7); bl.rotation.set(0, 0, 0); }
  else { const s = Math.min(ta, 0.6); bl.position.set(2.0 + s * 2.2, 1.32 + s * 2.5 - 7 * s * s, -1.7 + s * 2.5); bl.rotation.set(s * 1.2, 0, -s * 0.9); if (ta > 0.6) { bl.position.y = Math.max(0.3, bl.position.y); } }
  if (ruins) { bl.position.set(3.4, 0.28, 0.2); bl.rotation.set(0, 0.4, 0.05); }
  // cup knocked off
  const cupk = inv(M.BOOM, M.BOOM + 0.5, t); H2.cup.position.set(0.25 + cupk * 0.5, Math.max(-1.05, 1.28 - cupk * cupk * 2.3) + (t > M.RUMBLE && t < M.BOOM ? Math.abs(noise1(t * 60, 4)) * 0.04 : 0), 0.05 + cupk * 0.4); H2.cup.rotation.z = cupk * 2;
  roof.visible = t < M.WALL;
  // beast placement
  beast.visible = hook || (t >= M.BEAST && t < M.RUINS) || (t >= M.WALL && t < M.RUINS);
  if (hook) { beast.position.set(0, 0, -40); beast.rotation.y = 0; animateBeast(beast, t, inv(0.25, 2.0, t)); }
  else { const a = t - M.WALL; beast.position.set(-14 + a * 1.5, 0, -34 - a * 0.35); beast.rotation.y = 0.22; animateBeast(beast, t, 0.5 + 0.5 * inv(M.BEAST + 0.3, M.BEAST + 1.6, t)); }
  // dagger set
  { const a2 = t - M.DAGGER, U = dagger.userData; const lift = E.out(inv(0.15, 0.9, a2)), ang = lift * 1.9;
    U.hinge.rotation.z = ang;
    U.arm.position.set(-0.22 + 0.6 * Math.cos(ang) + 0.18, 0.1 + 0.6 * Math.sin(ang) + 0.05, 0.55); U.arm.rotation.set(-0.5, 0, 0.3);
    const rise = E.out(inv(1.0, 1.9, a2)); U.dagger.position.set(0.08, 0.05 + rise * 0.45, 0.25 - rise * 0.1); U.dagger.rotation.set(-rise * 0.35, 0, 0);
    U.blue.intensity = rise * 10; const sp = Math.sin(clamp(inv(1.9, 2.6, a2)) * Math.PI);
    U.sparkle.position.set(0.08, 0.1 + rise * 0.45 + 0.5 * rise, -1.35); U.sparkle.scale.setScalar(0.1 + sp * 1.2); U.sparkle.material.opacity = sp; }
  // particles
  particles(t);
}

function particles(t) {
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
  const R = rng(17), a = t - M.BOOM;
  for (let i = 0; i < 90; i++) {
    const vx = (R() - 0.5) * 9, vy = 2 + R() * 7, vz = 4 + R() * 10, rx = R() * 20, ry = R() * 20; const life = 2.5;
    if (a < 0 || a > life || t > M.RUINS) { m4.makeScale(0, 0, 0); splinters.setMatrixAt(i, m4); continue; }
    const tl = Math.min(a, (vy + Math.sqrt(vy * vy + 2 * 9.8 * 2)) / 9.8);
    p.set(4.4 + (R() - 0.5) * 1.6 + vx * tl * 0.6, Math.max(0.05, 1.8 + (R() - 0.5) * 2.4 + vy * tl - 4.9 * tl * tl), WALLZ + vz * tl * 0.6);
    e.set(rx * tl, ry * tl, 0); q.setFromEuler(e); m4.compose(p, q, sc); splinters.setMatrixAt(i, m4);
  }
  splinters.instanceMatrix.needsUpdate = true;
  // embers: after boom near door; in ruins drifting through the hole
  const R2 = rng(29);
  for (let i = 0; i < 160; i++) {
    let show = false; const ph = R2(), sp = 0.3 + R2() * 0.5, x0 = (R2() - 0.5) * 12, z0 = -4.5 + R2() * 7;
    if (t >= M.WALL && t < M.DAGGER || t >= M.RESOLVE) { const k = (t * sp * 0.25 + ph) % 1; p.set(x0 + Math.sin(t + i) * 0.5 + k * 2, k * 6, z0); show = true; }
    else if (t >= M.BOOM && t < M.WALL) { const k = (a * 0.9 + ph * 0.3); p.set(4.4 + (R2() - 0.5) * 6 * k, 1.5 + k * 3 + R2(), WALLZ + k * 5 * R2()); show = k < 1.6; }
    if (!show) { m4.makeScale(0, 0, 0); } else { e.set(t + i, t * 2, 0); q.setFromEuler(e); m4.compose(p, q, sc); }
    embers.setMatrixAt(i, m4);
  }
  embers.instanceMatrix.needsUpdate = true;
  // dust clouds (boom + wall)
  const R3 = rng(41);
  dust.forEach((s, i) => {
    const wall = i >= 13, t0 = wall ? M.WALL + 0.1 : M.BOOM, k = (t - t0) / 2.4;
    const x0 = wall ? -6 + R3() * 6.5 : 3.6 + R3() * 1.8, y0 = wall ? 0.6 + R3() * 3.5 : 0.6 + R3() * 2.8, vx = (R3() - 0.5) * 3, vz = 1 + R3() * 3;
    if (k < 0 || k > 1 || t > M.RUINS) { s.material.opacity = 0; return; }
    s.position.set(x0 + vx * k, y0 + k * 0.8, WALLZ + 0.4 + vz * k); s.scale.setScalar(1.4 + k * 3.5); s.material.opacity = 0.55 * (1 - k);
  });
  // drifting smoke inside the ruins
  smokeIn.forEach((s, i) => { if (t < M.RUINS || (t > M.DAGGER && t < M.RESOLVE)) { s.material.opacity = 0; return; } const k = ((t * 0.06 + i / 14) % 1); s.position.set(-6 + k * 9, 3.2 + Math.sin(i * 2 + t * 0.3) * 0.8 + k, -3.5 + (i % 4)); s.scale.setScalar(3 + k * 2); s.material.opacity = 0.16 * Math.sin(k * Math.PI); });
}

// ---------------- characters ----------------
function hideAll() { Object.values(C).forEach(c => c.root.visible = false); soldiers.forEach(s => s.root.visible = false); }
function show(c, p, t) { c.root.visible = true; pose(c, p, t); }

function direct(t, tr) {
  hideAll(); nDagger.visible = false;
  const boom = t >= M.BOOM, a = t - M.BOOM;
  if (t < M.RUINS) {
    // ---- RAVI ----
    const shaking = t > 4.4 && t < 6.3, point = E.inOut(inv(11.2, 11.6, t)) * (1 - E.inOut(inv(12.9, 13.3, t)));
    const rv = talk(tr, 'RAVI');
    if (!boom) {
      const exasp = t > 13.4 && t < M.RUMBLE ? 1 : 0, alarm = inv(M.RUMBLE, M.RUMBLE + 0.3, t);
      show(C.ravi, { x: 0.95, y: 0.75, z: -2.35, crouch: 0.55, s: 0.86, ry: lerp(0, 0.3, point) + alarm * 1.0 + (t < 4.35 ? 0.7 : 0), lean: shaking ? 0.18 + Math.sin(t * 24) * 0.05 : 0.0,
        armR: shaking ? [1.45 + Math.sin(t * 24) * 0.12, 0.1, 0.3] : (point ? [lerp(0.1, 2.3, point), lerp(0, 0.6, point), 0] : (exasp ? [0.5, 0.9, 1.0] : [0.1, 0, 0.2])),
        armL: shaking ? [1.45 - Math.sin(t * 24) * 0.12, 0.1, 0.3] : (exasp ? [0.5, 0.9, 1.0] : [0.1, 0, 0.2]),
        head: [point * -0.9 + alarm * 0.6, shaking ? -0.05 : (point ? -0.2 : 0.0), 0], mouth: rv * 1.0 + alarm * 0.5, open: 1.1 + alarm * 0.2, brow: exasp ? -0.6 : 0.8, smile: -0.3, blink: blinkAt(t, 2), look: [point * -1, 0], phase: 1 }, t);
    } else {
      const hop = Math.max(0, Math.sin(clamp(a / 0.55) * Math.PI)) * 0.9, run = clamp((a - 0.5) / 0.9);
      const x = lerp(0.95, -1.2, E.inOut(run)), z = lerp(-2.35, 1.3, E.inOut(run));
      const wc = run > 0 && run < 1 ? walkCycle(t, 13, 0.7) : {};
      show(C.ravi, { x, z, y: hop + 0.75 * (1 - E.inOut(clamp(run * 2))), s: 0.86, ry: run > 0 && run < 1 ? 2.6 : 0.6, ...wc, armR: run >= 1 ? [0.9, 0.3, 1.2] : (wc.armR || [2.4, 0.4, 0.2]), armL: run >= 1 ? [0.6, 0.2, 1.4] : (wc.armL || [2.4, 0.4, 0.2]),
        crouch: run >= 1 ? 0.35 : 0, head: [0.3, -0.1, 0], mouth: 0.6, open: 1.35, brow: 1, smile: -0.8, blink: 0, phase: 1 }, t);
    }
    // ---- NOÁ ----
    const roll = E.inOut(inv(13.3, 14.1, t)), nv = talk(tr, 'NOÁ');
    const yawn = t > 15.9 && t < 16.7 ? Math.sin(inv(15.9, 16.7, t) * Math.PI) : 0;
    if (!boom || a < 0.15) {
      show(C.noa, { x: 2.4, y: 1.3, z: -1.7, rz: Math.PI / 2, rx: -Math.PI / 2 + roll * Math.PI / 2 + (boom ? 0.3 : 0), armR: [0.8, 0, 1.2], armL: [0.8, 0, 1.4], legR: [0.2, 0.3], legL: [0.1, 0.4],
        head: [0, 0, 0.1], open: boom ? 1.4 : (t > 6.4 && t < 7.4 ? 0.18 : 0.07), blink: 0, mouth: boom ? 0.9 : nv * 0.5 + yawn * 0.9, smile: t > 8.6 && t < 10.9 ? 0.9 : 0.3, brow: t > 8.6 && t < 10.9 ? 0.4 : (boom ? 1 : 0), wind: 0, cloakX: -0.08, phase: 2 }, t);
      C.noa.root.position.x += t > 4.4 && t < 6.3 ? Math.sin(t * 24) * 0.04 : 0;
    } else {
      const j = clamp((a - 0.15) / 0.55), guard = E.inOut(inv(0.9, 1.5, a));
      const x = lerp(1.6, -0.3, E.out(j)), z = lerp(-1.7, 0.6, E.out(j)), y = lerp(1.0, 0, E.in(j)) + Math.sin(j * Math.PI) * 0.9;
      show(C.noa, { x, z, y, ry: lerp(0.4, 0.75, guard), armR: [lerp(2.4, 1.3, guard), lerp(0.4, 0.9, guard), 0.2], armL: [lerp(2.2, 0.3, guard), 0.2, 0.3], legR: j < 1 ? [0.7, 0.9] : [0.15, 0.1], legL: j < 1 ? [-0.3, 0.5] : [-0.15, 0.1],
        lean: -0.05, head: [-0.2, 0, 0], open: 1.3, mouth: 0.35 * (1 - guard) + 0.1, smile: -0.6, brow: lerp(1, -0.7, guard), blink: 0, wind: 0.5, phase: 2 }, t);
    }
    // ---- soldiers storming in ----
    if (boom && t < M.RUINS) {
      const RAID = [[[4.4, -4.6], [3.0, 0.8], 0.35], [[4.4, -4.6], [5.0, 1.8], 0.7], [[-2.6, -4.5], [-3.4, -1.2], 0.9, 2.0], [[4.4, -4.6], [1.8, -0.4], 1.15], [[-1.8, -4.5], [-1.6, -1.8], 1.3, 2.0]];
      RAID.forEach(([f, to, d, jy], i) => {
        const k = clamp((a - d) / 1.0); if (a < d) return; const e2 = E.out(k);
        const x = lerp(f[0], to[0], e2), z = lerp(f[1], to[1], e2), y = jy ? Math.max(0, jy * (1 - k) + Math.sin(k * Math.PI) * 0.6 - k * 0.3) : 0;
        const wc = k < 1 ? walkCycle(t + i, 12, 0.6) : {};
        show(soldiers[i], { x, z, y, ry: Math.atan2(to[0] - f[0], to[1] - f[1]) * (k < 1 ? 1 : 0.6), ...wc, armR: [0.9, 0.1, 1.0], brow: -0.8, mouth: 0.25 + 0.2 * Math.sin(t * 9 + i), open: 1, blink: 0, phase: i }, t);
      });
    }
    return;
  }
  // ================= RUINS =================
  const jv = talk(tr, 'JOSUÉ'), nv = talk(tr, 'NOÁ'), rv = talk(tr, 'RAVI'), sv = talk(tr, 'SOLDADO');
  // background guards at the hole
  show(soldiers[0], { x: -5.6, z: -2.6, ry: 1.0, armR: [0.4, 0, 0.6], brow: -0.4, blink: blinkAt(t, 5), phase: 3 }, t);
  show(soldiers[1], { x: 5.8, z: -0.5, ry: -1.4, armR: [0.4, 0, 0.6], brow: -0.4, blink: blinkAt(t, 6), phase: 4 }, t);
  // tenente: talks with Josué, then walks to the hole
  const tw2 = E.inOut(inv(29.3, 31.2, t));
  show(C.tenente, { x: lerp(0.6, -3.8, tw2), z: lerp(0.9, -2.2, tw2), ry: tw2 > 0.02 && tw2 < 0.98 ? -2.3 : lerp(-1.9, -2.6, tw2), ...(tw2 > 0 && tw2 < 1 ? walkCycle(t, 9) : {}), brow: 0.8, mouth: 0, open: 1, blink: blinkAt(t, 3), armR: tw2 > 0 && tw2 < 1 ? undefined : [0.2, 0, 0.5], phase: 5 }, t);
  // Josué
  const step = E.inOut(inv(31.5, 32.1, t)), kneel = E.inOut(inv(31.8, 32.5, t)) * (1 - E.inOut(inv(38.6, 39.3, t)));
  const toSoldier = E.inOut(inv(38.4, 39.2, t)) * (1 - E.inOut(inv(43.9, 44.2, t)));
  const toHole = E.inOut(inv(43.95, 44.3, t)) * (1 - E.inOut(inv(45.7, 46.1, t)));
  const toKids = t > 29.3 ? 1 : 0;
  let jry = lerp(0.9, 1.75, toKids * E.inOut(inv(29.3, 29.9, t)));
  jry = lerp(jry, 0.75, toSoldier); jry = lerp(jry, -2.4, toHole);
  if (t > 46.1) jry = 1.85;
  const aside = t >= M.DAGGER;
  show(C.josue, { x: aside ? -2.6 : lerp(-1.4, -1.2, step), z: aside ? -1.6 : lerp(0.4, 0.5, step), ry: aside ? 0.9 : jry, crouch: kneel * 0.75,
    armR: kneel ? [lerp(0.2, 1.1, kneel), 0.1, 0.5] : (jv && t < 29 ? [0.6 + Math.sin(t * 3) * 0.15, 0.1, 0.8] : [0.15, 0, 0.3]), armL: [0.15, 0, 0.3],
    head: [0, kneel ? -0.1 : (toHole ? 0.05 : 0.05), 0], mouth: jv * 0.8, smile: kneel > 0.5 ? 0.7 : 0, brow: toHole > 0.3 ? -1 : (kneel > 0.5 ? 0.1 : 0.5), open: toHole > 0.3 ? 0.65 : 1, blink: toHole ? 0 : blinkAt(t, 4), wind: 0.4, phase: 6 }, t);
  // Noá walks in from the right
  const nw = clamp((t - 29.0) / 1.2), ne = E.out(nw);
  const resolve = t >= M.RESOLVE;
  if (t >= 29.0) {
    const nx = lerp(4.6, 0.1, ne), nz = lerp(3.0, 1.1, ne);
    const faceCam = resolve ? E.inOut(inv(M.CHOICE - 0.3, M.CHOICE + 0.4, t)) : 0;
    show(C.noa, { x: nx, z: nz, ry: lerp(-1.95, -2.2, faceCam), ...(nw < 1 ? walkCycle(t, 10) : {}), crouch: 0,
      armR: resolve ? [lerp(0.2, 1.15, E.inOut(inv(M.RESOLVE, M.RESOLVE + 0.6, t))), 0.25, 1.35] : (nw < 1 ? walkCycle(t, 10).armR : [0.15, 0, 0.3]),
      armL: nw < 1 ? walkCycle(t, 10).armL : [0.15, 0, 0.3],
      head: [faceCam * 0.15, resolve ? 0.02 : -0.12, 0], look: [faceCam * 0.4, 0], mouth: nv * 0.8, open: 1.05, smile: resolve ? 0.05 : -0.2, brow: resolve ? lerp(0.6, -0.5, inv(53.5, 54.5, t)) : 0.6, blink: blinkAt(t, 7), wind: 0.6, phase: 7 }, t);
    nDagger.visible = resolve;
  }
  // Ravi follows; wipes tears in secret; then speaks up
  if (t >= 29.4) {
    const rw = clamp((t - 29.4) / 1.4), re = E.out(rw);
    const wipe = t > 34.0 && t < 38.2, brave = E.inOut(inv(46.9, 47.3, t));
    show(C.ravi, { x: lerp(5.0, 1.75, re) - brave * 0.15, z: lerp(3.6, 2.1, re), s: 0.86, ry: wipe ? -1.0 : -1.9, ...(rw < 1 ? walkCycle(t, 12) : {}),
      armR: wipe ? [2.2 + Math.sin(t * 4) * 0.1, -0.4, 2.2] : (brave ? [0.9, 0.2, 0.4] : [0.1, 0, 0.3]), armL: brave ? [0.3, 0.3, 1.0] : [0.1, 0, 0.3],
      head: [0, wipe ? 0.25 : -0.15, 0], tears: wipe ? 1 : 0, open: wipe ? 0.45 : 1.1, mouth: rv * 1.0, brow: brave ? -0.7 : 0.9, smile: brave ? 0 : -0.4, blink: wipe ? 0 : blinkAt(t, 8), phase: 8 }, t);
  }
  // wounded soldier staggering in
  if (t > 37.6) {
    const sw = clamp((t - 37.6) / 4.6), se = E.out(sw);
    show(C.ferido, { x: lerp(4.4, 3.0, se), z: lerp(-5.2, -1.2, se), ry: -2.6 + 3.14 * 0.0, ...(sw < 1 ? walkCycle(t, 5, 0.35) : {}), lean: 0.2 + Math.sin(t * 3) * 0.06, tilt: Math.sin(t * 2.2) * 0.1,
      crouch: E.inOut(inv(42.6, 43.4, t)) * 0.8, armR: [0.9, 0.2, 1.4], armL: [0.3, 0.1, 0.4], mouth: sv * 0.7, open: 0.55, brow: 1, smile: -0.7, blink: 0, phase: 9 }, t);
    C.ferido.root.rotation.y = Math.atan2(-0.75 - C.ferido.root.position.x, 0.75 - C.ferido.root.position.z);
  }
}

// ---------------- UI (reference style) ----------------
function uiTitle(ctx, t) { // location card (context)
  const k = inv(0.4, 0.9, t) * (1 - inv(3.9, 4.4, t)); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = k; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '700 30px Inter'; ctx.fillStyle = '#f2c14e'; ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 10; ctx.fillText('O VALE DE CRISTAL  ·  EPISÓDIO 1', W / 2, 250);
  ctx.shadowBlur = 0; ctx.font = '900 120px Inter'; ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(30,14,30,0.8)'; ctx.strokeText('ELLIYAH', W / 2, 360);
  ctx.fillStyle = '#ffffff'; ctx.fillText('ELLIYAH', W / 2, 360);
  ctx.font = '600 38px Inter'; ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 10; ctx.fillText('Reino de Tsala · antes do amanhecer', W / 2, 450);
  ctx.restore();
}
function nameCard(ctx, t, t0, t1, name, sub, col) { // character intro, game style
  const k = E.out(inv(t0, t0 + 0.35, t)) * (1 - inv(t1 - 0.3, t1, t)); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(-60 * (1 - k), 0);
  const x = 60, y = 1530; ctx.font = '900 64px Inter'; const wN = ctx.measureText(name).width; ctx.font = '600 32px Inter'; const wS = ctx.measureText(sub).width;
  roundRect(ctx, x, y, Math.max(wN, wS) + 70, 150, 24); ctx.fillStyle = 'rgba(18,24,30,0.82)'; ctx.fill();
  ctx.fillStyle = col; ctx.fillRect(x, y + 22, 10, 106);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.font = '900 64px Inter'; ctx.fillStyle = '#fff'; ctx.fillText(name, x + 36, y + 78);
  ctx.font = '600 32px Inter'; ctx.fillStyle = col; ctx.fillText(sub, x + 36, y + 124);
  ctx.restore();
}
function party(ctx, t, alpha) { // RPG party frames, top-left
  if (alpha <= 0) return;
  const boomHit = inv(NM.BOOM + 0.2, NM.BOOM + 0.8, t), wallHit = inv(NM.WALL + 0.1, NM.WALL + 0.6, t);
  const courage = inv(53.4, 54.9, t);
  const P = [['NOÁ', 'LÍDER', '#7fd18b', 1 - 0.14 * boomHit - 0.08 * wallHit, 0.45 + 0.55 * courage, CH.noa.hair], ['RAVI', '10 ANOS', '#ff9a5a', 1 - 0.22 * boomHit - 0.1 * wallHit, 0.35, CH.ravi.hair]];
  ctx.save(); ctx.globalAlpha = alpha;
  P.forEach(([n, role, col, hp, cg, hair], i) => {
    const x = 40, y = 120 + i * 140, wv = 430;
    roundRect(ctx, x, y, wv, 118, 22); ctx.fillStyle = 'rgba(20,28,34,0.72)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x + 59, y + 59, 42, 0, Math.PI * 2); ctx.fillStyle = '#e8c9a8'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke();
    ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(x + 59, y + 46, 38, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#1b120c'; ctx.fillRect(x + 45, y + 58, 8, 16); ctx.fillRect(x + 65, y + 58, 8, 16);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.font = '800 32px Inter'; ctx.fillStyle = '#fff'; ctx.fillText(n, x + 118, y + 42);
    ctx.font = '600 20px Inter'; ctx.fillStyle = col; ctx.fillText(role, x + 118 + ctx.measureText(n).width * 1.6 + 14, y + 40);
    const bar = (yy, v, c1, lab) => { roundRect(ctx, x + 118, yy, 280, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fill(); roundRect(ctx, x + 118, yy, 280 * clamp(v), 16, 8); ctx.fillStyle = c1; ctx.fill(); ctx.font = '600 18px Inter'; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillText(lab, x + 118 + 290 - ctx.measureText(lab).width - 10, yy - 4); };
    bar(y + 62, hp, hp < 0.8 ? '#ff7a5a' : '#7fe0a0', '♥ ' + Math.round(hp * 100));
    bar(y + 92, cg, '#6ab8ff', 'CORAGEM');
  });
  ctx.restore();
}
function toast(ctx, t, t0, t1, icon, title, sub) {
  const k = E.back(inv(t0, t0 + 0.35, t)) * (1 - inv(t1 - 0.3, t1, t)); if (k <= 0) return;
  ctx.save(); ctx.translate(W / 2, 520); ctx.scale(k, k); ctx.globalAlpha = clamp(k);
  roundRect(ctx, -330, -70, 660, 140, 26); ctx.fillStyle = 'rgba(20,28,34,0.8)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(242,193,78,0.8)'; ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '700 64px Inter'; ctx.fillStyle = '#f2c14e'; ctx.fillText(icon, -300, 2);
  ctx.font = '800 38px Inter'; ctx.fillStyle = '#fff'; ctx.fillText(title, -205, -18); ctx.font = '500 28px Inter'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillText(sub, -205, 26);
  ctx.restore();
}
function choiceUI(ctx, t) {
  const a = t - NM.CHOICE; if (a < 0) return;
  const k = E.back(clamp(a / 0.45));
  ctx.save(); ctx.fillStyle = `rgba(10,8,20,${0.35 * clamp(a / 0.4)})`; ctx.fillRect(0, 0, W, H);
  // header
  ctx.globalAlpha = clamp(a / 0.3); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  roundRect(ctx, W / 2 - 250, 210, 500, 70, 35); ctx.fillStyle = 'rgba(20,28,34,0.8)'; ctx.fill();
  ctx.font = '800 36px Inter'; ctx.fillStyle = '#f2c14e'; ctx.fillText('⚑  DECISÃO DO GRUPO', W / 2, 246);
  ctx.globalAlpha = 1;
  const opts = [['A', '#f08a24', 'Seguir Josué juntos', 'Noá e Ravi vão atrás da Besta'], ['B', '#2bb3a3', 'Ficar e proteger Elliyah', 'Cuidar do que restou da casa']];
  opts.forEach(([L, col, txt, sub], i) => {
    const kk = E.back(clamp((a - 0.15 - i * 0.18) / 0.4)); if (kk <= 0) return;
    const y = 1240 + i * 190, hi = (t > 56.9 && t < 57.7 && i === 0) || (t > 57.7 && t < 58.5 && i === 1);
    ctx.save(); ctx.translate(W / 2, y); ctx.scale(kk * (hi ? 1.05 : 1), kk * (hi ? 1.05 : 1));
    roundRect(ctx, -440, -72, 880, 144, 26); ctx.fillStyle = 'rgba(18,24,30,0.86)'; ctx.fill(); ctx.lineWidth = hi ? 5 : 2; ctx.strokeStyle = hi ? col : 'rgba(255,255,255,0.18)'; ctx.stroke();
    roundRect(ctx, -410, -46, 92, 92, 20); ctx.fillStyle = col; ctx.fill();
    ctx.font = '900 60px Inter'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(L, -364, 4);
    ctx.textAlign = 'left'; ctx.font = '800 44px Inter'; ctx.fillStyle = '#fff'; ctx.fillText(txt, -290, -16);
    ctx.font = '500 30px Inter'; ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillText(sub, -290, 32);
    ctx.restore();
  });
  // "Comenta A ou B." like the reference
  const c = E.back(inv(NM.COMMENT, NM.COMMENT + 0.35, t));
  if (c > 0) { ctx.save(); ctx.translate(W / 2, 420); ctx.scale(c, c); ctx.textAlign = 'center'; ctx.font = '900 96px Inter'; ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(40,20,10,0.9)'; ctx.strokeText('Comenta A ou B.', 0, 0); ctx.fillStyle = '#f2c14e'; ctx.fillText('Comenta A ou B.', 0, 0);
    ctx.font = '700 34px Inter'; ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 10; ctx.fillText('No Ep. 2: alguém novo entra pro grupo…', 0, 80); ctx.restore(); }
  ctx.restore();
}
function dreamBubble(ctx, t) {
  const k = E.back(inv(8.2, 8.7, t)) * (1 - E.in(inv(11.1, 11.4, t))); if (k <= 0.01) return;
  const cx = 560, cy = 640, rx = 380, ry = 260;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.2);
  [[760, 1010, 22], [700, 940, 34], [640, 880, 46]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r * k, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); });
  ctx.translate(cx, cy); ctx.scale(k, k);
  ctx.beginPath(); for (let i = 0; i <= 12; i++) { const an = i / 12 * Math.PI * 2; ctx.arc(Math.cos(an) * rx, Math.sin(an) * ry, 80, an - 1.25, an + 1.25); } ctx.closePath();
  ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; ctx.fill(); ctx.shadowBlur = 0;
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, rx - 10, ry - 10, 0, 0, Math.PI * 2); ctx.clip();
  ctx.drawImage(dreamCv, W / 2 - (rx - 10) * 1.0, H / 2 - (ry - 10) * 1.0 - 120, (rx - 10) * 2, (ry - 10) * 2 + 240, -(rx - 10), -(ry - 10) - 120, (rx - 10) * 2, (ry - 10) * 2 + 240);
  ctx.restore(); ctx.restore();
}

// ---------------- frame ----------------
export async function render(t) {
  const tr = t; const tw = warp(t);
  setWorld(tw); direct(tw, tr); setCamera(tw);
  if (t > 8.0 && t < 11.5) { dream.update(t, pose); renderer.setSize(W, H); dream.cam.aspect = W / H; dream.cam.updateProjectionMatrix(); renderer.render(dream.scene, dream.cam); dctx.drawImage(renderer.domElement, 0, 0); }
  composer.render();
  octx.drawImage(renderer.domElement, 0, 0);
  const ctx = octx;
  // dawn grade before the boom, warm after; vignette
  if (t < NM.BOOM) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(232,226,246)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,0,20,0.45)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  dreamBubble(ctx, t);
  uiTitle(ctx, t);
  nameCard(ctx, t, 3.0, 6.4, 'NOÁ', '15 anos · o irmão mais velho', '#7fd18b');
  nameCard(ctx, t, 6.6, 9.6, 'RAVI', '10 anos · o irmão caçula', '#ff9a5a');
  nameCard(ctx, t, 28.9, 32.4, 'JOSUÉ', 'Comandante do Exército do Leão', '#ff6a5a');
  party(ctx, t, inv(NM.BOOM + 0.25, NM.BOOM + 0.6, t) * (1 - inv(NM.BEAST - 0.2, NM.BEAST, t)) + inv(NM.RESOLVE + 0.2, NM.RESOLVE + 0.6, t) * (1 - inv(NM.CHOICE - 0.2, NM.CHOICE + 0.1, t)));
  toast(ctx, t, NM.BEAST + 0.4, NM.RUINS - 0.1, '⚠', 'AMEAÇA DETECTADA', 'A Besta de Qayin');
  toast(ctx, t, NM.DAGGER + 1.8, NM.RESOLVE, '+1', 'ADAGA DO LEÃO', 'Presente do pai');
  // captions (thoughts in italic)
  const cue = CUES.find((q, i) => t >= q.t0 - 0.05 && t < q.t1 + q.hold && !(CUES[i + 1] && t >= CUES[i + 1].t0));
  if (cue && t < NM.COMMENT) {
    const yC = t >= NM.CHOICE ? 1040 : 1390;
    ctx.save(); ctx.textAlign = 'center'; ctx.font = '700 26px Inter'; ctx.fillStyle = cue.color; ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 8;
    ctx.globalAlpha = clamp((t - cue.t0 + 0.05) / 0.12); ctx.fillText(cue.thought ? cue.who + ' (pensando)' : cue.who, W / 2, yC - 56); ctx.restore();
    caption(ctx, t, [cue], yC, cue.thought);
  }
  // flashes & fades
  const flash = (t0, d, col) => { const f = t >= t0 ? Math.exp(-(t - t0) / d) : 0; if (f > 0.01) { ctx.fillStyle = col.replace('A', f.toFixed(3)); ctx.fillRect(0, 0, W, H); } };
  flash(NM.BOOM, 0.14, 'rgba(255,245,225,A)'); flash(NM.WALL, 0.2, 'rgba(255,220,170,A)'); flash(NM.DAGGER, 0.12, 'rgba(255,255,255,A)');
  if (t < 0.35) { ctx.fillStyle = `rgba(0,0,0,${1 - t / 0.35})`; ctx.fillRect(0, 0, W, H); }
  const fo = inv(NM.END - 0.35, NM.END, t); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  choiceUI(ctx, t);
  return out;
}
