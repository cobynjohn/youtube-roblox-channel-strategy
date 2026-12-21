// ##################################################################################################
// #  TEST (Dec 21 2026): Roblox-style characters (roblox_look.js) in the old three.js town look.     #
// #  Person: "Can we put the Roblox characters in the old style?" 10 s, ice cream street, day.       #
// ##################################################################################################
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

// people: me, the line of kids, Mia, her mom, bus stop kids, the driver (inside the truck)
const ME_O = { shirt: '#2f7be0', pants: '#3a3f55', hat: ['cap', '#ffc627', '#2f7be0'], shoes: '#e0453a', skin: '#e8b48a', face: { brow: '#2a1a10', freckles: true }, print: ['logo', '#2f7be0', '#ffffff', 2] };
const me = person(ST, 0, ME_O);
const myCone = cone(me.elbowR); myCone.position.set(0, -1.2, .35); myCone.rotation.x = -.3;
const line = [21, 22, 23, 24, 25].map((sd) => person(ST, sd));
const MIA_O = { shirt: '#ff6fa5', skirt: '#8d55ff', hair: ['long', '#e8c36a'], hat: undefined, glasses: undefined, hoodie: false, face: { brow: '#8a6a2a', blush: true }, pack: false, print: ['hearts', '#ff6fa5', '#ffffff', 1] };
const mia = person(ST, 31, MIA_O);
const miaCone = cone(mia.elbowR); miaCone.position.set(0, -1.2, .35); miaCone.rotation.x = -.3;
const miaMom = person(ST, 41, { shirt: '#16a3a3', skirt: '#2e3f66', hair: ['bob', '#e8c36a'], face: { brow: '#8a6a2a' }, pack: false, print: ['dots', '#16a3a3', '#ffffff', 3] }, 1.15);
const stopKids = [27, 28].map((sd) => person(ST, sd));
const driver = person(ST, 50, { shirt: '#ffffff', hat: ['cap', '#ff4f8b', '#ffffff'], skin: '#ffd9b8', pack: false, glasses: undefined, face: { brow: '#1e1410' }, print: ['stripes', '#ffffff', '#ff8fb5', 1] });
const nameCone = cone(ST, 'MAX'); nameCone.rotation.y = 90 * D;

driver.noCollide = true;   // stands inside the truck on purpose
const caps = refCaptions(WORDS);
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, 13.4, 7.4, 2.2, 6.4, 3.2, 10], [2.2, 13.0, 7.2, 2.8, 6.4, 3.2, 10]] },
  { t0: 2.2, close: true, cam: [[2.2, 14.6, 4.9, 4.6, 6.6, 4.0, 8.3], [4.4, 14.0, 4.8, 5.0, 6.6, 4.0, 8.3]] },
  { t0: 4.4, close: true, cam: [[4.4, 13.2, 4.6, 7.2, 6.6, 4.2, 10.2], [6.4, 12.6, 4.6, 7.6, 6.6, 4.2, 10.2]] },
  { t0: 6.4, cam: [[6.4, 14.5, 6.8, 23, 6.4, 3.6, 19], [8.2, 14.0, 6.6, 22.4, 6.4, 3.6, 19]] },
  { t0: 8.2, close: true, cam: [[8.2, 13.2, 4.8, 5.2, 6.6, 4.2, 6], [10.5, 12.0, 4.6, 5.4, 6.6, 4.2, 6]] },
];
function update(t) {
  if (t < 2.2) pose(me, { ...OPENERS.franticSquats(t), x: 6.8, z: 5.6, yaw: 90 });
  else pose(me, { ...POSES.stand(t), x: 6.6, z: 6, yaw: t < 8.2 ? 70 : 90, face: t > 8.2 ? 'scared' : talk(t, 2.4, 3.4, 'smile', 'happy'), armR: t > 8.2 ? [-10, 30, 20] : [70, 0, 50], armL: t > 8.2 ? [-10, 30, 20] : [4, 6, 8] });
  myCone.visible = t > 2.2 && t < 8.2;
  pose(mia, { ...POSES.stand(t, 1), x: 6.6, z: 10.2, yaw: t < 4.4 ? 115 : 90, face: talk(t, 3.4, 6.2, 'smile', 'happy'), armR: [70, 0, 50] }); miaCone.visible = true;
  line.forEach((k, i) => pose(k, { ...POSES.stand(t, i), x: 6.4 + (i % 2) * .6, z: 14.6 + i * 4.3, yaw: 90 + (i % 3 - 1) * 15, face: ['happy', 'smile', 'grin', 'worry', 'smile'][i] }));
  pose(driver, { ...POSES.stand(t), x: 3.9, y: -.5, z: -1.2, yaw: 90, face: 'smile' });
  stopKids.forEach((k, i) => pose(k, { ...POSES.stand(t, i + 2), x: 7, z: .4 - i * 4.4, yaw: 100, face: i ? 'sideeye' : 'grin' }));
  pose(miaMom, { ...POSES.stand(t), x: 8.6, z: -8, yaw: 60, face: 'smile' });
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  setLook({ ...DAY_LOOK, sky: '#8fd0ff', sun: 1.6, hemi: .8, sunColor: '#ffe4c0', ground: '#7cc95a', at: [0, 0, 0], shadow: [-30, 30, 30, -40] });
  sky.visible = false; scene.fog = new THREE.Fog('#cfe8ff', 50, 170);
  update(t);
  const c = camFrom(shot.cam, t); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  camera.userData.close = !!shot.close;
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.6 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  stage.render(); caps.forEach((f) => f(t));
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
