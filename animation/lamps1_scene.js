// ##### SEVEN LIGHTS (Dec 21 2026): the music half of Seven Upgrades, 29.3 s, cut to a 125 BPM song. Original characters and story. #####
// Sev has seven lamps in his chest. A storm blacks out the town; he gives them away to relight it, and the last goes to Wren. B(k) = time of beat k after the drop.
const WORDS = SPEC.words, VO = SPEC.dur, BEAT = .48, B0 = 3.38, B = (k) => B0 + BEAT * k;
// ---------- captions / bursts / snow (same as freeze1 + look test)
function refCaptions(words, { y = 1090, size = 84 } = {}) {
  return words.map(([w, t0, t1]) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = w.replace(/[,.!?]+$/, '');
    el.style.fontSize = size + 'px'; el.style.fill = '#ffffff'; el.style.stroke = '#111'; el.style.strokeWidth = size * .12 + 'px'; el.style.paintOrder = 'stroke'; el.style.letterSpacing = '0'; svg.append(el);
    return (t) => { const a = t - t0, on = a >= 0 && t < t1; el.style.display = on ? '' : 'none'; const sc = a < .06 ? lerp(1.15, 1, a / .06) : 1; el.setAttribute('transform', `translate(540 ${y}) scale(${sc.toFixed(3)}) translate(0 ${(size * .35).toFixed(1)})`); };
  });
}
function overlay(color) { const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('width', 1080); r.setAttribute('height', 1920); r.style.fill = color; r.style.opacity = 0; svg.prepend(r); return (o) => { r.style.opacity = o.toFixed(3); }; }

// ---------- OUTFITS: a different look for every character, every video. outfit(seed) -> makeKid spec + print
const PAL = ['#e0262b', '#2f7be0', '#3fb65a', '#ffc627', '#ff6fa5', '#8d55ff', '#ff8a1f', '#16a3a3', '#f2f2f2', '#2b2b35', '#7a4a2a', '#c8102e', '#0e6b3b', '#a7d8ff'];
const SKINS = ['#f5c79f', '#e8b48a', '#c98e62', '#a8714a', '#7a4f33', '#ffd9b8'];
const HAIRS = ['short', 'swoop', 'curly', 'spiky', 'bob', 'long', 'buns', 'pony'], HAIRC = ['#3a2214', '#1e1410', '#6b3a1f', '#e8c36a', '#b5501f', '#111111', '#f2a0c8', '#9a9aa4'];
const PRINTS = {
  plaid: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; c.globalAlpha = .55; for (let i = 0; i < 128; i += 32) { c.fillRect(i, 0, 12, 128); c.fillRect(0, i, 128, 12); } c.globalAlpha = .25; c.fillStyle = '#000'; for (let i = 16; i < 128; i += 32) { c.fillRect(i, 0, 3, 128); c.fillRect(0, i, 128, 3); } c.globalAlpha = 1; },
  stripes: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; for (let y = 0; y < 128; y += 32) c.fillRect(0, y, 128, 14); },
  dots: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; for (let y = 16; y < 128; y += 32) for (let x = (y / 32 % 2) * 16 + 8; x < 128; x += 32) { c.beginPath(); c.arc(x, y, 7, 0, TAU); c.fill(); } },
  sweater: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; c.fillRect(0, 10, 128, 8); c.fillRect(0, 110, 128, 8); c.font = '900 40px sans-serif'; c.textAlign = 'center'; c.fillText('❄', 64, 78); for (let x = 4; x < 128; x += 16) { c.fillRect(x, 26, 8, 8); c.fillRect(x + 8, 92, 8, 8); } },
  zigzag: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.strokeStyle = b; c.lineWidth = 9; for (let y = 20; y < 128; y += 40) { c.beginPath(); for (let x = 0; x <= 128; x += 16) c.lineTo(x, y + (x / 16 % 2 ? 12 : -12)); c.stroke(); } },
  logo: (c, a, b, s) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; c.font = '900 46px sans-serif'; c.textAlign = 'center'; c.fillText(['★', '23', '⚡', '♥', 'GO', '7', '☺'][s % 7], 64, 82); },
  camo: (c, a, b, s) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); const r = rng(s); for (let i = 0; i < 18; i++) { c.fillStyle = [b, '#00000033', '#ffffff22'][i % 3]; c.beginPath(); c.ellipse(r() * 128, r() * 128, 10 + r() * 18, 6 + r() * 10, r() * 3, 0, TAU); c.fill(); } },
  hearts: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; c.font = '900 30px sans-serif'; c.textAlign = 'center'; for (let y = 30; y < 140; y += 42) for (let x = 20; x < 140; x += 42) c.fillText('♥', x + (y % 84 ? 0 : 20), y); },
};
function outfit(seed, over = {}) {
  const r = rng(seed * 7 + 3), pick = (a) => a[Math.floor(r() * a.length)];
  const shirt = pick(PAL); let accent = pick(PAL); if (accent === shirt) accent = '#ffffff';
  const s = { skin: pick(SKINS), shirt, pants: pick(['#2e3f66', '#3a3f55', '#1e1e24', '#5a4632', '#6d8fbf', '#7a2a3a']), shoes: pick(['#f2f2f2', '#222', '#e0453a', '#2f7be0', '#7a4a2a']), hoodie: r() < .45, face: { brow: '#2a1a10', blush: r() < .4, freckles: r() < .25 } };
  const hair = pick(HAIRS); s.hair = [hair, pick(HAIRC)]; if (['long', 'buns', 'pony', 'bob'].includes(hair) && r() < .5) s.skirt = pick(PAL);
  if (r() < .35) { s.hat = [r() < .7 ? 'beanie' : 'cap', pick(PAL), '#ffffff']; if (s.hat[0] === 'beanie') delete s.hair; }
  if (r() < .2) s.glasses = '#2b2b2b'; if (r() < .25) s.pack = pick(PAL);
  return { spec: { ...s, ...over }, print: over.print || [pick(Object.keys(PRINTS)), shirt, accent, seed], scarf: 'scarf' in over ? over.scarf : r() < .55 ? pick(PAL) : null, phones: 'scarf' in over ? null : r() < .15 ? pick(PAL) : null };
}
function dress(K, o) {
  if (o.print && o.print[0] !== 'none') {
    const [name, a, b, sd] = o.print, map = paint(128, 128, (c) => PRINTS[name](c, a, b, sd)); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 1);
    const old = K.trunk.children.find((m) => m.isMesh).material, mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .7, vertexColors: true, map });
    const swap = (root, deep) => root.traverse((m) => { if (m.isMesh && m.material === old) m.material = mat; });
    swap(K.trunk); }
  if (o.scarf) { add(K.trunk, once('scarf', () => { const g = new THREE.TorusGeometry(.66, .22, 12, 36); g.rotateX(Math.PI / 2); g.scale(1, .85, .8); return shaded(g, .2); }), plastic(o.scarf, { rough: .9 }), 0, 1.98, .02); add(K.trunk, block(.42, 1.0, .16, { r: .07 }), plastic(o.scarf, { rough: .9 }), .45, 1.45, .56, 0, 0, 6); }
  if (o.phones) { add(K.head, once('phones', () => shaded(new THREE.TorusGeometry(.98, .08, 8, 30, Math.PI), .1)), o.phones, 0, .05, 0, 0, 90, 0); for (const s of [-1, 1]) add(K.head, tube(.3, .22), o.phones, s * .98, .05, 0, 0, 0, 90); }
  return K;
}
const person = (parent, seed, over = {}, sc = 1) => { const o = outfit(seed, over), k = dress(makeKid(o.spec), o); k.root.scale.setScalar(sc); parent.add(k.root); return k; };

