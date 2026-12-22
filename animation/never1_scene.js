// ##### NEVER DROPPED (Dec 21 2026): the Roblox half of a sad bait-and-switch edit, 16.3 s. Original orchard story and characters.
// Ends mid-fall right after "Don't worry. I'll catch you."; the footage the person supplies goes after it. #####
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
  return { spec: { ...s, ...over }, print: over.print || [pick(Object.keys(PRINTS)), shirt, accent, seed], scarf: null, phones: null };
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


// ---------------- THE ORCHARD: autumn, late afternoon. The tall tree stands at (7, -9); the clearing in front of it stays open for the cameras.
const OR = group(scene, 0, 0, 0);
add(OR, block(240, 1, 240, { r: .02, shade: 0 }), plastic('#7f9a42', { rough: .95 }), 0, -.5, 0).castShadow = false;
add(OR, block(7, 1, 130, { r: .02, shade: 0 }), plastic('#c79a5e', { rough: .95 }), -4, -.46, 10).castShadow = false;
const LEAF = ['#e2762b', '#d9482b', '#e8a52e', '#c9622a', '#a9b43c'];
function appleTree(x, z, s, c, seed) {
  const g = PROPS.tree(OR, x, z, s, c), r = rng(seed); g.rotation.y = r() * TAU;
  for (let i = 0; i < 13; i++) { const a = r() * TAU, y = 3.3 + r() * 3, q = 1.95 - Math.abs(y - 4.5) * .35; add(g, ball(.2, { shade: .1 }), '#e0201f', Math.cos(a) * q, y, Math.sin(a) * q); }
  for (let i = 0; i < 5; i++) { const a = r() * TAU, q = 1.2 + r() * 2.4; add(g, ball(.18, { shade: .1 }), '#c8201f', Math.cos(a) * q, .16, Math.sin(a) * q); } return g;
}
[[-12, -6, 1.5], [-12, 5, 1.4], [-13, 16, 1.6], [-12, -17, 1.6], [-3, -20, 1.5], [6, -22, 1.7], [16, -18, 1.6], [18, -7, 1.5], [18, 5, 1.6], [17, 16, 1.4], [-21, -11, 1.7], [-22, 1, 1.6], [-21, 12, 1.5], [27, -13, 1.7], [27, 1, 1.6], [-9, 27, 1.5], [3, 29, 1.7], [12, 26, 1.5], [22, 26, 1.7], [-20, 25, 1.6], [-9, -31, 1.8], [1, -33, 1.8], [22, -30, 1.8]].forEach(([x, z, s], i) => appleTree(x, z, s, LEAF[i % 5], i + 5));
const barn = group(OR, -24, 0, -36); barn.rotation.y = 24 * D;
add(barn, block(16, 10, 12, { r: .05 }), '#b5322b', 0, 5, 0); add(barn, once('barng', () => { const q = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-8, 0), new THREE.Vector2(8, 0), new THREE.Vector2(0, 6)]), { depth: 12, bevelEnabled: false }); q.translate(0, 0, -6); return shaded(q, .05); }), '#b5322b', 0, 10, 0);
for (const s of [-1, 1]) add(barn, block(11, .5, 13.4, { r: .05 }), '#5b3a2c', s * 4.3, 13.2, 0, 0, 0, s * -37);
add(barn, block(6, 7, .3, { r: .04 }), '#ffffff', 0, 3.5, 6.1); add(barn, block(5.3, 6.4, .3, { r: .04 }), '#9c2a24', 0, 3.4, 6.2); for (const s of [-1, 1]) add(barn, block(.4, 8, .2, { r: .03 }), '#ffffff', 0, 3.4, 6.4, 0, 0, s * 39);
function hay(x, z, yaw = 0, y = 0) { const g = group(OR, x, y, z); g.rotation.y = yaw * D; add(g, block(2.8, 1.5, 1.7, { r: .15 }), plastic('#e3b84f', { rough: .95 }), 0, .75, 0); for (const s of [-.7, .7]) add(g, block(.12, 1.54, 1.74, { r: .02 }), '#b5322b', s, .75, 0); return g; }
hay(-9.6, -1.2, 10); hay(-9.6, 1.0, -6); hay(-9.7, -.1, 4, 1.5); hay(13, -3, 70); hay(13.4, 9, -20); hay(-10, 18, 40);
function crate(parent, x, y, z, yaw = 0) { const g = group(parent, x, y, z); g.rotation.y = yaw * D; for (const q of [-1, 1]) { for (const h of [.25, .75]) { add(g, block(1.7, .36, .1, { r: .02 }), '#c98a4a', 0, h, q * .62); add(g, block(.1, .36, 1.2, { r: .02 }), '#b8793c', q * .82, h, 0); } } add(g, block(1.6, .1, 1.2, { r: .02 }), '#a86c34', 0, .06, 0); const r = rng(Math.round(x * 9 + z * 5 + y) | 1); for (let i = 0; i < 9; i++) add(g, ball(.27), i % 4 === 2 ? '#e8a52e' : '#e0201f', -.52 + (i % 3) * .52, .85 + r() * .12, -.36 + Math.floor(i / 3) * .36); return g; }
crate(OR, 11.2, 0, -5.5, 14); crate(OR, 11.6, 0, -3.8, -10); crate(OR, 11.4, 1.05, -4.7, 4); crate(OR, -8.2, 0, 6, 20); crate(OR, -8.6, 0, 8, -8);
// cider stand
const ST = group(OR, -9.4, 0, 12.4); ST.rotation.y = 58 * D;
add(ST, block(6, 2.6, 2, { r: .08 }), '#b5322b', 0, 1.3, 0); add(ST, block(6.5, .3, 2.6, { r: .06 }), '#f3e2bf', 0, 2.7, .1); for (const s of [-1, 1]) add(ST, block(.3, 6.6, .3, { r: .04 }), '#8a5a35', s * 2.9, 3.3, -.8);
for (let i = 0; i < 8; i++) add(ST, block(.82, .14, 3, { r: .03 }), i % 2 ? '#ffffff' : '#e2762b', -2.87 + i * .82, 6.6, .1, 14);
PROPS.poster(ST, 0, 7.9, .9, 0, (c, w, h) => { c.fillStyle = '#f3e2bf'; c.fillRect(0, 0, w, h); c.fillStyle = '#b5322b'; c.textAlign = 'center'; c.font = '900 58px sans-serif'; c.fillText('APPLE CIDER', w / 2, h * .68, w * .9); }, 5.4, 1.8);
for (let i = 0; i < 4; i++) { add(ST, tube(.24, .6, { top: .28 }), '#ffffff', -2 + i * .8, 3.15, .3); add(ST, ball(.2), '#c9772b', -2 + i * .8, 3.4, .3); } crate(ST, 1.8, 2.85, .2, 6);
// scarecrow, pumpkins, light strings from tree to tree
const SC = group(OR, 13.6, 0, 2.6); SC.rotation.y = -40 * D; add(SC, tube(.12, 6), '#8a5a35', 0, 3, 0); add(SC, tube(.1, 5), '#8a5a35', 0, 4.1, 0, 0, 0, 90); add(SC, block(1.8, 2, .9, { r: .1 }), '#2f7be0', 0, 3.6, 0); add(SC, ball(.75), '#e8cf9a', 0, 5.4, 0); add(SC, tube(1.2, .12), '#7a4a2a', 0, 5.95, 0); add(SC, tube(.65, .8, { top: .5 }), '#7a4a2a', 0, 6.35, 0); for (const s of [-1, 1]) add(SC, ball(.1), '#111111', s * .26, 5.5, .68);
[[-8.4, 3.4, .7], [-9.6, 3.6, 1], [12.4, .6, .9], [12.2, 5.6, .7], [11.4, -9, .8], [-8.2, -4.4, .8]].forEach(([x, z, s]) => { const g = group(OR, x, 0, z); g.scale.setScalar(s); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; add(g, ball(.62), '#f07a1c', Math.cos(a) * .45, .6, Math.sin(a) * .45); } add(g, tube(.11, .5), '#5a7a2a', 0, 1.3, 0); });
for (const [x0, z0, x1, z1] of [[-12, -6, -12, 5], [-12, -17, 6, -22], [18, -7, 18, 5], [-12, 5, -13, 16], [6, -22, 16, -18], [18, 5, 17, 16]]) for (let i = 0; i < 14; i++) { const f = i / 13; add(OR, ball(.17, { shade: 0 }), glowing(['#ffd98a', '#ffb347'][i % 2], 1.7), lerp(x0, x1, f), 8 - 1.7 * Math.sin(Math.PI * f), lerp(z0, z1, f)).castShadow = false; }
for (const [x, y, z, s] of [[-30, 34, -70, 2.6], [26, 40, -80, 3], [-6, 48, -85, 2.4], [30, 38, 70, 2.8], [-24, 42, 74, 2.6]]) PROPS.cloud(OR, x, y, z, s);
const sky = add(scene, new THREE.SphereGeometry(200, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#3f8fe0'); g.addColorStop(.32, '#8cc4ee'); g.addColorStop(.46, '#ffdca6'); g.addColorStop(.52, '#ffc27a'); g.addColorStop(1, '#ffc27a'); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) })); sky.castShadow = false; sky.renderOrder = -2;

// ---------------- THE TALL TREE, its branch (turns at the trunk when it cracks), the ladder and the kite
const TT = group(OR, 7, 0, -9), BY = 12.6;
add(TT, tube(1.25, 19, { top: .7 }), '#7a4a2c', 0, 9.5, 0); for (let i = 0; i < 5; i++) add(TT, tube(.34, 2.6, { top: .5 }), '#7a4a2c', Math.cos(i * 1.257) * 1.2, .5, Math.sin(i * 1.257) * 1.2, Math.sin(i * 1.257) * 50, 0, -Math.cos(i * 1.257) * 50);
[[0, 20.5, 0, 3.6], [-3.2, 19.2, -1, 2.7], [3.2, 19, .4, 2.8], [.4, 23.4, -.4, 2.7], [1.6, 18, -2.6, 2.4], [2.8, 14.6, -.6, 1.7]].forEach(([x, y, z, r], i) => add(TT, shaded(new THREE.IcosahedronGeometry(r, 2), .35), LEAF[i % 3], x, y, z));
{ const r = rng(12); for (let i = 0; i < 26; i++) { const a = r() * TAU, q = 3.5; add(TT, ball(.3), '#e0201f', Math.cos(a) * q, 18.4 + r() * 3.6, Math.sin(a) * q); } }
const BR = group(TT, 0, BY, 0); add(BR, tube(.42, 9, { top: .22 }), '#7a4a2c', -4.5, 0, 0, 0, 0, 90); add(BR, tube(.14, 2.6, { top: .07 }), '#7a4a2c', -7.4, 1.1, -.2, 0, 0, 28); [[-9.1, .3, 0, .95], [-8.3, 2.1, -.4, .8]].forEach(([x, y, z, r], i) => add(BR, shaded(new THREE.IcosahedronGeometry(r, 1), .35), LEAF[i], x, y, z));
const splint = group(BR, -1.1, 0, 0); for (let i = 0; i < 7; i++) add(splint, block(.12, .9, .12, { r: .01 }), '#f0cf94', .1 * Math.sin(i * 3), .25 + .08 * (i % 3), -.34 + i * .11, 0, 0, 24 - i * 9);
const kite = group(BR, -7.9, 3.0, .5); kite.rotation.z = 16 * D; add(kite, once('kite', () => { const q = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(0, 1.5), new THREE.Vector2(1.05, .3), new THREE.Vector2(0, -1.6), new THREE.Vector2(-1.05, .3)]), { depth: .08, bevelEnabled: false }); return shaded(q, 0); }), '#16a3a3'); add(kite, block(2, .1, .14, { r: .01 }), '#ffd23f', 0, .3, .08); add(kite, block(.1, 3, .14, { r: .01 }), '#ffd23f', 0, 0, .08); for (let i = 0; i < 4; i++) add(kite, block(.5, .2, .06, { r: .01 }), ['#ff6fa5', '#ffd23f'][i % 2], .16 * Math.sin(i * 2), -2 - i * .5, .05, 0, 0, i % 2 ? 20 : -20);
const LAD = group(OR, 5.1, 0, -8.4); LAD.rotation.z = -3 * D; for (const s of [-1, 1]) add(LAD, block(.2, 12.4, .2, { r: .03 }), '#d9a45c', 0, 6.2, s * .75); for (let i = 0; i < 12; i++) add(LAD, tube(.09, 1.5), '#d9a45c', 0, .8 + i, 0, 90);

