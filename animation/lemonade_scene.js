// ##### EPISODE (Dec 21 2026): My Best Friend Sold Her Memory Of Me, ~37 s, lake hill; uses the decor kit #####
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
// ##################################################################################################
// #  EPISODE (Dec 21 2026): "My Best Friend Sold Her Memory Of Me" ~37 s, a scruffy boy narrates.   #
// #  SUMMER LAKE HILL (decor kit): a lemonade stand with walls of glowing memory jars, sunflowers,   #
// #  string lights, picnic blankets, a dock, sailboats, a treehouse; plus a giant jar for memories.  #
// ##################################################################################################
const TS = THEMES.summer, BULB = ['#ff3b3b', '#ffd23f', '#3bb0ff', '#ff6bd6', '#3bff6a', '#ffffff'];
const SKYD = paint(16, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#3f8fe8'); g.addColorStop(.55, '#8fd0ff'); g.addColorStop(.75, '#e8f6ff'); g.addColorStop(1, '#ffffff'); c.fillStyle = g; c.fillRect(0, 0, 16, 256); });
function skyDome(parent) { const s = add(parent, new THREE.SphereGeometry(230, 24, 16), new THREE.MeshBasicMaterial({ map: SKYD, side: THREE.BackSide, fog: false }), 0, -30, 0); s.castShadow = false; s.receiveShadow = false;
  const r = rng(8); for (let i = 0; i < 9; i++) { const g = group(parent, -150 + i * 38, 40 + r() * 20, -180 + r() * 30); for (let j = 0; j < 4; j++) add(g, ball(6 + r() * 4, { shade: 0 }), glowing('#ffffff', 1), j * 7 - 10, r() * 3, 0).castShadow = false; } }
const stripeTex = (a, b, n = 8) => paint(64, 16, (c) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(i * 64 / n, 0, 64 / n, 16); } });
const labelTex = (txt, bg, fg, w = 256, h = 64, size = 44, font = 'sans-serif') => paint(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = `900 ${size}px ${font}`; c.textAlign = 'center'; c.fillText(txt, w / 2, h * .7); });
const GRASS = paint(64, 64, (c) => { c.fillStyle = '#6cc04a'; c.fillRect(0, 0, 64, 64); const r = rng(3); for (let i = 0; i < 200; i++) { c.fillStyle = r() < .5 ? '#5cb03c' : '#82d062'; c.fillRect(r() * 64, r() * 64, 1.5, 3); } }); GRASS.wrapS = GRASS.wrapT = THREE.RepeatWrapping; GRASS.repeat.set(40, 40);
const PLANKS = paint(64, 64, (c) => { c.fillStyle = '#b07a4a'; c.fillRect(0, 0, 64, 64); for (let y = 0; y < 64; y += 8) { c.fillStyle = y % 16 ? '#a06a3c' : '#bb8655'; c.fillRect(0, y, 64, 7); c.fillStyle = '#6a4224'; c.fillRect(0, y + 7, 64, 1); } }); PLANKS.wrapS = PLANKS.wrapT = THREE.RepeatWrapping; PLANKS.repeat.set(2, 6);
const JARC = ['#ffd23f', '#ff6fa5', '#7ad7f0', '#9dff7a', '#c8a0ff', '#ffb070'];
const glassM = new THREE.MeshStandardMaterial({ color: '#e8f6ff', transparent: true, opacity: .28, roughness: .05, metalness: .1, depthWrite: false });
function jar(parent, x, y, z, s, c, label) { const g = group(parent, x, y, z); g.scale.setScalar(s); const m = add(g, tube(.5, 1.2, { seg: 14 }), glassM, 0, .6, 0); m.castShadow = false;
  add(g, ball(.36, { shade: 0 }), glowing(c, 1.6), 0, .55, 0).castShadow = false; add(g, tube(.52, .22, { seg: 14 }), '#c8a050', 0, 1.3, 0);
  if (label) add(g, new THREE.PlaneGeometry(.7, .35), new THREE.MeshBasicMaterial({ map: label }), 0, .55, .52).castShadow = false; return g; }
function sunflower(parent, x, z, h) { const g = group(parent, x, 0, z); add(g, tube(.07, h), '#3a8a2a', 0, h / 2, 0); add(g, block(.6, .05, .3, { r: .04 }), '#3a8a2a', .3, h * .5, 0, 0, 0, 20);
  const head = group(g, 0, h, .1); head.rotation.x = -.3; for (let i = 0; i < 12; i++) add(head, block(.22, .5, .06, { r: .08 }), '#ffd23f', Math.cos(i / 12 * TAU) * .45, Math.sin(i / 12 * TAU) * .45, 0, 0, 0, i * 30 - 90); add(head, tube(.32, .1), '#6a3a1a', 0, 0, .04, 90, 0, 0); return g; }
function boat(parent, x, z, c) { const g = group(parent, x, 0, z); add(g, block(3.2, .8, 1.2, { r: .3 }), c, 0, .3, 0); add(g, tube(.06, 4.4), '#ffffff', .2, 2.8, 0);
  const sail = new THREE.BufferGeometry(); sail.setAttribute('position', new THREE.BufferAttribute(new Float32Array([.3, .9, 0, .3, 4.8, 0, 2.0, .9, 0]), 3)); sail.computeVertexNormals();
  add(g, sail, new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: .8 })); return g; }