FACES.stare = { eyes: 'wide', brow: 0, lift: 6, mouth: 'grin' };
FACES.creep = { eyes: 'dot', brow: 24, lift: -12, mouth: 'grin' };
FACES.cold = { eyes: 'shut', brow: -10, lift: 8, mouth: 'teeth' };
function lights(parent, pts, n, k = 1.6) { const cols = ['#ff3b3b', '#3bff6a', '#ffd23f', '#3bb0ff', '#ff6bd6']; for (let i = 0; i < n; i++) { const u = i / (n - 1) * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(u)), f = u - j, p = pts[j].map((v, q) => lerp(v, pts[j + 1][q], f));
  add(parent, ball(.11, { shade: 0 }), glowing(cols[i % 5], k), p[0], p[1] - .12 * Math.sin(f * Math.PI), p[2]).castShadow = false; } }

// ---------------- ROBOT PARTS
const METAL = plastic('#b9c2d0', { rough: .3 }), DARK = plastic('#30343f', { rough: .45 }), VOLT = glowing('#d8ff3a', 1.5), CYAN = glowing('#4fe3ff', 1.5), HOT = glowing('#ff8a2a', 1.6);
const remat = (root, mat) => root.traverse((m) => { if (m.isMesh) m.material = mat; });
function robotArm(K, side, glow, big = 1) {
  const el = K['elbow' + side], sh = K['arm' + side]; remat(sh, METAL); el.scale.setScalar(big);
  add(sh, ball(.56), DARK, 0, .22, 0); add(el, block(.98, .2, 1.0, { r: .05 }), DARK, 0, .02, 0); add(el, block(.88, .12, .9, { r: .03 }), glow, 0, -.3, 0); add(el, block(.88, .12, .9, { r: .03 }), glow, 0, -.62, 0);
  for (const x of [-.25, 0, .25]) add(el, block(.18, .22, .9, { r: .05 }), DARK, x, -.95, 0);
}
function robotLegs(K, glow) { for (const S of ['L', 'R']) { remat(K['leg' + S], METAL); const kn = K['knee' + S]; add(kn, block(1.06, .34, 1.06, { r: .08 }), DARK, 0, .02, .04); add(kn, block(1.02, .12, 1.02, { r: .03 }), glow, 0, -.3, 0); add(kn, block(1.1, .4, 1.24, { r: .1 }), DARK, 0, -.83, .05); } }
// ---------------- NEON HELPERS: halos are soft additive sprites, so signs glow without adding blur to the picture
const haloTex = paint(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
function halo(parent, color, x, y, z, w, h = w, o = .5) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.position.set(x, y, z); m.scale.set(w, h, 1); parent.add(m); return m; }
const NEON = ['#ff2e88', '#22e6ff', '#ffe83a', '#a44bff', '#3dff8f', '#ff6a2a'];
const winTex = (seed, base) => paint(128, 256, (c) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, 128, 256); const tint = ['#ffd98a', '#8fe9ff', '#ff9ad0', '#ffffff'][seed % 4];
  for (let y = 4; y < 256; y += 10) for (let x = 5; x < 124; x += 12) { const q = r(); if (q < .42) continue; c.globalAlpha = q > .85 ? 1 : .22 + q * .35; c.fillStyle = q > .95 ? NEON[seed % 6] : tint; c.fillRect(x, y, 7, 5); } c.globalAlpha = 1; });
const towerMats = [...Array(10)].map((_, i) => new THREE.MeshBasicMaterial({ map: winTex(i + 3, ['#0b0f26', '#120b2a', '#091a2c', '#160a22'][i % 4]) })), roofMat = new THREE.MeshBasicMaterial({ color: '#0a0c1c' });
function tower(parent, x, y0, z, w, h, d, i) { const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) * Math.max(1, Math.round(w / 9)), uv.getY(q) * Math.max(1, Math.round(h / 20))); const base = towerMats[i % 10]; base.map.wrapS = base.map.wrapT = THREE.RepeatWrapping;
  const m = new THREE.Mesh(g, [base, base, roofMat, roofMat, base, base]); m.position.set(x, y0 + h / 2, z); parent.add(m); const c = NEON[i % 6]; if (i % 2) { const s = new THREE.Mesh(new THREE.BoxGeometry(w + .3, .35, d + .3), glowing(c, 1.6)); s.position.set(x, y0 + h * (.55 + .4 * ((i * 7 % 10) / 10)), z); parent.add(s); } return m; }
