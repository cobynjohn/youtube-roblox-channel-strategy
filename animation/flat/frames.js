// node frames.js <workdir> <outdir> <t0> <t1> [fps]   renders a flat (2D canvas) episode: steps window.draw(t), saves canvas JPEGs.
// Also: node frames.js <workdir> <outdir> snaps 1,4.5,9   for test stills.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [work, out, a, b, fps = 30] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.error('PAGEERR', e.message));
  await p.goto('file://' + path.resolve(work, 'index.html')); await p.evaluate(() => Promise.all([...document.fonts].map((f) => f.load().catch(() => 0)))); await p.waitForTimeout(300);
  const times = a === 'snaps' ? b.split(',').map(Number) : [];
  if (a !== 'snaps') for (let i = Math.round(+a * fps); i < Math.round(+b * fps); i++) times.push(i / fps);
  const st = Date.now();
  for (const [n, t] of times.entries()) {
    const name = a === 'snaps' ? `t${t.toFixed(2)}.jpg` : String(Math.round(t * fps)).padStart(5, '0') + '.jpg';
    const url = await p.evaluate((t) => { draw(t); return document.getElementById('c').toDataURL('image/jpeg', .92); }, t);
    fs.writeFileSync(path.join(out, name), Buffer.from(url.split(',')[1], 'base64'));
  }
  console.log('frames', times.length, 'sec/frame', ((Date.now() - st) / 1000 / Math.max(1, times.length)).toFixed(3));
  await br.close();
})();