function tree(parent, x, z, s = 1) { const g = group(parent, x, 0, z); g.scale.setScalar(s); add(g, tube(.6, 6, { top: .45 }), '#6b4228', 0, 3, 0); for (const [a, b, c, r] of [[0, 7.4, 0, 3], [-1.8, 6.6, .6, 2.2], [1.9, 6.8, -.4, 2.3], [.4, 8.8, -.5, 2.1]]) add(g, ball(r), plastic('#3f9a3a', { rough: .9 }), a, b, c); return g; }

// ---------------- THE HILL (x = 0): the stand, the jars, sunflowers, lights, picnic, dock, lake, sailboats, treehouse
const HILL = group(scene, 0, 0, 0); skyDome(HILL);
add(HILL, block(400, .4, 300, { r: .02, shade: 0 }), plastic('#ffffff', { map: GRASS }), 0, -.2, 40).castShadow = false;
const lakeT = paint(64, 64, (c) => { c.fillStyle = '#3aa0e0'; c.fillRect(0, 0, 64, 64); c.strokeStyle = '#ffffff66'; c.lineWidth = 2; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo((i * 23) % 64, (i * 17) % 64); c.lineTo((i * 23) % 64 + 14, (i * 17) % 64); c.stroke(); } }); lakeT.wrapS = lakeT.wrapT = THREE.RepeatWrapping; lakeT.repeat.set(40, 20);
add(HILL, new THREE.PlaneGeometry(400, 200), new THREE.MeshStandardMaterial({ map: lakeT, roughness: .2, metalness: .1 }), 0, .03, -128, -90, 0, 0).castShadow = false;
add(HILL, block(400, .1, 3, { r: .05, shade: 0 }), '#f0d49a', 0, .02, -28).castShadow = false;
for (const [x, z, h] of [[-60, -110, 14], [-20, -130, 20], [30, -120, 16], [80, -115, 22]]) add(HILL, ball(h), plastic('#4a8a5a', { rough: 1 }), x, -h * .45, z).scale.set(2.2, 1, 1);
const DOCK = group(HILL, 9, 0, -28); add(DOCK, block(3.2, .3, 16, { r: .05 }), plastic('#ffffff', { map: PLANKS }), 0, .7, -8); for (let z = 0; z >= -16; z -= 4) for (const s of [-1.5, 1.5]) add(DOCK, tube(.2, 2), '#6a4a2e', s, .1, z);
D_bulbs(DOCK, [[-1.6, 2.6, 0], [-1.6, 2.6, -16]], 18, BULB, 1.6); for (let z = 0; z >= -16; z -= 4) add(DOCK, tube(.08, 2), '#ffffff', -1.6, 1.7, z);
const boats = [boat(HILL, -14, -48, '#e0262b'), boat(HILL, 22, -64, '#2f7be0'), boat(HILL, -34, -80, '#ffd23f'), boat(HILL, 46, -90, '#3fb65a')];
// the lemonade stand: striped counter, awning, sign, and WALLS of glowing jars
const ST = group(HILL, 0, 0, -4);
add(ST, block(7.4, 2.4, 1.4, { r: .1 }), plastic('#ffffff', { map: stripeTex('#ffd23f', '#ffffff', 12) }), 0, 1.2, 1.2); add(ST, block(7.8, .2, 1.8, { r: .06 }), '#ffffff', 0, 2.5, 1.2);
add(ST, block(8.2, 7.6, .4, { r: .05 }), '#f8ecd8', 0, 3.8, -2.8); for (const s of [-1, 1]) add(ST, block(.4, 7.6, 4.4, { r: .05 }), '#f8ecd8', s * 3.9, 3.8, -.6);
for (const s of [-1, 1]) for (const q of [-2.6, 2.0]) add(ST, tube(.16, 8.2), '#ffffff', s * 4.0, 4.1, q);
add(ST, block(9.2, .3, 6.0, { r: .1 }), plastic('#ffffff', { map: stripeTex('#ff6fa5', '#ffffff', 12) }), 0, 8.3, -.4, -10);
for (let i = 0; i < 9; i++) add(ST, once('pen', () => shaded(new THREE.ConeGeometry(.55, .7, 3), .05)), i % 2 ? '#ff6fa5' : '#ffffff', -4.1 + i * 1.02, 7.7, 2.6, 180, 0, 0);
add(ST, block(5.4, 1.5, .2, { r: .08 }), new THREE.MeshBasicMaterial({ map: labelTex('LEMONADE', '#ffd23f', '#e0262b', 256, 72, 46) }), 0, 9.6, 2.2, -10, 0, 0);
D_bulbs(ST, [[-4.4, 7.9, 2.7], [4.4, 7.9, 2.7]], 18, BULB, 1.8); D_bulbs(ST, [[-4.4, 8.6, -2.8], [-4.4, 7.9, 2.7]], 9, BULB, 1.8); D_bulbs(ST, [[4.4, 8.6, -2.8], [4.4, 7.9, 2.7]], 9, BULB, 1.8);
const POSYL = labelTex('POSY', '#fbf6e8', '#c8102e', 128, 64, 34, 'cursive');
{ const r = rng(14); for (let row = 0; row < 4; row++) { add(ST, block(7.4, .14, .8, { r: .03 }), '#8a5a35', 0, 2.8 + row * 1.25, -2.3);
    for (let i = 0; i < 9; i++) jar(ST, -3.4 + i * .85, 2.88 + row * 1.25, -2.25, .8, JARC[Math.floor(r() * 6)], row === 1 && i > 5 ? POSYL : null); }
  for (const s of [-1, 1]) for (let row = 0; row < 4; row++) { add(ST, block(.8, .14, 3.6, { r: .03 }), '#8a5a35', s * 3.45, 2.8 + row * 1.25, -.6); for (let i = 0; i < 4; i++) jar(ST, s * 3.45, 2.88 + row * 1.25, -2.0 + i * .9, .8, JARC[Math.floor(r() * 6)]); } }
