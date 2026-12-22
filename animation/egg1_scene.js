// ##### EDIT INTRO (Dec 21 2026): "The Last Egg", 19.4 s. A girl promises to find her baby dragon, then it cuts to our own edit of the open film Sintel (stories/last-egg/edit.json). #####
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
  return { spec: { ...s, ...over }, print: over.print || [pick(Object.keys(PRINTS)), shirt, accent, seed], scarf: 'scarf' in over ? over.scarf : r() < .55 ? pick(PAL) : null, phones: null };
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

FACES.stare = { eyes: 'wide', brow: 0, lift: 6, mouth: 'grin' }; FACES.creep = { eyes: 'dot', brow: 24, lift: -12, mouth: 'grin' }; FACES.cold = { eyes: 'shut', brow: -10, lift: 8, mouth: 'teeth' }; FACES.sad = { eyes: 'dot', brow: -20, lift: 10, mouth: 'wavy' };

function lights(parent, pts, n, k = 1.6) { const cols = ['#ff5a5a', '#5aff8a', '#ffd23f', '#5ac0ff', '#ff8be0']; for (let i = 0; i < n; i++) { const u = i / (n - 1) * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(u)), f = u - j, p = pts[j].map((v, q) => lerp(v, pts[j + 1][q], f));
  add(parent, ball(.15, { shade: 0 }), glowing(cols[i % 5], k), p[0], p[1] - 1.1 * Math.sin(f * Math.PI), p[2]).castShadow = false; } }

// ---------- EGGS, PETS, DRAGONS
function egg(parent, c, spot, s = 1) { const g = group(parent); g.scale.setScalar(s); add(g, lathe('egg', [[0, 0], [.34, .04], [.62, .28], [.74, .66], [.68, 1.08], [.46, 1.5], [.2, 1.74], [0, 1.8]], 36, .2), c); const r = rng(9);
  for (let i = 0; i < 11; i++) { const a = i * 2.4, y = .35 + (i % 5) * .27, R = Math.sqrt(Math.max(0, 1 - ((y - .7) / 1.12) ** 2)) * .72; const m = add(g, ball(.2), spot, Math.sin(a) * R * .97, y, Math.cos(a) * R * .97); m.lookAt(Math.sin(a) * R * 3, y + (y - .75) * 1.6, Math.cos(a) * R * 3); m.scale.set(.7 + r() * .5, .7 + r() * .5, .22); } return g; }
