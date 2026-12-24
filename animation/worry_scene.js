// ##### EPISODE (Dec 21 2026): Your Backpack Weighs As Much As Your Worries, ~38 s, spring mountain trail, summit camp, rope bridge; decor kit (D_bulbs) #####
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
  return { spec: { ...s, ...over }, print: over.print || [pick(Object.keys(PRINTS)), shirt, accent, seed], scarf: r() < .55 ? pick(PAL) : null, phones: 'phones' in over ? over.phones : r() < .15 ? pick(PAL) : null };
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
// #  EPISODE (Dec 21 2026): "Your Backpack Weighs As Much As Your Worries" ~38 s, a hiker kid narrates. #
// #  SPRING MOUNTAIN TRAIL (blossom trees, wildflowers, red cabins, signposts, waterfall, snowy peaks), #
// #  the SUMMIT CAMP (tents with flags, string lights; day party and night), and the ROPE BRIDGE gorge. #
// ##################################################################################################
const labelTex = (txt, bg, fg, w = 256, h = 64, size = 44, font = 'sans-serif') => paint(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = `900 ${size}px ${font}`; c.textAlign = 'center'; c.fillText(txt, w / 2, h * .7); });
const FL = ['#ffb3d9', '#fff28a', '#b3e5ff', '#c9b3ff', '#ffffff', '#ff6fa5', '#ffd23f'];
function blossom(parent, x, z, s, seed) { const g = group(parent, x, 0, z); g.scale.setScalar(s); add(g, tube(.38, 3.6, { top: .28 }), '#6b4228', 0, 1.8, 0); const r = rng(seed);
  for (const [dx, dy, dz, rr] of [[0, 4.8, 0, 2.0], [1.2, 4.1, .5, 1.5], [-1.2, 4.2, -.4, 1.5], [.3, 5.9, -.2, 1.3], [-.4, 4.4, 1.2, 1.2]]) add(g, ball(rr), plastic(r() < .5 ? '#ffb3d9' : '#ffd0e8', { rough: .85 }), dx, dy, dz);
  for (let i = 0; i < 6; i++) add(g, ball(.12, { shade: 0 }), '#ffffff', (r() - .5) * 3.4, 3.6 + r() * 2.6, (r() - .5) * 3.4); return g; }
function mtn(parent, x, z, r, h, col) { const g = group(parent, x, 0, z); add(g, once('mc' + r + h, () => shaded(new THREE.ConeGeometry(r, h, 7), .15)), plastic(col, { rough: 1 }), 0, h / 2 - 2, 0).castShadow = false;
  add(g, once('ms' + r + h, () => shaded(new THREE.ConeGeometry(r * .36, h * .36, 7), .1)), plastic('#f7fbff', { rough: .9 }), 0, h - 2 - h * .18 + .2, 0).castShadow = false; return g; }
function pack(col) { const g = new THREE.Group(); add(g, block(1.6, 2.0, .9, { r: .32 }), plastic(col, { rough: .6 }), 0, 0, 0); add(g, block(1.1, .8, .3, { r: .14 }), plastic(col, { rough: .7 }), 0, -.45, .52);
  add(g, block(1.64, .16, .94, { r: .06 }), '#2b2b35', 0, .62, 0); for (const s of [-.45, .45]) add(g, block(.22, 1.8, .14, { r: .05 }), '#2b2b35', s, .05, -.5); const flap = group(g, 0, 1.0, -.45); add(flap, block(1.62, .14, .95, { r: .07 }), plastic(col, { rough: .6 }), 0, 0, .47); g.flap = flap; return g; }
function rock(txt, s = 1) { const g = new THREE.Group(); add(g, block(1.5, .9, .9, { r: .38 }), plastic('#9a9aa6', { rough: .9 }), 0, 0, 0); if (txt) add(g, new THREE.PlaneGeometry(1.36, .5), new THREE.MeshBasicMaterial({ map: labelTex(txt, '#9a9aa6', '#1e1e28', 512, 190, txt.length > 14 ? 52 : 74) }), 0, 0, .46).castShadow = false; g.scale.setScalar(s); scene.add(g); return g; }
function tent(parent, x, z, col, yaw) { const g = group(parent, x, 0, z, 0, yaw, 0); add(g, once('tent', () => shaded(new THREE.ConeGeometry(2.8, 3.6, 4), .1)), plastic(col, { rough: .7 }), 0, 1.8, 0, 0, 45, 0);
  const door = add(g, new THREE.PlaneGeometry(1.3, 1.9), glowing('#ffd08a', .05), 0, .95, 1.99); door.castShadow = false; add(g, tube(.05, 2.4), '#8a8f9a', 0, 4.4, 0); add(g, block(1.0, .6, .04, { r: .02 }), FL[(x * 7 + z) & 3 ? 5 : 6], .5, 5.2, 0); g.door = door; return g; }
