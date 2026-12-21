// ##### EPISODE (Dec 21 2026): The Number Above Your Head, 25 s, Roblox look in the three.js town #####
const WORDS = SPEC.words, VO = SPEC.dur, LN = SPEC.lines;
const L = (i) => LN[i].start, LS = (i) => LN[i].say, LE = (i) => LN[i].end;
const WT = (w, n = 1) => { for (const x of WORDS) if (x[0].toLowerCase().replace(/[^a-z]/g, '') === w && --n === 0) return x[1]; return 0; };
const talk = (t, a, b, f = 'smile', on = 'happy') => t > a && t < b ? (Math.floor(t * 9) % 2 ? on : 'smile') : f;

// ---------- captions / bursts / snow (same as freeze1 + look test)
function refCaptions(words, { y = 1090, size = 84 } = {}) {
  return words.map(([w, t0, t1]) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = w.replace(/[,.!?]+$/, '');
    el.style.fontSize = size + 'px'; el.style.fill = '#ffffff'; el.style.stroke = '#111'; el.style.strokeWidth = size * .12 + 'px'; el.style.paintOrder = 'stroke'; el.style.letterSpacing = '0'; svg.append(el);
    return (t) => { const a = t - t0, on = a >= 0 && t < t1; el.style.display = on ? '' : 'none'; const sc = a < .06 ? lerp(1.15, 1, a / .06) : 1; el.setAttribute('transform', `translate(540 ${y}) scale(${sc.toFixed(3)}) translate(0 ${(size * .35).toFixed(1)})`); };
  });
}
function snowfall(n, c, size, speed = 1.4) {
  const r = rng(21), base = [], pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) base.push([r() * size[0] - size[0] / 2, r() * size[1], r() * size[2] - size[2] / 2, r() * TAU, .6 + r() * .8]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: .13, transparent: true, opacity: .95, depthWrite: false })); pts.frustumCulled = false; scene.add(pts);
  return (t, at) => { for (let i = 0; i < n; i++) { const [x, y, z, ph, s] = base[i];
    pos[i * 3] = at[0] + x + .6 * Math.sin(t * .9 + ph); pos[i * 3 + 1] = at[1] + ((y - t * speed * s) % size[1] + size[1]) % size[1]; pos[i * 3 + 2] = at[2] + z + .4 * Math.cos(t * .7 + ph); }
    geo.attributes.position.needsUpdate = true; };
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
  return { spec: { ...s, ...over }, print: over.print || [pick(Object.keys(PRINTS)), shirt, accent, seed], scarf: r() < .55 ? pick(PAL) : null, phones: r() < .15 ? pick(PAL) : null };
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