function knitHat(parent, s = 1) { const g = group(parent); g.scale.setScalar(s); add(g, lathe('khat', [[.62, 0], [.66, .1], [.62, .3], [.5, .58], [.26, .78], [0, .84]], 30, .2), plastic('#ffd23f', { rough: .95 })); add(g, lathe('khatb', [[.66, -.04], [.74, .02], [.74, .2], [.66, .26]], 30), plastic('#ffffff', { rough: .95 })); add(g, ball(.24), plastic('#ffffff', { rough: .95 }), 0, .96, 0); return g; }
function duck(parent, s = 1) { const g = group(parent); g.scale.setScalar(s); add(g, block(1, .8, 1.3, { r: .6 }), '#ffd23f', 0, .5, 0); add(g, block(.75, .75, .75, { r: .5 }), '#ffd23f', 0, 1.2, .4); add(g, block(.5, .16, .45, { r: .2 }), '#ff8a1f', 0, 1.1, .95); for (const q of [-1, 1]) { add(g, ball(.09), '#111111', q * .22, 1.36, .78); add(g, block(.14, .45, .8, { r: .3 }), '#ffb81f', q * .55, .55, -.05); } return g; }
function turtle(parent, s = 1) { const g = group(parent); g.scale.setScalar(s); add(g, ball(.8), '#2f8a4a', 0, .5, 0).scale.y = .7; for (let i = 0; i < 6; i++) add(g, ball(.2), '#1f6a38', Math.sin(i * 1.05) * .5, .86, Math.cos(i * 1.05) * .5); add(g, block(1.5, .16, 1.5, { r: .5 }), '#c9b46a', 0, .34, 0); add(g, block(.5, .5, .55, { r: .3 }), '#7cc95a', 0, .55, 1.0); for (const q of [-1, 1]) { add(g, ball(.07), '#111111', q * .15, .66, 1.27); for (const z of [-.6, .6]) add(g, block(.3, .3, .3, { r: .1 }), '#7cc95a', q * .65, .15, z); } return g; }
const wingGeo = (k) => once('wing' + k, () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(.7, .75); s.lineTo(2.3, .95); s.lineTo(2.0, .1); s.quadraticCurveTo(1.6, .22, 1.45, -.35); s.quadraticCurveTo(1.05, -.05, .8, -.55); s.quadraticCurveTo(.5, -.2, 0, -.35); return shaded(new THREE.ExtrudeGeometry(s, { depth: .06, bevelEnabled: false }), .1); });
// blocky dragon, faces +z, feet at y 0. D.flap(angle), D.head, D.jaw
function dragon(parent, c, belly, wing, { eye = '#111111', glow = 0, horns = '#fff2cf', big = false } = {}) {
  const g = group(parent), B = { root: g }, body = group(g, 0, .75, 0); B.body = body;
  add(body, block(1.05, .95, 1.5, { r: .5 }), c, 0, 0, 0); add(body, block(.75, .75, .3, { r: .3 }), belly, 0, -.05, .68); add(body, block(.72, .2, 1.3, { r: .2 }), belly, 0, -.45, 0);
  const neck = group(body, 0, .35, .6); add(neck, block(.6, .8, .6, { r: .3 }), c, 0, .2, .1);
  B.head = group(neck, 0, .72, .25); add(B.head, block(1.15, .95, .95, { r: .4 }), c, 0, .15, 0); add(B.head, block(.8, .42, .62, { r: .3 }), c, 0, -.02, .68); B.jaw = group(B.head, 0, -.24, .3); add(B.jaw, block(.72, .16, .75, { r: .1 }), belly, 0, -.04, .3);
  for (const q of [-1, 1]) {
    if (glow) add(B.head, block(.32, .2, .3, { r: .05 }), glowing(eye, glow), q * .3, .36, .42, 0, 0, q * 22); else { add(B.head, ball(.25), '#ffffff', q * .36, .32, .42); add(B.head, ball(.17), eye, q * .38, .33, .55); add(B.head, ball(.06), '#ffffff', q * .33, .41, .69); }
    add(B.head, ball(.05), '#111111', q * .17, .08, 1.0); add(B.head, once('horn', () => shaded(new THREE.ConeGeometry(.15, .55, 8), .1)), horns, q * .36, .82, -.2, -24, 0, q * -14);
    if (big) for (let i = 0; i < 3; i++) add(B.head, once('tooth', () => shaded(new THREE.ConeGeometry(.06, .22, 5).rotateX(Math.PI), 0)), '#ffffff', q * .32, -.26, .5 + i * .2);
    for (const z of [-.5, .5]) { const l = group(body, q * .42, -.4, z); add(l, block(.34, .5, .36, { r: .12 }), c, 0, -.1, 0); add(l, block(.4, .16, .5, { r: .1 }), belly, 0, -.28, .06); } }
  B.wings = [-1, 1].map((q) => { const w = group(body, q * .45, .4, .05); const m = add(w, wingGeo(0), plastic(wing, { rough: .7 })); m.rotation.x = -90 * D; m.scale.x = q; add(w, block(.12, .12, .12), c); m.material.side = THREE.DoubleSide; return w; });
  B.tail = []; let p = group(body, 0, .05, -.7); for (let i = 0; i < 4; i++) { add(p, block(.62 - i * .12, .55 - i * .1, .6, { r: .2 }), c, 0, 0, -.22); add(p, once('spk', () => shaded(new THREE.ConeGeometry(.12, .3, 4), .1)), horns, 0, .36 - i * .05, -.2); B.tail.push(p); p = group(p, 0, 0, -.48); } add(p, once('tip', () => shaded(new THREE.ConeGeometry(.3, .5, 4).rotateX(-Math.PI / 2), .1)), horns, 0, 0, -.1);
  for (let i = 0; i < 3; i++) add(body, once("spk", () => shaded(new THREE.ConeGeometry(.12, .3, 4), .1)), horns, 0, .58, .4 - i * .42);
  B.flap = (a, t = 0) => { B.wings[0].rotation.z = -a * D; B.wings[1].rotation.z = a * D; B.tail.forEach((s, i) => { s.rotation.y = 14 * Math.sin(t * 5 - i * .8) * D; }); };
  return B;
}

// ---------------- THE TOWN SQUARE: cobbles, pastel houses, pink blossom trees, the egg stand, lights overhead. Camera in front looks toward -z.
const TOWN = group(scene, 0, 0, 0), winMeshes = [], winDay = plastic('#a9dcf7'), winNight = glowing('#ffcf86', 1.2);
const cob = paint(512, 512, (c) => { c.fillStyle = '#b9a68c'; c.fillRect(0, 0, 512, 512); const r = rng(5); for (let y = 0; y < 16; y++) for (let x = 0; x < 13; x++) { const v = 190 + r() * 45; c.fillStyle = `rgb(${v},${v * .9},${v * .78})`; c.beginPath(); c.roundRect(x * 40 + (y % 2) * 20 - 18, y * 32 + 2, 36, 28, 9); c.fill(); } }); cob.wrapS = cob.wrapT = THREE.RepeatWrapping; cob.repeat.set(9, 9);
add(TOWN, block(240, 1, 240, { r: .02, shade: 0 }), '#86cf6a', 0, -.56, 0).castShadow = false; add(TOWN, block(58, 1, 58, { r: .02, shade: 0 }), plastic('#ffffff', { map: cob, rough: .9 }), 0, -.5, 0).castShadow = false;
[[-22, -21, '#ffc2d4', '#a8456a'], [-11, -23, '#bfe3ff', '#3a5a9a'], [0, -24.5, '#ffe39a', '#c2622a'], [11, -23, '#c9f0c0', '#2f7a5a'], [22, -21, '#dcc8ff', '#5a3f94']].forEach(([x, z, c, r]) => TH(x, z, x * -1.1, c, r));
[[-27, -6, 90, '#ffd9b0', '#8c4a2a'], [27, -6, -90, '#ffc9c0', '#8c3b3b'], [-27, 8, 90, '#c8f0ec', '#2a6a7a'], [27, 8, -90, '#fff0b8', '#9a6a1a'], [-14, 34, 180, '#bfe3ff', '#3a5a9a'], [0, 35, 180, '#ffc2d4', '#a8456a'], [14, 34, 180, '#c9f0c0', '#2f7a5a']].forEach(([x, z, y, c, r]) => TH(x, z, y, c, r));
function TH(x, z, yaw, c, r) { const h = PROPS.house(TOWN, x, z, yaw, c, r); h.traverse((m) => { if (m.isMesh && m.material.color && m.material.color.getHexString() === 'a9dcf7') winMeshes.push(m); });
  for (const s of [-2.4, 2.4]) { const fb = group(h, s, s > 0 ? 1.4 : 5.2, 4.5); add(fb, block(1.9, .4, .5, { r: .08 }), '#8a5a35'); for (let i = 0; i < 5; i++) add(fb, ball(.2), ['#ff4f8b', '#ffd23f', '#ffffff', '#8d55ff'][(i + Math.abs(x)) % 4 | 0], -.75 + i * .37, .3, 0); } return h; }