function donkey(parent, x, z) { const g = group(parent, x, 0, z, 0, 180, 0); add(g, block(1.4, 1.4, 3.0, { r: .4 }), plastic('#9a8a7a', { rough: .8 }), 0, 2.2, 0);
  for (const [a, b] of [[-.5, -1.1], [.5, -1.1], [-.5, 1.1], [.5, 1.1]]) add(g, tube(.2, 1.7), '#8a7a6a', a, .85, b); add(g, block(.8, 1.4, .8, { r: .3 }), plastic('#9a8a7a', { rough: .8 }), 0, 3.1, 1.6, -30, 0, 0);
  add(g, block(.8, .8, 1.5, { r: .3 }), plastic('#9a8a7a', { rough: .8 }), 0, 3.8, 2.3); add(g, block(.5, .4, .5, { r: .2 }), '#e8e0d8', 0, 3.6, 3.0); for (const s of [-.25, .25]) add(g, block(.16, .9, .2, { r: .06 }), '#7a6a5a', s, 4.6, 1.9, 0, 0, s * 40);
  for (const s of [-.4, .4]) add(g, ball(.09, { shade: 0 }), '#111111', s, 4.0, 2.9); add(g, block(.12, 1.0, .12, { r: .04 }), '#6a5a4a', 0, 2.0, -1.6, 20, 0, 0); return g; }