// ---------- props: cones, the ice cream truck, summer houses, lamps, bus stop
function cone(parent, name, flavor = '#ff8fb5') {
  const g = group(parent); add(g, once('wcone', () => shaded(new THREE.ConeGeometry(.3, 1.0, 16).rotateX(Math.PI), .15)), '#d9a25a', 0, -.45, 0);
  add(g, ball(.38), plastic(flavor, { rough: .6 }), 0, .12, 0); add(g, ball(.14), '#e0262b', 0, .5, 0);
  const sp = ['#ffd23f', '#3bb0ff', '#3fb65a', '#ffffff']; for (let i = 0; i < 10; i++) { const a = i * 2.4, y = .1 + (i % 3) * .1; add(g, block(.12, .04, .04, { r: .01 }), sp[i % 4], Math.cos(a) * .36, y, Math.sin(a) * .36, 0, a * 57, 30); }
  if (name) { add(g, tube(.025, .9), '#e8d2a0', 0, .75, 0); const f = add(g, new THREE.PlaneGeometry(.8, .42), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: paint(160, 84, (c) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 160, 84); c.fillStyle = '#e0262b'; c.font = '900 56px sans-serif'; c.textAlign = 'center'; c.fillText(name, 80, 64); }) }), .42, 1.0, 0); f.castShadow = false; }
  return g;
}
function iceTruck(parent) {
  const T = group(parent), pink = plastic('#ff8fb5', { rough: .5 }), white = plastic('#fbfbff', { rough: .45 });
  add(T, block(4.2, 1.9, 9, { r: .3 }), white, 0, 1.95, -1); add(T, block(4.2, .8, 9, { r: .3 }), white, 0, 5.2, -1); add(T, block(3.0, 2.4, 9, { r: .1 }), white, -.6, 3.9, -1);   // hollow box with a serving hatch
  for (const [z0, z1] of [[-5.5, -2.8], [.4, 3.5]]) add(T, block(1.2, 2.4, z1 - z0, { r: .1 }), white, 1.5, 3.9, (z0 + z1) / 2);
  add(T, block(4.0, 3.0, 3.2, { r: .4 }), white, 0, 2.5, 4.9);                                    // cab
  add(T, block(3.6, 1.2, .1, { r: .05 }), '#2b3a55', 0, 3.3, 6.52);                               // windshield
  add(T, block(4.25, .55, 9.05, { r: .05 }), pink, 0, 2.0, -1); add(T, block(4.05, .55, 3.25, { r: .05 }), pink, 0, 2.0, 4.9);
  for (let i = 0; i < 9; i++) add(T, block(4.26, .3, .5, { r: .03 }), i % 2 ? '#ffffff' : '#7ad7f0', 0, 5.45, -5.2 + i * 1.05);
  for (const [x, z] of [[-1.9, -3.6], [1.9, -3.6], [-1.9, 4.6], [1.9, 4.6]]) { add(T, tube(.85, .55, { seg: 20 }), '#222228', x, .85, z, 0, 0, 90); add(T, tube(.42, .58, { seg: 16 }), '#cfd4de', x, .85, z, 0, 0, 90); }
  T.inside = add(T, new THREE.PlaneGeometry(3.2, 2.4), glowing('#ffd9a8', .6), .92, 3.9, -1.2, 0, 90, 0);
  add(T, block(.9, .14, 3.6, { r: .05 }), '#ffffff', 2.5, 2.9, -1.2);                             // counter
  for (let i = 0; i < 6; i++) add(T, block(1.2, .08, .62, { r: .02 }), i % 2 ? '#ffffff' : '#ff4f8b', 2.6, 5.15, -2.9 + i * .62, 0, 0, -20);   // striped awning
  const menu = PROPS.poster(T, 2.13, 3.6, 2.2, 90, (c, w, h) => { c.fillStyle = '#7ad7f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff4f8b'; c.font = '900 70px sans-serif'; c.textAlign = 'center'; c.fillText('FREE', w / 2, h * .32); c.font = '90px sans-serif'; c.fillText('🍦🍨', w / 2, h * .75); });
  const top = group(T, 0, 5.6, -1); add(top, once('bigcone', () => shaded(new THREE.ConeGeometry(.8, 2.2, 18).rotateX(Math.PI), .15)), '#d9a25a', 0, 1.1, 0); add(top, ball(1.0), pink, 0, 2.5, 0); add(top, ball(.3), '#e0262b', 0, 3.4, 0);
  add(T, tube(.22, .5), '#cfd4de', -1.2, 6.0, 3); add(T, once('horn', () => shaded(new THREE.ConeGeometry(.5, .9, 14, 1, true), .1)), '#cfd4de', -1.2, 6.5, 3.4, 90, 0, 0);
  lights(T, [[2.15, 5.7, -5.4], [2.15, 5.7, 3.4]], 22, 2.2); lights(T, [[-2.15, 5.7, -5.4], [-2.15, 5.7, 3.4]], 22, 2.2);
  for (const sd of [-1, 1]) T.add(Object.assign(add(T, ball(.3, { shade: 0 }), glowing('#fff4c8', 2), sd * 1.4, 2.0, 6.5), { castShadow: false }));
  T.redL = new THREE.PointLight('#ff2a2a', 0, 10, 1.6); T.redL.position.set(2.6, 3.4, -1.2); T.add(T.redL);
  return T;
}
const winMeshes = [], winDay = plastic('#a9dcf7'), winNight = glowing('#ffcf86', 1.1);
function summerHouse(parent, x, z, yaw, color, roof, seed) {
  const h = PROPS.house(parent, x, z, yaw, color, roof), r = rng(seed);
  h.traverse((m) => { if (m.isMesh && m.material.color && m.material.color.getHexString() === 'a9dcf7') winMeshes.push(m); });
  for (const s of [-2.4, 2.4]) { const fb = group(h, s, 2.2, 4.5); add(fb, block(1.8, .4, .5, { r: .08 }), '#8a5a35'); for (let i = 0; i < 5; i++) add(fb, ball(.18), ['#ff4f8b', '#ffd23f', '#ffffff', '#8d55ff'][(i + seed) % 4], -.7 + i * .35, .3, 0); }
  const mb = group(h, 3.6, 0, 7.2); add(mb, tube(.08, 2.2), '#5a3a22', 0, 1.1, 0); add(mb, block(.7, .55, 1.1, { r: .2 }), ['#2f7be0', '#e0262b', '#3fb65a'][seed % 3], 0, 2.4, 0);
  lights(h, [[-4.9, 8.9, 4.95], [0, 13.1, 4.95], [4.9, 8.9, 4.95]], 18, 1.3);         // party bulbs on the roof edge
  return h;
}
function lamp(parent, x, z) { const g = group(parent, x, 0, z); add(g, tube(.14, 8), '#2b2f3d', 0, 4, 0); add(g, ball(.42), glowing('#ffd08a', 2), 0, 8.2, 0); add(g, block(.1, 1.2, .7, { r: .04 }), '#ff8fb5', .3, 7.1, 0); const l = new THREE.PointLight('#ffc070', 0, 18, 1.6); l.position.set(0, 7.8, 0); g.add(l); g.l = l; return g; }