// ---------------- a big raked pile of leaves under the branch: she lands in it, on her back
const PX = 1.6, PZ = -8.9, PT = 1.5, PILE = group(OR, PX, 0, PZ), bits = []; add(PILE, once('mound', () => { const g = new THREE.SphereGeometry(1, 28, 14); g.scale(3.5, PT - .1, 3.6); return shaded(g, .3); }), LEAF[0], 0, 0, 0);
{ const r = rng(33); for (let i = 0; i < 330; i++) { const a = r() * TAU, q = Math.sqrt(r()) * .99, x = Math.cos(a) * q * 3.6, z = Math.sin(a) * q * 3.7, y = (PT - .1) * Math.sqrt(Math.max(0, 1 - q * q)); const m = add(PILE, block(.5, .06, .38, { r: .1 }), LEAF[i % 5], x, y + .03, z, r() * 50 - 25, r() * 360, r() * 50 - 25); m.castShadow = false; bits.push([m, x, y + .03, z, 3 + r() * 7, r()]); } }

// ---------------- cast (new seeds): Otis and his giant mitt, the girl who tells the story, her brother, four orchard kids
const NO = { hat: undefined, glasses: undefined, pack: undefined, skirt: undefined, hoodie: false };
const otis = person(OR, 301, { ...NO, shirt: '#f2efe4', pants: '#4d5b34', hair: ['curly', '#b5501f'], skin: '#e8b48a', shoes: '#7a4a2a', face: { brow: '#7a3414', freckles: true }, print: ['stripes', '#f2efe4', '#3f7f5a', 1] });
const me = person(OR, 302, { ...NO, shirt: '#e9a21f', pants: '#7b3f61', hair: ['buns', '#1e1410'], skin: '#a8714a', shoes: '#ffffff', face: { brow: '#1e1410', blush: true }, dungarees: '#7b3f61', print: ['none'] });
const bro = person(OR, 303, { ...NO, shirt: '#3bb0ff', pants: '#e0453a', hair: ['spiky', '#1e1410'], skin: '#a8714a', face: { brow: '#1e1410' }, print: ['dots', '#3bb0ff', '#ffffff', 3] }, .62); bro.noCollide = true;
const RUN = [[304, '#8d55ff', 'plaid', '#ffd23f', 'long', '#e8c36a'], [305, '#e0262b', 'zigzag', '#ffffff', 'short', '#111111'], [306, '#16a3a3', 'camo', '#0e6b3b', 'pony', '#6b3a1f'], [307, '#ff6fa5', 'logo', '#ffffff', 'swoop', '#3a2214']].map(([s, c, p, b, h, hc]) => person(OR, s, { ...NO, shirt: c, hair: [h, hc], print: [p, c, b, s] }));
[otis, me, bro, ...RUN].forEach((k) => k.root.traverse((m) => { m.frustumCulled = false; }));
const mitt = group(otis.elbowL, 0, -1.25, .1), LEA = '#a4561f', LEB = '#7d3d14';
add(mitt, block(1.9, 1.5, .62, { r: .9 }), LEA, 0, -.1, 0); [-.72, -.25, .22, .69].forEach((x, i) => add(mitt, block(.44, 1.25 - Math.abs(i - 1.4) * .14, .56, { r: .9 }), i % 2 ? LEA : '#b4622a', x, -1.3, .04, 0, 0, x * 14)); add(mitt, block(.5, 1.25, .56, { r: .9 }), LEB, 1.18, -.35, .1, 0, 0, 34);
add(mitt, block(1.0, .8, .1, { r: .3 }), LEB, 0, -.1, .34); for (let i = 0; i < 5; i++) add(mitt, block(.34, .07, .66, { r: .01 }), '#f3e2bf', -.72 + i * .36, -.76, 0); add(mitt, block(1.7, .3, .74, { r: .1 }), LEB, 0, .62, 0);
const pile = group(otis.root); const pileA = []; for (let i = 0; i < 7; i++) pileA.push(add(pile, ball(.3), '#e0201f', 0, 0, 0));
const tower = group(otis.root); for (let i = 0; i < 4; i++) { const c = crate(tower, 0, i * 1.08, 0, i * 9 - 12); c.position.x = (i % 2 ? .12 : -.12); }
const pie = group(OR); add(pie, tube(1.05, .3, { top: 1.2 }), '#c9ccd4', 0, 0, 0); add(pie, tube(1.05, .22, { top: .95 }), '#e6a24a', 0, .24, 0); for (let i = -2; i <= 2; i++) { add(pie, block(1.7 - Math.abs(i) * .25, .08, .16, { r: .02 }), '#f4c77c', 0, .38, i * .34); add(pie, block(.16, .08, 1.7 - Math.abs(i) * .25, { r: .02 }), '#f4c77c', i * .34, .4, 0); }
const cat = group(OR); { const C = '#4a4e5a', W = '#ffffff'; add(cat, block(.8, .75, 1.5, { r: .4 }), C, 0, .75, 0); add(cat, block(.95, .85, .8, { r: .5 }), C, 0, 1.35, .95); add(cat, block(.5, .32, .1, { r: .2 }), W, 0, 1.15, 1.37); for (const s of [-1, 1]) { add(cat, once('ear', () => shaded(new THREE.ConeGeometry(.2, .42, 4), .1)), C, s * .3, 1.95, .95); add(cat, ball(.12), '#ffe14a', s * .23, 1.47, 1.36); add(cat, ball(.06), '#111111', s * .23, 1.47, 1.46); for (const z of [-.5, .5]) add(cat, block(.26, .6, .26, { r: .1 }), z > 0 ? W : C, s * .5, .4, z + .1, 0, 0, s * 38); } add(cat, block(.18, 1.3, .18, { r: .1 }), C, 0, 1.4, -.85, -24); }