for (let i = 0; i < 7; i++) add(ST, ball(.32), plastic('#ffe23f', { rough: .4 }), 1.4 + (i % 4) * .5, 2.9 + Math.floor(i / 4) * .4, 1.3).scale.set(1.2, 1, 1);
add(ST, tube(.45, 1.1, { top: .38 }), glassM, -3.2, 3.15, 1.2); add(ST, tube(.4, .8), glowing('#ffe27a', .9), -3.2, 3.0, 1.2);
const BOOK = group(ST, -1.9, 2.62, 1.1); const bookL = add(BOOK, block(1.0, .12, 1.3, { r: .03 }), '#7a2a3a', -.5, 0, 0), bookR = group(BOOK, 0, 0, 0); add(bookR, block(1.0, .12, 1.3, { r: .03 }), '#7a2a3a', .5, 0, 0); add(BOOK, block(1.8, .14, 1.2, { r: .02 }), '#fbf6e8', 0, .08, 0);
const lemonL = new THREE.PointLight('#ffd890', 18, 14, 1.4); lemonL.position.set(0, 5, 1); ST.add(lemonL);
// eleven jars, one by one, each with MILO in his handwriting
const MILOL = labelTex('Milo', '#fbf6e8', '#2a2a6a', 128, 64, 34, 'cursive'); const eleven = []; for (let i = 0; i < 11; i++) eleven.push(jar(ST, -3.2 + (i % 6) * 1.25 + (i > 5 ? .6 : 0), 2.6, .9 + (i > 5 ? .55 : 0), .9, '#ffd23f', MILOL));
// sunflowers, picnic blankets, string-light poles, fence with bunting, grill, treehouse
{ const r = rng(21); for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1; sunflower(HILL, s * (6.5 + r() * 3.5), s > 0 ? 5 + r() * 4 : -6 + r() * 4 - (i % 3) * 2.2, 2.6 + r() * 1.6); } for (let i = 0; i < 12; i++) sunflower(HILL, -10 + i * 1.8, 16 + r() * 1.5, 2.8 + r() * 1.2); }
for (const [x, z, a, b] of [[17, -15, '#e0262b', '#ffffff'], [-6, -18, '#3bb0ff', '#ffffff'], [20, -20, '#ffd23f', '#ff6fa5']]) { add(HILL, block(4, .06, 4, { r: .02, shade: 0 }), plastic('#ffffff', { map: paint(32, 32, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? a : b; c.fillRect(i * 8, j * 8, 8, 8); } }) }), x, .04, z).castShadow = false;
  add(HILL, block(1.2, .8, .8, { r: .1 }), '#b07a4a', x + 1, .4, z - 1); }