function sign(parent, x, y, z, ry, text, color, w, h, vertical) { const g = group(parent, x, y, z); g.rotation.y = ry * D; const W2 = Math.round(w * 40), H2 = Math.round(h * 40);
  const map = paint(W2, H2, (c) => { c.fillStyle = '#0c0a18'; c.fillRect(0, 0, W2, H2); c.strokeStyle = color; c.lineWidth = 8; c.strokeRect(8, 8, W2 - 16, H2 - 16); c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; if (vertical) { const s = (H2 - 40) / text.length; c.font = `900 ${Math.min(s * .95, W2 * .72)}px sans-serif`; [...text].forEach((q, i) => c.fillText(q, W2 / 2, 20 + s * (i + .5))); } else { c.font = `900 ${H2 * .56}px sans-serif`; c.fillText(text, W2 / 2, H2 / 2, W2 * .86); } });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .4), new THREE.MeshBasicMaterial({ map, color: new THREE.Color(1.35, 1.35, 1.35) })); g.add(m); halo(g, color, 0, 0, .6, w * 2.6, h * 1.7, .33); return g; }

// ---------------- THE NEON STREET (x = 0, runs along z). Wet road with painted reflections
const CITY = group(scene); let roadM;
{ const road = paint(512, 1024, (c) => { c.fillStyle = '#0c0d1c'; c.fillRect(0, 0, 512, 1024); const r = rng(12); for (let i = 0; i < 90; i++) { const x = r() * 512, y = r() * 1024, h = 60 + r() * 200, g = c.createLinearGradient(0, y, 0, y + h), col = NEON[Math.floor(r() * 6)]; g.addColorStop(0, col + '00'); g.addColorStop(.5, col + (x < 130 || x > 382 ? 'aa' : '44')); g.addColorStop(1, col + '00'); c.fillStyle = g; c.fillRect(x, y, 5 + r() * 22, h); } for (let y = 0; y < 1024; y += 128) { c.fillStyle = '#ffe83a'; c.fillRect(252, y, 8, 60); } });
  road.wrapS = road.wrapT = THREE.RepeatWrapping; road.repeat.set(1, 6); const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 360), roadM = new THREE.MeshStandardMaterial({ map: road, emissiveMap: road, emissive: '#ffffff', emissiveIntensity: .75, roughness: .35 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; CITY.add(m); }
{ const r = rng(40); let i = 0; for (const sd of [-1, 1]) for (let z = -170; z < 180; z += 15) { const w = 14 + r() * 6, h = 34 + r() * 60; tower(CITY, sd * (13 + w / 2), 0, z, w, h, 13.4, i++); if (r() < .6) tower(CITY, sd * (36 + r() * 10), 0, z, 16, 80 + r() * 50, 14, i++); } }
{ const T = ['FLOWERS', 'BAKERY', 'ARCADE', 'HOTEL', 'LUCKY', 'RAMEN', 'OPEN 24H', 'KARAOKE', 'REPAIRS', 'TACOS']; let k = 0; for (let z = -160; z < 170; z += 11) for (const sd of [-1, 1]) { const v = (k * 7) % 3 !== 0, c = NEON[(k * 5) % 6], t = T[(k * 3) % 10]; if (v) sign(CITY, sd * 11.2, 11 + (k * 5) % 9, z + sd * 2, 0, t.replace(/ .*/, ''), c, 2.6, 9, true); else sign(CITY, sd * 12.6, 7 + (k % 3), z, -sd * 90, t, c, 9, 2.8); k++; } }
for (let z = -160; z < 170; z += 22) { add(CITY, new THREE.BoxGeometry(26, .12, .12), glowing(NEON[Math.abs(z) % 6], 1.2), 0, 19 + (Math.abs(z) % 5), z).castShadow = false; for (const sd of [-1, 1]) add(CITY, block(1.6, 2.6, 1.2, { r: .05 }), glowing(NEON[(Math.abs(z) + (sd > 0 ? 2 : 0)) % 6], .55), sd * 11.4, 1.3, z + 5); }
// ---------------- THE HILL (x = 2000): wildflowers above the town. Sunset = then, night = now
const MX = 2000, HILL = group(scene, MX, 0, 0);
const hillH = (x, z) => { const r = Math.min(110, Math.max(0, Math.hypot(x, z) - 9)); return -.0036 * r * r + .35 * Math.sin(x * .16) * Math.cos(z * .13) * smooth(5, 20, r); };
{ const g = new THREE.PlaneGeometry(220, 220, 120, 120); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hillH(p.getX(i), p.getZ(i))); g.computeVertexNormals();
  const tex = paint(512, 512, (c) => { c.fillStyle = '#5fa04e'; c.fillRect(0, 0, 512, 512); const r = rng(3); for (let i = 0; i < 5200; i++) { c.fillStyle = ['rgba(150,205,95,.5)', 'rgba(40,95,60,.45)', 'rgba(210,220,120,.35)'][i % 3]; c.fillRect(r() * 512, r() * 512, 2, 5 + r() * 10); } }); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(16, 16);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 1 })); m.receiveShadow = true; HILL.add(m); }
{ const cols = ['#ff7aa8', '#ffd84a', '#ffffff', '#b58cff', '#ff9a4a'], r = rng(21), dm = new THREE.Object3D(); cols.forEach((col) => { const n = 230, fl = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.2, 1), new THREE.MeshStandardMaterial({ color: col, roughness: .8 }), n), st = new THREE.InstancedMesh(new THREE.CylinderGeometry(.035, .035, .8, 5), new THREE.MeshStandardMaterial({ color: '#3f7a3a' }), n);
  for (let i = 0; i < n; i++) { const a = r() * TAU, d = 4.6 + 44 * r() ** 1.3, x = Math.cos(a) * d, z = Math.sin(a) * d, h = .35 + r() * .45, y = hillH(x, z); dm.rotation.set(0, 0, 0); dm.scale.set(1, .75, 1); dm.position.set(x, y + h, z); dm.updateMatrix(); fl.setMatrixAt(i, dm.matrix); dm.scale.set(1, h / .8, 1); dm.position.y = y + h / 2; dm.updateMatrix(); st.setMatrixAt(i, dm.matrix); }
  fl.frustumCulled = st.frustumCulled = false; HILL.add(fl, st); }); }
{ const tr = group(HILL, -11, hillH(-11, -20), -20); add(tr, tube(.7, 8), '#6b4630', 0, 4, 0, 0, 0, 5); [[0, 9.6, 0, 3.4], [-2.4, 8.4, .6, 2.4], [2.5, 8.7, -.4, 2.5], [.4, 11.6, .2, 2.3]].forEach(([x, y, z, q], i) => { add(tr, ball(q), ['#e0785a', '#e8945a', '#d8655a', '#f0a868'][i], x, y, z); });
  [[-2.6, 5.4], [0, 6], [2.7, 5.6]].forEach(([x, y]) => { add(tr, tube(.03, 1.4), '#3a2a20', x, y + .9, 1.6); add(tr, block(.6, .8, .6, { r: .12 }), glowing('#ffcf6a', 1.3), x, y, 1.6).castShadow = false; halo(tr, '#ffb547', x, y, 1.9, 3, 3, .4); }); }
{ const r = rng(77); for (let i = 0; i < 90; i++) { const x = -110 + r() * 220, z = -118 - r() * 60; tower(HILL, x, -48, z, 8 + r() * 7, 20 + r() * 24, 9, i); } }   // the town, lit again
const starPts = (() => { const r = rng(19), n = 700, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = r() * TAU, e = Math.asin(r()), R = 215; pos.set([R * Math.cos(e) * Math.cos(a), R * Math.sin(e) + 12, R * Math.cos(e) * Math.sin(a)], i * 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color: '#dfe6ff', size: 1, fog: false })); p.frustumCulled = false; scene.add(p); return p; })();
// seven new stars, in the same ring as the lamps in his chest
const SEVEN = [[0, 0], ...[0, 1, 2, 3, 4, 5].map((i) => [15 * Math.sin(i * 60 * D), 15 * Math.cos(i * 60 * D)])].map(([x, y]) => { const g = group(HILL, x, 52 + y, -150); g.core = add(g, ball(1.1, { shade: 0 }), new THREE.MeshBasicMaterial({ color: '#fff0c0', fog: false })); g.core.castShadow = false; g.h = halo(g, '#ffb547', 0, 0, .5, 15, 15, .9); return g; });