for (const [x, z, s] of [[-16.5, -15, 1.3], [16.5, -15, 1.3], [-20, 2, 1.1], [20, 2, 1.1], [-19, 18, 1.2], [19, 18, 1.2]]) { PROPS.tree(TOWN, x, z, s, '#ff9ec4'); add(TOWN, tube(1.6, .5, { seg: 24 }), '#d8c7a8', x, .2, z); }
const lamps = [[-9, -13], [9, -13], [-14, 4], [14, 4]].map(([x, z]) => { const g = group(TOWN, x, 0, z); add(g, tube(.14, 8), '#3a3550', 0, 4, 0); add(g, block(.9, 1.1, .9, { r: .1 }), glowing('#ffd08a', 1.7), 0, 8.3, 0); add(g, block(1.2, .25, 1.2, { r: .1 }), '#3a3550', 0, 9, 0); add(g, tube(.4, .5), '#3a3550', 0, .2, 0); const l = new THREE.PointLight('#ffc070', 0, 20, 1.5); l.position.set(0, 7.6, 1); g.add(l); return l; });
lights(TOWN, [[-9, 9, -13], [9, 9, -13]], 20); lights(TOWN, [[-14, 9, 4], [-9, 9, -13]], 16); lights(TOWN, [[14, 9, 4], [9, 9, -13]], 16);
PROPS.bunting(TOWN, -16, 16, 12.2, -17, 20);
// the egg stand
const STAND = group(TOWN, 0, 0, -10); add(STAND, block(11, 2.3, 2.4, { r: .1 }), '#ff8fb5', 0, 1.15, 0); add(STAND, block(11.6, .3, 3, { r: .08 }), '#ffffff', 0, 2.4, 0); for (const q of [-1, 1]) add(STAND, block(.35, 8, .35), '#ffffff', q * 5.4, 4, -1);
for (let i = 0; i < 12; i++) add(STAND, block(.98, .16, 3.4, { r: .03 }), i % 2 ? '#ffffff' : '#e0262b', -5.4 + i * .98, 8.1, .1, 14);
PROPS.poster(STAND, 0, 10.1, 1.2, 0, (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a2a5a'; c.textAlign = 'center'; c.font = '900 34px sans-serif'; c.fillText('TURN 10,', w / 2, h * .44, w * .9); c.fillText('GET AN EGG', w / 2, h * .86, w * .92); }, 9.6, 3.2);
const ECOL = [['#7ad7f0', '#ffffff'], ['#ff8a5a', '#ffe39a'], ['#a6e07a', '#3f9a4a'], ['#c9a0ff', '#ffffff'], ['#ffd23f', '#ff8a1f']];
ECOL.forEach(([a, b], i) => { add(STAND, tube(.75, .4), '#c28a4a', -4.2 + i * 2.1, 2.7, .2); egg(STAND, a, b, .95).position.set(-4.2 + i * 2.1, 2.75, .2); });
const bench = group(TOWN, 0, 0, -3); add(bench, block(6.4, .3, 1.8, { r: .08 }), '#a8673a', 0, 1.45, 0); add(bench, block(6.4, 1.3, .25, { r: .08 }), '#a8673a', 0, 2.7, -.9); for (const q of [-1, 1]) add(bench, block(.3, 1.4, 1.6), '#3a3550', q * 2.8, .7, 0);
const daySign = PROPS.poster(TOWN, 3.9, 2.3, -2.1, -14, (c, w, h) => { c.fillStyle = '#fff7e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#e0262b'; c.textAlign = 'center'; c.font = '900 62px sans-serif'; c.fillText('DAY', w / 2, h * .42); c.fillStyle = '#221b1d'; c.font = '900 92px sans-serif'; c.fillText('365', w / 2, h * .84); }, 2.5, 2.4); add(daySign, tube(.09, 2.2), '#8a5a35', 0, -1.6, -.1);
// sky dome: day / dusk
const dome = (stops) => { const m = add(scene, new THREE.SphereGeometry(200, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); stops.forEach(([a, b]) => g.addColorStop(a, b)); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) })); m.castShadow = false; m.renderOrder = -2; return m; };
const dusk = dome([[0, '#3a2a6a'], [.3, '#8a4a8a'], [.42, '#ff8a6a'], [.5, '#ffd08a'], [1, '#ffd08a']]);
const clouds = [[-30, 26, -60, 3], [24, 32, -70, 3.6], [0, 40, -80, 3], [50, 24, -40, 3]].map(([x, y, z, s]) => PROPS.cloud(TOWN, x, y, z, s));

