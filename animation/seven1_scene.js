// ##### SEVEN UPGRADES (Dec 21 2026): the Roblox half of a bait-and-switch edit, 18 s. Ends on "I'm special.", goes quiet and dark, then the edit starts #####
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

// ---------- props: summer houses, lamps, bus stop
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

// ---------------- THE STREET (x = 0): summer, green lawns, flower boxes, bunting, the upgrade shop
const ST = group(scene, 0, 0, 0);
add(ST, block(240, 1, 200, { r: .02, shade: 0 }), plastic('#7cc95a', { rough: .95 }), 0, -.5, 0).castShadow = false;
add(ST, block(9, 1, 200, { r: .02, shade: 0 }), '#5a5d68', 0, -.44, 0).castShadow = false;
for (const sd of [-1, 1]) add(ST, block(3, 1, 200, { r: .1, shade: 0 }), '#d8dce4', sd * 6, -.3, 0).castShadow = false;
for (let z = -90; z < 90; z += 5) add(ST, block(.3, .04, 2.4, { r: .01, shade: 0 }), '#ffd23f', 0, .08, z).castShadow = false;
const HOUSES = [[-15, 6, '#f2d27a', '#8c3b3b'], [-15, -12, '#a0c8e8', '#3a4a7a'], [-15, 24, '#e8a0a0', '#5a2a2a'], [15, -4, '#b4e0a0', '#2f5a3a'], [15, 14, '#c8b4e8', '#4a3a6a'], [15, -22, '#f4f4f4', '#8c3b3b'], [-15, -30, '#ffd9a8', '#7a4a2a'], [15, 32, '#9fd8d2', '#2a4a5a']];
const houses = HOUSES.map(([x, z, c, r], i) => summerHouse(ST, x, z, x < 0 ? 90 : -90, c, r, i + 3));
const lamps = [[-8.4, 14], [8.4, -1.6], [-8.4, -6], [8.4, -16], [-8.4, -26], [8.4, 24]].map(([x, z]) => lamp(ST, x, z));
for (const [x, z, s] of [[-24, 40, 1.6], [26, -40, 1.5], [-22, -4, 1.3], [24, 6, 1.4], [-26, 16, 1.2], [25, 24, 1.3]]) PROPS.tree(ST, x, z, s);
for (const z of [-40, -20, 0, 20, 40]) for (const sd of [-1, 1]) { if (z === 0 && sd > 0) continue;   // the upgrade shop stands here
  const f = group(ST, sd * 9.6, 0, z); for (let i = 0; i < 6; i++) add(f, block(.25, 1.6, .25, { r: .05 }), '#ffffff', 0, .8, i * 1.4 - 3.5); add(f, block(.12, .2, 8, { r: .03 }), '#ffffff', 0, 1.2, 0); }
{ const cols = ['#ff4f8b', '#ffd23f', '#3bb0ff', '#3fb65a', '#8d55ff']; for (const z of [-10, 10]) for (let i = 0; i < 16; i++) { const x = -8.4 + i * 16.8 / 15, y = 7.2 - 1.2 * Math.sin(Math.PI * i / 15); const fl = add(ST, once('flag', () => shaded(new THREE.ConeGeometry(.3, .6, 3).rotateX(Math.PI), 0)), cols[i % 5], x, y - .3, z); fl.castShadow = false; } }
const bus = group(ST, -7.6, 0, -14); add(bus, tube(.1, 5), '#cfd4de', 0, 2.5, 2.6); add(bus, block(.1, 1.2, 1.2, { r: .5 }), '#2f7be0', 0, 5, 2.6); add(bus, block(1.2, .25, 3.6, { r: .08 }), '#8a5a35', -.8, 1.4, -1); for (const z of [-2.4, .4]) add(bus, block(.25, 1.4, .25, { r: .04 }), '#2b2f3d', -.8, .7, z);
const sky = add(scene, new THREE.SphereGeometry(230, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#10143a'); g.addColorStop(.45, '#2a2f6a'); g.addColorStop(.52, '#5a3a70'); g.addColorStop(1, '#5a3a70'); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) }));
sky.castShadow = false; sky.renderOrder = -2;

// ---------------- ROBOT PARTS
const METAL = plastic('#b9c2d0', { rough: .3 }), DARK = plastic('#30343f', { rough: .45 }), VOLT = glowing('#d8ff3a', 1.5), CYAN = glowing('#4fe3ff', 1.5), HOT = glowing('#ff8a2a', 1.6);
const remat = (root, mat) => root.traverse((m) => { if (m.isMesh) m.material = mat; });
function robotArm(K, side, glow, big = 1) {
  const el = K['elbow' + side], sh = K['arm' + side]; remat(sh, METAL); el.scale.setScalar(big);
  add(sh, ball(.56), DARK, 0, .22, 0); add(el, block(.98, .2, 1.0, { r: .05 }), DARK, 0, .02, 0); add(el, block(.88, .12, .9, { r: .03 }), glow, 0, -.3, 0); add(el, block(.88, .12, .9, { r: .03 }), glow, 0, -.62, 0);
  for (const x of [-.25, 0, .25]) add(el, block(.18, .22, .9, { r: .05 }), DARK, x, -.95, 0);
}
function robotLegs(K, glow) { for (const S of ['L', 'R']) { remat(K['leg' + S], METAL); const kn = K['knee' + S]; add(kn, block(1.06, .34, 1.06, { r: .08 }), DARK, 0, .02, .04); add(kn, block(1.02, .12, 1.02, { r: .03 }), glow, 0, -.3, 0); add(kn, block(1.1, .4, 1.24, { r: .1 }), DARK, 0, -.83, .05); } }
function partyHat(K, c) { add(K.head, once('phat', () => shaded(new THREE.ConeGeometry(.42, .95, 20), .1)), c, 0, 1.1, 0); add(K.head, ball(.15), '#ffffff', 0, 1.6, 0); }
function gift(parent, c, r, s = 1) { const g = group(parent); add(g, block(1.2, 1, 1.2, { r: .06 }), c, 0, 0, 0); add(g, block(.24, 1.04, 1.24, { r: .02 }), r); add(g, block(1.24, 1.04, .24, { r: .02 }), r); for (const q of [-1, 1]) add(g, ball(.2), r, q * .2, .6, 0).scale.set(1.3, .7, .7); g.scale.setScalar(s); return g; }

// ---------------- THE UPGRADE SHOP: one robot part each, says so on the sign (the rule on mute)
const SHOP = group(ST, 9.6, 0, 5); SHOP.rotation.y = -90 * D;                       // faces the street; local x runs along the road
add(SHOP, block(7.6, 2.6, 2.4, { r: .1 }), '#2f7be0', 0, 1.3, 0); add(SHOP, block(8, .3, 3, { r: .06 }), '#ffffff', 0, 2.7, .1);
add(SHOP, block(7.6, 6, .3, { r: .05 }), '#25305a', 0, 5, -1.2); for (const q of [-1, 1]) add(SHOP, block(.35, 5.6, .35, { r: .05 }), '#ffd23f', q * 3.75, 5.4, 1.1);
for (let i = 0; i < 10; i++) add(SHOP, block(.8, .14, 3.2, { r: .03 }), i % 2 ? '#ffffff' : '#e0262b', -3.6 + i * .8, 8.1, .3, 14);
PROPS.poster(SHOP, 0, 9.7, 1.0, 0, (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b1b22'; c.textAlign = 'center'; c.font = '900 40px sans-serif'; c.fillText('UPGRADES', w / 2, h * .48); c.fillStyle = '#e0262b'; c.font = '900 27px sans-serif'; c.fillText('ONE PER BIRTHDAY', w / 2, h * .86, w * .94); }, 7.6, 2.7);
lights(SHOP, [[-3.9, 11.3, 1.1], [3.9, 11.3, 1.1]], 16, 1.8); lights(SHOP, [[-3.9, 8.1, 1.9], [3.9, 8.1, 1.9]], 16, 1.8);
for (let i = 0; i < 4; i++) { const g = group(SHOP, -2.7 + i * 1.8, 5.2, -.8); if (i % 2) { add(g, block(.6, 1.1, .5, { r: .08 }), METAL, 0, .5, 0); add(g, ball(.36), DARK, 0, -.1, 0); add(g, block(.6, 1.0, .5, { r: .08 }), METAL, 0, -.7, 0); add(g, block(.9, .3, .9, { r: .08 }), DARK, 0, -1.3, .2); } else { add(g, ball(.4), DARK, 0, 1, 0); add(g, block(.55, 1.1, .5, { r: .08 }), METAL, 0, .3, 0); add(g, block(.62, .14, .56, { r: .03 }), i ? CYAN : HOT, 0, .1, 0); add(g, block(.66, .6, .5, { r: .08 }), DARK, 0, -.6, 0); } }
{ const cs = ['#e0262b', '#3fb65a', '#8d55ff', '#ffd23f']; for (let i = 0; i < 4; i++) gift(SHOP, cs[i], cs[(i + 3) % 4], .75).position.set(-2.8 + i * 1.85, 3.25, .4); }
{ const cs = ['#ff4f8b', '#ffd23f', '#3bb0ff', '#3fb65a', '#8d55ff', '#ff8a1f']; for (const [x, z] of [[-4.6, 1.4], [4.6, 1.4]]) for (let i = 0; i < 5; i++) { const bx = x + Math.sin(i * 2.1) * .6, by = 6 + i * .75; add(SHOP, ball(.5), cs[(i + (x > 0 ? 2 : 0)) % 6], bx, by, z + Math.cos(i * 2.1) * .5).scale.y = 1.2; add(SHOP, tube(.02, by - 1), '#ffffff', (bx + x) / 2, by / 2, z); } }

// ---------------- THE CLASSROOM (its own place at x = 300; students face -z toward the board)
const CX = 300, CLASS = group(scene, CX, 0, 0);
makeRoom(CLASS, { w: 22, d: 32, back: -14, wall: '#bfe0d8', ceiling: '#f4ecdc', lamps: 2, floor: '#b98a5c' });
chalkboard(CLASS, 0, 7.4, -13.8, 11, 4.4, (c, w, h) => { chalk(c, 'WELCOME', w / 2, h * .22, h * .22, '#ffd23f', 5); chalk(c, 'NEW KID', w / 2, h * .62, h * .26, '#ffffff', 9); });
PROPS.bigDesk(CLASS, -7, -9.4); PROPS.apple(CLASS, -8.4, 2.9, -9.4); PROPS.globe(CLASS, -5.2, 2.9, -9.4); PROPS.books(CLASS, -7, 2.9, -9.6);
for (const z of [-5, 4]) PROPS.window(CLASS, -10.85, 6.4, z, 90); { const dr = PROPS.door(CLASS, 0, 0); dr.position.set(10.85, 0, -9); dr.rotation.y = -90 * D; }
PROPS.clock(CLASS, 8, 9.6, -13.8, 8, 55); PROPS.bunting(CLASS, -10.5, 10.5, 11.6, -13.2, 14); PROPS.shelf(CLASS, 10.2, 5, -90, 6);
PROPS.poster(CLASS, 10.8, 7.4, 0, -90, (c, w, h) => { c.fillStyle = '#e0262b'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '900 50px sans-serif'; c.textAlign = 'center'; ['ONE KID', 'ONE', 'UPGRADE'].forEach((q, i) => c.fillText(q, w / 2, 110 + i * 78, w * .9)); }, 3.4, 4.2);
{ const cs = ['#ff4f8b', '#ffd23f', '#3bb0ff', '#8d55ff']; for (let i = 0; i < 4; i++) add(CLASS, block(1.6, 2.1, .06, { r: .02 }), cs[i], i < 2 ? -9.2 + i * 2 : 6.4 + (i - 2) * 2, 5.4 + (i % 2) * .4, -13.85, 0, 0, i % 2 ? 4 : -4); }
const SEATS = [[-6, 0], [0, 1.4], [6, 0], [-6, 7], [0, 8.4], [6, 7]];
for (const [x, z] of SEATS) { PROPS.desk(CLASS, x, z - 1.7, 180); PROPS.chair(CLASS, x, z + .3, 180, '#e07a3a'); }

ST.children.filter((m) => m.isMesh && m.geometry.type === 'ConeGeometry' && Math.abs(Math.abs(m.position.z) - 10) < .5 && m.position.y > 5).forEach((m) => { m.visible = false; });   // this bunting blocked the close-ups

// ---------------- CAST (new seeds)
const ME_O = { shirt: '#e0262b', pants: '#2e3f66', hair: ['swoop', '#6b3a1f'], shoes: '#f2f2f2', skin: '#f5c79f', hat: undefined, glasses: undefined, pack: undefined, skirt: undefined, scarf: null, hoodie: true, face: { brow: '#4a2a17', freckles: true }, print: ['logo', '#e0262b', '#ffffff', 2] };
const me = person(ST, 201, ME_O); me.root.name = 'me'; partyHat(me, '#ffd23f');
const queue = [202, 203].map((sd, i) => { const k = person(ST, sd, { hat: undefined, scarf: null, hair: [['curly', '#1e1410'], ['buns', '#e8c36a']][i] }); partyHat(k, ['#3bb0ff', '#ff4f8b'][i]); return k; });
queue.forEach((k, i) => { const g = gift(k.trunk, ['#3fb65a', '#8d55ff'][i], '#ffffff', .8); g.position.set(0, .95, 1.35); });
const eli = person(ST, 205, { shirt: '#ff8a1f', pants: '#1e1e24', hair: ['short', '#111111'], skin: '#a8714a', hat: undefined, pack: undefined, glasses: undefined, scarf: null, hoodie: false, skirt: undefined, face: { brow: '#111' }, print: ['zigzag', '#ff8a1f', '#ffffff', 4] }); robotLegs(eli, HOT);
const sis = person(ST, 206, { shirt: '#ff6fa5', skirt: '#4a3a8a', hair: ['pony', '#6b3a1f'], skin: '#f5c79f', hat: undefined, pack: undefined, glasses: undefined, scarf: null, hoodie: false, face: { brow: '#4a2a17', blush: true }, print: ['hearts', '#ff6fa5', '#ffffff', 1] }); robotArm(sis, 'R', CYAN, 1.45);
const mom = person(ST, 207, { shirt: '#16a3a3', pants: '#5a4632', hair: ['long', '#6b3a1f'], skin: '#f5c79f', hat: undefined, pack: undefined, glasses: undefined, scarf: null, hoodie: false, skirt: undefined, face: { brow: '#4a2a17' }, print: ['dots', '#16a3a3', '#ffffff', 1] }, 1.15);
const seated = SEATS.map(([x, z], i) => { const o = i === 1 ? ME_O : {}, k = person(CLASS, i === 1 ? 201 : 210 + i, { hat: undefined, scarf: null, ...o }); if (!i) robotArm(k, 'L', HOT); if (i === 5) robotArm(k, 'R', CYAN); if (i === 2) { add(k.head, tube(.24, .12), DARK, .28, .06, .72, 90, 0, 0); add(k.head, tube(.15, .14), glowing('#ff3b3b', 1.6), .28, .06, .74, 90, 0, 0); } return k; });
const teach = person(CLASS, 220, { shirt: '#7a4aa0', pants: '#2b2b35', skirt: '#2b2b35', hair: ['bob', '#9a9aa4'], glasses: '#2b2b2b', skin: '#e8b48a', hat: undefined, pack: undefined, scarf: null, hoodie: false, face: { brow: '#7a7a84' }, print: ['plaid', '#7a4aa0', '#e8c36a', 1] }, 1.15);
// SEV, the new kid (our own character): copper curls, teal coat, orange scarf, brass-and-wood limbs, seven round lamps in his chest
const BRASS = plastic('#c98a3c', { rough: .35 }), WOOD = plastic('#5a3626', { rough: .7 }), AMBER = glowing('#ffb547', 1.5);
const NK = makeKid({ skin: '#f0bd94', shirt: '#167a78', pants: '#5b3a5e', shoes: '#5a3626', hair: ['curly', '#c4562a'], face: { brow: '#8a3a1a', freckles: true } }); CLASS.add(NK.root);
robotArm(NK, 'L', AMBER); robotArm(NK, 'R', AMBER); robotLegs(NK, AMBER); for (const j of ['armL', 'armR', 'legL', 'legR']) NK[j].traverse((m) => { if (m.isMesh) m.material = m.material === METAL ? BRASS : m.material === DARK ? WOOD : m.material; });
for (const S of ['L', 'R']) NK['arm' + S].children.find((m) => m.isMesh).material = plastic('#167a78');
add(NK.trunk, once('sevscarf', () => { const g = new THREE.TorusGeometry(.66, .2, 12, 36); g.rotateX(Math.PI / 2); g.scale(1, .85, .8); return shaded(g, .2); }), plastic('#ff7a2f', { rough: .9 }), 0, 1.98, .02);
add(NK.trunk, tube(.68, .12), WOOD, 0, .98, .52, 90, 0, 0); add(NK.trunk, tube(.6, .14), BRASS, 0, .98, .53, 90, 0, 0);
const lampsC = [[0, 0], ...[0, 1, 2, 3, 4, 5].map((i) => [.39 * Math.sin(i * 60 * D), .39 * Math.cos(i * 60 * D)])].map(([x, y]) => { const m = new THREE.MeshBasicMaterial({ color: '#ffb547' }); add(NK.trunk, ball(.135, { shade: 0 }), m, x, .98 + y, .62).castShadow = false; return m; });
const nkL = new THREE.PointLight('#ffb547', 0, 9, 1.6); NK.trunk.add(nkL); nkL.position.set(0, 1.1, 1.9);

// doors my sister pulled off, and the one she is holding
const doorAt = (parent, c) => { const g = group(parent); add(g, block(1.9, 4, .18, { r: .05 }), c, 0, 0, 0); for (const y of [-.95, .95]) add(g, block(1.3, 1.4, .06, { r: .03 }), '#ffffff', 0, y, .1); add(g, ball(.14), '#ffd667', .7, -.1, .2); return g; };
const pile = [['#5a2a2a', -8.3, 1.98, 12.6, -14, 60], ['#2f5a3a', -8.0, 1.98, 14.9, -12, 100], ['#3a4a7a', -8.8, .14, 17.6, -90, 20], ['#7a4a2a', -8.6, .34, 17.4, -90, 48]].map(([c, x, y, z, rx, ry]) => { const d = doorAt(ST, c); d.rotation.order = 'YXZ'; d.position.set(x, y, z); d.rotation.set(rx * D, ry * D, 0); return d; });
const held = doorAt(ST, '#8c3b3b');

// ---------------- time line
const caps = refCaptions(WORDS, { y: 1180, size: 88 });
const NOW = WT('now') - .06, WE = WT('we') - .06, NEWK = L(4), HE7 = WT('he', 2) - .06, ARMS = L(5), LEGS = WT('robot', 3) - .06, EVEN = WT('even') - .06, TEACH = L(6), SMILE = L(7), SPEC1 = L(8), HUSH = LE(8) + .05, GLOW = LE(8) + 1.45;   // HUSH: sound and classroom drop away. GLOW: his eyes go out and the smile goes with them
const C = (k) => [k[0], k[1] + CX, k[2], k[3], k[4] + CX, k[5], k[6]];                // classroom cameras are written in room coordinates
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, -9.5, 7.6, 6.4, 5.5, 5.0, 5], [1.35, -8.6, 7.2, 6.0, 5.5, 5.0, 5]] },                 // frantic squats in front of the shop
  { t0: 1.35, cam: [[1.35, -3.5, 8.2, 11, 7.5, 5.6, 4.6], [L(1), -3.0, 8.0, 9.6, 7.5, 5.6, 4.6]] },                      // the shop: one per birthday
  { t0: L(1), close: true, cam: [[L(1), 5.0, 3.6, 17.2, .3, 2.6, 11], [NOW, 4.2, 3.4, 16.8, .3, 2.6, 11]] },               // robot legs jogging on the spot
  { t0: NOW, cam: [[NOW, 6.6, 7.6, -13, 0, 3, 4], [L(2), 6.0, 7.2, -12, 0, 3, 4]] },                                    // he can't stop
  { t0: L(2), close: true, cam: [[L(2), 3.6, 5.8, 11.6, -5.4, 4.1, 7.6], [WE, 2.8, 5.6, 11.2, -5.4, 4.1, 7.6]] },        // the arm
  { t0: WE, cam: [[WE, 7.4, 8.6, 13.4, -7.0, 4.6, 9.2], [L(3), 6.6, 8.4, 13.0, -7.0, 4.6, 9.2]] },                         // no doors anymore
  { t0: L(3), close: true, cam: [[L(3), -1.0, 6.0, 9.8, -8, 4.9, 6.6], [NEWK, -1.6, 5.9, 9.4, -8, 4.9, 6.6]] },           // Mom
  { t0: NEWK, room: true, cam: [C([NEWK, -2.6, 7.4, 4.4, 3.4, 4.2, -9]), C([HE7, -3.0, 7.0, 3.0, .6, 4.2, -9])] },         // he walks in past the board
  { t0: HE7, room: true, low: true, close: true, cam: [C([HE7, 1.6, 2.4, -.6, 0, 4.2, -9]), C([ARMS, 1.2, 2.5, -1.6, 0, 4.2, -9])] },   // seven
  { t0: ARMS, room: true, close: true, cam: [C([ARMS, 3.6, 5.0, -4.4, .5, 3.7, -9]), C([LEGS, 3.0, 4.9, -4.8, .5, 3.7, -9])] },
  { t0: LEGS, room: true, low: true, close: true, cam: [C([LEGS, -3.4, 1.7, -4.0, 0, 1.9, -9]), C([EVEN, -2.8, 1.7, -4.4, 0, 1.9, -9])] },
  { t0: EVEN, room: true, close: true, cam: [C([EVEN, 1.8, 4.6, -4.2, 0, 3.6, -9]), C([TEACH, .8, 4.2, -5.4, 0, 3.5, -9])] },      // the seven lamps in his chest
  { t0: TEACH, room: true, close: true, cam: [C([TEACH, -2.4, 6.2, -4.6, -7, 5.2, -11.6]), C([SMILE, -2.9, 6.1, -5.2, -7, 5.2, -11.6])] },
  { t0: SMILE, room: true, close: true, cam: [C([SMILE, -1.2, 5.6, -3.0, 0, 4.4, -9]), C([SPEC1, -.8, 5.4, -4.0, 0, 4.4, -9])] },   // he just smiled
  { t0: SPEC1, room: true, low: true, close: true, cam: [C([SPEC1, .9, 4.6, -3.0, 0, 4.2, -9]), C([VO, .1, 4.75, -5.6, 0, 4.4, -9])] },   // "I'm special": push in and never cut away again
];
const walk = (ph, a = 1) => { const s = Math.sin(ph), c = Math.cos(ph); return { legL: [28 * s * a, 1, 6 + 26 * a * Math.max(0, c)], legR: [-28 * s * a, 1, 6 + 26 * a * Math.max(0, -c)], armL: [-24 * s * a, 6, 14], armR: [24 * s * a, 6, 14], roll: 2 * c * a }; };
const speed = overlay('#ffffff'), gone = overlay('#000000'), hushL = new THREE.PointLight('#9fb8ff', 0, 7, 1.4); CLASS.add(hushL); hushL.position.set(-1.8, 6.4, -5.6);
const eyeL = [-1, 1].map((q) => { const m = add(NK.head, ball(.085, { shade: 0 }), AMBER, q * .235, .10, .74); m.castShadow = false; m.scale.set(1, 1.5, .5); return m; });
function update(t, shot) {
  ST.visible = !shot.room; CLASS.visible = !!shot.room;
  if (!shot.room) {
    pose(me, { ...(t < L(1) ? OPENERS.franticSquats(t) : POSES.stand(t)), x: 2.6, z: 5, yaw: -90, face: t < L(1) ? 'yell' : 'shock' }); me.root.visible = t < L(1);
    queue.forEach((k, i) => { pose(k, { x: 5.2, z: i ? 9.8 : .2, yaw: -90 + (i ? 14 : -14), armL: [52, 0, 40], armR: [52, 0, 40], face: i ? 'happy' : 'grin', y: .2 * Math.abs(Math.sin(t * 8 + i)) }); k.root.visible = t < L(1); });
    if (t < NOW) pose(eli, { ...POSES.run(t * 26), x: 0, z: 11, yaw: 25, lean: 6, face: 'happy', head: [0, 0, 0] });
    else { const lap = .62, q = ((t - NOW) % lap) / lap, n = Math.floor((t - NOW) / lap) % 2; pose(eli, { ...POSES.run(t * 40), x: n ? 2.2 : -2.2, z: n ? lerp(-6, 22, q) : lerp(22, -9, q), yaw: n ? 0 : 180, lean: 22, face: 'scared', armL: [150, 20 + 14 * Math.sin(t * 40), 10], armR: [150, 20 - 14 * Math.sin(t * 40), 10] }); }
    eli.root.visible = t >= L(1) && t < L(2);
    // my sister: flexes the arm, then rips a door off and holds it up
    const up = smooth(WE + .02, WE + .22, t), inSis = t >= L(2) && t < L(3);
    pose(sis, { ...POSES.stand(t), x: -5.4, z: 8.4, yaw: t < WE ? 52 : 60, face: t < WE ? 'grin' : 'happy', armR: t < WE ? [78 + 6 * Math.sin(t * 7), 22, 84 + 12 * Math.sin(t * 7)] : [lerp(78, 172, up), 14, lerp(84, 6, up)], head: [0, 0, 0] }); sis.root.visible = inSis; held.visible = inSis && t >= WE;
    if (held.visible) { sis.root.updateMatrixWorld(true); const v = sis.elbowR.localToWorld(new THREE.Vector3(0, -1.0, 0)); held.position.set(v.x, v.y + .75, v.z); held.rotation.set(0, 60 * D, (86 + 5 * Math.sin(t * 6)) * D); }
    pile.forEach((d) => { d.visible = t >= WE; });
    pose(mom, { ...POSES.stand(t), x: -7.6, z: 6.4, yaw: 62, armL: [48, -14, 86], armR: t > L(3) + .1 ? [96, 6, 40 + 8 * Math.sin(t * 16)] : [48, -14, 86], face: Math.floor(t * 9) % 2 && t > LS(3) && t < LE(3) ? 'yell' : 'sideeye', head: [0, 0, 4] }); mom.root.visible = t >= L(3);
    return;
  }
  // classroom
  const look = t < HE7 ? lerp(-34, 0, smooth(NEWK, HE7, t)) : 0;
  seated.forEach((k, i) => { const [x, z] = SEATS[i]; pose(k, { ...POSES.sit(t, i), x, y: -.4, z, yaw: 180, head: [-4, look * (i % 3 ? .8 : .5), 0], face: t < HE7 ? ['smile', 'worry', 'smile', 'grin', 'sideeye', 'smile'][i] : ['shock', 'shock', 'worry', 'shock', 'scared', 'shock'][i], armL: [46, 4, 40], armR: [46, 4, 40] }); });
  const IN = HE7 - .12, wk = clamp((t - NEWK) / (IN - NEWK)), turned = smooth(IN - .12, IN + .12, t);
  const base = t < IN ? walk((t - NEWK) * 11) : POSES.stand(t), nk = { ...base, x: lerp(7.6, 0, wk), z: -9, yaw: lerp(-90, 0, turned), head: [0, 0, 0], face: 'smile' };
  if (t >= HE7) { const f = smooth(HE7, HE7 + .2, t); nk.armL = [lerp(0, 10, f), lerp(6, 20, f), 16]; nk.armR = nk.armL; }
  if (t >= ARMS && t < LEGS) { const f = smooth(ARMS, ARMS + .18, t); Object.assign(nk, { armL: [70 * f, 14, 78 * f + 6 * Math.sin(t * 14)], armR: [82 * f, 14, 92 * f - 6 * Math.sin(t * 14)] }); }
  if (t >= LEGS && t < EVEN) { const s = Math.sin((t - LEGS) * 16); Object.assign(nk, { legR: [Math.max(0, 44 * s), 2, Math.max(0, 60 * s)], legL: [0, 5, 0] }); }
  if (t >= SMILE) nk.face = t < WT('smiled') - .3 ? 'stare' : 'grin';
  if (t >= SPEC1) nk.face = 'smile';
  if (t >= SPEC1) { nk.face = t > LS(8) && t < LE(8) && Math.floor(t * 9) % 2 ? 'happy' : t > GLOW ? 'sad' : 'smile'; nk.head = [lerp(0, 8, smooth(GLOW, VO, t)), 0, 0]; }
  pose(NK, nk);
  eyeL.forEach((m) => { m.visible = t > SMILE && t < GLOW && nk.face !== 'happy' && nk.face !== 'stare'; });
  const n = clamp((t - EVEN - .1) / .55) * 7; lampsC.forEach((m, i) => { const on = t < EVEN ? .7 : i < n ? 1.5 : .15; m.color.set('#ffb547').multiplyScalar(on * (t > GLOW ? .1 : 1)); }); nkL.intensity = t >= EVEN && t < TEACH ? 2.5 * n / 7 : 0;
  pose(teach, { ...POSES.stand(t), x: -7, z: -11.7, yaw: t < TEACH ? 60 : 28, face: t < TEACH ? 'shock' : Math.floor(t * 9) % 2 && t > LS(6) && t < LE(6) ? 'yell2' : 'scared', armL: t >= TEACH ? [96, 26, 62 + 8 * Math.sin(t * 15)] : [2, 6, 8], armR: t >= TEACH ? [96, 26, 62 - 8 * Math.sin(t * 15)] : [2, 6, 8] });
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t); sky.visible = false;
  if (shot.room) setLook({ sky: '#dfeef0', sun: .9, hemi: .75, sunColor: '#fff0d8', ground: '#c9a07a', at: [CX, 0, -4], shadow: [-16, 16, 18, -20] });
  else setLook({ ...DAY_LOOK, sky: '#8fd0ff', sun: 1.6, hemi: .8, sunColor: '#ffe4c0', ground: '#7cc95a', at: [0, 0, 0], shadow: [-30, 30, 30, -40] });
  const dk = smooth(HUSH, HUSH + 1.1, t); if (shot.room) { stage.sun.intensity *= 1 - dk; stage.hemi.intensity *= 1 - .94 * dk; scene.environmentIntensity = .32 * (1 - .9 * dk); hushL.intensity = 22 * dk * (t > GLOW ? .45 : 1); }
  lamps.forEach((l) => { l.l.intensity = 0; }); winMeshes.forEach((m) => { m.material = winDay; });
  scene.fog = shot.room ? null : new THREE.Fog('#cfe8ff', 50, 170);
  update(t, shot);
  const c = camFrom(shot.cam, t); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  const thump = [HE7, ARMS, LEGS, EVEN + .1, WE + .15].reduce((q, h) => q + (t > h ? Math.exp(-(t - h) * 9) * Math.sin((t - h) * 60) : 0), 0); if (!shot.opener) sh = [.07 * thump, .09 * thump, 0, 1];
  camera.userData.close = !!shot.close; camera.userData.low = !!shot.low;
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.6 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  speed(t >= NOW && t < L(2) ? .12 * Math.abs(Math.sin((t - NOW) * 5)) : 0);
  gone(smooth(VO - .32, VO - .06, t));
  stage.render(); caps.forEach((f) => f(t));
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