// ---------------- POWER: everything that glows in the street dims together when the storm takes the electricity
const POW = []; { const seen = new Map(); CITY.traverse((m) => { if (!m.material || !(m.material.isMeshBasicMaterial || m.material.isSpriteMaterial)) return; const one = (q) => { if (!q.isMeshBasicMaterial && !q.isSpriteMaterial) return q; if (!seen.has(q)) { const c = q.clone(); seen.set(q, c); POW.push({ m: c, base: c.color.clone(), o: c.opacity }); } return seen.get(q); }; m.material = Array.isArray(m.material) ? m.material.map(one) : one(m.material); }); CITY.traverse((m) => { if (Array.isArray(m.material)) m.material = m.material.map((q) => { if (!q.isMeshBasicMaterial || POW.some((p) => p.m === q)) return q; if (!seen.has(q)) { const c = q.clone(); seen.set(q, c); POW.push({ m: c, base: c.color.clone(), o: c.opacity }); } return seen.get(q); }); }); }
function setPower(p) { POW.forEach((q) => { q.m.color.copy(q.base).multiplyScalar(lerp(.07, 1, p)); if (q.m.isSpriteMaterial) q.m.opacity = q.o * p; }); roadM.emissiveIntensity = .04 + .7 * p; }
// fuse boxes: each one takes one of his lamps
const BOXES = [-20, 30].map((z) => { const g = group(CITY, 3.1, 0, z); add(g, block(1.7, 3.4, 1.4, { r: .1 }), '#3d5a52', 0, 1.7, 0); add(g, block(1.9, .3, 1.6, { r: .08 }), '#26382f', 0, 3.5, 0); add(g, block(.12, 1.5, 1.0, { r: .04 }), '#d8c08a', -.9, 2.3, 0); add(g, tube(.3, .16), '#26382f', -.98, 2.4, 0, 0, 0, 90); return g; });
const ORB = group(scene); add(ORB, ball(.2, { shade: 0 }), glowing('#ffd27a', 1.8)).castShadow = false; halo(ORB, '#ffb547', 0, 0, 0, 2.6, 2.6, .8); const orbL = new THREE.PointLight('#ffb547', 26, 14, 1.4); ORB.add(orbL);

// ---------------- CAST
// SEV, the new kid (our own character): copper curls, teal coat, orange scarf, brass-and-wood limbs, seven round lamps in his chest
const BRASS = plastic('#c98a3c', { rough: .35 }), WOOD = plastic('#5a3626', { rough: .7 }), AMBER = glowing('#ffb547', 1.5);
const NK = makeKid({ skin: '#f0bd94', shirt: '#167a78', pants: '#5b3a5e', shoes: '#5a3626', hair: ['curly', '#c4562a'], face: { brow: '#8a3a1a', freckles: true } }); scene.add(NK.root);
robotArm(NK, 'L', AMBER); robotArm(NK, 'R', AMBER); robotLegs(NK, AMBER); for (const j of ['armL', 'armR', 'legL', 'legR']) NK[j].traverse((m) => { if (m.isMesh) m.material = m.material === METAL ? BRASS : m.material === DARK ? WOOD : m.material; });
for (const S of ['L', 'R']) NK['arm' + S].children.find((m) => m.isMesh).material = plastic('#167a78');
add(NK.trunk, once('sevscarf', () => { const g = new THREE.TorusGeometry(.66, .2, 12, 36); g.rotateX(Math.PI / 2); g.scale(1, .85, .8); return shaded(g, .2); }), plastic('#ff7a2f', { rough: .9 }), 0, 1.98, .02);
add(NK.trunk, tube(.68, .12), WOOD, 0, .98, .52, 90, 0, 0); add(NK.trunk, tube(.6, .14), BRASS, 0, .98, .53, 90, 0, 0);
const lampsC = [[0, 0], ...[0, 1, 2, 3, 4, 5].map((i) => [.39 * Math.sin(i * 60 * D), .39 * Math.cos(i * 60 * D)])].map(([x, y]) => { const m = new THREE.MeshBasicMaterial({ color: '#ffb547' }); add(NK.trunk, ball(.135, { shade: 0 }), m, x, .98 + y, .62).castShadow = false; return m; });
const nkL = new THREE.PointLight('#ffb547', 0, 9, 1.6); NK.trunk.add(nkL); nkL.position.set(0, 1.1, 1.9);
const SEV = NK;
// WREN (our own character): dark buns, green raincoat, yellow boots. She keeps his last light in a lantern
const WREN = makeKid({ skin: '#a8714a', shirt: '#3f9a4e', pants: '#2e3f66', shoes: '#ffc627', hair: ['buns', '#2a1a16'], face: { brow: '#2a1a16', blush: true } }); scene.add(WREN.root);
add(WREN.trunk, block(1.0, .14, .1, { r: .02 }), '#ffc627', 0, .5, .52); for (const y of [.9, 1.3, 1.7]) add(WREN.trunk, ball(.09), '#ffc627', 0, y, .54); add(WREN.trunk, once('wcol', () => { const g = new THREE.TorusGeometry(.68, .17, 12, 36); g.rotateX(Math.PI / 2); g.scale(1, 1, .82); return shaded(g, .2); }), '#2f7d3e', 0, 1.95, -.03);
const LANT = group(WREN.elbowR, 0, -1.75, .1); add(LANT, block(.62, .1, .62, { r: .03 }), WOOD, 0, .42, 0); add(LANT, block(.62, .1, .62, { r: .03 }), WOOD, 0, -.42, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) add(LANT, block(.07, .8, .07, { r: .01 }), WOOD, x * .26, 0, z * .26); add(LANT, ball(.2, { shade: 0 }), glowing('#ffd27a', 1.7)).castShadow = false; halo(LANT, '#ffb547', 0, 0, 0, 2.4, 2.4, .7); const lantL = new THREE.PointLight('#ffb547', 16, 13, 1.4); LANT.add(lantL);
const KITE = group(scene); add(KITE, block(1.9, 1.9, .08, { r: .02 }), '#ff5a4a', 0, 0, 0, 0, 0, 45); add(KITE, block(.95, .95, .1, { r: .02 }), '#ffd84a', 0, 0, 0, 0, 0, 45); for (let i = 1; i < 5; i++) add(KITE, block(.5, .22, .05, { r: .02 }), ['#3bb0ff', '#ffffff'][i % 2], Math.sin(i) * .25, -1.4 - i * .6, 0, 0, 0, i * 30);
const kLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: '#ffffff' })); kLine.frustumCulled = false; scene.add(kLine);

