// usage: node render.mjs sheet t1,t2,...  |  node render.mjs all
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import { createServer } from 'http';
import { readFile, mkdir } from 'fs/promises';
import { extname, join } from 'path';
const root = new URL('./scene/', import.meta.url).pathname;
const srv = createServer(async (q, r) => {
  try { const b = await readFile(join(root, q.url === '/' ? 'index.html' : q.url));
    r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript' }[extname(q.url) || '.html'] }); r.end(b);
  } catch { r.writeHead(404); r.end(); }
}).listen(0);
const port = srv.address().port;
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('console', m => console.log('[page]', m.text())); page.on('pageerror', e => console.log('[err]', e.message));
await page.goto(`http://localhost:${port}/`); await page.waitForFunction(() => window.ready);
await page.evaluate(() => document.fonts.ready);
const [mode, arg] = process.argv.slice(2);
const dir = new URL(mode === 'all' ? './out/frames/' : './out/check/', import.meta.url).pathname;
await mkdir(dir, { recursive: true });
const times = mode === 'all' ? Array.from({ length: Math.round(32 * 30) }, (_, i) => i / 30) : arg.split(',').map(Number);
const t0 = Date.now();
for (let i = 0; i < times.length; i++) {
  await page.evaluate(t => window.renderFrame(t), times[i]);
  await page.screenshot({ path: join(dir, mode === 'all' ? `f${String(i).padStart(4, '0')}.png` : `t${times[i]}.png`) });
  if (i % 60 === 0) console.log(`frame ${i}/${times.length} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
await browser.close(); srv.close();
