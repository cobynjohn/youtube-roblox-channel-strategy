// node snap.js <workdir> <outdir> t1,t2,...
const { chromium } = require('/tmp/anim/cas/kit/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const [work, out, ts] = process.argv.slice(2), port = 8800 + Math.floor(Math.random() * 900);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(work, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(port);
(async () => { fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', (e) => console.error('PAGEERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
  await p.goto(`http://127.0.0.1:${port}/index.html`); await p.waitForTimeout(1500);
  for (const t of ts.split(',').map(Number)) { await p.evaluate((t) => window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: t } })), t);
    await p.screenshot({ path: path.join(out, 't' + t.toFixed(2).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 80, scale: 'css' }); }
  await b.close(); srv.close(); })();