// ---------------- light, rain, sparks, sky
const keyL = new THREE.PointLight('#ff2e88', 0, 40, 1.2), rimL = new THREE.PointLight('#22e6ff', 0, 40, 1.2); scene.add(keyL, rimL);
const rain = (() => { const n = 420, r = rng(50), base = [...Array(n)].map(() => [(r() - .5) * 44, r() * 34, (r() - .5) * 44, .7 + r() * .6]), pos = new Float32Array(n * 6), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#9fd8ff', transparent: true, opacity: .42 })); m.frustumCulled = false; scene.add(m);
  return (t, at, on) => { m.visible = on; if (!on) return; base.forEach(([x, y, z, s], i) => { const h = ((y - t * 46 * s) % 34 + 34) % 34 - 8; pos.set([at[0] + x, at[1] + h, at[2] + z, at[0] + x + .1, at[1] + h + 1.5, at[2] + z], i * 6); }); g.attributes.position.needsUpdate = true; }; })();
const sparks = (() => { const n = 220, r = rng(61), v = [...Array(n)].map(() => { const a = r() * TAU, e = r() * 1.5; return [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e), .4 + r()]; }), pos = new Float32Array(n * 3), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const mat = new THREE.PointsMaterial({ color: '#ffd84a', size: .32, transparent: true, depthWrite: false }), m = new THREE.Points(g, mat); m.frustumCulled = false; scene.add(m);
  return { burst(a, at, sp = 16, col = '#ffd84a', gy = 22) { m.visible = a > 0 && a < 1.2; if (!m.visible) return; mat.color.set(col).multiplyScalar(1.6); mat.opacity = 1 - a / 1.2; v.forEach((q, i) => pos.set([at[0] + q[0] * q[3] * sp * a, Math.max(.05, at[1] + q[1] * q[3] * sp * a - gy * a * a / 2), at[2] + q[2] * q[3] * sp * a], i * 3)); g.attributes.position.needsUpdate = true; },
    rise(t, at, k) { m.visible = k > 0; if (!m.visible) return; mat.color.set('#ffe83a').multiplyScalar(1.6); mat.opacity = k; v.forEach((q, i) => { const u = (t * .45 * q[3] + i / n) % 1; pos.set([at[0] + q[0] * (1.4 + 2.4 * u), at[1] + u * 12, at[2] + q[2] * (1 + 2.4 * u)], i * 3); }); g.attributes.position.needsUpdate = true; }, off() { m.visible = false; } }; })();
const skyMap = (st) => paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); st.forEach(([p, q]) => g.addColorStop(p, q)); c.fillStyle = g; c.fillRect(0, 0, 4, 256); });
const SKY_NIGHT = skyMap([[0, '#050a1e'], [.36, '#0f1f4a'], [.5, '#2f4a86'], [1, '#101a34']]), SKY_SUN = skyMap([[0, '#5a7fd0'], [.3, '#b79adf'], [.42, '#ffb0a0'], [.5, '#ffd98a'], [1, '#ffb070']]);
const sky = new THREE.Mesh(new THREE.SphereGeometry(230, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: SKY_NIGHT })); sky.renderOrder = -2; scene.add(sky);

// quiet lines: small, white, lower case. They answer his "I'm special."
function softLine(text, t0, t1, y) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'text'); e.textContent = text; e.style.fontSize = '92px'; e.style.fill = '#ffffff'; e.style.stroke = '#05050c'; e.style.strokeWidth = '9px'; svg.append(e); return (t) => { const o = smooth(t0, t0 + .25, t) * (1 - smooth(t1 - .3, t1, t)); e.style.display = o > 0 ? '' : 'none'; e.style.opacity = o.toFixed(3); e.setAttribute('transform', `translate(540 ${y}) scale(${(1 + .02 * (t - t0)).toFixed(4)})`); }; }
const words = [softLine("he wasn't.", B(-2) - .05, B(0) + .1, 330), softLine('but he was to her.', B(47), B(53), 1090)];
const white = overlay('#ffffff'), black = overlay('#000000');