// ---------------- WREN'S BEDROOM (x = 300)
const RX = 300, ROOM = group(scene, RX, 0, 0);
makeRoom(ROOM, { w: 18, d: 30, back: -10, wall: '#8f86c8', ceiling: '#cfc8ec', lamps: 0, floor: '#b98a5c' });
nightWindow(ROOM, 3.8, 7.2, -9.8); PROPS.shelf(ROOM, -6.6, -8.6, 0, 4.4); PROPS.bunting(ROOM, -8.6, 8.6, 11.4, -9, 12); lights(ROOM, [[-8.6, 10.4, -9.4], [0, 10.4, -9.4], [8.6, 10.4, -9.4]], 26, 1.5);
PROPS.poster(ROOM, -2.2, 7.6, -9.8, 0, (c, w, h) => { c.fillStyle = '#7ad7f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a2a5a'; c.textAlign = 'center'; c.font = '900 48px sans-serif'; c.fillText('MY EGG', w / 2, 66); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(w / 2, 210, 62, 84, 0, 0, TAU); c.fill(); c.fillStyle = '#2fb8a8'; for (const [x, y] of [[100, 180], [150, 210], [110, 250], [140, 160]]) { c.beginPath(); c.arc(x, y, 12, 0, TAU); c.fill(); } }, 3, 3.8);
const bed = group(ROOM, 5.4, 0, -4.6); add(bed, block(5, 1.4, 8, { r: .1 }), '#a8673a', 0, .7, 0); add(bed, block(4.7, .8, 7.7, { r: .4 }), '#ffffff', 0, 1.7, 0); add(bed, block(4.9, .5, 5, { r: .3 }), '#ff8fb5', 0, 2.05, 1.4); add(bed, block(3.4, .7, 1.6, { r: .6 }), '#fff2cf', 0, 2.4, -2.9); add(bed, block(5.2, 4.2, .4, { r: .1 }), '#a8673a', 0, 2.1, -4);
add(ROOM, once('rug', () => shaded(new THREE.CylinderGeometry(4.6, 4.6, .08, 48), 0)), '#ff8fb5', -1.6, .05, 0); add(ROOM, once('rug2', () => shaded(new THREE.CylinderGeometry(3.6, 3.6, .1, 48), 0)), '#fff2cf', -1.6, .06, 0);
const crate = group(ROOM, -1.6, 0, 1); add(crate, block(2.6, 1.5, 2.2, { r: .1 }), '#c28a4a', 0, .75, 0); for (const y of [.4, 1.1]) add(crate, block(2.7, .2, 2.3), '#8a5a35', 0, y, 0); add(crate, block(2.4, .5, 2, { r: .8 }), '#ffffff', 0, 1.6, 0);
const lampL = new THREE.PointLight('#ffb765', 60, 26, 1.3); ROOM.add(lampL); const bl = group(ROOM, -6.4, 0, -5.4); add(bl, tube(.7, 3), '#a8673a', 0, 1.5, 0); add(bl, tube(1.0, 1.1, { top: .6 }), glowing('#ffd9a0', 1.3), 0, 4.3, 0); add(bl, tube(.12, 1), '#ffffff', 0, 3.4, 0); lampL.position.set(-6, 5, -3.6);
// her sneaker, big enough for a baby dragon
const shoe = group(ROOM, -1.6, 0, 1); shoe.scale.setScalar(1.55); add(shoe, block(1.7, .3, 3.5, { r: .3 }), '#ffffff', 0, .15, 0); for (const q of [-1, 1]) add(shoe, block(.18, 1.1, 2.1, { r: .1 }), '#e0262b', q * .75, .8, -.6); add(shoe, block(1.66, 1.4, .2, { r: .1 }), '#e0262b', 0, .95, -1.6); add(shoe, block(1.66, .8, 1.3, { r: .5 }), '#e0262b', 0, .68, 1.0); add(shoe, block(1.6, .5, .5, { r: .3 }), '#ffffff', 0, .5, 1.6); for (let i = 0; i < 3; i++) add(shoe, block(1.2, .1, .14), '#ffffff', 0, 1.12, .55 + i * .28);