// ---------------- THE STREET (x = 0): summer, green lawns, flower boxes, bunting, the truck
const ST = group(scene, 0, 0, 0);
add(ST, block(240, 1, 200, { r: .02, shade: 0 }), plastic('#7cc95a', { rough: .95 }), 0, -.5, 0).castShadow = false;
add(ST, block(9, 1, 200, { r: .02, shade: 0 }), '#5a5d68', 0, -.44, 0).castShadow = false;
for (const sd of [-1, 1]) add(ST, block(3, 1, 200, { r: .1, shade: 0 }), '#d8dce4', sd * 6, -.3, 0).castShadow = false;
for (let z = -90; z < 90; z += 5) add(ST, block(.3, .04, 2.4, { r: .01, shade: 0 }), '#ffd23f', 0, .08, z).castShadow = false;
const HOUSES = [[-15, 6, '#f2d27a', '#8c3b3b'], [-15, -12, '#a0c8e8', '#3a4a7a'], [-15, 24, '#e8a0a0', '#5a2a2a'], [15, -4, '#b4e0a0', '#2f5a3a'], [15, 14, '#c8b4e8', '#4a3a6a'], [15, -22, '#f4f4f4', '#8c3b3b'], [-15, -30, '#ffd9a8', '#7a4a2a'], [15, 32, '#9fd8d2', '#2a4a5a']];
const houses = HOUSES.map(([x, z, c, r], i) => summerHouse(ST, x, z, x < 0 ? 90 : -90, c, r, i + 3));
const lamps = [[-8.4, 14], [8.4, 4], [-8.4, -6], [8.4, -16], [-8.4, -26], [8.4, 24]].map(([x, z]) => lamp(ST, x, z));
for (const [x, z, s] of [[-24, 40, 1.6], [26, -40, 1.5], [-22, -4, 1.3], [24, 6, 1.4], [-26, 16, 1.2], [25, 24, 1.3]]) PROPS.tree(ST, x, z, s);
for (const z of [-40, -20, 0, 20, 40]) for (const sd of [-1, 1]) { const f = group(ST, sd * 9.6, 0, z); for (let i = 0; i < 6; i++) add(f, block(.25, 1.6, .25, { r: .05 }), '#ffffff', 0, .8, i * 1.4 - 3.5); add(f, block(.12, .2, 8, { r: .03 }), '#ffffff', 0, 1.2, 0); }
{ const cols = ['#ff4f8b', '#ffd23f', '#3bb0ff', '#3fb65a', '#8d55ff']; for (const z of [-10, 10]) for (let i = 0; i < 16; i++) { const x = -8.4 + i * 16.8 / 15, y = 7.2 - 1.2 * Math.sin(Math.PI * i / 15); const fl = add(ST, once('flag', () => shaded(new THREE.ConeGeometry(.3, .6, 3).rotateX(Math.PI), 0)), cols[i % 5], x, y - .3, z); fl.castShadow = false; } }
const bus = group(ST, -7.6, 0, -14); add(bus, tube(.1, 5), '#cfd4de', 0, 2.5, 2.6); add(bus, block(.1, 1.2, 1.2, { r: .5 }), '#2f7be0', 0, 5, 2.6); add(bus, block(1.2, .25, 3.6, { r: .08 }), '#8a5a35', -.8, 1.4, -1); for (const z of [-2.4, .4]) add(bus, block(.25, 1.4, .25, { r: .04 }), '#2b2f3d', -.8, .7, z);
const truck = iceTruck(ST); truck.position.set(2.4, 0, 0);
const sky = add(scene, new THREE.SphereGeometry(230, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#10143a'); g.addColorStop(.45, '#2a2f6a'); g.addColorStop(.52, '#5a3a70'); g.addColorStop(1, '#5a3a70'); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) }));
sky.castShadow = false; sky.renderOrder = -2;

// ---------------- EPISODE: "The Number Above Your Head" (25 s, Dec 21 2026). Roblox look in the old three.js town.
truck.visible = false;
// NUMBERS above every head: a sprite on each character's root, text redrawn from a small cache
const numTex = {};
function numMat(txt, col) { const key = txt + col; if (!numTex[key]) numTex[key] = paint(256, 128, (c) => {
  c.font = '900 92px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.lineWidth = 16; c.strokeStyle = '#111'; c.strokeText(txt, 128, 68); c.fillStyle = col; c.fillText(txt, 128, 68); });
  return numTex[key]; }
function tag(k, txt, col = '#ffffff', size = 1) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: numMat(txt, col), transparent: true, depthWrite: false }));
  sp.scale.set(2.8 * size, 1.4 * size, 1); sp.position.y = 6.6; k.root.add(sp); k.num = sp; sp.renderOrder = 5;
  k.setNum = (t2, c2 = col, s2 = size) => { sp.material.map = numMat(t2, c2); sp.scale.set(2.8 * s2, 1.4 * s2, 1); };
  return sp; }