const DAYL = (ox) => { setLook({ ...DAY_LOOK, sky: '#8fd0ff', sun: 1.6, hemi: .85, sunColor: '#ffe8c8', ground: '#8ed46a', at: [ox, 0, 0], shadow: [-30, 30, 30, -40] }); scene.fog = new THREE.Fog('#cfeaff', 80, 240); };
const NIGHTL = (ox) => { setLook({ sky: '#10143a', sun: .35, hemi: .6, sunColor: '#9fb4ff', ground: '#2a3a4a', at: [ox, 0, 0], shadow: [-30, 30, 30, -40] }); scene.fog = new THREE.Fog('#1a1f4a', 70, 220); };
const SKYN = add(scene, new THREE.SphereGeometry(230, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#0a0f30'); g.addColorStop(.5, '#2a2f6a'); g.addColorStop(1, '#3a3a70'); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) }));
SKYN.castShadow = false; SKYN.renderOrder = -2; SKYN.visible = false;
const STARS = group(scene); { const r = rng(9); for (let i = 0; i < 160; i++) { const a = r() * TAU, e = .15 + r() * 1.2; add(STARS, ball(.35, { shade: 0 }), glowing('#ffffff', 1.4), Math.cos(a) * Math.cos(e) * 200, Math.sin(e) * 200, Math.sin(a) * Math.cos(e) * 200).castShadow = false; } } STARS.visible = false;
const WATER = paint(64, 256, (c) => { c.fillStyle = '#6fc8f0'; c.fillRect(0, 0, 64, 256); for (let i = 0; i < 40; i++) { c.fillStyle = i % 3 ? '#ffffff' : '#b8e8ff'; c.fillRect((i * 37) % 60, (i * 53) % 256, 3 + (i % 4), 22 + (i % 5) * 8); } }); WATER.wrapS = WATER.wrapT = THREE.RepeatWrapping; WATER.repeat.set(2, 3);

// ---------------- THE TRAIL (x = 0): wildflower meadow, dirt path uphill (-z), blossoms, cabins, signpost, waterfall, peaks
const MT = group(scene, 0, 0, 0);
add(MT, block(260, 1, 260, { r: .02, shade: 0 }), plastic('#8ed46a', { rough: .95 }), 0, -.5, 0).castShadow = false;
for (let z = 30; z > -70; z -= 6) add(MT, block(6.4, .1, 6.6, { r: .05, shade: 0 }), '#dcc89a', 1.4 * Math.sin(z * .07), .02, z, 0, 8 * Math.sin(z * .11), 0).castShadow = false;
{ const r = rng(31); for (let i = 0; i < 320; i++) { const x = (r() - .5) * 60, z = 30 - r() * 100; if (Math.abs(x - 1.4 * Math.sin(z * .07)) < 4.2) continue; add(MT, ball(.17, { shade: 0 }), FL[i % 7], x, .16, z).castShadow = false; if (i % 3 === 0) add(MT, tube(.04, .3), '#3f9a3a', x, .02, z); } }
for (const [x, z, s, sd] of [[-13, 16, 1.2, 1], [16, 4, 1.3, 2], [-11, -10, 1.4, 3], [11, -16, 1.2, 4], [-10.5, -28, 1.3, 5], [10.8, -34, 1.4, 6], [-12, 22, 1.3, 7], [12.5, 18, 1.2, 8], [-18, -4, 1.6, 9], [19, -6, 1.5, 10]]) blossom(MT, x, z, s, sd);
for (const [a, b] of [[[-13, 6.4, 16], [16, 6.6, 4]], [[-11, 7.0, -10], [11, 6.6, -16]], [[-10.5, 7, -28], [10.8, 7, -34]]]) { for (let i = 0; i <= 14; i++) { const u = i / 14, p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - 1.2 * Math.sin(u * Math.PI), lerp(a[2], b[2], u)]; add(MT, once('pen', () => shaded(new THREE.ConeGeometry(.3, .6, 3).rotateX(Math.PI), 0)), FL[i % 7], ...p).castShadow = false; } }
for (const [x, z, yaw, c] of [[-20, -16, 90, '#c8382f'], [21, -26, -90, '#b8302a'], [-22, 12, 90, '#d04a3a']]) { const h = PROPS.house(MT, x, z, yaw, c, '#ffffff'); h.scale.setScalar(.7); D_bulbs(h, [[-4.9, 8.9, 4.95], [0, 13.1, 4.95], [4.9, 8.9, 4.95]], 20, FL); }
{ const g = group(MT, 6.2, 0, 7); add(g, tube(.14, 4.4), '#7a4a2a', 0, 2.2, 0); add(g, block(3.0, .7, .12, { r: .04 }), new THREE.MeshBasicMaterial({ map: labelTex('SUMMIT  >', '#e0262b', '#ffffff', 256, 64, 40) }), .9, 3.8, 0, 0, 0, 6);
  add(g, block(2.6, .6, .12, { r: .04 }), new THREE.MeshBasicMaterial({ map: labelTex('< CAMP', '#2f7be0', '#ffffff', 256, 64, 40) }), -.6, 3.0, 0, 0, 0, -4); add(g, block(2.4, .6, .12, { r: .04 }), new THREE.MeshBasicMaterial({ map: labelTex('BRIDGE', '#3fb65a', '#ffffff', 256, 64, 40) }), .5, 2.2, 0, 0, 0, 3); }
for (const [x, z, r, h, c] of [[-70, -150, 50, 90, '#6a8ab0'], [0, -170, 60, 120, '#5a7aa8'], [70, -150, 48, 84, '#7090b8'], [-130, -120, 46, 70, '#7a96b8'], [130, -130, 52, 80, '#6a88b0'], [-35, -110, 30, 46, '#5fae4a'], [40, -105, 32, 44, '#5fae4a']]) mtn(MT, x, z, r, h, c);
const CLIFF = group(MT, 30, 0, -36); add(CLIFF, block(16, 30, 12, { r: 1.2 }), plastic('#8a8f9a', { rough: 1 }), 0, 15, 0); const fall = add(CLIFF, new THREE.PlaneGeometry(5, 30), new THREE.MeshBasicMaterial({ map: WATER }), -2, 15, 6.05); fall.castShadow = false;
add(CLIFF, tube(5, .4, { seg: 24 }), glowing('#7ad7f0', .3), -2, .1, 9).castShadow = false; for (const [x, z] of [[-6, 7], [2, 8], [-3, 12]]) add(CLIFF, ball(1.1), plastic('#7a7f8a', { rough: 1 }), x, .5, z);
for (const [x, z, s] of [[-6, 16, 1], [7.6, -6, 1.3], [-6.6, -22, 1.1], [7, -40, 1.2]]) add(MT, ball(s), plastic('#8a8f9a', { rough: 1 }), x, s * .5, z).scale.set(1.3, .8, 1);
// Priya's wagon and the teacher's three donkeys
const WAG = group(MT, -5.4, 0, 14.6); add(WAG, block(2.4, .8, 3.4, { r: .15 }), '#e0262b', 0, 1.1, 0); for (const [a, b] of [[-1.3, -1.1], [1.3, -1.1], [-1.3, 1.1], [1.3, 1.1]]) add(WAG, once('wheel', () => shaded(new THREE.TorusGeometry(.45, .14, 8, 20), 0)), '#2b2b35', a, .55, b, 0, 90, 0);
add(WAG, block(.12, .12, 2.6, { r: .04 }), '#2b2b35', 0, 1.0, -2.8, -12, 0, 0);
const DONKS = [[7.6, 10.6], [7.6, 15.0], [7.6, 19.4]].map(([x, z]) => donkey(MT, x, z));

// ---------------- THE SUMMIT CAMP (x = 300): rocky top, tents in a ring, flags, string lights, peaks below, clouds
const SUM = group(scene, 300, 0, 0);
add(SUM, block(220, 1, 220, { r: .02, shade: 0 }), plastic('#9ccf7a', { rough: .95 }), 0, -.5, 0).castShadow = false; add(SUM, tube(26, .3, { seg: 30 }), plastic('#b8b0a0', { rough: 1 }), 0, -.1, 0).castShadow = false;
const TENTS = [[-11, -8, '#ff6fa5', 30], [-4, -13, '#ffd23f', 10], [4.4, -13, '#3bb0ff', -10], [11.4, -8, '#3fb65a', -30], [-13, 2, '#8d55ff', 70], [13.4, 2.6, '#ff8a1f', -70]].map(([x, z, c, y]) => tent(SUM, x, z, c, y));
for (let i = 0; i < TENTS.length - 1; i++) { const a = TENTS[i].position, b = TENTS[i + 1].position; D_bulbs(SUM, [[a.x, 4.6, a.z], [(a.x + b.x) / 2, 3.6, (a.z + b.z) / 2], [b.x, 4.6, b.z]], 16, FL, 1.6); }
{ const g = group(SUM, 0, 0, -18); add(g, tube(.16, 7), '#ffffff', 0, 3.5, 0); add(g, block(3.4, 2.0, .06, { r: .02 }), new THREE.MeshBasicMaterial({ map: labelTex('TOP!', '#e0262b', '#ffffff', 256, 150, 110), side: THREE.DoubleSide }), 1.7, 6, 0); }
{ const g = group(SUM, -7.4, 0, 4); add(g, block(3.6, .4, 1.6, { r: .1 }), '#8a5a35', 0, 1.6, 0); for (const s of [-1.5, 1.5]) add(g, tube(.1, 1.6), '#8a5a35', s, .8, 0); for (let i = 0; i < 5; i++) add(g, tube(.2, .4), FL[i], -1.4 + i * .7, 2.0, 0); }
for (const [x, z, r, h, c] of [[-80, -130, 46, 50, '#6a8ab0'], [60, -150, 56, 60, '#5a7aa8'], [140, -90, 40, 44, '#7090b8'], [-150, -60, 44, 46, '#7a96b8']]) mtn(SUM, x, z, r, h, c).position.y = -18;
{ const r = rng(12); for (let i = 0; i < 26; i++) { const a = r() * TAU, d = 40 + r() * 60; add(SUM, ball(4 + r() * 4, { shade: 0 }), plastic('#ffffff', { rough: 1 }), Math.cos(a) * d, -4 - r() * 4, Math.sin(a) * d - 20).castShadow = false; } }
const tentL = new THREE.PointLight('#ffb060', 0, 26, 1.4); tentL.position.set(0, 4, -8); SUM.add(tentL);
const campBags = [[-8.4, -4.6, '#ff6fa5'], [-2.4, -8.6, '#3bb0ff'], [6.4, -8.6, '#ff8a1f'], [9.6, -4.4, '#8d55ff']].map(([x, z, c]) => { const g = pack(c); g.scale.setScalar(1.3); g.position.set(x, 1.3, z); g.rotation.set(-.3, 0, 0); SUM.add(g); return g; });
const sneak = rock('TOO SHORT', .8);

// ---------------- THE ROPE BRIDGE (x = 600): two cliffs, a gorge with a river, a waterfall, blossoms on both sides
const BR = group(scene, 600, 0, 0);
for (const s of [-1, 1]) { add(BR, block(200, 40, 100, { r: .4, shade: 0 }), plastic('#8ed46a', { rough: .95 }), 0, -20, s * 56).castShadow = false; add(BR, block(200, 38, .4, { r: .1, shade: 0 }), plastic('#8a8f9a', { rough: 1 }), 0, -20.2, s * 6.2).castShadow = false; }
const river = add(BR, new THREE.PlaneGeometry(200, 12), new THREE.MeshBasicMaterial({ map: WATER }), 0, -36, 0, -90, 0, 0); river.castShadow = false;
add(BR, block(14, 26, 14, { r: 1 }), plastic('#8a8f9a', { rough: 1 }), -22, 13, -14); const fall2 = add(BR, new THREE.PlaneGeometry(6, 60), new THREE.MeshBasicMaterial({ map: WATER }), -19, -4, -6.6); fall2.castShadow = false;
for (let i = 0; i < 16; i++) { const z = -6 + i * .8; add(BR, block(3.4, .24, .66, { r: .05 }), i % 3 ? '#a8784a' : '#8a5a35', 0, -.12, z + .4, 0, (i % 2 - .5) * 3, 0); }
for (const sx of [-1.9, 1.9]) { for (const z of [-6.6, 6.6]) add(BR, tube(.16, 3.0), '#7a4a2a', sx, 1.5, z); for (let i = 0; i <= 12; i++) { const u = i / 12, z = lerp(-6.6, 6.6, u), y = 2.7 - .9 * Math.sin(u * Math.PI); add(BR, block(.08, .08, 1.12, { r: .02 }), '#e8d8b0', sx, y, z); if (i % 2 === 0 && i > 0 && i < 12) add(BR, block(.04, y, .04, { r: .01 }), '#e8d8b0', sx, y / 2, z); } }
D_bulbs(BR, [[-1.9, 3.0, -6.6], [-1.9, 1.9, 0], [-1.9, 3.0, 6.6]], 14, FL, 1.4, .09); D_bulbs(BR, [[1.9, 3.0, -6.6], [1.9, 1.9, 0], [1.9, 3.0, 6.6]], 14, FL, 1.4, .09);
for (const [x, z, s, sd] of [[-9, 16, 1.3, 21], [15, 22, 1.2, 22], [-9, -11, 1.4, 23], [9, -12, 1.2, 24], [-16, 18, 1.5, 25], [17, -18, 1.4, 26], [16, 20, 1.3, 27]]) blossom(BR, x, z, s, sd);
{ const r = rng(41); for (let i = 0; i < 160; i++) { const x = (r() - .5) * 50, z = (r() < .5 ? 1 : -1) * (7 + r() * 24); if (Math.abs(x) < 3) continue; add(BR, ball(.17, { shade: 0 }), FL[i % 7], x, .16, z).castShadow = false; } }
for (const [x, z, r, h, c] of [[-60, -140, 50, 90, '#6a8ab0'], [40, -160, 60, 110, '#5a7aa8'], [120, -120, 46, 70, '#7090b8']]) mtn(BR, x, z, r, h, c);
{ const g = group(BR, 4.6, 0, 9); add(g, tube(.14, 3.4), '#7a4a2a', 0, 1.7, 0); add(g, block(2.6, .7, .12, { r: .04 }), new THREE.MeshBasicMaterial({ map: labelTex('ONE AT A TIME', '#ffd23f', '#2b2b35', 256, 64, 30) }), 0, 3.0, 0); }
const BIG = pack('#ffd23f'); BIG.scale.setScalar(3.4); BR.add(BIG);
const WORDS_R = ['WHAT IF NOBODY LIKES ME', 'MATH TEST', 'MY DOG IS OLD', 'MOM WORKS LATE', 'NEW SCHOOL', 'SPIDERS', 'BAD AT SOCCER', 'MY VOICE'];
const ROCKS = WORDS_R.map((w) => rock(w, .9));
const EGG = group(BR, 0, 0, 0); const eggM = add(EGG, ball(1.6), plastic('#e8a070', { rough: .5 }), 0, 1.9, 0); eggM.scale.set(1, 1.25, 1);
for (let i = 0; i < 9; i++) { const a = i * .7, y = 1.0 + i * .2; add(EGG, ball(.16, { shade: 0 }), glowing('#ffcf86', .6), Math.cos(a) * 1.5, y, Math.sin(a) * 1.5).castShadow = false; }
const CRK = group(EGG, 0, 1.9, 0); { const pts = [[0, 1.4], [.3, .9], [-.2, .5], [.35, 0], [-.1, -.4], [.25, -.9]]; for (let i = 0; i < pts.length - 1; i++) { const [y0, x0] = pts[i], [y1, x1] = [pts[i + 1][0], pts[i + 1][1]]; }
  CRK.rotation.set(-.15, Math.atan2(.76, .66), 0); for (let i = 0; i < 6; i++) add(CRK, block(.08, .5, .06, { r: .02, shade: 0 }), glowing('#ff7a2a', 2), (i % 2 ? .12 : -.12), .9 - i * .36, 1.62, 0, 0, i % 2 ? 30 : -30).castShadow = false; }
const EYE = group(CRK, 0, -.2, 1.62); add(EYE, ball(.48, { shade: 0 }), plastic('#fff8e8', { rough: .3 }), 0, 0, 0).scale.set(1.3, 1, .5); add(EYE, ball(.24, { shade: 0 }), '#111111', 0, 0, .2).scale.set(.7, 1.2, .5); add(EYE, ball(.07, { shade: 0 }), glowing('#ffffff', 2), .08, .08, .3);
const eggL = new THREE.PointLight('#ff9040', 0, 14, 1.4); eggL.position.set(1.6, 2.4, 1.6); EGG.add(eggL);

// ---------------- cast: the narrator, Theo, Priya, the teacher, six classmates (all different, hair not caps, no headphones)
const N = person(MT, 711, { phones: undefined, hat: undefined, shirt: '#2f7be0', pants: '#3a3a48', hair: ['swoop', '#3a2214'], glasses: undefined, pack: false, hoodie: true, skin: '#c68a5a', print: ['stripes', '#2f7be0', '#ffffff', 2] });
const theo = person(MT, 712, { phones: undefined, hat: undefined, shirt: '#e0262b', pants: '#2e3f66', hair: ['spiky', '#e8c36a'], glasses: undefined, pack: false, hoodie: false, skin: '#f5c79f', face: { brow: '#b0902a', freckles: true }, print: ['logo', '#e0262b', '#ffffff', 4] });
const priya = person(MT, 713, { phones: undefined, hat: undefined, shirt: '#8d55ff', skirt: '#ffb3d9', hair: ['long', '#1e1410'], glasses: undefined, pack: false, hoodie: false, skin: '#a8703f', face: { brow: '#1e1410', blush: true }, print: ['dots', '#8d55ff', '#ffffff', 5] });
const teach = person(MT, 714, { phones: undefined, hat: undefined, shirt: '#3fb65a', pants: '#5a4632', hair: ['bob', '#7a4a2a'], glasses: '#2b2b2b', pack: false, hoodie: false, print: ['plaid', '#3fb65a', '#1e6a3a', 4] }, 1.08);
const kids = [720, 721, 722, 723, 724, 725].map((sd) => person(MT, sd, { phones: undefined, hat: undefined, pack: false }));
const ALL = [N, theo, priya, teach, ...kids];
const BCOL = ['#3fb65a', '#ffd23f', '#ff6fa5', '#8a5a35', '#3bb0ff', '#ff8a1f', '#8d55ff', '#e0262b', '#1fb5a8', '#c8c8d8'];
ALL.forEach((k, i) => { const g = pack(BCOL[i]); k.trunk.add(g); k.bag = g; });
const setBag = (k, s) => { k.bag.visible = s > 0; if (s <= 0) return; k.bag.scale.setScalar(s); k.bag.position.set(0, 1.05 + .32 * (s - 1), -.6 - .46 * s); };
const SPIN = pack('#ffd23f'); SPIN.scale.setScalar(.55); scene.add(SPIN);
const PRB = pack('#ff6fa5'); PRB.scale.setScalar(2.6); PRB.position.set(0, 3.9, 0); WAG.add(PRB);
const TCH = pack('#8a5a35'); TCH.scale.set(3.4, 2.4, 6.0); TCH.position.set(7.6, 5.6, 15.0); MT.add(TCH);
const _h = new THREE.Vector3();
const hand = (k, x = 0, y = -1.2, z = .2) => { k.root.updateMatrixWorld(true); return k.elbowR.localToWorld(_h.set(x, y, z)).clone(); };

// ---------------- overlays
function tag(txt, col) { const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = txt; Object.assign(el.style, { fontSize: '150px', fontWeight: 900, fill: col, stroke: '#111', strokeWidth: '22px', paintOrder: 'stroke', strokeLinejoin: 'round', fontFamily: 'sans-serif' }); el.setAttribute('text-anchor', 'middle'); svg.append(el); el.style.display = 'none';
  return (a) => { el.style.display = a > 0 && a < .7 ? '' : 'none'; const s = a < .2 ? lerp(.3, 1.2, a / .2) : a < .32 ? lerp(1.2, 1, (a - .2) / .12) : 1; el.setAttribute('transform', `translate(540 520) scale(${s.toFixed(3)}) rotate(-4)`); }; }
const tDonk = tag('3 DONKEYS', '#ffb03a'), tEmpty = tag('EMPTY', '#ffd23f'), tLight = tag('LIGHTER', '#7ad7f0'), tTheo = tag('THEO?', '#ff6fa5'), tRocks = tag('ROCKS', '#c8c8d8'), tWarm = tag('WARM', '#ff8a4a');
const caps = refCaptions(WORDS, { y: 1400 });
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const HUSS = LE(0), HARD = LS(1), WAGON = WT('priya') - .1, DONK = WT('our') - .1, THEO = LS(2), JEAL = WT('jealous') - .6, LIGHT = LS(3), RUN = WT('we') - .1, MISS = LS(4), FOUND = LS(5), ZIP = LS(6), MINE = LS(7),
  NIGHT = LS(8), TIRED = WT('tired') - .9, LINE = LS(9), LEFT = LS(10), THEOS = LS(11), CRACK = WT('cracked') - .1, EYEO = WT('eye') - .15;
const SHOTS = [
  { t0: 0, set: 'MT', opener: true, cam: [[0, 0, 4.4, 13.4, 0, 3.0, 3.6], [HUSS, 0, 4.4, 12.8, 0, 3.0, 3.6]] },                          // squats on the flower trail; giant backpacks going uphill behind him
  { t0: HUSS, set: 'MT', cam: [[HUSS, -6, 18, -50, 0, 3, -20], [HARD, -6, 17, -47, 0, 3, -20]] },                                    // huss: the whole trail, house-sized backpacks
  { t0: HARD, set: 'MT', cam: [[HARD, 1.6, 4.8, -25, -3.6, 4, -14], [WAGON, 1.2, 4.6, -24, -3.6, 4, -14]] },                           // a kid bent under a giant pack
  { t0: WAGON, set: 'MT', cam: [[WAGON, -15, 5.4, 4, -5.8, 3.4, 11.6], [DONK, -14, 5.2, 4.6, -5.8, 3.4, 11.6]] },                    // Priya and her wagon
  { t0: DONK, set: 'MT', cam: [[DONK, 10.4, 6, -5, 7.4, 3.8, 10], [THEO, 10.2, 6, -4.4, 7.4, 3.8, 10]] },                               // the teacher and three donkeys
  { t0: THEO, set: 'MT', cam: [[THEO, 1.4, 4.8, -10.4, 1, 4.4, 0], [JEAL, 1.2, 4.8, -9.6, 1, 4.4, 0]] },                              // Theo spins his on a finger
  { t0: JEAL, set: 'MT', cam: [[JEAL, -5.4, 4.6, -8.6, -2.4, 4.0, 0], [LIGHT, -5.0, 4.6, -8.2, -2.4, 4.0, 0]] },                       // I was so jealous
  { t0: LIGHT, set: 'MT', morning: true, cam: [[LIGHT, 1.4, 5.2, -24, -3.6, 3.8, -14], [RUN, 1, 5, -23, -3.6, 3.8, -14]] },              // day two: every pack shrinks
  { t0: RUN, set: 'SUM', cam: [[RUN, 0, 9.6, 17, 0, 3.0, -1], [MISS, 0, 9.0, 15, 0, 3.0, -1]] },                                       // party at the top
  { t0: MISS, set: 'SUM', cam: [[MISS, 1.6, 4.6, 13, 0, 4.0, 3.4], [FOUND, 1.2, 4.6, 12, 0, 4.0, 3.4]] },                             // Theo didn't come
  { t0: FOUND, set: 'BR', cam: [[FOUND, 16, 7.4, 9, 0, 2.0, 3], [ZIP, 15, 7, 8.6, 0, 2.0, 3]] },                                  // the bridge: Theo under a giant pack
  { t0: ZIP, set: 'BR', cam: [[ZIP, 9.4, 4.6, 3.6, 0, 1.6, 3.6], [MINE, 9, 4.4, 3.8, 0, 1.6, 3.6]] },                                // unzip: rocks with words
  { t0: MINE, set: 'BR', cam: [[MINE, 7.6, 4.6, 7.8, 0, 3.6, 6.6], [NIGHT, 7.0, 4.6, 7.6, 0, 3.6, 6.6]] },                           // "what if nobody likes me"
  { t0: NIGHT, set: 'SUM', night: true, cam: [[NIGHT, 6.4, 4.6, 6.4, -1.4, 2.6, -4], [TIRED, 5.8, 4.4, 5.6, -1.4, 2.6, -4]] },        // flashback: Theo sneaking rocks out at night
  { t0: TIRED, set: 'SUM', night: true, cam: [[TIRED, 1.6, 4.0, 3.6, -1.4, 3.2, -4], [LINE, 1.2, 4.0, 3.2, -1.4, 3.2, -4]] },       // "you guys looked tired"
  { t0: LINE, set: 'BR', cam: [[LINE, 13, 5.6, 8, 0, 3.4, 13], [LEFT, 12.4, 5.4, 8.6, 0, 3.4, 13]] },                                    // the class lines up, everybody takes one back
  { t0: LEFT, set: 'BR', cam: [[LEFT, 6.6, 5.0, 6.4, 0, 2.2, -.6], [THEOS, 6.0, 4.8, 5.8, 0, 2.2, -.6]] },                           // one left: huge and warm
  { t0: THEOS, set: 'BR', cam: [[THEOS, 7.4, 4.4, -3.4, 0, 3.0, -4.6], [CRACK, 7.0, 4.4, -3.6, 0, 3.0, -4.6]] },                     // Theo: that one's mine
  { t0: CRACK, set: 'BR', cam: [[CRACK, 5.2, 3.8, 4.6, 0, 2.2, 0], [VO, 4.0, 3.4, 3.6, 0, 2.2, 0]] },                                 // it cracks; one eye opens
];
const SETX = { MT: 0, SUM: 300, BR: 600 }, SETS = { MT, SUM, BR };
const P = (k, set, x, z, yaw, o = {}) => { if (k.root.parent !== set) set.add(k.root); k.root.visible = true; pose(k, { ...POSES.stand(0), ...o, x, z, yaw }); };
const strain = (t, ph) => ({ ...POSES.stand(t, ph), lean: 20 + 3 * Math.sin(t * 4 + ph), armL: [40, 8, 70], armR: [40, 8, 70], face: 'worry' });
function update(t, shot) {
  ALL.forEach((k) => { k.root.visible = false; k.noCollide = false; setBag(k, 1); });
  SPIN.visible = false; sneak.visible = false; ROCKS.forEach((r) => r.visible = false); BIG.visible = false; EGG.visible = false;
  const st = (ph) => POSES.stand(t, ph);
  if (shot.set === 'MT') {
    const shrink = shot.morning ? smooth(LIGHT + .4, LIGHT + 1.6, t) : 0;
    const KS = [[-3.6, -14, 3.0], [4.4, -20, 3.4], [-5.4, -26, 2.6], [1.2, -32, 3.2], [-8.6, -40, 2.8], [7.8, -46, 3.0]];
    kids.forEach((k, i) => { if (t < HUSS && (i === 2 || i === 3 || i === 5)) return; const [x, z, s] = KS[i]; const zz = z - (shot.morning ? 2.2 * smooth(LIGHT + 1.2, RUN, t) : 0);
      P(k, MT, x, zz, shot.morning ? 180 + (i % 2 ? -25 : 25) : 180, shot.morning && t > LIGHT + 1.2 ? { ...POSES.run(t * 9 + i), face: 'happy' } : shot.morning ? { ...st(i), face: t > LIGHT + .9 ? 'shock' : 'worry' } : strain(t, i)); setBag(k, lerp(s, 1, shrink)); });
    if (t < HUSS) { P(N, MT, 0, 3.6, 0, { ...OPENERS.franticSquats(t) }); setBag(N, 1.6); }
    else { P(N, MT, -2.4, 0, 180, { ...st(1), face: t > JEAL ? 'sideeye' : 'smile' }); setBag(N, 1.8);
      P(theo, MT, 2.4, 0, 180, { ...st(2), face: talk(t, THEO + .4, JEAL + .6, 'grin', 'happy'), armR: [172, 8, 4], head: [0, -10, 0] }); setBag(theo, 0);
      SPIN.visible = true; const p = hand(theo, 0, -1.4, .1); SPIN.position.set(p.x, p.y + .6, p.z); SPIN.rotation.set(0, t * 14, .15); }
    if (!shot.morning) { P(priya, MT, -6.0, 8.8, 160, { ...strain(t, 3), armR: [30, 20, 10], lean: 14, face: 'worry' }); setBag(priya, 0);
      P(teach, MT, 7.2, 5.6, 180, { ...st(4), face: 'awkward', armL: [60, -10, 40] }); setBag(teach, 0); }
  }
  if (shot.set === 'SUM') {
    if (!shot.night) {   // the party at the top: every pack small, Theo missing
      const SP = [[-3.8, 1.6], [4.6, -1.4], [-5.2, -4.0], [2.9, -7.0], [-12, -3.4], [7.4, -5.2]];
      kids.forEach((k, i) => { P(k, SUM, ...SP[i], 0, { ...(t < MISS ? POSES.cheer(t, i) : st(i)), face: t < MISS ? 'happy' : 'smile' }); setBag(k, .9); });
      P(priya, SUM, -9.6, 1.4, 30, { ...POSES.cheer(t, 7), face: 'happy' }); setBag(priya, .9); P(teach, SUM, 9.6, 1.0, -30, { ...st(3), face: 'happy' }); setBag(teach, 1.0);
      P(N, SUM, 0, 3.4, t < MISS ? 0 : t < MISS + .5 ? 0 : 180 - 180 * smooth(MISS + .5, MISS + 1.1, t) + 180, t < MISS ? { ...POSES.cheer(t, 2), face: 'happy' } : { ...st(1), face: 'worry', head: [0, 30 * Math.sin(t * 2.4), 0] }); setBag(N, .9);
      tentL.intensity = 0; TENTS.forEach((g) => g.door.material = glowing('#ffd08a', .05)); campBags.forEach((g) => g.visible = false);
    } else {               // night: everybody asleep, Theo carrying rocks out of the packs
      tentL.intensity = 30; TENTS.forEach((g) => g.door.material = glowing('#ffcf86', 1.4)); campBags.forEach((g) => g.visible = true);
      const k = smooth(NIGHT + .4, TIRED - .2, t); P(theo, SUM, lerp(-.4, -1.4, k), -4.4, t < TIRED ? 70 : 40, t < TIRED ? { ...POSES.stand(t, 1), legL: [60, 6, 100], legR: [60, 6, 100], lean: 30, armR: [70, -6, 30], face: 'focus', y: -.5 } : { ...st(1), face: 'smile', armR: [70, -6, 30] });
      setBag(theo, 1.0 + 1.2 * smooth(NIGHT, LINE, t)); theo.noCollide = true; sneak.visible = true; const p = hand(theo, 0, -1.3, .4); sneak.position.copy(p); sneak.rotation.set(0, theo.root.rotation.y, 0);
    }
  }
  if (shot.set === 'BR') {
    const bagOpen = smooth(ZIP + .2, ZIP + .7, t);
    if (t < LINE) { BIG.visible = true; BIG.position.set(0, t < LEFT ? 2.3 : 1.2, 0); BIG.scale.set(3.4, t < LEFT ? 3.4 : 1.8, 3.4); BIG.rotation.set(0, 0, 0); BIG.flap.rotation.x = -1.6 * bagOpen; }
    // Theo pinned flat on the planks under his giant pack (only his head and an arm stick out)
    if (t < LEFT) { P(theo, BR, 0, -1.6, 0, { ...st(1), armL: [170, 20, 10], armR: [170, -20, 10], face: t > ZIP ? 'awkward' : 'cry', head: [-50, 0, 0] }); theo.root.position.y = .9; theo.root.rotation.set(82 * D, 0, 0); setBag(theo, 0); theo.noCollide = true; }
    else { P(theo, BR, 0, -4.6, 90, { ...POSES.sit(t), y: .1, face: t > THEOS ? talk(t, THEOS, CRACK, 'cry', 'worry') : 'worry' }); setBag(theo, 0); theo.noCollide = true; }
    const run = smooth(FOUND, FOUND + 1.4, t);
    if (t < LINE) { P(N, BR, 0, lerp(16, 6.6, run), t > MINE ? 90 : 180, t < FOUND + 1.4 ? { ...POSES.run(t * 9), face: 'shock' } : t < MINE ? { ...st(1), lean: 24, armL: [70, -6, 40], armR: [70, -6, 40], face: 'shock' } : { ...st(1), armL: [40, -16, 40], armR: [40, -16, 40], face: talk(t, MINE, NIGHT, 'worry', 'shock') }); setBag(N, 1.0); }
    else { P(N, BR, 0, 4.6, 180, { ...st(1), face: t > LEFT ? 'worry' : 'smile' }); setBag(N, 1.0); }
    // rocks pop out of the pack and land around it
    if (t > ZIP + .3 && t < LINE) { const SPOTS = [[0, 2.6], [-.8, -6.6], [.9, -8.8], [-1.0, 7.4], [1.1, -11], [-.6, -13], [.8, 9.4], [0, -15]];
      ROCKS.forEach((r, i) => { const k = clamp((t - ZIP - .3 - i * .07) / .55); const [x, z] = SPOTS[i]; r.visible = k > 0; r.position.set(x * k, 3.4 + 4 * Math.sin(k * Math.PI) - 2.9 * k, z * k + .2 * (1 - k)); r.rotation.set(0, i * .3 + (1 - k) * 4, 0); });
      if (t > MINE) { const r = ROCKS[0]; const p = hand(N, 0, -1.25, .35); r.position.set(p.x, p.y, p.z); r.rotation.set(0, 90 * D, 0); } }
    if (t >= LINE && t < LEFT) {  // the whole class in line, each with their own rock back
      const LP = [[0, 9.2], [0, 13.6], [0, 18], [0, 22.4], [-3.4, 26], [3.4, 26]];
      kids.forEach((k, i) => { P(k, BR, ...LP[i], 120, { ...st(i), face: 'smile', armL: [36, -16, 36], armR: [36, -16, 36] }); setBag(k, .9); const r = ROCKS[i + 1]; r.visible = true; const p = hand(k, -.4, -1.2, .45); r.position.copy(p); r.rotation.set(0, Math.PI, 0); });
      ROCKS[0].visible = true; const p = hand(N, -.4, -1.25, .45); ROCKS[0].position.copy(p); ROCKS[0].rotation.set(0, Math.PI, 0);
      BIG.visible = true; BIG.position.set(0, 1.3, 0); BIG.scale.set(3.4, 2.0, 3.4); BIG.flap.rotation.x = -1.6; }
    if (t >= LEFT) { EGG.visible = true; EGG.position.set(0, 0, 0); eggL.intensity = 10 + 30 * smooth(LEFT, EYEO + .4, t) + 6 * Math.sin(t * 9); eggM.position.y = 1.9 + (t > CRACK ? .04 * Math.sin(t * 60) * (t < CRACK + .4 ? 1 : 0) : 0);
      CRK.visible = t > CRACK; CRK.scale.setScalar(t > CRACK ? smooth(CRACK, CRACK + .3, t) : .01); EYE.visible = t > EYEO; EYE.scale.set(1, Math.max(.05, smooth(EYEO, EYEO + .45, t)), 1); }
  }
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t), ox = SETX[shot.set];
  MT.visible = shot.set === 'MT'; SUM.visible = shot.set === 'SUM'; BR.visible = shot.set === 'BR';
  if (shot.night) { NIGHTL(ox); SKYN.visible = true; STARS.visible = true; SKYN.position.set(ox, 0, 0); STARS.position.set(ox, 0, 0); }
  else { DAYL(ox); SKYN.visible = false; STARS.visible = false; if (shot.morning) { stage.sun.color.set('#ffd8a8'); scene.background.set('#ffd0b0'); } }
  WATER.offset.y = t * 1.6;
  update(t, shot);
  const c = camFrom(shot.cam, t); { const K = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let q = 0; q < 3; q++) c[q] = c[q + 3] + (c[q] - c[q + 3]) / K; }
  const sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  camera.userData.close = true; camera.userData.low = !!shot.low;
  camera.position.set(c[0] + ox + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3] + ox, c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.5 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  tDonk(t - WT('donkeys')); tEmpty(t - WT('empty')); tLight(t - WT('lighter')); tTheo(t - WT('didnt')); tRocks(t - WT('rocks')); tWarm(t - WT('warm'));
  stage.render(); caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