// ---------------- CAST. Wren has short red hair so her last close-up matches the girl in the film.
const base = { hat: undefined, glasses: undefined, pack: undefined, scarf: null };
const WREN = { ...base, shirt: '#8a9aa8', pants: '#5a4632', hair: ['bob', '#b8321f'], skin: '#f5c79f', skirt: undefined, hoodie: false, shoes: '#e0262b', face: { brow: '#7a2a1a', freckles: true }, print: ['stripes', '#7d8fa0', '#dfe6ea', 1] };
const wren = person(TOWN, 301, WREN), wrenR = person(ROOM, 301, WREN);
const max = person(TOWN, 302, { ...base, shirt: '#2f7be0', pants: '#2e3f66', hair: ['curly', '#1e1410'], skin: '#a8714a', hoodie: true, skirt: undefined, print: ['none'] });
const rosie = person(TOWN, 303, { ...base, shirt: '#ffc627', skirt: '#8d55ff', hair: ['buns', '#e8c36a'], skin: '#ffd9b8', hoodie: false, print: ['dots', '#ffc627', '#ffffff', 2] });
const gus = person(TOWN, 304, { ...base, shirt: '#3fb65a', pants: '#3a3f55', hair: ['spiky', '#6b3a1f'], skin: '#e8b48a', hoodie: false, skirt: undefined, print: ['zigzag', '#3fb65a', '#ffffff', 3] });
const EGGC = ['#e9fbf6', '#2fb8a8'];
const headEggs = [wren, max, rosie].map((k, i) => { const e = egg(k.head, ...[EGGC, ECOL[1], ECOL[2]][i], .8); e.position.set(0, .6, 0); return e; });
const dk = duck(TOWN, 1.05), tt = turtle(TOWN, 1.25);
const eggT = egg(TOWN, ...EGGC, 1.35), hatT = knitHat(eggT, .92); hatT.position.y = 1.32; hatT.rotation.z = -.1;
const eggR = egg(ROOM, ...EGGC, 1.35), hatR = knitHat(eggR, .92); hatR.position.y = 1.32;
const crackM = glowing('#4a2a1a', 1), cracks = [[-.3, .8, 28], [-.05, .95, -36], [.2, .8, 32], [.42, .98, -30]].map(([x, y, r]) => add(eggR, block(.055, .5, .06), crackM, x, y, Math.sqrt(Math.max(.1, .56 - x * x)), 0, 0, r));
const shells = [0, 1, 2, 3, 4, 5].map((i) => add(ROOM, block(.7, .8, .12, { r: .2 }), i % 2 ? '#e9fbf6' : '#2fb8a8'));
const book = group(wrenR.trunk, 0, .95, 1.35); for (const q of [-1, 1]) { add(book, block(1.05, .1, 1.4), '#e84a5f', q * .5, 0, 0, 0, 0, q * 12); add(book, block(.95, .1, 1.25), '#fff6e0', q * .48, .08, 0, 0, 0, q * 12); } book.rotation.x = 55 * D;
const biscuit = dragon(ROOM, '#2fc4b2', '#fff2cf', '#ffb03a'), bh = knitHat(biscuit.head, .62); bh.position.set(0, .6, .05);
const bisT = dragon(TOWN, '#2fc4b2', '#fff2cf', '#ffb03a'); const bhT = knitHat(bisT.head, .62); bhT.position.set(0, .6, .05);
const BIG = dragon(TOWN, '#2b2438', '#4a3a58', '#57304a', { eye: '#ff3a2a', glow: 2, horns: '#8a7a8a', big: true });
const lostHat = knitHat(TOWN, .8); const heldHat = knitHat(wren.trunk, .72); heldHat.position.set(0, .62, 1.25); heldHat.rotation.set(.25, 0, 0);
const flash = new THREE.PointLight('#fff0a0', 0, 22, 1.2); ROOM.add(flash); flash.position.set(-1.6, 3.2, 2.4);

// ---------------- time line
const ROS = WT('rosie') - .05, MADE = WT('made') - .1, CRK = WT('cracked') - .02, NMD = WT('she', 3) - .06, TOOK = WT('it', 5) - .04, HUGE = L(8), RUN = L(9), LAST = L(10);
const C = (k) => [k[0], k[1] + RX, k[2], k[3], k[4] + RX, k[5], k[6]];
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, 1.6, 6.8, 9.4, 0, 3.6, -4], [L(1), .8, 6.4, 8.0, 0, 3.7, -4]] },                      // frantic squats with eggs on their heads
  { t0: L(1), close: true, cam: [[L(1), -2.2, 5.4, 5.6, -4.4, 4.8, -2], [ROS, -2.6, 5.2, 4.8, -4.4, 4.8, -2]] },             // a duck
  { t0: ROS, close: true, cam: [[ROS, 6.0, 5.2, 5.4, 4.4, 4.0, -2], [L(2), 5.6, 5.0, 4.6, 4.4, 4.0, -2]] },                 // a turtle
  { t0: L(2), cam: [[L(2), -2.4, 6.4, 9.5, .4, 3.2, -3], [L(3), -1.4, 5.8, 7.6, .4, 3.2, -3]] },                           // nothing, for a year
  { t0: L(3), room: true, close: true, cam: [C([L(3), .6, 6.0, 8.6, -3.2, 2.9, .8]), C([MADE, .2, 5.8, 7.8, -3.2, 2.9, .8])] },   // she reads to it
  { t0: MADE, close: true, cam: [[MADE, 2.0, 5.0, 4.4, -.4, 3.4, -2.8], [L(4), 1.6, 4.8, 3.6, -.4, 3.4, -2.8]] },            // the hat
  { t0: L(4), cam: [[L(4), -.4, 6.6, 9.6, -.1, 3.7, -4], [L(5), .3, 6.4, 8.8, -.1, 3.7, -4]] },                     // everybody laughed
  { t0: L(5), room: true, close: true, cam: [C([L(5), .4, 5.4, 8.8, -3.1, 3.4, .8]), C([L(6), -.4, 5.0, 7.2, -3.0, 3.3, .8])] },    // it cracks
  { t0: L(6), room: true, close: true, cam: [C([L(6), 1.4, 5.6, 9.4, -3.0, 3.6, .8]), C([NMD, .8, 5.4, 8.4, -3.0, 3.6, .8])] },        // the only dragon
  { t0: NMD, room: true, close: true, cam: [C([NMD, -.4, 5.0, 7.8, -2.9, 4.0, 1]), C([L(7), -.9, 4.9, 6.8, -2.9, 4.0, 1])] },      // Biscuit
  { t0: L(7), room: true, close: true, cam: [C([L(7), 2.2, 5.4, 7.6, -1.6, 1.6, 1.2]), C([HUGE, 1.2, 4.4, 6.2, -1.6, 1.6, 1.2])] },   // asleep in her shoe
  { t0: HUGE, low: true, cam: [[HUGE, 1.6, 2.2, 10.5, 0, 9.0, -9], [TOOK, .8, 2.4, 9.6, 0, 10.4, -9]] },                     // something huge
  { t0: TOOK, low: true, close: true, cam: [[TOOK, -3.2, 2.8, 8.2, .4, 6.4, -3], [RUN, -3.0, 2.8, 8.8, .4, 9.4, -4]] },       // and took him
  { t0: RUN, close: true, cam: [[RUN, .8, 5.4, 8.8, 0, 4.4, 1], [LAST, .4, 5.2, 8.2, 0, 4.4, 2.6]] },                       // Biscuit!
  { t0: LAST, low: true, close: true, cam: [[LAST, 1.7, 4.4, 8.4, 0, 4.3, 3], [VO, .7, 4.6, 5.9, 0, 4.62, 3]] },             // I'll find you. I promise.
];
const dark = overlay('#0a0820'), black = overlay('#000000'), bars = [0, 1].map(() => { const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('width', 1080); r.style.fill = '#000'; svg.append(r); return r; }),
  caps = refCaptions(WORDS, { y: 1240, size: 96 });
