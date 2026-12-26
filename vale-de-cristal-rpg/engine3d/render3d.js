// 3D renderer: node render3d.js <scene.js[,more.js]> <out.mp4> [--stills t1,t2] [--scale 1]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
(async () => {
  const args = process.argv.slice(2);
  const scenes = args[0].split(','), out = args[1];
  const si = args.indexOf('--stills'), stills = si > 0 ? args[si + 1].split(',').map(Number) : null;
  const fi = args.indexOf('--from'), from = fi > 0 ? +args[fi + 1] : 0;
  const ti = args.indexOf('--to'), to = ti > 0 ? +args[ti + 1] : null;
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('console', m => console.log('[page]', m.text()));
  page.on('pageerror', e => console.log('[pageerror]', e.message));
  await page.route('http://local/**', r => {
    const p = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname));
    if (!fs.existsSync(p)) return r.fulfill({ status: 404, body: 'nf' });
    const ct = p.endsWith('.js') ? 'text/javascript; charset=utf-8' : p.endsWith('.ttf') ? 'font/ttf' : p.endsWith('.png') ? 'image/png' : 'text/html; charset=utf-8';
    r.fulfill({ status: 200, body: fs.readFileSync(p), headers: { 'content-type': ct } });
  });
  const html = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:#000}
  
  @font-face{font-family:Pixelify;src:url(/fonts/PixelifySans.ttf)}</style>
  <script type=importmap>{"imports":{"three":"/engine3d/node_modules/three/build/three.module.js","three/addons/":"/engine3d/node_modules/three/examples/jsm/"}}</script>
  <script type=module>
  ${scenes.map((s, i) => `import * as S${i} from '/${s}';`).join('\n')}
  const mods=[${scenes.map((_, i) => 'S' + i).join(',')}];
  const main = mods[mods.length-1];
  await document.fonts.load('40px Pixelify');
  await main.init();
  window.DURATION = main.DURATION;
  window.frame = async (t) => { const c = await main.render(t); return c.toDataURL('image/jpeg', 0.93); };
  window.ready = true;
  </script>`;
  fs.writeFileSync(path.join(ROOT, '_r3d.html'), html);
  await page.goto('http://local/_r3d.html');
  await page.waitForFunction('window.ready === true', null, { timeout: 120000 });
  const dur = await page.evaluate('window.DURATION');
  const dec = (u) => Buffer.from(u.split(',')[1], 'base64');
  if (stills) {
    for (const t of stills) { fs.writeFileSync(`${out}_${t.toFixed(2)}.jpg`, dec(await page.evaluate(t => window.frame(t), t))); }
  } else {
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n0 = Math.round(from * 30), n1 = Math.round((to ?? dur) * 30); const t0 = Date.now();
    for (let n = n0; n < n1; n++) {
      const buf = dec(await page.evaluate(t => window.frame(t), n / 30));
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (n % 60 === 0) console.log(`frame ${n}/${n1} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    console.log('done', out);
  }
  await browser.close();
})();
