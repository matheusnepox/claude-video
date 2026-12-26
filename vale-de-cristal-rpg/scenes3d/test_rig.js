import { THREE, W, H, makeChar, CH, pose, box, at } from '/engine3d/lib3d.js';
export const DURATION = 2;
let renderer, scene, cam, out, octx, chars = {};
export async function init() {
  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H); renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  scene = new THREE.Scene(); scene.background = new THREE.Color('#8f86c9');
  scene.add(new THREE.HemisphereLight('#c8c0ff', '#a0704a', 1.3));
  const sun = new THREE.DirectionalLight('#ffd2a8', 2.6); sun.position.set(4, 7, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); scene.add(sun);
  const floor = box(12, 0.2, 12, '#b07a4a', { r: 0 }); floor.position.y = -0.1; scene.add(floor);
  ['noa', 'ravi', 'josue', 'tenente', 'ferido'].forEach((k, i) => { chars[k] = makeChar(CH[k]); scene.add(chars[k].root); });
  cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 100);
  out = document.createElement('canvas'); out.width = W; out.height = H; octx = out.getContext('2d');
}
export async function render(t) {
  const xs = { tenente: -2.4, josue: -1.2, noa: 0.1, ravi: 1.2, ferido: 2.4 };
  for (const k in chars) pose(chars[k], { x: xs[k], z: 0, ry: -0.15, s: k==='ravi'?0.86:1, head:[0.2,0,0], smile: k === 'josue' ? 0.6 : 0, mouth: k === 'ravi' ? 0.6 : 0, brow: k === 'ferido' ? 1 : (k === 'tenente' ? -0.6 : 0), armR: k === 'ravi' ? [2.6, 0.2, 0.2] : [0.1, 0, 0.2], tears: k === 'ravi' }, t);
  cam.position.set(0.2, 2.0, 15); cam.lookAt(0, 1.5, 0);
  renderer.render(scene, cam);
  octx.drawImage(renderer.domElement, 0, 0);
  return out;
}
