// Glitch check (person, Dec 21 2026: "characters overlapping each other... they just walk through buildings").
// node collide.js <workdir> <dur> [step=0.1] [from=0]   (use from to check long episodes in parts, side by side)
// Seeks every step, and for each character that the camera can see reports:
//   - two characters whose bodies overlap (feet circles closer than 1.7 units),
//   - a character inside a solid scene part (house walls, truck, fences, lamps, props...),
//   - a face in the middle of the frame hidden by a scene part or another character's head.
// Prints one line per problem span and exits 1 if anything is found. Run it before every full render.
const { chromium } = require('/tmp/anim/cas/kit/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const [work, durS, stepS, fromS] = process.argv.slice(2), dur = +durS, step = +(stepS || .1), from = +(fromS || 0), port = 8800 + Math.floor(Math.random() * 900);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(work, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(port);
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', (e) => console.error('PAGEERR', e.message));
  await p.goto(`http://127.0.0.1:${port}/index.html`); await p.waitForTimeout(1500);
  const hits = [];
  for (let t = from; t <= dur + 1e-6; t += step) {
    const r = await p.evaluate((t) => {
      window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: t } }));
      const { THREE, scene, camera } = window.__rbx, kids = window.__kids || [];
      const shown = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
      const live = kids.filter((k) => shown(k.root) && !k.noCollide);
      const kidSet = new Set(); live.concat(kids).forEach((k) => k.root.traverse((o) => kidSet.add(o)));
      camera.updateMatrixWorld(); const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      const body = (k) => { const v = new THREE.Vector3(); k.trunk.getWorldPosition(v); return v; };
      const out = [], boxes = live.map((k) => { const v = body(k), s = k.root.scale.x; return new THREE.Box3(new THREE.Vector3(v.x - .75 * s, v.y - 1.6 * s, v.z - .45 * s), new THREE.Vector3(v.x + .75 * s, v.y + 2.6 * s, v.z + .45 * s)); });
      const seen = boxes.map((bx) => fr.intersectsBox(bx));
      const name = (k) => (kids.indexOf(k)) + ':' + (k.spec.shirt || '?');
      // body spheres: chest, belly, both hands, both elbows, both knees, head (radius .48 = a Roblox arm block, scaled)
      const pts = live.map((k) => { const s = k.root.scale.x, P = []; const at = (o, x, y, z) => { const v = new THREE.Vector3(x, y, z); o.localToWorld(v); P.push(v); };
        at(k.trunk, 0, 1.5, 0); at(k.trunk, 0, .5, 0); at(k.head, 0, 0, 0);
        for (const S of ['L', 'R']) { at(k['elbow' + S], 0, -.8, 0); at(k['arm' + S], 0, -.4, 0); at(k['knee' + S], 0, -.6, 0); }
        return { P, r: .48 * s }; });
      for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
        if (!seen[i] && !seen[j]) continue; let hit = false;
        for (const a of pts[i].P) { for (const c of pts[j].P) if (a.distanceTo(c) < pts[i].r + pts[j].r) { hit = true; break; } if (hit) break; }
        if (hit) out.push('kids ' + name(live[i]) + ' + ' + name(live[j]));
      }
      if (!window.__solids) { window.__solids = []; scene.traverse((m) => { if (!m.isMesh || kidSet.has(m)) return; const bx = new THREE.Box3().setFromObject(m), sz = bx.getSize(new THREE.Vector3());
        if (sz.y < .5 || sz.x > 60 || sz.z > 60 || m.material && (m.material.transparent || m.material.side === THREE.BackSide)) return; window.__solids.push(m); }); }
      for (let i = 0; i < live.length; i++) { if (!seen[i]) continue; const bx = boxes[i].clone().expandByScalar(-.12);
        for (const m of window.__solids) { if (!shown(m)) continue; const ob = new THREE.Box3().setFromObject(m); if (ob.intersectsBox(bx)) { const c = ob.getCenter(new THREE.Vector3()); out.push('inside ' + name(live[i]) + ' / part at ' + c.toArray().map((v) => v.toFixed(1)).join(',') + ' size ' + ob.getSize(new THREE.Vector3()).toArray().map((v) => v.toFixed(1)).join('x')); break; } } }
      // camera blocked: a solid part between the camera and the face of a character in the middle of the frame
      const ray = new THREE.Raycaster(), cp = camera.getWorldPosition(new THREE.Vector3()), vis = window.__solids.filter(shown);
      for (let i = 0; i < live.length; i++) { if (!seen[i]) continue; const h = live[i].head.getWorldPosition(new THREE.Vector3()), n = h.clone().project(camera);
        if (Math.abs(n.x) > .6 || Math.abs(n.y) > .7 || n.z > 1) continue;
        const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion), chest = live[i].trunk.localToWorld(new THREE.Vector3(0, 1.3, 0));
        for (const tgt of [h, h.clone().addScaledVector(right, .7), h.clone().addScaledVector(right, -.7), chest]) {
          const d = tgt.clone().sub(cp), L2 = d.length(); ray.set(cp, d.normalize()); ray.far = L2 - .9;
          const hit = ray.intersectObjects(vis, false)[0]; if (hit) { out.push('blocked ' + name(live[i]) + ' by part at ' + hit.object.getWorldPosition(new THREE.Vector3()).toArray().map((v) => v.toFixed(1)).join(',')); break; } }
        const d = h.clone().sub(cp), L = d.length(); ray.set(cp, d.normalize()); ray.far = L;
        const kidHit = ray.intersectObjects(live.filter((k, j) => j !== i).map((k) => k.head), true)[0]; if (kidHit && kidHit.distance < L - 1.2) out.push('face hidden ' + name(live[i]) + ' behind another head'); }
      return out;
    }, t);
    for (const h of r) hits.push([+t.toFixed(2), h]);
  }
  const spans = new Map(); for (const [t, h] of hits) { const s = spans.get(h); if (s && t - s[1] <= step * 1.5 + 1e-6) s[1] = t; else spans.set(h + '@' + t, [t, t]), spans.set(h, spans.get(h + '@' + t)); }
  const lines = [...new Set([...spans.entries()].filter(([k]) => k.includes('@')).map(([k, v]) => `${v[0].toFixed(1)}-${v[1].toFixed(1)}s  ${k.split('@')[0]}`))];
  console.log(lines.length ? lines.join('\n') : 'no glitches found'); await b.close(); srv.close(); process.exit(lines.length ? 1 : 0);
})();