// ---------------- SHOTS. S(beat, set, { cam(t, a, k), act(t, a, k) }): a = seconds since the cut, k = 0..1 through the shot
// opts: pow = street power (number or function of a), lamps = how many of his seven are lit, then = sunset memory
const M0 = (x, y, z) => [MX + x, y, z];
const show = (...ks) => ks.forEach((k) => { k.root.visible = true; });
const run = (t, x, z0, v, t0) => ({ ...POSES.run(t * 25), x, z: z0 + v * (t - t0), lean: 22, face: 'focus' });
const sit = (t, s, x, yaw, o = {}) => ({ ...POSES.sit(t * .5, s), x: MX + x, y: -1.75, z: 0, yaw, legL: [88, 5, 20], legR: [88, 5, 16], armL: [-22, 14, 8], armR: [-22, 14, 8], ...o });
const joy = (t, s) => ({ air: true, armL: [120 + 20 * Math.sin(t * 6 + s), 40, 16], armR: [120 + 20 * Math.sin(t * 6 + s + 1), 40, 16], legL: [24 * Math.sin(t * 9 + s), 6, 30], legR: [-24 * Math.sin(t * 9 + s), 6, 30] });
const orbAt = (x, y, z, k = 1) => { ORB.visible = k > .01; ORB.position.set(x, y, z); ORB.scale.setScalar(Math.max(.01, k)); };
const stepW = (t) => ({ ...POSES.stand(t * .3), legL: [16 * Math.sin(t * 2.3), 1, 8], legR: [-16 * Math.sin(t * 2.3), 1, 8], armR: [16, 12, 10] });
const SH = []; const S = (b, set, cam, act, o = {}) => SH.push({ t0: b < 0 ? 0 : B(b), set, cam, act, ...o });
// He says "I'm special", and the seven lamps in his chest go out, one on every beat.
S(-1, 'dark', (t, a, k) => [0, 3.7 - .1 * k, 7.6 - .7 * k, 0, 3.9, 0], (t) => { show(SEV); pose(SEV, { x: 0, z: 0, yaw: 0, armL: [0, 12, 10], armR: [0, 12, 10], head: [18 * smooth(.5, 3.2, t), 0, 0], face: t < 1.6 ? 'smile' : 'sad', still: true }); }, { close: 1, low: 1 });
// NOW: Wren alone on their hill, with one light left
S(0, 'hill', (t, a, k) => M0(5 - 1.2 * k, 4.6 + .3 * k, 21 + 2 * k).concat(M0(0, 8, -20)), (t) => { show(WREN); LANT.visible = true; pose(WREN, { ...POSES.stand(t * .3), x: MX, z: 2, yaw: 180, armR: [16, 12, 10] }); }, { low: 1, flash: .9 });
S(2, 'hill', (t, a, k) => M0(-1.2 + .5 * k, 4.9, 8.0 - .6 * k).concat(M0(-.5, 4.1, 0)), (t) => { show(WREN); LANT.visible = true; pose(WREN, { ...POSES.stand(t * .3), x: MX, z: 0, yaw: -10, face: 'cry', head: [10, 0, 3], armL: [0, 8, 8], armR: [46, -24, 74] }); }, { close: 1, low: 1 });
// THEN: the same hill, every evening
S(4, 'hill', (t, a, k) => M0(1.2 - 1.2 * k, 5.0, 17 - 1 * k).concat(M0(0, 5.6, -10)), (t) => { show(SEV, WREN); pose(SEV, sit(t, 0, 2.9, 180)); pose(WREN, sit(t, 2, -2.9, 180)); }, { low: 1, then: 1, flash: .8 });
S(6, 'hill', (t, a, k) => M0(-4.4 + .8 * k, 2.7, 6.8).concat(M0(-1.9, 2.3, 0)), (t, a) => { show(SEV, WREN); const h = smooth(.1, .45, a); pose(WREN, sit(t, 2, -2.9, 0, { head: [-2, 30 * h, 5 * h], face: a > .4 ? 'happy' : 'smile' })); pose(SEV, sit(t, 0, 2.9, 0, { head: [-6, 0, 0], face: 'smile' })); }, { close: 1, low: 1, then: 1 });
S(8, 'hill', (t, a, k) => M0(4.6 - .8 * k, 2.7, 6.8).concat(M0(1.9, 2.3, 0)), (t, a) => { show(SEV, WREN); const h = smooth(.1, .4, a); pose(SEV, sit(t, 0, 2.9, 0, { head: [-2, -30 * h, -4 * h], face: a > .35 ? 'happy' : 'smile' })); pose(WREN, sit(t, 2, -2.9, 0, { face: 'smile' })); }, { close: 1, low: 1, then: 1 });
S(10, 'hill', (t, a, k) => M0(-1 + 1.5 * k, 3.2, 15).concat(M0(0, 5.6, 0)), (t) => { show(SEV, WREN); const j = (s) => 2.6 * Math.abs(Math.sin((t - B(10)) * 3.27 + s)); pose(SEV, { ...joy(t, 0), x: MX + 2.9, y: j(0), z: 0, yaw: -12, face: 'happy' }); pose(WREN, { ...joy(t, 2), x: MX - 2.9, y: j(1.2), z: 0, yaw: 12, face: 'happy' }); }, { low: 1, then: 1 });
S(12, 'hill', (t, a, k) => M0(-3 + 6 * k, 4.2, 22).concat(M0(-3.5 + 7 * k, 7, 0)), (t, a, k) => { show(SEV, WREN); const x = -5 + 9 * k; pose(WREN, { ...POSES.run(t * 17), x: MX + x + 2.4, z: 1, yaw: 74, lean: 8, face: 'happy', armL: [140, 10, 10] }); pose(SEV, { ...POSES.run(t * 17 + 1), x: MX + x - 2.6, z: -1.5, yaw: 74, lean: 8, face: 'happy' });
  KITE.visible = kLine.visible = true; KITE.position.set(MX + x - 1.5, 12.6 + .6 * Math.sin(t * 5), -3); KITE.rotation.z = .3 * Math.sin(t * 4); const p = kLine.geometry.attributes.position; p.setXYZ(0, MX + x + 2.8, 6.2, 1.5); p.setXYZ(1, KITE.position.x, KITE.position.y - 1.2, -3); p.needsUpdate = true; }, { low: 1, then: 1 });