for (const [x, z] of [[-11, 4], [11, 4], [-11, 14], [11, 14]]) { add(HILL, tube(.14, 7), '#ffffff', x, 3.5, z); add(HILL, ball(.4, { shade: 0 }), glowing('#fff0c8', 1.4), x, 7.2, z); }
D_bulbs(HILL, [[-11, 6.8, 4], [0, 5.6, 9], [11, 6.8, 14]], 30, BULB, 1.8); D_bulbs(HILL, [[11, 6.8, 4], [0, 5.6, 9], [-11, 6.8, 14]], 30, BULB, 1.8);
D_bulbs(HILL, [[-11, 6.8, 4], [-4, 7.6, -2], [-4, 7.9, -2.2]], 12, BULB, 1.8); D_bulbs(HILL, [[11, 6.8, 4], [4, 7.6, -2]], 12, BULB, 1.8);
for (let x = -30; x <= 30; x += 2.5) { if (Math.abs(x) < 6) continue; add(HILL, block(.25, 1.6, .25, { r: .05 }), '#ffffff', x, .8, 20); } add(HILL, block(60, .2, .2, { r: .05 }), '#ffffff', -18 - 0, 1.4, 20).scale.x = .4; add(HILL, block(24, .2, .2, { r: .05 }), '#ffffff', 18, 1.4, 20);
const GRILL = group(HILL, 13, 0, 6); add(GRILL, tube(1.0, .9, { top: 1.1 }), '#2b2b35', 0, 2.2, 0); for (const a of [0, 2.1, 4.2]) add(GRILL, tube(.06, 2), '#2b2b35', Math.cos(a) * .7, 1.0, Math.sin(a) * .7); add(GRILL, block(.5, .25, .9, { r: .1 }), '#ff4f8b', -.3, 2.75, 0); add(GRILL, block(.5, .25, .9, { r: .1 }), '#ffb070', .4, 2.75, .1);
add(GRILL, block(1.6, .06, 1.6, { r: .02, shade: 0 }), new THREE.MeshBasicMaterial({ map: labelTex('NEW!', '#e0262b', '#ffffff', 128, 64, 40) }), 0, 1.6, 1.05, 90, 0, 0);
const smoke = []; for (let i = 0; i < 5; i++) smoke.push(add(GRILL, ball(.35), plastic('#d8d8e0', { rough: 1 }), 0, 3, 0));
const TH = group(HILL, -16, 0, -12); tree(TH, 0, 0, 1.5); add(TH, block(5.4, .3, 5.0, { r: .05 }), '#8a5a35', 0, 7.0, 2.2); add(TH, block(4.6, 3.2, 4.0, { r: .1 }), '#e8b47a', 0, 8.8, 2.4);
add(TH, once('throof', () => shaded(new THREE.ConeGeometry(3.8, 2.4, 4), .1)), '#c8102e', 0, 11.6, 2.4, 0, 45, 0); add(TH, block(1.4, 1.2, .1, { r: .04 }), '#3a5a8a', 0, 9.0, 4.45);
for (const s of [-.5, .5]) add(TH, tube(.06, 7), '#c8a060', 2.0 + s, 3.5, 4.6); for (let y = .8; y < 7; y += .9) add(TH, block(1.1, .1, .14, { r: .03 }), '#8a5a35', 2.0, y, 4.6);
D_bulbs(TH, [[-2.7, 7.1, 4.7], [2.7, 7.1, 4.7]], 10, BULB, 1.8); D_bulbs(TH, [[-2.3, 10.4, 4.45], [2.3, 10.4, 4.45]], 8, BULB, 1.8);
tree(HILL, 18, -8, 1.2); tree(HILL, 24, 2, 1.0); tree(HILL, -22, 6, 1.1); tree(HILL, -28, -4, 1.3);
{ const g = group(HILL, 16, 0, 14); DPROP.balloons(g, rng(5), TS); } { const g = group(HILL, -15, 0, 12); DPROP.umbrella(g, rng(6), TS); }
const BIKE = group(HILL); for (const z of [-.95, .95]) add(BIKE, new THREE.TorusGeometry(.62, .1, 8, 24), '#222228', 0, .62, z, 0, 90, 0); add(BIKE, block(.12, .12, 2.0, { r: .04 }), '#e0262b', 0, 1.2, 0, -12, 0, 0);
add(BIKE, block(.12, 1.1, .12, { r: .04 }), '#e0262b', 0, 1.3, -.7); add(BIKE, block(.5, .14, .7, { r: .05 }), '#2b2b35', 0, 1.9, -.7); add(BIKE, block(1.3, .1, .1, { r: .04 }), '#c0c0c8', 0, 2.1, .85); add(BIKE, block(.12, .9, .12, { r: .04 }), '#e0262b', 0, 1.6, .85);
const TUES = jar(HILL, 0, 0, 0, .9, '#a7d8ff');
const skates = group(HILL); for (const s of [-.45, .45]) { add(skates, block(.6, .5, 1.1, { r: .12 }), '#ff6fa5', s, .45, 0); for (const z of [-.35, .35]) add(skates, tube(.14, .2), '#ffd23f', s, .14, z, 0, 0, 90); }