// ---------------- leaves and apples in the air
const drift = []; { const r = rng(9); for (let i = 0; i < 44; i++) { const m = add(OR, block(.34, .04, .26, { r: .1 }), LEAF[i % 5], 0, 0, 0); m.castShadow = false; drift.push([m, -9 + r() * 24, r() * 24, -16 + r() * 24, 1.6 + r() * 1.6, r() * 6]); } }
const falling = []; { const r = rng(21); for (let i = 0; i < 12; i++) falling.push([add(OR, ball(.3), '#e0201f'), -3 + r() * 8, r(), -13 + r() * 5]); }

// ---------------- time line
const NEV = WT('never') - .05, CAT = WT('caught', 2) - .22, BRO = L(2), KITE = L(3), CLIMB = WT('i') - .05, HIGH = WT('in') - .15, CRK = L(4), SNAP = WT('cracked'), EVB = L(5), OTR = WT('otis', 2) - .08, HOLD = L(6), SAID = WT('and') - .05, LINE = L(7) + .12, ILL = WT('ill') - .06, LET = LE(7) + .12, END1 = LET + .6, SIDE = LET + 1.3, IMP = VO - 2 / 30;   // SIDE: looking down as she drops away from us; IMP: her back meets the leaves
const slow = (t) => t < LET ? t : LET + (t - LET) * .2;                              // the world drops to one fifth speed when she lets go
const HX = -5.6;                                                                     // where on the branch she sits and hangs
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, 1.6, 6.6, 11.5, 0, 3.4, 0], [NEV, 1.2, 6.2, 10.4, 0, 3.4, 0]] },                         // squats, apples raining into the mitt
  { t0: NEV, low: true, cam: [[NEV, -3.2, 3.6, 12.6, 0, 5.4, 0], [L(1), -2.4, 3.4, 11.8, 0, 5.4, 0]] },                      // the crate tower
  { t0: L(1), cam: [[L(1), 2.6, 5.4, 11, .8, 3.0, 0], [CAT, 2.2, 5.2, 10, .8, 3.0, 0]] },                                 // pie
  { t0: CAT, close: true, cam: [[CAT, 3.6, 6.2, 9.6, -.4, 4.2, .5], [BRO, 3.2, 6.0, 8.6, -.4, 4.2, .5]] },                       // cat
  { t0: BRO, low: true, cam: [[BRO, 3.4, 3.8, 12.4, 0, 4.7, 0], [KITE, 2.6, 3.6, 11.4, 0, 4.7, 0]] },                         // little brother
  { t0: KITE, low: true, cam: [[KITE, -3.6, 5.6, 3.6, .2, 12.2, -9], [CLIMB, -3.2, 6.4, 2.0, -.4, 13.6, -9]] },               // the kite, way up
  { t0: CLIMB, cam: [[CLIMB, -2.2, 6.6, 3.2, 4.0, 5.2, -8.6], [HIGH, -2.2, 10.6, 3.2, 4.0, 9.2, -8.6]] },                      // climbing
  { t0: HIGH, cam: [[HIGH, -4, 21, 4.5, 2.2, 11, -9], [CRK, -5.4, 23, 7, 2.2, 10.4, -9]] },                                 // how high it is
  { t0: CRK, close: true, cam: [[CRK, .4, 14.6, -1.6, 1.4, 13.8, -9], [SNAP, .6, 14.4, -2.4, 1.6, 13.8, -9]] },                 // on the branch
  { t0: SNAP, low: true, cam: [[SNAP, -.6, 9.4, 3.2, 2, 10.6, -9], [EVB, -.4, 9.0, 2.4, 2, 9.8, -9]] },                      // crack
  { t0: EVB, cam: [[EVB, 2.4, 9.4, 16, 1.4, 4.4, -4], [OTR, 2.4, 9.0, 17.5, 1.4, 4.2, -3]] },                                // everybody runs at us
  { t0: OTR, low: true, cam: [[OTR, 3.2, 3.6, -9, 1.4, 3.4, 4], [HOLD, 3.0, 3.4, -11, 1.4, 3.4, -3]] },                       // Otis runs the other way
  { t0: HOLD, close: true, cam: [[HOLD, 1.0, 15.5, -7.4, 1.5, 3.6, -3.9], [SAID, 1.2, 14.2, -7.2, 1.5, 3.8, -3.9]] },                    // straight down from the branch
  { t0: SAID, low: true, close: true, cam: [[SAID, .6, 7.2, -2.6, 1.7, 10.0, -9], [LINE, .8, 7.4, -3.4, 1.7, 10.1, -9]] },        // her face
  { t0: LINE, low: true, close: true, cam: [[LINE, 1.9, 5.3, -11.2, 1.3, 4.7, -3.8], [ILL, 1.8, 5.3, -10.4, 1.3, 4.7, -3.8]] },        // "Don't worry."
  { t0: ILL, low: true, close: true, cam: [[ILL, 1.7, 5.1, -9.6, 1.45, 4.7, -3.8], [LE(7), 1.6, 5.1, -8.6, 1.5, 4.75, -3.8]] },      // "I'll catch you."
  { t0: LE(7), low: true, cam: [[LE(7), 4.2, 1.5, 4.2, 1.5, 6.9, -8], [END1, 3.8, 1.3, 3.4, 1.5, 6.6, -8]] },                    // she lets go
  { t0: END1, low: true, close: true, cam: [[END1, 1.2, 1.4, -2.6, 1.6, 8.2, -7.8], [SIDE, 1.4, 1.4, -3.4, 1.6, 7.0, -7.6]] },     // falling toward us
  { t0: SIDE, low: true, close: true, cam: [[SIDE, PX, 16.4, PZ + .9, PX, 1.5, PZ - .5], [IMP, PX, 12.2, PZ + .2, PX, 1.5, PZ - .3]] },   // from above: she falls away from us, onto her back in the leaves. The clip takes over on this impact, hidden by the leaves flying at the lens
];
const cold = overlay('#0b1430'), caps = refCaptions(WORDS, { y: 1290, size: 96 });
const cv = stage.renderer.domElement;