S(14, 'hill', (t, a, k) => M0(12.5 * Math.sin(-.5 + k), 4.8, 12.5 * Math.cos(-.5 + k)).concat(M0(0, 3.8, 0)), (t) => { show(SEV, WREN); pose(SEV, { ...POSES.stand(t), x: MX + 2.4, z: 0, yaw: -78, armL: [84, 4, 4], armR: [84, 4, 4], face: 'smile' }); pose(WREN, { ...POSES.stand(t + 1), x: MX - 2.4, z: 0, yaw: 78, armL: [84, 4, 4], armR: [84, 4, 4], face: 'smile' }); }, { low: 1, then: 1 });
// THE STORM: the whole town goes dark, and he has seven lights
S(16, 'city', (t, a, k) => [-1 + 1 * k, 7, 36 - 2 * k, 0, 6.5, -10], (t) => { show(SEV); pose(SEV, { ...POSES.stand(t), x: 0, z: 18, yaw: 180, head: [-10, 0, 0] }); }, { low: 1, rain: 1, pow: (a) => a < .12 ? 1 : a < .2 ? .2 : a < .32 ? .8 : 0, lamps: 7 });
S(17.5, 'city', (t, a, k) => [1.2 - .6 * k, 4.6, 6.6 - .7 * k, 0, 3.8, 0], (t, a) => { show(SEV); pose(SEV, { x: 0, z: 0, yaw: 0, armL: [0, 12, 10], armR: [70 * smooth(.2, .5, a), -10, 96 * smooth(.2, .5, a)], head: [lerp(-8, 16, smooth(.1, .4, a)), 0, 0], face: a > .45 ? 'focus' : 'worry' }); }, { close: 1, low: 1, rain: 1, pow: 0, lamps: 7 });
S(19, 'city', (t, a) => { const z = -60 + 40 * a; return [7.6, 4.6, z + 6.4, 0, 3.6, z]; }, (t) => { show(SEV); pose(SEV, run(t, 0, -60, 40, B(19))); }, { low: 1, rain: 1, pow: 0, lamps: 7 });
const plug = (bz, lit) => (t, a) => { show(SEV); const u = smooth(.05, .35, a); pose(SEV, { x: -.6, z: bz, yaw: 78, armR: [92 * u, 2, 6], armL: [10, 20, 40], legL: [24, 4, 10], legR: [-20, 4, 14], face: 'focus' }); orbAt(lerp(.1, 1.95, u), lerp(3.1, 2.4, u), bz + lerp(.2, 0, u), 1 - smooth(.42, .55, a)); if (a > .4) sparks.burst(a - .4, [1.9, 2.5, bz], 9); };
S(20.5, 'city', (t, a, k) => [-3.4 + .6 * k, 5.2, -11.6, 1, 3.4, -20], plug(-20), { close: 1, low: 1, rain: 1, pow: (a) => .33 * smooth(.42, .55, a), lamps: 6 });
S(22, 'city', (t, a) => { const z = 0 + 36 * a; return [-1.6, 4.2, z + 9.5, 0, 3.8, z]; }, (t) => { show(SEV); pose(SEV, run(t, 0, 0, 36, B(22))); }, { low: 1, rain: 1, pow: .33, lamps: 5 });
S(23, 'city', (t, a, k) => [-3.4 + .6 * k, 5.2, 38.4, 1, 3.4, 30], plug(30), { close: 1, low: 1, rain: 1, pow: (a) => .33 + .33 * smooth(.42, .55, a), lamps: 3 });
S(24.5, 'city', (t, a, k) => [2 - 2 * k, 8, 86 + 4 * k, 0, 7.5, 40], (t, a) => { show(SEV); pose(SEV, { ...POSES.stand(t), x: 0, z: 66, yaw: 180, armL: [168, 24, 6], armR: [168, 24, 6], head: [-14, 0, 0] }); }, { low: 1, rain: 1, pow: (a) => .5 + .5 * smooth(.1, .3, a), lamps: 2 });
// the town is bright, and he is on his knees with one light left
const knees = (t, a) => ({ x: 0, z: 0, yaw: 0, legL: [8, 6, 96], legR: [8, 6, 96], lean: 10, armL: [4, 14, 6], armR: [4, 14, 6], head: [20 - 24 * smooth(1.0, 1.5, a), 0, 4], face: a < 1.2 ? 'sad' : 'smile' });
S(26, 'city', (t, a, k) => [-2.6 + .8 * k, 4.2, 11.5 - 2.2 * k, 0, 3.2, 0], (t, a) => { show(SEV); pose(SEV, knees(t, a)); }, { close: 1, low: 1, rain: 1, dim: 1, pow: .9, lamps: 1 });
S(29.5, 'city', (t, a) => { const z = 6 + 17 * a; return [-.8, 4.6, z + 7.4, 0, 4.0, z]; }, (t, a) => { show(WREN); pose(WREN, { ...POSES.run(t * 17), x: 0, z: 6 + 17 * a, yaw: 0, lean: 14, face: Math.sin(t * 9) > 0 ? 'cry' : 'scared', head: [-8, 0, 0], armR: [96, 8, 14] }); }, { close: 1, low: 1, rain: 1, pow: .9 });
// he gives the last one to her
S(31, 'city', (t, a, k) => [7.4 - .9 * k, 4.0, 7.6 - .6 * k, 0, 2.7, 0], (t, a) => { show(SEV, WREN); const u = smooth(.35, 1.2, a); pose(SEV, { ...knees(t, 9), x: -2.6, yaw: 78, armR: [86 * smooth(.1, .6, a), 2, 8], face: 'smile', head: [-2, 0, 0] }); pose(WREN, { ...knees(t, 9), x: 2.8, yaw: -78, armL: [70, 0, 24], armR: [70, 0, 24], face: 'cry', head: [6, 0, 0] }); orbAt(lerp(-1.8, 1.1, u), lerp(2.0, 2.3, u) + .25 * Math.sin(Math.PI * u), .5, 1); sparks.rise(t, [-2.6, .3, 0], smooth(1.1, 2.0, a)); }, { low: 1, rain: 1, dim: 2, pow: .9, lamps: 0, fadeW: 1 });
// NOW: the hill again, without him
S(36, 'hill', (t, a, k) => M0(6 - 2 * k, 4.6 + .6 * k, 18 + 2 * k).concat(M0(-1 + 1 * k, 7, -10)), (t, a, k) => { show(WREN); LANT.visible = true; pose(WREN, { ...stepW(t), x: MX - .3, z: 6.5 - 4 * k, yaw: 180, head: [6, 0, 0] }); }, { low: 1 });
S(41, 'hill', (t, a, k) => M0(-1.6 + .7 * k, 4.8, 8.0 - .8 * k).concat(M0(-.5, 4.1, 0)), (t, a) => { show(WREN); LANT.visible = true; pose(WREN, { ...POSES.stand(t * .3), x: MX, z: 0, yaw: -10, face: 'cry', head: [12 - 30 * smooth(.8, 1.7, a), 0, 0], armL: [0, 8, 8], armR: [46, -24, 74] }); }, { close: 1, low: 1 });
S(45, 'hill', (t, a, k) => M0(0, 4.0 + .8 * k, 13 + 4 * k).concat(M0(0, 7.5 + 1.2 * k, -10)), (t, a) => { show(WREN); LANT.visible = true; pose(WREN, sit(t, 2, 0, 180, { head: [-16 * smooth(.4, 1.4, a), 0, 0], armR: [30, 22, 10] })); SEVEN.forEach((g, i) => { const o = smooth(.35 + i * .24, .7 + i * .24, a); g.visible = o > .01; g.core.scale.setScalar(Math.max(.01, o * (1 + .12 * Math.sin(t * 3 + i)))); g.h.material.opacity = .9 * o; }); }, { low: 1, fadeB: 1 });

