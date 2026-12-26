// Usage: node render.js <scene.js> <out.mp4> [--frames a,b,c] [--still out.png t]
// Renders a canvas scene frame by frame in headless Chromium and pipes JPEGs to ffmpeg.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');

(async () => {
  const [sceneFile, out, ...rest] = process.argv.slice(2);
  const root = path.resolve(__dirname, '..');
  const stillIdx = rest.indexOf('--stills');
  const stills = stillIdx >= 0 ? rest[stillIdx + 1].split(',').map(Number) : null;

  const html = `<!doctype html><html><head><meta charset=utf-8><style>
    @font-face{font-family:Pixelify;src:url('file://${root}/fonts/PixelifySans.ttf')}
    body{margin:0;background:#000}</style></head><body><canvas id=c width=1080 height=1920></canvas>
    <script charset="utf-8" src="file://${root}/engine/lib.js"></script>
    <script charset="utf-8" src="file://${root}/engine/chars.js"></script>
    ${sceneFile.split(',').map(f => `<script charset="utf-8" src="file://${path.resolve(f)}"></script>`).join('\n')}
    <script>
      const cv=document.getElementById('c'), ctx=cv.getContext('2d');
      window.frame = async (t, q) => { ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; drawScene(ctx, t); return cv.toDataURL('image/jpeg', q); };
      window.ready = (async()=>{ await document.fonts.load('700 64px Pixelify'); return DURATION; })();
    </script></body></html>`;
  const tmp = path.join(require('os').tmpdir(), 'scene_' + process.pid + '.html');
  fs.writeFileSync(tmp, html);

  const browser = await chromium.launch({ args: ['--allow-file-access-from-files', '--disable-web-security'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exit(1); });
  page.on('console', m => console.log('[page]', m.text()));
  await page.goto('file://' + tmp);
  const dur = await page.evaluate(() => window.ready);

  if (stills) {
    for (const t of stills) {
      const d = await page.evaluate(([t]) => window.frame(t, 0.9), [t]);
      fs.writeFileSync(`${out}_${t.toFixed(2)}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
    }
    await browser.close(); return;
  }

  const FPS = 30, n = Math.round(dur * FPS);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const d = await page.evaluate(([t]) => window.frame(t, 0.93), [i / FPS]);
    if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 60 === 0) console.log(`frame ${i}/${n}  ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('done', out);
})();
