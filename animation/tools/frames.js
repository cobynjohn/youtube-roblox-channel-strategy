// node frames.js <workdir> <outdir> <t0> <t1> [fps] [scale]
const { chromium } = require('/tmp/anim/cas/kit/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const [work, out, t0, t1, fps = 30, port = 8800 + Math.floor(Math.random() * 900)] = process.argv.slice(2);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(work, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(+port);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.error('PAGEERR', e.message));
  await p.goto(`http://127.0.0.1:${port}/index.html`); await p.waitForTimeout(1500);
  const n0 = Math.round(+t0 * fps), n1 = Math.round(+t1 * fps); const st = Date.now();
  for (let i = n0; i < n1; i++) { if (fs.existsSync(path.join(out, String(i).padStart(5, "0") + ".jpg"))) continue;
    await p.evaluate((t) => window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: t } })), i / fps);
    await p.screenshot({ path: path.join(out, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
  }
  console.log('frames', n1 - n0, 'sec/frame', ((Date.now() - st) / 1000 / Math.max(1, n1 - n0)).toFixed(2));
  await b.close(); srv.close();
})();
