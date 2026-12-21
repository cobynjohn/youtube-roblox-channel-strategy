// ##### EPISODE (Dec 21 2026): One More Day, 25 s, Roblox look in the three.js town #####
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

// ---------------- EPISODE: "One More Day" (25 s, Dec 21 2026). Roblox look in the old three.js town.
// People who came back for their one more day have a soft blue glow; fading people turn see-through.
function ghostable(k) { const mats = []; k.root.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.userData.t0 = m.material.transparent; m.material.userData.o0 = m.material.opacity; m.material.userData.d0 = m.material.depthWrite; mats.push(m.material); } });
  k.glow = (g, op = 1) => { for (const m of mats) { if (m.emissive && !m.map) { m.emissive.set('#6f9cff'); m.emissiveIntensity = g * .4; } m.transparent = op < .999 || m.userData.t0; m.opacity = op * m.userData.o0; m.depthWrite = op > .95 && m.userData.d0; } }; return k; }
function pickup(parent, x, z, yaw) {
  const P = group(parent, x, 0, z); P.rotation.y = yaw * D; const blue = plastic('#2f6fb0', { rough: .45 });
  add(P, block(3.6, 1.3, 8.4, { r: .25 }), blue, 0, 1.45, 0);                                   // lower body
  add(P, block(3.5, .3, 3.0, { r: .1 }), blue, 0, 4.55, .3);                                    // roof
  for (const [sx, sz] of [[-1.6, 1.7], [1.6, 1.7], [-1.6, -1.1], [1.6, -1.1]]) add(P, block(.22, 2.4, .22, { r: .05 }), blue, sx, 3.3, sz);
  add(P, block(3.2, 1.3, .08, { r: .03 }), plastic('#a9dcf7', { rough: .2 }), 0, 3.5, 1.75);    // windshield
  add(P, block(3.4, .5, 1.0, { r: .1 }), '#5a3a22', 0, 2.3, -.6);                               // seat
  add(P, once('wheel', () => shaded(new THREE.TorusGeometry(.38, .07, 8, 20), .1)), '#222228', .8, 3.0, 1.25, 60, 0, 0);
  for (const sx of [-1.75, 1.75]) add(P, block(.12, .7, 3.6, { r: .05 }), blue, sx, 2.4, -2.6);  // bed walls
  add(P, block(3.6, .7, .12, { r: .05 }), blue, 0, 2.4, -4.25);
  for (const [sx, sz] of [[-1.7, 2.6], [1.7, 2.6], [-1.7, -2.8], [1.7, -2.8]]) { add(P, tube(.75, .5, { seg: 20 }), '#222228', sx, .75, sz, 0, 0, 90); add(P, tube(.36, .52, { seg: 16 }), '#cfd4de', sx, .75, sz, 0, 0, 90); }
  for (const sx of [-1.2, 1.2]) add(P, ball(.25, { shade: 0 }), glowing('#fff4c8', 1.5), sx, 1.7, 4.2).castShadow = false;
  return P;
}
function clockPost(parent, x, z, yaw) {
  const C = group(parent, x, 0, z); C.rotation.y = yaw * D; add(C, tube(.18, 7), '#2b2f3d', 0, 3.5, 0);
  add(C, block(2.6, 2.6, .6, { r: .3 }), '#2b2f3d', 0, 7.6, 0);
  C.face = add(C, new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshBasicMaterial({ map: paint(256, 256, (c) => {
    c.fillStyle = '#fff8e0'; c.beginPath(); c.arc(128, 128, 124, 0, TAU); c.fill(); c.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.fillRect(128 + Math.sin(a) * 104 - 5, 128 - Math.cos(a) * 104 - 5, 10, 10); }
    c.fillRect(122, 34, 12, 96); c.fillRect(120, 56, 16, 74); c.beginPath(); c.arc(128, 128, 12, 0, TAU); c.fill(); }) }), 0, 7.6, .31);
  return C;
}
truck.position.set(2.4, 0, 0);
const ME_O = { shirt: '#ff8a1f', pants: '#1e1e24', hair: ['curly', '#1e1410'], hat: undefined, shoes: '#2f7be0', skin: '#a8714a', glasses: undefined, face: { brow: '#1e1410' }, hoodie: false, pack: false, print: ['zigzag', '#ff8a1f', '#ffffff', 2] };
const me = ghostable(person(ST, 0, ME_O));
const gpa = ghostable(person(ST, 101, { shirt: '#b5501f', pants: '#5a4632', hair: ['short', '#d8d8de'], hat: undefined, glasses: '#2b2b2b', skin: '#f5c79f', pack: false, hoodie: false, face: { brow: '#d8d8de' }, print: ['plaid', '#b5501f', '#2b2b35', 7] }, 1.1));
const lady = ghostable(person(ST, 102, { shirt: '#16a3a3', skirt: '#7a2a3a', hair: ['bob', '#d8d8de'], hat: undefined, glasses: '#2b2b2b', skin: '#ffd9b8', pack: false, face: { brow: '#d8d8de' }, print: ['dots', '#16a3a3', '#ffffff', 8] }, 1.05));
const mom = person(ST, 113, { shirt: '#c8102e', skirt: '#2e3f66', hair: ['bob', '#6b3a1f'], hat: undefined, skin: '#a8714a', glasses: undefined, pack: false, phones: null, face: { brow: '#3a2214' }, print: ['hearts', '#c8102e', '#ffffff', 9] }, 1.1);
const dad = person(ST, 104, { shirt: '#3a3f55', hair: ['short', '#1e1410'], hat: undefined, skin: '#a8714a', glasses: undefined, pack: false, face: { brow: '#1e1410' }, print: ['camo', '#3a3f55', '#5a6a4a', 10] }, 1.15);
const sis = person(ST, 105, { shirt: '#ffc627', skirt: '#8d55ff', hair: ['buns', '#1e1410'], hat: undefined, skin: '#a8714a', pack: false, face: { brow: '#1e1410', blush: true }, print: ['stripes', '#ffc627', '#ffffff', 11] }, .9);
const extras = [106, 107].map((sd) => person(ST, sd));
const cones = [cone(me.elbowR, null, '#7a4a2a'), cone(gpa.elbowR, null, '#ff8fb5')]; for (const c of cones) { c.position.set(0, -1.2, .35); c.rotation.x = -.3; }
const keys = group(gpa.elbowR, 0, -1.25, .3); add(keys, once('keyring', () => shaded(new THREE.TorusGeometry(.16, .04, 6, 16), 0)), '#d8d8de'); add(keys, block(.1, .45, .04, { r: .02 }), '#ffd23f', 0, -.3, 0);
const truck2 = pickup(ST, -2.6, 22, 0);
const clock = clockPost(ST, -7.2, 9.6, 90);
me.noCollide = false;