function renderAt(t) {
  let i = 0; SH.forEach((q, j) => { if (t >= q.t0 - 1e-4) i = j; }); const s = SH[i], t1 = SH[i + 1] ? SH[i + 1].t0 : VO, a = t - s.t0, k = clamp(a / (t1 - s.t0));
  [SEV, WREN].forEach((q) => { q.root.visible = false; }); sparks.off(); LANT.visible = ORB.visible = KITE.visible = kLine.visible = false; SEVEN.forEach((g) => { g.visible = false; });
  const city = s.set === 'city', hill = s.set === 'hill'; CITY.visible = city; HILL.visible = hill; starPts.visible = hill && !s.then; sky.visible = city || hill; sky.material.map = hill && s.then ? SKY_SUN : SKY_NIGHT;
  s.act(t, a, k); const c = s.cam(t, a, k), at = [c[3], c[4], c[5]], pw = city ? (typeof s.pow === 'function' ? s.pow(a) : s.pow) : 0; if (city) setPower(pw);
  if (s.set === 'dark') setLook({ sky: '#000000', sun: 0, hemi: .05, ground: '#000000' });
  else if (hill && s.then) setLook({ sky: '#ffb08a', sun: 1.6, hemi: .75, sunColor: '#ffc48a', ground: '#7a8a5a', at: [MX, 0, 0], shadow: [-24, 24, 24, -24] });
  else if (hill) setLook({ sky: '#2a3a78', sun: .3, hemi: .2, sunColor: '#a9bcff', ground: '#22304a', at: [MX, 0, 0], shadow: [-24, 24, 24, -24] });
  else setLook({ sky: '#101a34', sun: .3 + .25 * pw, hemi: .3 + .25 * pw, sunColor: '#a9b8ff', ground: '#3a2a4a', at: [at[0], 0, at[2]], shadow: [-24, 24, 24, -24] });
  if (hill) stage.sun.position.set(MX - 12, 20, 24);
  scene.environmentIntensity = s.set === 'dark' ? .03 : s.then ? .3 : hill ? .08 : .16;
  scene.fog = city ? new THREE.Fog(pw > .5 ? '#2a2450' : '#0a0f22', 30, 190) : null;
  const pp = (SEV.root.visible ? SEV : WREN).root.position, fz = Math.sign(c[2] - pp.z) || 1;
  keyL.color.set('#ffb070'); keyL.intensity = city ? 10 + 16 * pw : 0; keyL.position.set(pp.x + 5, pp.y + 6, pp.z + 5 * fz); rimL.color.set('#6a9cff'); rimL.intensity = city ? 14 : 0; rimL.position.set(pp.x - 5, pp.y + 5, pp.z + 2 * fz);
  // the seven lamps: one goes out per beat before the drop
  const n = s.set === 'dark' ? 7 - clamp(Math.floor((t - .5) / BEAT) + 1, 0, 7) : s.lamps ?? 7;
  lampsC.forEach((m, j) => { const on = j < n, die = s.set === 'dark' && j === n && t > .5 ? 3 * Math.exp(-((t - .5) % BEAT) * 14) : 0, f = s.dim === 1 ? .75 + .35 * Math.sin(t * 13) * Math.sin(t * 5) : 1; m.color.set('#ffb547').multiplyScalar((on ? 1.5 : .06) * f + die); });
  nkL.intensity = n * (s.set === 'dark' ? .9 : s.then ? .3 : 1.1);
  rain(t, at, !!s.rain);
  // camera: punch in on every cut during the storm, slow and still everywhere else
  camera.userData.close = !!s.close; camera.userData.low = !!s.low;
  const slow = i < 3 || s.dim || s.t0 >= B(29), sh = .05 * (city && !s.dim ? 1 : 0) * Math.exp(-a * 8);
  camera.position.set(c[0] + sh * Math.sin(t * 71), c[1] + sh * Math.sin(t * 57), c[2]); camera.lookAt(at[0], at[1], at[2]);
  const beatA = t > B0 ? (t - B0) % BEAT : 9; camera.zoom = 1 + (slow ? 0 : .08 * Math.exp(-a * 9) + .02 * Math.exp(-beatA * 9)); camera.updateProjectionMatrix(); camera.rotateZ((i % 2 ? 1 : -1) * (slow ? 0 : 1.5 * Math.exp(-a * 5)) * D); camera.updateMatrixWorld();
  sky.position.copy(camera.position); starPts.position.copy(camera.position);
  white(Math.min(1, (s.flash ? s.flash * Math.exp(-a * 7) : 0) + (s.fadeW ? .97 * smooth(1.55, 2.36, a) : 0) + (s.t0 === B(36) ? .97 * Math.exp(-a * 3.2) : 0)));
  black(s.fadeB ? smooth(VO - 1.1, VO - .15, t) : s.set === 'dark' ? Math.max(1 - smooth(0, .12, t), .82 * smooth(2.3, 3.3, t)) : 0);
  stage.render(); words.forEach((f) => f(t));
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
