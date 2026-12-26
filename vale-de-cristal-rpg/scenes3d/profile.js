import { THREE, W, H, makeChar, CH, pose, box } from '/engine3d/lib3d.js';
import { makeSky, makeBeast, animateBeast, glowSprite } from './sets.js';
export const DURATION = 1;
let renderer, scene, cam, out, octx, noa, ravi, beast, nd;
export async function init() {
  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H); renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
  scene = new THREE.Scene(); scene.fog = new THREE.Fog('#f0a888', 30, 120);
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 512; const g = cv.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#4a3c86'); gr.addColorStop(0.5, '#d9809a'); gr.addColorStop(0.75, '#ffb070'); gr.addColorStop(1, '#ffd09a'); g.fillStyle = gr; g.fillRect(0, 0, 4, 512);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; scene.background = tx;
  scene.add(new THREE.HemisphereLight('#ffd8c0', '#a06848', 1.3));
  const sun = new THREE.DirectionalLight('#ffc89a', 2.8); sun.position.set(-4, 6, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); scene.add(sun);
  const rim = new THREE.DirectionalLight('#ff9a6a', 2.0); rim.position.set(3, 3, -6); scene.add(rim);
  const ground = box(400, 0.2, 400, '#b0704a', { r: 0 }); ground.position.y = -0.1; scene.add(ground);
  beast = makeBeast(); beast.position.set(-0.5, 8.5, -46); const hill = box(90, 17, 30, '#9a5a3c', { r: 6 }); hill.position.set(0, 0, -52); scene.add(hill); beast.rotation.y = 0.15; scene.add(beast); beast.traverse(o => { if (o.isPointLight) o.intensity = 160; });
  noa = makeChar(CH.noa); ravi = makeChar(CH.ravi); scene.add(noa.root, ravi.root);
  nd = box(0.06, 0.5, 0.02, '#9fb8d8', { r: 0.01 }); noa.hand?.R?.add?.(nd);
  cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 200);
  out = document.createElement('canvas'); out.width = W; out.height = H; octx = out.getContext('2d');
}
export async function render(t) {
  animateBeast(beast, 2.5, 1);
  pose(noa, { x: -0.35, z: 0, ry: 0.25, head: [-0.1, 0.05, 0], brow: -0.5, smile: 0.2, armL: [0.1, 0.2, 0.2], armR: [0.3, 0.05, 0.4], blink: 0 }, 0);
  pose(ravi, { x: 0.55, z: -0.35, ry: -0.3, s: 0.86, head: [0.15, -0.05, 0], brow: -0.2, smile: 0.7, mouth: 0.3, blink: 0 }, 0);
  cam.position.set(0.1, 1.6, 7.6); cam.lookAt(0.1, 3.4, 0);
  renderer.render(scene, cam);
  octx.drawImage(renderer.domElement, 0, 0);
  return out;
}