// ---------------- THE GIANT JAR (x = 1200): memories play inside a glass jar on the counter
const JR = group(scene, 1200, 0, 0); { const bg = paint(64, 128, (c) => { const g = c.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#ffe8a8'); g.addColorStop(1, '#ffb870'); c.fillStyle = g; c.fillRect(0, 0, 64, 128); });
  add(JR, new THREE.PlaneGeometry(160, 120), new THREE.MeshBasicMaterial({ map: bg }), 0, 30, -40).castShadow = false; const r = rng(30); for (let i = 0; i < 60; i++) add(JR, ball(.8 + r() * 1.2, { shade: 0 }), glowing(BULB[i % 6], 1.1), -40 + r() * 80, r() * 40, -36).castShadow = false;
  add(JR, block(60, 1, 30, { r: .1 }), '#8a5a35', 0, -.5, 0); }
add(JR, tube(8, .3, { seg: 40 }), '#c8a050', 0, .15, 0);
const bigGlass = add(JR, new THREE.CylinderGeometry(8, 8, 16, 40, 1, true), new THREE.MeshStandardMaterial({ color: '#e8f6ff', transparent: true, opacity: .07, roughness: .05, side: THREE.DoubleSide, depthWrite: false }), 0, 8, 0); bigGlass.castShadow = false;
for (const y of [.4, 15.6]) add(JR, new THREE.TorusGeometry(8, .2, 8, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .5 }), 0, y, 0, 90, 0, 0);
add(JR, tube(8.3, 1.2, { seg: 40 }), '#c8a050', 0, 16.4, 0); add(JR, new THREE.PlaneGeometry(3, 1.4), new THREE.MeshBasicMaterial({ map: POSYL, transparent: true, opacity: .9 }), 0, 1.3, 8.02).castShadow = false;
const jarL = new THREE.PointLight('#fff0c0', 30, 24, 1.3); jarL.position.set(0, 10, 4); JR.add(jarL);
add(JR, new THREE.CircleGeometry(7.8, 40), plastic('#7cc95a', { rough: 1 }), 0, .32, 0, -90, 0, 0).castShadow = false;
const M1 = group(JR), M2 = group(JR), M3 = group(JR);
{ for (const s of [-3.4, 3.4]) add(M1, block(.3, 7, .3, { r: .05 }), '#e0262b', s, 3.8, -2); add(M1, block(7.2, .3, .3, { r: .05 }), '#e0262b', 0, 7.3, -2); }
const swings = [-1.5, 1.5].map((x) => { const g = group(M1, x, 7.2, -2); add(g, tube(.03, 4.6), '#ffffff', -.6, -2.3, 0); add(g, tube(.03, 4.6), '#ffffff', .6, -2.3, 0); add(g, block(1.4, .14, .7, { r: .04 }), '#8a5a35', 0, -4.6, 0); return g; });
{ tree(M2, -1.6, -3.4, .8); add(M2, block(4.2, .3, 3.6, { r: .05 }), '#8a5a35', -1.2, 5.0, -1.8); add(M2, block(3.6, 2.4, 3.0, { r: .1 }), '#e8b47a', -1.2, 6.4, -2.0); add(M2, once('throof2', () => shaded(new THREE.ConeGeometry(3.0, 1.8, 4), .1)), '#c8102e', -1.2, 8.5, -2.0, 0, 45, 0); D_bulbs(M2, [[-3.3, 5.1, -.1], [.9, 5.1, -.1]], 8, BULB, 1.8); }
const milk = []; for (let i = 0; i < 16; i++) milk.push(add(M3, ball(.18 + (i % 3) * .06), plastic('#ffffff', { rough: .3 }), 0, 0, 0));

// ---------------- cast
const milo = person(HILL, 511, { shirt: '#3fb65a', pants: '#5a4632', hair: ['spiky', '#6b3a1f'], hat: undefined, glasses: undefined, pack: false, hoodie: true, face: { brow: '#3a2214', freckles: true }, print: ['camo', '#3fb65a', '#2f6a2a', 11] });
add(milo.head, block(.5, .14, .06, { r: .03 }), '#f2d0a0', .5, .3, .8, 0, 0, 30);   // a scruffy plaster on his cheek
const posy = person(HILL, 512, { shirt: '#ffd23f', skirt: '#ff6fa5', hair: ['buns', '#1e1410'], hat: undefined, glasses: undefined, pack: false, hoodie: false, skin: '#a8714a', shoes: '#a8714a', face: { brow: '#1e1410', blush: true }, print: ['dots', '#ffd23f', '#ffffff', 3] });
const lady = person(HILL, 513, { shirt: '#8a5ab0', skirt: '#4a3a6a', hair: ['buns', '#d8d8de'], hat: undefined, glasses: '#2b2b2b', skin: '#f5c79f', pack: false, hoodie: false, face: { brow: '#d8d8de' }, print: ['hearts', '#8a5ab0', '#ffd23f', 4] }, 1.05);
add(lady.trunk, block(1.8, 2.2, .1, { r: .05 }), '#fbf6e8', 0, .9, .62); add(lady.head, tube(1.6, .1), '#e8c88a', 0, 1.0, 0); add(lady.head, tube(.85, .7, { top: .75 }), '#e8c88a', 0, 1.3, 0); add(lady.head, tube(.87, .16), '#ff6fa5', 0, 1.1, 0);
const baker = person(HILL, 514, { shirt: '#f2f2f2', pants: '#2b2b35', hat: undefined, hair: ['short', '#3a2214'], glasses: undefined, pack: false, hoodie: false, print: ['none'] }); add(baker.head, tube(.75, 1.2, { top: .9 }), '#ffffff', 0, 1.5, 0); add(baker.trunk, block(1.6, 2.0, .1, { r: .05 }), '#ffffff', 0, .8, .62);
const dad = person(HILL, 515, { shirt: '#2f6fb0', pants: '#5a4632', hat: ['cap', '#e0262b', '#ffffff'], glasses: undefined, pack: false, hoodie: false, print: ['plaid', '#2f6fb0', '#1e3a6a', 2] }, 1.08);
const cop = person(JR, 516, { shirt: '#1e3a6a', pants: '#1e3a6a', hat: ['cap', '#1e3a6a', '#ffd23f'], glasses: undefined, pack: false, hoodie: false, print: ['stripes', '#1e3a6a', '#24467e', 1] });
const extras = [517, 518, 519, 520, 521].map((sd) => person(HILL, sd));
const ALL = [milo, posy, lady, baker, dad, cop, ...extras];
// big pop-up word over a character's head (from the "My name is" episode, Dec 21 2026)
const tagTex = {};
function tag(k, txt, col) { const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = txt; Object.assign(el.style, { fontSize: '150px', fontWeight: 900, fill: col, stroke: '#111', strokeWidth: '22px', paintOrder: 'stroke', strokeLinejoin: 'round', fontFamily: 'sans-serif' }); el.setAttribute('text-anchor', 'middle'); svg.append(el); el.style.display = 'none';
  return (a) => { el.style.display = a > 0 && a < .65 ? '' : 'none'; const s = a < .2 ? lerp(.3, 1.2, a / .2) : a < .32 ? lerp(1.2, 1, (a - .2) / .12) : 1; el.setAttribute('transform', `translate(540 520) scale(${s.toFixed(3)}) rotate(-4)`); }; }
const sepia = overlay('#ffb060');
const tTue = tag(milo, 'TUESDAY', '#7ad7f0'), tBike = tag(milo, 'BIKE!', '#ffd23f'), tWho = tag(posy, 'WHO?', '#ff6fa5'), tMilk = tag(posy, 'MILK!', '#ffffff'), tShoes = tag(posy, 'NO SHOES', '#ffb03a'), tEleven = tag(lady, '11', '#ffd23f');
const caps = refCaptions(WORDS, { y: 1400 });
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const HUSS = LE(0), BAKER = LS(1), SKATES = WT('skates') - .2, DAD = LS(2), TUESDAY = LS(3), BIKET = WT('bike') - .1, RIDE = LS(4), HI = LS(5), SIX = LS(6), THREE_ = WT('treehouse') - .1, MILK = WT('time') - .1, SOLD = WT('sold') - .2,
  MAD = LS(7), BOOKT = LS(8), YOU = LS(9), RAN = WT('ran') - .2, BEG = LS(10), QUIET = LS(11), JARS0 = WT('eleven') - .1, HONEY = LS(12);
const SHOTS = [
  { t0: 0, set: 'HL', opener: true, cam: [[0, 0, 6.4, 16, 0, 4.6, -3], [HUSS, 0, 6.2, 15, 0, 4.6, -3]] },                          // windmill hops in front of the jar stand
  { t0: HUSS, set: 'HL', cam: [[HUSS, 26, 14, 30, 0, 3, -8], [BAKER, 22, 12, 26, 0, 3, -8]] },                                     // huss: the whole hill, lake, dock, boats, treehouse
  { t0: BAKER, set: 'HL', cam: [[BAKER, 1.6, 5.8, -5.0, .8, 3.6, 1.6], [SKATES, 1.5, 5.6, -4.8, .8, 3.6, 1.6]] },                     // over the lady's shoulder: the baker pays
  { t0: SKATES, set: 'HL', cam: [[SKATES, 2, 4.4, 15, 3, 2.6, 5], [DAD, 9, 4.4, 16, 10, 2.6, 6.5]] },                                       // he skates off
  { t0: DAD, set: 'HL', cam: [[DAD, 16.5, 4.8, 0, 13, 3.2, 7.4], [TUESDAY, 16.2, 4.8, .6, 13, 3.2, 7.4]] },                                  // dad hugs a grill
  { t0: TUESDAY, set: 'HL', cam: [[TUESDAY, 1.6, 5.8, -5.0, .8, 3.6, 1.6], [BIKET, 1.5, 5.6, -4.8, .8, 3.6, 1.6]] },                   // Milo hands over a Tuesday jar
  { t0: BIKET, set: 'HL', cam: [[BIKET, 5.6, 4.6, 10, 1.6, 3, 1.8], [RIDE, 5.0, 4.4, 9.4, 1.6, 3, 1.8]] },                          // a bike!
  { t0: RIDE, set: 'HL', cam: [[RIDE, 13, 4.6, -13, 6, 2.6, 0], [HI, 14, 4.6, -15, 11, 2.6, -8]] },                                      // he rides down the hill to Posy
  { t0: HI, set: 'HL', close: true, cam: [[HI, 12.5, 4.6, -6.6, 15.4, 3.8, -13.4], [SIX, 12.7, 4.6, -7.0, 15.4, 3.8, -13.4]] },            // Hi! Do I know you?
  { t0: SIX, set: 'JR', mem: 1, close: true, cam: [[SIX, 0, 6.4, 11, 0, 4.4, -1], [THREE_, 0, 6.2, 10, 0, 4.4, -1]] },                                    // memory: six years
  { t0: THREE_, set: 'JR', mem: 2, close: true, cam: [[THREE_, 1.5, 7.6, 9, -1.1, 6.4, -1], [MILK, 1, 7.4, 8.4, -1.1, 6.4, -1]] },                              // memory: the treehouse
  { t0: MILK, set: 'JR', mem: 3, close: true, cam: [[MILK, -1, 5.6, 10, 0, 4, 0], [SOLD, -.8, 5.4, 9.2, 0, 4, 0]] },                            // memory: milk onto a policeman
  { t0: SOLD, set: 'HL', cam: [[SOLD, 2.2, 5.6, 4.8, 2.2, 5.0, -6], [MAD, 2.2, 5.4, 4.0, 2.2, 5.0, -6]] },                          // her jars, on the shelf, for sale
  { t0: MAD, set: 'HL', cam: [[MAD, 1.6, 5.8, -5.0, .8, 3.6, 1.4], [BOOKT, 1.5, 5.6, -4.8, .8, 3.6, 1.4]] },                          // Milo yells at the stand
  { t0: BOOKT, set: 'HL', close: true, cam: [[BOOKT, .2, 6.4, -1.2, -1.9, 2.7, -2.9], [YOU, .1, 6.2, -1.3, -1.9, 2.7, -2.9]] },      // she checks her book
  { t0: YOU, set: 'HL', flash: true, cam: [[YOU, 16, 4, -30, 13, 1, -38], [RAN, 15.6, 4, -31, 13, 1, -38]] },                       // flashback: he fell in the lake
  { t0: RAN, set: 'HL', flash: true, cam: [[RAN, -2, 4.6, -30, 4, 2.6, -8], [BEG, -1, 4.6, -31, 7, 2.6, -16]] },                         // Posy runs barefoot
  { t0: BEG, set: 'HL', cam: [[BEG, 1.6, 5.8, -5.0, .8, 3.2, 1.4], [QUIET, 1.5, 5.6, -4.8, .8, 3.2, 1.4]] },                          // he begs
  { t0: QUIET, set: 'HL', cam: [[QUIET, 0, 7.4, 9.6, 0, 2.6, 1.2], [JARS0, 0, 7.2, 9.0, 0, 2.6, 1.2], [HONEY, 0, 6.4, 7.6, 0, 2.6, 1.2]] },   // eleven jars, one by one
  { t0: HONEY, set: 'HL', close: true, cam: [[HONEY, 3.2, 5.4, -1.0, -2.2, 5.0, -5.4], [VO, 2.8, 5.3, -1.6, -2.2, 5.0, -5.4]] },             // "Honey, you say that every time."
];
const SETX = { HL: 0, JR: 1200 }, SETS = { HL: HILL, JR };
const P = (k, set, x, z, yaw, o = {}) => { if (k.root.parent !== set) set.add(k.root); k.root.visible = true; pose(k, { ...POSES.stand(0), ...o, x, z, yaw }); };
const put = (obj, set, x, y, z, ry = 0) => { if (obj.parent !== set) set.add(obj); obj.visible = true; obj.position.set(x, y, z); obj.rotation.set(0, ry * D, 0); };
function update(t, shot) {
  ALL.forEach((k) => { k.root.visible = false; k.noCollide = false; k.root.scale.setScalar(k === lady ? 1.05 : k === dad ? 1.08 : 1); });
  BIKE.visible = false; TUES.visible = false; skates.visible = false; eleven.forEach((j) => j.visible = false); smoke.forEach((s) => s.visible = false);
  const st = (ph) => POSES.stand(t, ph), counter = (k, ph, o = {}) => P(k, HILL, .8, .6, 180, { ...st(ph), ...o });
  // the lady works the stand in every stand shot
  P(lady, HILL, -2.2, -5.4, 20, { ...st(1), face: t > QUIET ? 'cry' : t > YOU && t < BEG ? 'sideeye' : 'smile', armL: t > BOOKT && t < YOU + 1 ? [60, -10, 50] : [10, 6, 10], armR: t > BOOKT && t < YOU + 1 ? [60, -10, 50] : [10, 6, 10], head: [t > BOOKT && t < YOU ? 25 : 0, 0, 0] });
  bookR.rotation.z = -Math.PI * (1 - smooth(BOOKT, BOOKT + .5, t)) * 0 + (t < BOOKT ? Math.PI * .98 : 0);
  if (shot.set === 'HL' && !shot.flash) {
    if (t < HUSS) { const k = (1 - Math.cos(t * 3.6 * TAU)) / 2; P(milo, HILL, 0, 3, 0, { ...st(2), y: 1.1 * Math.abs(Math.sin(t * 3.6 * Math.PI)), armL: [180 * ((t * 2) % 1), 20, 0], armR: [180 * ((t * 2 + .5) % 1), 20, 0], legL: [30 * k, 6, 40 * k], legR: [30 * (1 - k), 6, 40 * (1 - k)], face: 'yell' });
      P(extras[0], HILL, -7, 6, 30, { ...st(3), face: 'sideeye' }); P(extras[1], HILL, 7, 5, -30, { ...st(4), face: 'shock' }); }
    else if (t < BAKER) { P(milo, HILL, -8, 10, 30, { ...st(2) }); P(posy, HILL, 16, -14.6, -150, { ...POSES.sit(t), y: .1, face: 'happy' }); P(dad, HILL, 13, 8.6, 180, { ...st(3) }); P(extras[2], HILL, 10, -31, 180, { ...POSES.sit(t, 2), y: .9 }); P(extras[3], HILL, -6, -16.4, 0, { ...POSES.sit(t, 3), y: .1 }); P(baker, HILL, .8, .6, 180, { ...st(4) }); posy.noCollide = true; extras[2].noCollide = true; extras[3].noCollide = true; }
    else if (t < DAD) {   // the baker pays with a spelling test and skates off
      if (t < SKATES) { counter(baker, 2, { face: 'happy', armR: [70, -10, 20] }); put(skates, HILL, .8, 2.6, -1.4); }
      else { const k = smooth(SKATES, DAD, t); P(baker, HILL, lerp(1, 12, k), lerp(4, 7, k), 75, { ...st(2), lean: 12, armL: [60, 30, 10], armR: [-30, 30, 10], legL: [20 * Math.sin(t * 8), 0, 10], legR: [-20 * Math.sin(t * 8), 0, 10], face: 'happy', y: .3 }); baker.noCollide = true; }
      P(extras[1], HILL, -6, 4.4, 40, { ...st(5), face: 'smile' });
    } else if (t < TUESDAY) {   // dad hugs a grill
      P(dad, HILL, 13, 8.4, 180, { ...st(3), face: 'happy', lean: 14, armL: [80, -30, 70], armR: [80, -30, 70] }); dad.noCollide = true; smoke.forEach((s) => s.visible = true);
      P(extras[4], HILL, 8.4, 9.6, 120, { ...st(4), face: 'sideeye' });
    } else if (t < RIDE) {   // Milo pays with one boring Tuesday; a bike
      if (t < BIKET) { counter(milo, 1, { face: 'smile', armR: [75, -8, 20] }); put(TUES, HILL, .8, 2.62, -1.6 + .3 * (1 - smooth(TUESDAY, TUESDAY + .4, t))); }
      else { P(milo, HILL, -.6, 2.4, 20, { ...POSES.cheer(t), face: 'happy' }); put(BIKE, HILL, 2.4, 0, 2.2, 90); }
    } else if (t < HI) {   // he rides down the hill
      const k = smooth(RIDE, HI, t), x = lerp(4, 12.0, k), z = lerp(2, -9.4, k); put(BIKE, HILL, x, 0, z, 140); P(milo, HILL, x, z, 140, { ...POSES.sit(t), y: .4, legL: [70 + 30 * Math.sin(t * 10), 2, 70], legR: [70 - 30 * Math.sin(t * 10), 2, 70], armL: [80, -10, 20], armR: [80, -10, 20], lean: 14, face: 'happy' }); milo.noCollide = true;
      P(posy, HILL, 16, -14.6, -150, { ...POSES.sit(t), y: .1, face: 'happy' }); posy.noCollide = true;
    } else if (t < SIX) {   // "Hi! Do I know you?"
      P(posy, HILL, 16.4, -13.8, -30, { ...st(2), face: talk(t, HI, LE(5), 'smile', 'grin'), armR: t < HI + .6 ? [150, 20, 20] : [10, 6, 10] });
      P(milo, HILL, 11.0, -12.4, 100, { ...st(1), face: 'shock' }); put(BIKE, HILL, 9.0, 0, -10.6, 40);
    } else if (t < MAD) {   // her jars on the shelf
      P(milo, HILL, -1.2, 2.2, 180, { ...st(1), face: 'cry' });
    } else if (t < BOOKT) {   // he yells
      counter(milo, 1, { ...POSES.yell(t), face: 'angry' });
    } else if (t < YOU) {   // she checks the book
      counter(milo, 1, { face: 'sideeye' });
    } else if (t < QUIET) {   // he begs
      counter(milo, 1, { face: 'cry', lean: 18, armL: [90, -14, 30], armR: [90, -14, 30] });
    } else {   // eleven jars; "every time"
      counter(milo, 1, { face: t > HONEY + .4 ? 'shock' : 'cry', head: [20, 0, 0] });
      eleven.forEach((j, i) => { const t0 = JARS0 + i * .28; j.visible = t > t0; j.position.y = 2.6 + .6 * (1 - smooth(t0, t0 + .2, t)); });
    }
  }
  if (shot.flash) {   // the Tuesday he forgot: he fell in the lake; she ran with no shoes on
    if (t < RAN) { const s = Math.sin(t * 9); P(milo, HILL, 13.4, -38, 160, { ...POSES.panic(t), y: -2.4 + .3 * s, face: 'scared' }); milo.noCollide = true; P(extras[2], HILL, 9, -32, 180, { ...st(2), face: 'shock' }); }
    else { const k = smooth(RAN, BEG, t); P(posy, HILL, lerp(4, 8, k), lerp(-4, -18, k), 165, { ...POSES.panic(t * 1.6), legL: [50 * Math.sin(t * 14), 0, 40], legR: [-50 * Math.sin(t * 14), 0, 40], lean: 16, face: 'scared' }); posy.noCollide = true; }
  }
  sepia(shot.flash ? .28 : 0);
  tTue(t - WT('tuesday')); tBike(t - BIKET - .1); tWho(t - WT('know')); tMilk(t - WT('milk')); tShoes(t - WT('shoes')); tEleven(t - WT('eleven'));
  if (shot.set === 'JR') {   // the memories inside the giant jar
    M1.visible = shot.mem === 1; M2.visible = shot.mem === 2; M3.visible = shot.mem === 3;
    if (shot.mem === 1) { const a = Math.sin(t * 3); swings.forEach((g, i) => g.rotation.x = (i ? -a : a) * .5);
      [milo, posy].forEach((k, i) => { const g = swings[i], ang = g.rotation.x; P(k, JR, g.position.x, -2 + Math.sin(ang) * 4.6, 0, { ...POSES.sit(t, i), y: 7.2 - Math.cos(ang) * 4.6 - 1.9, face: 'happy', armL: [150, 10, 10], armR: [150, 10, 10] }); k.root.scale.setScalar(.8); k.noCollide = true; }); }
    if (shot.mem === 2) { P(milo, JR, -2.4, -1.4, 10, { ...st(1), face: 'happy', armR: [160, 10, 10] }); P(posy, JR, .2, -1.4, -10, { ...st(2), face: 'happy', armL: [160, -10, 10] }); [milo, posy].forEach((k) => { k.root.position.z = -.1; k.root.position.y = 5.15; k.root.scale.setScalar(.7); k.noCollide = true; }); }
    if (shot.mem === 3) { const k = smooth(MILK, MILK + .5, t); P(posy, JR, -2.6, 0, 50, { ...POSES.cheer(t), face: 'happy' }); P(cop, JR, 2.6, 0, -60, { ...st(2), face: 'shock' }); posy.noCollide = true; cop.noCollide = true;
      milk.forEach((m, i) => { const u = clamp(k * 1.4 - i * .03); m.position.set(lerp(-1.8, 2.2, u) + Math.sin(i) * .3, 4.6 + Math.sin(u * Math.PI) * 1.6 - (u > .95 ? (i % 4) * .4 : 0), Math.cos(i) * .3); m.visible = k > 0; }); }
  }
  boats.forEach((b, i) => { b.position.y = .1 + .15 * Math.sin(t * 1.4 + i); b.rotation.z = .05 * Math.sin(t * 1.1 + i); b.position.x += 0; });
  smoke.forEach((s, i) => { const a = ((t * .6 + i / 5) % 1); s.position.set(.3 * Math.sin(i + t), 3 + a * 4, .2 * Math.cos(i)); s.scale.setScalar(.4 + a * .8); });
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t), ox = SETX[shot.set];
  for (const k in SETS) SETS[k].visible = k === shot.set;
  setLook({ sky: '#8fd0ff', sun: 1.6, hemi: .8, sunColor: '#ffe4c0', ground: '#7cc95a', at: [ox, 0, shot.flash ? -20 : 0], shadow: [-30, 30, 30, -30] }); scene.fog = null;
  update(t, shot);
  const c = camFrom(shot.cam, t); { const K = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let q = 0; q < 3; q++) c[q] = c[q + 3] + (c[q] - c[q + 3]) / K; } const sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  camera.userData.close = !!shot.close || shot.t0 === BAKER || shot.t0 === TUESDAY || shot.t0 === MAD || shot.t0 === BEG || shot.t0 === SOLD; camera.userData.low = true;
  camera.position.set(c[0] + ox + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3] + ox, c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.5 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  stage.render(); caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
