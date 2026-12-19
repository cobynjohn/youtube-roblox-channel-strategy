// usage: node lib/render.mjs stories/<name> check t1,t2,...   |   node lib/render.mjs stories/<name> all
// serves the repository root so the scene can import /node_modules/three
import { createRequire } from 'module';
import { createServer } from 'http';
import { readFile, mkdir, rm } from 'fs/promises';
import { extname, join } from 'path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url).pathname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const srv = createServer(async (q, r) => {
  try { const p = decodeURIComponent(q.url.split('?')[0]); const b = await readFile(join(root, p));
    r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); r.end(b);
  } catch { r.writeHead(404); r.end(); }
}).listen(0);
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.log('[err]', e.message));
page.on('console', m => { if (!m.text().includes('GL Driver')) console.log('[page]', m.text()); });
const [story, mode, arg] = process.argv.slice(2);
await page.goto(`http://localhost:${srv.address().port}/${story}/index.html`);
await page.waitForFunction(() => window.ready, null, { timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
const FPS = 30;
const dur = await page.evaluate(() => window.DURATION);
const dir = join(root, story, mode === 'all' ? 'out/frames/' : 'out/check/');
await rm(dir, { recursive: true, force: true }); await mkdir(dir, { recursive: true });
const times = mode === 'all' ? Array.from({ length: Math.ceil(dur * FPS) }, (_, i) => i / FPS) : arg.split(',').map(Number);
const t0 = Date.now();
for (let i = 0; i < times.length; i++) {
  await page.evaluate(t => window.renderFrame(t), times[i]);
  await page.screenshot({ path: join(dir, mode === 'all' ? `f${String(i).padStart(4, '0')}.png` : `t${String(times[i]).padStart(5, '0')}.png`) });
  if (i % 60 === 0) console.log(`frame ${i}/${times.length} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
console.log('done', times.length, 'frames in', ((Date.now() - t0) / 1000).toFixed(0), 's');
await browser.close(); srv.close();