const setBars = (k) => { const h = 420 * k; bars[0].setAttribute('height', h); bars[1].setAttribute('y', 1920 - h); bars[1].setAttribute('height', h); };   // closes to the 1080x1080 window the film plays in

function update(t, shot) {
  TOWN.visible = !shot.room; ROOM.visible = !!shot.room;
  const night = t >= HUGE;
  if (!shot.room) {
    const sq = t < L(1), two = t >= L(1) && t < L(2), yr = t >= L(2) && t < L(3), hat = t >= MADE && t < L(4), lol = t >= L(4) && t < L(5);
    wren.root.visible = !two; headEggs.forEach((e) => { e.visible = sq; }); STAND.visible = t < L(3) || hat || lol; bench.visible = yr || hat || lol; daySign.visible = yr; heldHat.visible = t >= LAST;
    clouds.forEach((c) => { c.visible = !night; });
    // Wren
    if (sq) pose(wren, { ...OPENERS.franticSquats(t), x: 0, z: -4, yaw: 0 });
    else if (yr || hat || lol) pose(wren, { ...POSES.sit(t), x: -1.5, y: -.5, z: -2.6, yaw: hat ? 24 : 8, legL: [84, 2, 84], legR: [84, 2, 84], armL: hat ? [70, -14, 40] : yr ? [70, -8, 112] : [42, 2, 34], armR: hat ? [84, -18, 16] : yr ? [70, -8, 112] : [42, 2, 34], head: yr ? [10, 26, 0] : hat ? [6, 30, 0] : [14, 0, 0], face: yr ? 'worry' : hat ? 'happy' : 'sad' });
    else if (t >= HUGE && t < TOOK) pose(wren, { ...POSES.stand(t), x: -2.2, z: -3, yaw: 160, head: [-24, 0, 0], face: 'shock' });
    else if (t < RUN) { const u = smooth(TOOK, TOOK + .3, t); pose(wren, { ...POSES.stand(t), x: -1.2, z: -2.2, yaw: 40, armL: [150 * u, 8, 6], armR: [160 * u, 8, 6], legL: [18, 2, 6], legR: [-22, 2, 6], lean: -8, head: [-26, 0, 0], face: 'scared' }); }
    else if (t < LAST) { const u = (t - RUN) / (LAST - RUN); pose(wren, { ...POSES.run(t * 17), armR: [152 + 8 * Math.sin(t * 20), 8, 6], x: 0, z: lerp(-1, 3, u), yaw: 0, head: [-22, 0, 0], face: 'yell2' }); }
    else pose(wren, { ...POSES.stand(t), x: 0, z: 3, yaw: 0, armR: [36, -20, 50], armL: [36, -20, 50], lean: 2, head: [t < WT('i', 1) ? 12 : lerp(12, -9, smooth(LS(10) - .1, LS(10) + .35, t)), 0, 0], face: t < LS(10) ? 'cry' : t > LE(10) - .12 ? 'vow' : Math.floor(t * 8) % 2 ? 'plead' : t > WT('promise') ? 'vow' : 'cry' });
    // the other kids
    max.root.visible = rosie.root.visible = !night; gus.root.visible = lol || yr;
    if (sq) { pose(max, { ...OPENERS.franticSquats(t, { s: 1.6 }), x: -5.1, z: -5.4, yaw: 8 }); pose(rosie, { ...OPENERS.franticSquats(t, { s: 3.1 }), x: 5.1, z: -5.4, yaw: -8 }); }
    else if (two) { pose(max, { ...POSES.stand(t), x: -4.4, z: -2, yaw: 10, face: 'happy', armL: [150, 30, 20], armR: [150, 30, 20] }); pose(rosie, { ...POSES.stand(t), x: 4.4, z: -2, yaw: 8, face: 'grin', armL: [56, -8, 44], armR: [56, -8, 44] }); }
    else if (yr) { pose(max, { ...POSES.run(t * 13), x: lerp(-9, -5.4, (t - L(2)) / 1.7), z: -7.6, yaw: 90, face: 'happy' }); pose(rosie, { ...POSES.cheer(t), x: 6.6, z: -7.4, yaw: -30 }); pose(gus, { ...POSES.cheer(t, 2), x: 10.6, z: -6.6, yaw: -40 }); }
    else { const j = (s) => .35 * Math.abs(Math.sin(t * 11 + s)); const lf = (s) => ({ armR: [92, 4, 4], armL: [44, -16, 84], lean: 8 * Math.sin(t * 13 + s), face: Math.floor(t * 9 + s) % 2 ? 'happy' : 'grin' }); pose(max, { ...POSES.stand(t), ...lf(0), x: -4.4, z: -5.8, y: j(0), yaw: 22 }); pose(rosie, { ...POSES.stand(t), ...lf(1), x: 4.2, z: -5.8, y: j(1), yaw: -24 }); pose(gus, { ...POSES.stand(t), ...lf(2), x: -.1, z: -6.0, y: j(2), yaw: 0 }); if (hat) max.root.visible = rosie.root.visible = false; }
    dk.visible = tt.visible = !night && !sq && !hat; const bob = .12 * Math.abs(Math.sin(t * 9));
    if (two) { dk.position.set(-4.4, 5.02 + bob, -2); dk.rotation.y = .3 * Math.sin(t * 7); tt.position.set(4.35, 2.75, -.35); tt.rotation.y = .4 * Math.sin(t * 4); } else { dk.position.set(yr ? lerp(-6.4, -2.4, (t - L(2)) / 1.7) - 5 : -9.2, bob, yr ? -7.4 : -5); dk.rotation.y = 90 * D; tt.position.set(yr ? 3.6 : 5.6, 0, yr ? -6.8 : -7.6); tt.rotation.y = 0; }
    eggT.visible = yr || hat || lol; eggT.position.set(.9, 1.6, -2.9); eggT.rotation.z = 0; hatT.visible = hat || lol; hatT.position.y = 1.32 + (hat ? .9 * (1 - smooth(MADE + .05, MADE + .3, t)) : 0);
    // the big dragon
    BIG.root.visible = night && t < LAST; bisT.root.visible = t >= TOOK && t < LAST; bhT.visible = t < TOOK + .3; lostHat.visible = t >= TOOK + .3 && t < LAST;
    if (t < TOOK) { const u = (t - HUGE) / (TOOK - HUGE); BIG.root.scale.setScalar(7.2); BIG.root.position.set(lerp(6, .5, u), lerp(17, 8.5, u), lerp(-52, -24, u)); BIG.root.rotation.set(.12, .12, .1 * Math.sin(t * 3)); BIG.flap(26 * Math.sin(t * 9) + 8, t); BIG.jaw.rotation.x = .35 + .15 * Math.sin(t * 8); }
    else { const u = clamp((t - TOOK) / (RUN - TOOK)), v = clamp((t - RUN) / 1.2); const y = lerp(7.8, 13.5, u ** 1.4) + 7 * v, z = lerp(-3.6, -9, u) - 22 * v; BIG.root.scale.setScalar(3.7); BIG.root.position.set(.6 + 3 * v, y, z); BIG.root.rotation.set(-.25, .35, 0); BIG.flap(34 * Math.sin(t * 13) + 10, t); BIG.jaw.rotation.x = .3;
      bisT.root.scale.setScalar(.95); bisT.root.position.set(.7 + 3 * v, y - 1.25, z + 1.6); bisT.root.rotation.set(.3, .1 + .3 * Math.sin(t * 15), .3 * Math.sin(t * 19)); bisT.flap(40 * Math.sin(t * 30), t); bisT.jaw.rotation.x = .5;
      const f = clamp((t - TOOK - .3) / .7); lostHat.position.set(1.6 + .6 * Math.sin(f * 6), lerp(8.2, .1, f * f), -1.2); lostHat.rotation.z = f * 5; }
    return;
  }
  // bedroom
  const read = t < MADE, crk = t >= L(5) && t < L(6), born = t >= L(6) && t < L(7), slp = t >= L(7);
  shoe.visible = slp; crate.visible = !slp; book.visible = read;
  const shake = crk ? .1 * smooth(LS(5), CRK, t) * Math.sin(t * 55) : 0; eggR.visible = read || crk && t < CRK + .22; hatR.visible = !read; eggR.position.set(-1.6, 1.6, 1); eggR.rotation.z = shake; eggR.scale.setScalar(1.35 * (t > CRK ? 1 + .35 * (t - CRK) : 1));
  const n = clamp((t - LS(5) - .2) / (CRK - LS(5) - .2)) * 4; cracks.forEach((m, i) => { m.visible = crk && i < n; });
  const boom = CRK + .22, a = t - boom; shells.forEach((m, i) => { m.visible = a > 0 && t < L(7); const q = .2 + i * .5, b = Math.min(a, .75); m.position.set(-1.6 + Math.sin(q) * 3.0 * b * 1.3, Math.max(.2, 2.6 + 4.6 * b - 9.5 * b * b), 1 + Math.cos(q) * 2.6 * b * 1.3); m.rotation.set(b * 9 + i, b * 5, i); });
  flash.intensity = crk ? 6 * n / 4 + (a > 0 ? 34 * Math.exp(-a * 9) : 0) : 0;
  if (read) pose(wrenR, { ...POSES.sit(t), x: -4.6, y: -1.5, z: 1, yaw: 62, armL: [56, -10, 50], armR: [56, -10, 50], head: [8, 6, 0], face: Math.floor(t * 8) % 2 ? 'happy' : 'smile' });
  else if (crk) pose(wrenR, { ...POSES.stand(t), x: -5, z: .2, yaw: 48, armL: [96, 10, 70], armR: [96, 10, 70], lean: 8, face: 'shock' });
  else if (born) pose(wrenR, { ...POSES.stand(t), x: t < NMD ? -5 : -5.1, z: t < NMD ? .2 : .6, yaw: t < NMD ? 48 : 58, armL: t < NMD ? [120, 20, 90] : [62, 10, 40], armR: t < NMD ? [120, 20, 90] : [62, 10, 40], lean: t < NMD ? 4 : 12, y: t < NMD ? .25 * Math.abs(Math.sin(t * 10)) : 0, face: t < NMD ? 'shock' : 'happy' });
  wrenR.root.visible = !slp;
  biscuit.root.visible = t >= boom; bh.visible = true;
  if (!slp) { const p = back(clamp(a / .3)), hop = t > L(6) ? .3 * Math.abs(Math.sin(t * 9)) : 0; biscuit.root.scale.setScalar(Math.max(.01, 1.25 * p)); biscuit.root.position.set(-1.6, 1.7 + hop, 1.1); biscuit.root.rotation.set(0, (t > NMD ? -.12 : 0) + .2 * Math.sin(t * 3.2), 0); biscuit.flap(28 * Math.sin(t * 17) + 14, t); biscuit.head.rotation.set(-.08, .25 * Math.sin(t * 2.6), t > NMD ? .22 * Math.sin(t * 5) : 0); biscuit.jaw.rotation.x = .18 + .16 * Math.sin(t * 9); }
  else { const br = 1 + .03 * Math.sin(t * 4); biscuit.root.scale.set(1.18, 1.18 * br, 1.18); biscuit.root.position.set(-1.6, .75, .35); biscuit.root.rotation.set(.05, .1, 0); biscuit.flap(-32, t * .4); const pk = smooth(L(7) + .5, L(7) + .7, t); biscuit.head.rotation.set(.32 - .3 * pk * (1 - smooth(LS(7) + 1.0, LS(7) + 1.35, t)), .25 * Math.sin(t * 6) * pk, 0); biscuit.jaw.rotation.x = 0; }
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t), night = t >= HUGE, last = smooth(LAST, LS(10) + .6, t), slp = shot.room && t >= L(7), rd = shot.room && t < MADE;
  dusk.visible = night && !shot.room;
  if (shot.room) { setLook({ sky: '#2a2450', sun: slp ? .1 : .22, hemi: slp ? .2 : .32, sunColor: '#a9b8ff', ground: '#5a4a7a', at: [RX, 0, 0], shadow: [-14, 14, 14, -16] }); lampL.intensity = slp ? 9 : rd ? 40 : 32; }
  else if (night) setLook({ sky: '#ff9a7a', sun: .85, hemi: .3, sunColor: '#ff9a6a', ground: '#6a3a6a', at: [0, 0, -4], shadow: [-28, 28, 30, -34] });
  else setLook({ ...DAY_LOOK, sky: '#8fd4ff', sun: 1.25, hemi: .5, at: [0, 0, -4], shadow: [-28, 28, 30, -34] });
  scene.fog = shot.room ? null : new THREE.Fog(night ? '#e88a80' : '#d8efff', 55, 180); lamps.forEach((l) => { l.intensity = night ? 28 : 0; }); winMeshes.forEach((m) => { m.material = night ? winNight : winDay; });
  update(t, shot);
  const c = camFrom(shot.cam, t); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  for (const [h, k] of [[CRK + .2, .16], [HUGE + .5, .12], [HUGE + 1.0, .16], [TOOK, .24]]) if (t > h && t < h + .4) { const a = 1 - (t - h) / .4; sh = [k * a * Math.sin(t * 61), k * a * Math.sin(t * 47), 0, 1]; }
  camera.userData.close = !!shot.close; camera.userData.low = !!shot.low;
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  stage.render(); caps.forEach((f) => f(t)); dark(slp ? .4 : shot.room && t >= L(5) ? .14 : .16 * last); setBars(smooth(LS(10) + .1, VO - .1, t)); black(smooth(VO - .16, VO, t));
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