// slow at first, then real speed for the last moment. The height of her back above the ground.
const fallY = (t) => { const k = clamp((t - SIDE) / (IMP - SIDE)), y1 = PT + .42; return y1 + 6.2 * (1 - (.4 * k + .6 * k ** 4)) - 3 * Math.max(0, t - IMP); };

function update(t) {
  const T = slow(t);
  drift.forEach(([m, x, y, z, v, p]) => { const yy = ((y - T * v) % 24 + 24) % 24; m.position.set(x + 1.2 * Math.sin(T * 1.4 + p), yy, z + .8 * Math.cos(T * 1.1 + p)); m.rotation.set(T * 2 + p, p, T * 1.5 + p); });
  // ---- Otis
  otis.root.visible = !(t >= EVB && t < OTR) && (t < END1 || t >= SIDE);
  const mittAt = (x, y, z) => { pile.position.set(x, y, z); }; pile.visible = tower.visible = false; mitt.scale.setScalar(1);
  if (t < NEV) { const P = OPENERS.franticSquats(t); pose(otis, { ...P, x: 0, z: 0, yaw: 0, armL: [88, 4, 4], face: P.face }); }
  else if (t < L(1)) { const w = 5 * Math.sin(t * 7); pose(otis, { ...POSES.stand(t), x: 0, z: 0, yaw: 8, armL: [176, -28, 0], armR: [20, 60, 10], roll: w * .6, legR: [10, 10 + w, 18], legL: [0, 6 - w, 6], face: 'grin', still: true }); tower.visible = true; tower.position.set(-.35 + w * .03, 5.75, .1); tower.rotation.z = -w * 1.1 * D; }
  else if (t < CAT) { const k = smooth(L(1), L(1) + .42, t); pose(otis, { ...POSES.stand(t), x: lerp(-3.4, -.6, k), z: 0, yaw: 38, legL: [30 * k, 6, 30], legR: [-34 * k, 6, 20], lean: 16, armL: [88, 6, 2], armR: [-40, 30, 20], face: k < 1 ? 'focus' : 'happy' }); }
  else if (t < BRO) { const c = t - CAT, h = smooth(.32, .4, c); pose(otis, { ...POSES.stand(t), x: 0, z: 0, yaw: 0, sq: 1 - .06 * wobble(c - .36, 20, 7) * (c > .36), armL: [92 - 8 * h, -18, 10], armR: [70, -8, 30], head: [c < .36 ? -22 : 12, -10, 0], face: c < .36 ? 'yell' : 'happy' }); }
  else if (t < KITE) { const c = t - BRO, h = c > .3 ? wobble(c - .3, 18, 6) : 0; pose(otis, { ...POSES.stand(t), x: 0, z: 0, yaw: 0, sq: 1 - .08 * h, armL: [172, -16, 4], armR: [172, -10, 4], legL: [16, 12, 24], legR: [16, 12, 24], face: c < .3 ? 'focus' : 'grin', still: true }); }
  else if (t < EVB) pose(otis, { ...POSES.stand(t), x: -4.2, z: -1, yaw: 160, head: [-30, 0, 0], face: t > SNAP ? 'shock' : 'smile' });
  else if (t < HOLD) { const k = clamp((t - OTR) / (HOLD - OTR)); pose(otis, { ...POSES.run(t * 13), x: 1.5, z: lerp(9, -3.8, k), yaw: 180, face: 'focus' }); }
  else { const h = smooth(HOLD, HOLD + .35, t), soft = t > LS(7); pose(otis, { ...POSES.stand(t), x: 1.5, z: -3.8, yaw: 180, armL: [lerp(20, 158, h), 14, 6], armR: [lerp(10, t > LET ? 150 : 30, h), t > LET ? 8 : 16, 12], legL: [16, 9, 22], legR: [-10, 9, 6], head: [t > LINE && t < LE(7) ? -16 : -34, 0, 0], face: soft && t < LE(7) ? (Math.floor(t * 7) % 2 ? 'happy' : 'smile') : t > LET ? 'shock' : 'smile' }); }
  otis.noCollide = t >= SIDE; if (t >= SIDE) { const k = clamp((t - SIDE) / (IMP - SIDE)); pose(otis, { ...POSES.run(slow(t) * 26), x: lerp(PX - 7, PX - 4.7, k), z: PZ - .6, yaw: 90, armL: [66, 4, 2], armR: [40, 20, 20], lean: 34, face: 'yell2' }); }   // his mitt comes in from the side, a hand too late
  bits.forEach(([m, x, y, z, v, p]) => { const b = Math.max(0, t - IMP + .034), n = Math.hypot(x, z) + .3; m.position.set(x + x / n * v * .8 * b, y + v * 1.6 * b, z + z / n * v * .8 * b); });
  // apples dropping into the mitt during the squats
  falling.forEach(([m, x, p, z], i) => {
    if (t < NEV) { const c = ((t * 1.9 + i / 12) % 1), lane = i % 4 === 0; m.visible = true; m.position.set(lane ? -1.45 : (i % 2 ? 1 : -1) * (2.6 + (i % 5) * .7), lane ? lerp(11, 3.9, c * c) : lerp(12, .3, c * c), lane ? 1.7 : -1 - (i % 3)); }
    else if (t > SNAP) { const q = Math.max(0, (T - SNAP) - p * .5), g0 = 13 + p * 5; m.visible = t > LET || q < 1.4; const y = t > LET ? 5 + (i * 1.37 % 9) - (T - LET) * 9 : g0 - 14 * q * q; m.position.set(x + (t > LET ? 0 : .5), Math.max(.3, y), z); m.visible = m.visible && y > .3; }
    else m.visible = false; });
  // pie, cat, brother: caught things sit on the mitt
  otis.root.updateMatrixWorld(true); const M = mitt.localToWorld(new THREE.Vector3(0, -.5, .55));
  pie.visible = t >= L(1) && t < CAT; { const k = clamp((t - L(1)) / .42), e = k >= 1; pie.position.set(lerp(8, M.x, k), lerp(4.4, M.y, k) + 5.5 * k * (1 - k), lerp(4, M.z, k)); pie.rotation.set(e ? 0 : k * TAU, 0, e ? 0 : -(1 - k) * .8); }
  cat.visible = t >= CAT && t < BRO; { const c = t - CAT, e = c > .36; cat.scale.setScalar(.8); cat.position.set(M.x, e ? M.y - .1 : lerp(11, M.y, (c / .36) ** 2), M.z); cat.rotation.set(0, (e ? 14 : c * 500 - 166) * D, 0); }
  bro.root.visible = t >= BRO && t < KITE; { const c = t - BRO, e = c > .3; pose(bro, { ...(e ? POSES.cheer(t) : POSES.flail(t)), air: true, tilt: 0, legL: [80, 14, 70], legR: [80, 14, 70], x: -.1, y: e ? 4.75 - .3 * wobble(c - .3, 18, 6) : lerp(12, 4.75, (c / .3) ** 2), z: .2, yaw: 0, face: e ? 'happy' : 'scared' }); }
  // ---- the girl
  const th = t < SNAP ? 0 : 15 + 5 * wobble(t - SNAP, 15, 4) - 0, P = BR.rotation; P.z = th * D; splint.visible = t >= SNAP; kite.visible = t >= KITE || t < 0;
  const hx = 7 + HX * Math.cos(th * D), hy = BY + HX * Math.sin(th * D);
  me.noCollide = t >= CLIMB;                                                          // on the ladder and the branch on purpose
  me.root.visible = !(t >= NEV && t < L(1));
  if (t < NEV) pose(me, { ...POSES.cheer(t), x: 4.4, z: -3.4, yaw: -22, face: 'happy' });
  else if (t < CAT) pose(me, { ...POSES.stand(t), x: 4.6, z: -1.6, yaw: -30, armL: [120, -10, 90], armR: [120, -10, 90], face: 'shock' });
  else if (t < BRO) pose(me, { ...POSES.stand(t), x: 4.4, z: -2.2, yaw: -30, face: 'happy' });
  else if (t < KITE) pose(me, { ...POSES.stand(t), x: -4.8, z: -2.4, yaw: 30, armL: [150, 0, 90], armR: [150, 0, 90], face: 'shock' });
  else if (t < CLIMB) pose(me, { ...POSES.stand(t), x: -.6, z: -4.4, yaw: 172, head: [-34, 0, 0] });
  else if (t < HIGH) { const c = (t - CLIMB) / (HIGH - CLIMB), s = Math.sin(t * 13); pose(me, { air: true, x: 3.55, z: -8.4, y: lerp(.8, 7.2, c), yaw: 72, armL: [128 + 34 * s, 2, 30], armR: [128 - 34 * s, 2, 30], legL: [52 + 30 * s, 2, 66], legR: [52 - 30 * s, 2, 66], lean: 4, head: [-14, -24, 0], face: 'focus' }); }
  else if (t < SNAP) { const rch = smooth(HIGH, CRK, t); pose(me, { ...POSES.sit(t), x: hx, y: hy - 1.1, z: -8.9, yaw: 0, armL: [lerp(42, 150, rch), 40, 10], armR: [30, 24, 20], roll: 6 * rch, head: [0, -20, 0], face: t < CRK + .1 ? 'smile' : 'worry' }); }
  else if (t < LET) { const s = Math.sin(t * 5.2), k = smooth(SNAP, SNAP + .3, t); pose(me, { air: true, x: hx, y: lerp(BY - 1.1, hy - 5.0, k), z: -8.9, yaw: 0, armL: [lerp(60, 178, k), 2, 2], armR: [lerp(60, 178, k), 2, 2], legL: [22 * s, 4, 24 + 10 * s], legR: [-22 * s, 4, 24 - 10 * s], tilt: 4 * s, head: [t > EVB ? 24 : 0, 0, 0], face: t < EVB ? 'yell2' : t < LINE ? 'worry' : t > ILL ? 'smile' : 'worry', still: true }); }
  else if (t >= SIDE) { const k = clamp((t - SIDE) / (IMP - SIDE)), u = smooth(0, .7, k), w = Math.sin(slow(t) * 30); pose(me, { air: true, x: PX, y: fallY(t) - 2, z: PZ + .4, yaw: 10 * (1 - u), tilt: lerp(-72, -90, u), armL: [lerp(100, 62, k), lerp(16, 58, u), 14 + 6 * w], armR: [lerp(116, 88, k), lerp(10, 44, u), 20 - 6 * w], legL: [lerp(8, 34, u), 14, 34], legR: [lerp(26, 12, u), 16, 26], head: [lerp(-4, 14, u), 0, 0], face: k < .8 ? 'shock' : 'wince', still: true }); }
  else { const q = t - LET, k = smooth(0, 1.4, q); pose(me, { air: true, x: hx, y: hy - 5.0 - (.5 * q * q + .35 * q), z: -8.9 + .5 * q, yaw: 4 * k, tilt: 40 * k, armL: [lerp(178, 128, k), lerp(2, 34, k), 6], armR: [lerp(178, 112, k), lerp(2, 30, k), 8], legL: [-26 * k, 10, 34 * k], legR: [18 * k, 12, 26 * k], head: [lerp(24, -22, k), 0, 0], face: q < .5 ? 'smile' : 'shock', still: true }); }
  // ---- orchard kids: busy, then they all run
  RUN.forEach((k, i) => { const hm = [[-7.4, -9], [-6.6, -3.6], [10.4, .6], [-6.6, 13]][i];
    if (t < EVB) { k.root.visible = t >= HIGH; pose(k, { ...(i % 2 ? POSES.cheer(t, i) : POSES.stand(t, i)), x: hm[0], z: hm[1], yaw: [40, 60, -60, 160][i], face: 'happy' }); }
    else { const q = t - EVB; k.root.visible = q < 1.9; const X = [-6, -2.7, 5.8, 9.6][i], Z = [-11, -3.4, -4.6, -9][i]; pose(k, { ...POSES.run(t * 13 + i * 1.7), armL: [150, 20, 20 + 20 * Math.sin(t * 20 + i)], armR: [150, 20, 20 - 20 * Math.sin(t * 20 + i)], x: X, z: Z + 9 * q, yaw: 0, face: i % 2 ? 'yell2' : 'scared' }); } });
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t), late = smooth(SNAP, LINE, t), drain = smooth(LE(7), LET + .7, t);
  setLook({ ...DAY_LOOK, sky: '#ffd9a0', sun: lerp(lerp(1.55, 1.25, late), 1.3, drain), hemi: lerp(lerp(.78, .62, late), 1.0, drain), sunColor: late > .5 ? '#ffc890' : '#ffe3b0', at: [1, 0, -4], shadow: [-24, 24, 26, -24] }); scene.fog = null;
  sky.material.color.setRGB(lerp(1, .5, drain), lerp(lerp(1, .82, late), .56, drain), lerp(lerp(1, .74, late), .74, drain));
  update(t);
  TT.visible = t < SIDE;                                                               // the camera looks down through the tree here
  const c = camFrom(shot.cam, t); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  for (const [h, a0] of [[L(1) + .42, .14], [CAT + .36, .14], [BRO + .3, .2], [SNAP, .3]]) if (t > h && t < h + .35) { const a = 1 - (t - h) / .35; sh = [a0 * a * Math.sin(t * 61), a0 * a * Math.sin(t * 47), 0, 1]; }
  camera.userData.close = !!shot.close; camera.userData.low = !!shot.low;
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  stage.render(); cv.style.filter = drain > 0 ? `saturate(${(1 - .5 * drain).toFixed(3)}) contrast(${(1 + .1 * drain).toFixed(3)})` : '';   // the colour drains out as she falls
  caps.forEach((f) => f(t)); cold(.14 * drain + .16 * smooth(SIDE, IMP, t));
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