const fmt = (n) => Math.round(n).toLocaleString('en-US');

// cast (new seeds; nobody repeats an earlier episode)
const ME_O = { shirt: '#3fb65a', pants: '#2e3f66', hair: ['spiky', '#3a2214'], shoes: '#f2f2f2', skin: '#c98e62', face: { brow: '#2a1a10' }, hoodie: true, print: ['stripes', '#3fb65a', '#1e1e24', 5] };
const me = person(ST, 0, ME_O); tag(me, '0', '#b8bcc8');
const AVA_O = { shirt: '#8d55ff', skirt: '#2b2b35', hair: ['pony', '#1e1410'], skin: '#f5c79f', hat: undefined, glasses: undefined, hoodie: false, face: { brow: '#1e1410', blush: true }, pack: '#ffc627', print: ['dots', '#8d55ff', '#ffffff', 6] };
const ava = person(ST, 61, AVA_O); tag(ava, '300', '#ffd23f');
const line = [71, 72, 73, 74, 75].map((sd, i) => { const k = person(ST, sd); tag(k, ['12', '7', '41', '3', '88'][i]); return k; });
const stopKids = [76, 77].map((sd, i) => { const k = person(ST, sd); tag(k, ['5', '19'][i]); return k; });
const mayor = person(ST, 81, { shirt: '#2b2b35', pants: '#1e1e24', hat: undefined, hair: ['short', '#9a9aa4'], glasses: '#2b2b2b', skin: '#ffd9b8', pack: false, hoodie: false, face: { brow: '#9a9aa4' }, print: ['logo', '#2b2b35', '#ffd23f', 0] }, 1.15);
add(mayor.trunk, block(.3, 2.2, .2, { r: .05 }), '#e0262b', .3, 1.4, .58, 0, 0, 35);            // mayor's sash
tag(mayor, '4,812', '#ffd23f', 1.15);
const fans = [82, 83].map((sd) => { const k = person(ST, sd); tag(k, ['2', '9'][0]); return k; });
const podium = group(ST, -4.5, 0, -19); add(podium, block(4.4, .6, 4.4, { r: .08 }), '#c8102e', 0, .3, 0); add(podium, block(1.2, 2.2, .9, { r: .1 }), '#8a5a35', 1.6, 1.7, 0);
lights(ST, [[-6.6, .65, -21.2], [-2.4, .65, -21.2]], 10, 1.6); lights(ST, [[-6.6, .65, -16.8], [-2.4, .65, -16.8]], 10, 1.6);
// strangers on our lawn at night: two rows facing my house, every one with a "1"
const STR = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const k = person(ST, 90 + r * 5 + i, { face: { brow: '#2a1a10' } }); tag(k, '1', '#ff5a5a', .8); STR.push([k, r ? -4.9 : -.6, 4.6 + i * 4.4 + (r ? 2.2 : 0)]); }