const caps = refCaptions(WORDS, { y: 1400 });
ST.children.filter((m) => m.isMesh && m.geometry.type === 'ConeGeometry' && Math.abs(m.position.z - 10) < .5 && m.position.y > 5).forEach((m) => { m.visible = false; });
const flash = overlay('#ff2a2a');
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const FADE1 = L(1) + 1.4, TURN = L(2), ICE = L(3), DRIVE = WT('almost') - .3, DUSK = L(4) + 1.6, HUG = LS(4) - .1, WHIS = L(5), CLK = L(6), STILL = WT('stopped') + .2,
  FAM = L(7), MOM = L(8), HANDS = L(9), WIDE = WT('fading') - .2;
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, 13.4, 7.4, 2.2, 6.4, 3.6, 10], [L(1), 13.0, 7.2, 2.8, 6.4, 3.6, 10]] },                       // squats; a glowing lady waves
  { t0: L(1), close: true, cam: [[L(1), 9.0, 5.4, 7.6, 6.6, 4.4, 14], [FADE1, 9.0, 5.3, 8.2, 6.6, 4.4, 14]] },                     // huss: she came back
  { t0: FADE1, close: true, night: true, cam: [[FADE1, 9.0, 5.3, 8.2, 6.6, 4.4, 14], [TURN, 8.8, 5.2, 8.8, 6.6, 4.4, 14]] },        // midnight: she fades
  { t0: TURN, cam: [[TURN, -1.0, 6.6, 6.0, 6.0, 4.2, 13], [ICE, -.4, 6.4, 6.8, 6.0, 4.2, 13]] },                                    // grandpa's turn, on our walk
  { t0: ICE, cam: [[ICE, 16.0, 6.6, 5.0, 6.6, 4.4, 1.0], [DRIVE, 15.6, 6.4, 5.4, 6.6, 4.4, 1.0]] },                    // ice cream together
  { t0: DRIVE, cam: [[DRIVE, 6.6, 6.4, 31, -.2, 3.8, 22.6], [DUSK, 6.0, 6.2, 30, -.2, 3.8, 22.6]] },                                   // he almost lets me drive
  { t0: DUSK, dusk: true, cam: [[DUSK, -.8, 7.6, 4.4, 7.0, 4.0, 13], [HUG, -.2, 7.4, 5.4, 7.0, 4.0, 13]] },                        // the day runs out
  { t0: HUG, night: true, close: true, cam: [[HUG, .4, 5.8, 12.8, 7.4, 4.6, 12.8], [WHIS, 1.2, 5.7, 12.8, 7.4, 4.6, 12.8]] },     // midnight hug
  { t0: WHIS, night: true, close: true, cam: [[WHIS, 2.6, 5.8, 13.4, 7.4, 5.0, 13.4], [CLK, 3.0, 5.8, 13.4, 7.4, 5.0, 13.4]] },    // "don't let them give you yours"
  { t0: CLK, night: true, close: true, cam: [[CLK, -1.4, 7.4, 9.0, -7.0, 7.4, 9.6], [STILL, -1.8, 7.4, 9.2, -7.0, 7.4, 9.6]] },    // the clock stops
  { t0: STILL, night: true, close: true, cam: [[STILL, 1.6, 5.2, 14.8, 7.4, 4.6, 14], [FAM, 2.0, 5.2, 14.6, 7.4, 4.6, 14]] },      // grandpa is still there
  { t0: FAM, night: true, cam: [[FAM, -6.4, 6.4, 23.2, 6.2, 4.4, 23.2], [MOM, -5.6, 6.3, 23.2, 6.2, 4.4, 23.2]] },                 // my family, staring at me
  { t0: MOM, night: true, close: true, cam: [[MOM, 1.8, 5.4, 23.2, 6.2, 4.8, 23.2], [HANDS, 2.2, 5.4, 23.2, 6.2, 4.8, 23.2]] },    // "Honey. He came back for you."
  { t0: HANDS, night: true, close: true, cam: [[HANDS, -2.0, 5.4, 12.4, 3.2, 3.8, 12], [WIDE, -1.6, 5.2, 12.3, 3.2, 3.6, 12]] },   // my hands are fading
  { t0: WIDE, night: true, close: true, cam: [[WIDE, -3.2, 6.2, 10.4, 4.8, 4.4, 13.4], [VO, -1.8, 6.0, 11.0, 4.8, 4.4, 13.4]] },   // grandpa smiles behind me
];
function update(t, shot) {
  const night = !!shot.night;
  const hide = (k, v) => { k.root.visible = v; };
  me.root.visible = true; gpa.root.visible = true;
  // opener / day street
  if (t < L(1)) pose(me, { ...OPENERS.franticSquats(t), x: 6.8, z: 5.6, yaw: 90 });
  else if (t < TURN) hide(me, false);
  else if (t < ICE) { const k = smooth(TURN - .1, TURN + 1.1, t); pose(me, { ...(k < 1 ? POSES.run(t * 9) : POSES.stand(t)), x: lerp(-4, 2.4, k), z: 12.6, yaw: 90, face: 'happy' }); }
  else if (t < DRIVE) pose(me, { ...POSES.stand(t), x: 6.6, z: -1.2, yaw: 80, face: 'happy', armR: [70, 0, 50] });
  else if (t < DUSK) { const no = t > WT('almost') + .3; pose(me, { ...POSES.sit(t), x: -1.8, y: -.8, z: 21.6, yaw: 0, face: no ? 'awkward' : 'happy', armL: [60, 4, 40], armR: [60, 4, 40] }); }
  else if (t < HUG) pose(me, { ...POSES.stand(t), x: 7.4, z: 11.0, yaw: -110, face: 'smile' });
  else if (t < CLK) pose(me, { ...POSES.stand(t), x: 7.4, z: 11.4, yaw: 0, face: t > WHIS ? 'worry' : 'sad', armL: [80, -20, 50], armR: [80, -20, 50] });
  else if (t < HANDS) hide(me, false);
  else { const lk = t > HANDS; pose(me, { ...POSES.stand(t), x: 3.2, z: 12, yaw: t < WIDE ? -90 : -60, face: 'shock', armL: [72, 8, 50], armR: [72, 8, 50], head: [t < WIDE ? 24 : 0, 0, 0] }); }
  me.noCollide = t >= DRIVE && t < DUSK || t >= HUG && t < CLK;        // in the truck seat / hugging grandpa
  const fd = t > HANDS ? smooth(HANDS + .3, HANDS + 1.6, t) : 0; me.glow(.5 * fd, 1 - .45 * fd);
  cones[0].visible = t >= ICE && t < DRIVE; cones[1].visible = cones[0].visible; keys.visible = t >= DRIVE && t < DUSK;
  // grandpa (glows a little: he came back)
  gpa.glow(.3, 1); gpa.noCollide = t >= HUG && t < CLK;
  if (t < TURN) hide(gpa, false);
  else if (t < ICE) pose(gpa, { ...POSES.stand(t), x: 7.4, z: 12.8, yaw: -90, face: 'happy', armR: [150 + 18 * Math.sin(t * 10), 10, 20] });
  else if (t < DRIVE) pose(gpa, { ...POSES.stand(t), x: 6.6, z: 3.2, yaw: 100, face: 'happy', armR: [70, 0, 50] });
  else if (t < DUSK) { const no = t > WT('almost') + .3; pose(gpa, { ...POSES.stand(t), x: 1.6, z: 21.0, yaw: -30, face: no ? 'grin' : 'smile', armR: no ? [150, 10, 20] : [60, 0, 40] }); }
  else if (t < HUG) pose(gpa, { ...POSES.stand(t), x: 7.4, z: 15.4, yaw: -70, face: 'smile' });
  else if (t < CLK) pose(gpa, { ...POSES.stand(t), x: 7.4, z: 14.1, yaw: 180, lean: 8, face: t > WHIS ? 'worry' : 'sad', armL: [80, -25, 55], armR: [80, -25, 55], head: [t > WHIS ? 10 : 0, 0, t > WHIS ? -12 : 0] });
  else pose(gpa, { ...POSES.stand(t), x: 7.4, z: 14, yaw: -90, face: t > WIDE ? 'creep' : 'smile' });
  if (t >= CLK && t < STILL) hide(gpa, false);
  // the lady who came back: waves by day, fades at midnight
  const lf = smooth(FADE1 + .2, TURN - .1, t);
  pose(lady, { ...POSES.stand(t, 2), x: 6.6, z: 14, yaw: 159, face: t > FADE1 ? 'sad' : 'happy', armR: t < FADE1 ? [150 + 18 * Math.sin(t * 10), 10, 20] : [4, 6, 8] });
  lady.glow(.35 + .6 * lf, 1 - lf); lady.root.visible = t < TURN && lf < .98;
  // family on the walk at night
  [[mom, 23.2, 'cry'], [dad, 28.2, 'sad'], [sis, 18.6, 'cry']].forEach(([k, z, f], i) => { pose(k, { ...POSES.stand(t, i), x: 6.2, z, yaw: -90 + (i ? (z > 23 ? -8 : 8) : 0), face: k === mom && t > MOM ? talk(t, LS(8), LE(8), 'cry', 'sad') : f }); hide(k, t >= FAM); });
  extras.forEach((k, i) => { pose(k, { ...POSES.stand(t, i + 3), x: 7, z: .4 - (i + 1) * 4.4, yaw: 100, face: i ? 'smile' : 'grin' }); hide(k, t < TURN && !night); });
  truck.visible = !night; truck2.visible = t >= DRIVE - .01 && t < DUSK + .01;
  flash(t > WT('fading') && t < WT('fading') + .1 ? .25 : 0);
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  sky.visible = !!(shot.night || shot.dusk);
  if (shot.night) setLook({ sky: '#10143a', sun: .3, hemi: .55, sunColor: '#9fb4ff', ground: '#2a3a4a', at: [0, 0, 10], shadow: [-30, 30, 30, -40] });
  else if (shot.dusk) setLook({ ...DAY_LOOK, sky: '#ff9a6a', sun: 1.0, hemi: .6, sunColor: '#ffb070', ground: '#6aa84a', at: [0, 0, 10], shadow: [-30, 30, 30, -40] });
  else setLook({ ...DAY_LOOK, sky: '#8fd0ff', sun: 1.6, hemi: .8, sunColor: '#ffe4c0', ground: '#7cc95a', at: [0, 0, 0], shadow: [-30, 30, 30, -40] });
  lamps.forEach((l) => { l.l.intensity = shot.night ? 26 : shot.dusk ? 10 : 0; });
  winMeshes.forEach((m) => { m.material = shot.night || shot.dusk ? winNight : winDay; });
  scene.fog = new THREE.Fog(shot.night ? '#1a1f4a' : shot.dusk ? '#e8a080' : '#cfe8ff', 50, 170);
  update(t, shot);
  const c = camFrom(shot.cam, t); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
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