const caps = refCaptions(WORDS, { y: 1400 });
// no bunting over the z = 10 sidewalk in this episode (it blocked the close-ups)
ST.children.filter((m) => m.isMesh && m.geometry.type === 'ConeGeometry' && Math.abs(m.position.z - 10) < .5 && m.position.y > 5).forEach((m) => { m.visible = false; });
const flash = overlay('#ff2a2a');
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const AVAS = WT('avas') - .05, MINE = WT('mine') - .08, CHG = WT('changed') - .25, ONE = WT('one'), FIFTY = WT('fifty'), FOUR = WT('hundred', 2), STRG = L(6), SMILE = WT('smiling') - .5,
  DROP = L(7), NIGHT = L(6), KNOCK = WT('knocked'), COMING = WT('coming');
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, 13.4, 7.4, 2.2, 6.4, 3.6, 10], [L(1), 13.0, 7.2, 2.8, 6.4, 3.6, 10]] },                          // squats, numbers over everyone
  { t0: L(1), cam: [[L(1), -.5, 7.2, 20, 6.4, 4.4, 24], [L(1) + 1.4, 0, 7.0, 20.6, 6.4, 4.4, 24]] },                      // huss: the line, numbers bob
  { t0: L(1) + 1.4, cam: [[L(1) + 1.4, .2, 7.4, 31, 6.4, 4.4, 24], [L(2), .6, 7.2, 30, 6.4, 4.4, 24]] },               // thinking about you, right now
  { t0: L(2), cam: [[L(2), 4.5, 7.2, -19.6, -4.5, 5.6, -19], [AVAS, 4.0, 7.0, -19.2, -4.5, 5.6, -19]] },                       // the mayor: thousands
  { t0: AVAS, close: true, cam: [[AVAS, 9.0, 5.2, 7.6, 6.6, 4.4, 14], [MINE, 9.0, 5.1, 8.2, 6.6, 4.4, 14]] },               // Ava: 300
  { t0: MINE, close: true, cam: [[MINE, 13.2, 5.2, 5.2, 6.6, 4.3, 6], [L(4), 12.4, 5.1, 5.4, 6.6, 4.3, 6]] },                   // mine: zero
  { t0: L(4), close: true, cam: [[L(4), 9.0, 5.0, 7.8, 6.6, 4.3, 14], [CHG, 8.8, 5.0, 8.4, 6.6, 4.3, 14]] },                  // Ava looks right at me
  { t0: CHG, close: true, cam: [[CHG, 12.4, 5.4, 3.0, 6.6, 4.5, 6], [L(5), 12.0, 5.4, 3.4, 6.6, 4.5, 6]] },                      // my number glitches
  { t0: L(5), close: true, cam: [[L(5), 11.8, 5.8, 6.2, 6.6, 4.9, 6], [L(6), 11.0, 5.8, 6.1, 6.6, 4.9, 6]] },                    // 1, 50, 400
  { t0: NIGHT, night: true, cam: [[NIGHT, 7.2, 11, 2.4, -2.4, 3.4, 14], [SMILE, 7.0, 10.6, 3.2, -2.4, 3.4, 14]] },                // strangers on our lawn
  { t0: SMILE, night: true, close: true, cam: [[SMILE, 4.4, 5.2, 8.6, -.6, 4.4, 9.6], [DROP, 4.0, 5.2, 9.4, -.6, 4.4, 10.4]] },   // just smiling
  { t0: DROP, night: true, close: true, cam: [[DROP, 2.8, 5.2, 15.2, 7.4, 4.6, 16.4], [L(8), 3.1, 5.2, 15.5, 7.4, 4.6, 16.4]] },  // Ava's number drops to 0
  { t0: L(8), night: true, close: true, cam: [[L(8), 3.6, 5.0, 19.4, 7.4, 4.4, 16.2], [L(9), 3.9, 5.0, 19.0, 7.4, 4.4, 16.2]] },  // "It's not how many..."
  { t0: L(9), night: true, close: true, cam: [[L(9), 1.8, 5.4, 9.6, 7.4, 4.9, 12], [L(10), 2.2, 5.4, 10.0, 7.4, 4.9, 12]] },      // my number keeps climbing
  { t0: L(10), night: true, close: true, cam: [[L(10), 1.0, 5.6, 10.6, 7.4, 5.0, 12.4], [VO, 2.2, 5.5, 11.2, 7.4, 5.0, 12.4]] },  // someone knocked
];
function myNumber(t) {
  if (t < CHG) return ['0', '#b8bcc8', 1];
  if (t < ONE) return [Math.floor(t * 20) % 2 ? '0' : '?', '#b8bcc8', 1];
  if (t < FIFTY) return ['1', '#ffffff', 1 + .3 * Math.max(0, 1 - (t - ONE) / .15)];
  if (t < FOUR) return ['50', '#ffffff', 1 + .3 * Math.max(0, 1 - (t - FIFTY) / .15)];
  if (t < L(9)) return ['400', '#ffd23f', 1 + .3 * Math.max(0, 1 - (t - FOUR) / .15)];
  const n = 400 + 9599 * smooth(L(9), KNOCK, t); return [fmt(n), '#ff4040', .85 + .05 * Math.sin(t * 30)];
}
function update(t, shot) {
  const night = !!shot.night;
  // day street
  if (t < L(1)) pose(me, { ...OPENERS.franticSquats(t), x: 6.8, z: 5.6, yaw: 90 });
  else if (!night) { const look = t > L(4) + .6;
    pose(me, { ...POSES.stand(t), x: 6.6, z: 6, yaw: 75, face: t > ONE ? (t > FOUR ? 'shock' : 'happy') : t > MINE ? 'sad' : 'smile', head: [0, 0, 0] }); }
  else pose(me, { ...POSES.stand(t), x: 7.4, z: 12, yaw: -90 - (t > KNOCK ? 12 * smooth(KNOCK, KNOCK + .3, t) : 0), head: [t > KNOCK ? 8 : 0, 0, 0], face: t > L(9) ? 'shock' : 'worry', armL: t > L(9) ? [-10, 30, 20] : [2, 6, 8], armR: t > L(9) ? [-10, 30, 20] : [2, 6, 8] });
  const mn = myNumber(t); me.setNum(mn[0], mn[1], mn[2]);
  if (!night) { const turn = t > L(4) ? smooth(L(4) + .2, L(4) + .7, t) : 0;
    pose(ava, { ...POSES.stand(t, 1), x: 6.6, z: 14, yaw: t > L(4) ? lerp(10, 159, turn) : 150, head: [0, 0, 0], face: t > L(4) ? 'stare' : talk(t, AVAS, MINE, 'smile', 'happy') });
    ava.setNum('300', '#ffd23f'); }
  else { const ct = 300 * (1 - smooth(DROP + .3, DROP + 1.1, t));
    pose(ava, { ...POSES.stand(t, 1), x: 7.4, z: 16.4, yaw: t < L(8) ? -90 : -60, face: t < DROP + .5 ? 'worry' : t > L(8) ? talk(t, L(8), L(10), 'scared', 'worry') : 'scared' });
    ava.setNum(fmt(ct), ct < 1 ? '#b8bcc8' : '#ffd23f'); }
  line.forEach((k, i) => { pose(k, { ...POSES.stand(t, i), x: 6.4 + (i % 2) * .6, z: 18.4 + i * 4.3, yaw: -90 + (i % 3 - 1) * 15, face: ['happy', 'smile', 'grin', 'worry', 'smile'][i] }); k.root.visible = !night;
    k.num.position.y = 6.6 + (t > L(1) && t < L(1) + 1.4 ? .25 * Math.abs(Math.sin((t - L(1)) * 7 + i)) : 0);
    const base = [12, 7, 41, 3, 88][i]; k.setNum(String(base + (t > L(1) + 1.6 ? Math.floor((t * 3 + i * 1.7) % 4) : 0))); });
  stopKids.forEach((k, i) => { pose(k, { ...POSES.stand(t, i + 2), x: 7, z: .4 - i * 4.4, yaw: 100, face: i ? 'sideeye' : 'grin' }); k.root.visible = !night; });
  pose(mayor, { ...POSES.stand(t), x: -4.5, y: .6, z: -19, yaw: 90, face: 'happy', armR: [150 + 15 * Math.sin(t * 9), 10, 20] }); mayor.root.visible = !night;
  fans.forEach((k, i) => { pose(k, { ...POSES.cheer(t, i * 2), x: -1.6, z: -19 + (i ? 4.4 : -4.4), yaw: i ? 230 : 310 }); k.root.visible = !night; });
  // strangers: only at night, smiling, heads tilt slowly
  STR.forEach(([k, x, z], i) => { pose(k, { ...POSES.stand(t * .3, i), x, z, yaw: 90 + (i % 3 - 1) * 8, face: i % 2 ? 'creep' : 'stare', head: [0, 0, t > SMILE ? 14 * Math.sin(i) * smooth(SMILE, SMILE + .6, t) : 0] }); k.root.visible = night; });
  flash(t > KNOCK && t < KNOCK + .1 ? .3 : t > FOUR + 2.9 && false ? .2 : 0);
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  sky.visible = !!shot.night;
  if (!shot.night) setLook({ ...DAY_LOOK, sky: '#8fd0ff', sun: 1.6, hemi: .8, sunColor: '#ffe4c0', ground: '#7cc95a', at: [0, 0, 0], shadow: [-30, 30, 30, -40] });
  else setLook({ sky: '#10143a', sun: .3, hemi: .55, sunColor: '#9fb4ff', ground: '#2a3a4a', at: [0, 0, 10], shadow: [-30, 30, 30, -40] });
  lamps.forEach((l) => { l.l.intensity = shot.night ? 26 : 0; });
  winMeshes.forEach((m) => { m.material = shot.night ? winNight : winDay; });
  scene.fog = new THREE.Fog(shot.night ? '#1a1f4a' : '#cfe8ff', 50, 170);
  update(t, shot);
  const c = camFrom(shot.cam, t); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  if (t > KNOCK && t < KNOCK + .6) { const a = 1 - (t - KNOCK) / .6; sh = [.08 * a * Math.sin(t * 70), .06 * a * Math.sin(t * 53), 0, 1]; }
  camera.userData.close = !!shot.close;
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.6 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  sky.position.copy(camera.position);
  stage.render(); caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
