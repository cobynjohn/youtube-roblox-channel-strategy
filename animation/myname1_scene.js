// ##### EDIT INTRO (Dec 21 2026): "My name is...", 18 s. Original cafeteria story; on the last word it cuts to our own edit (Rook Stormwhistle, keeper of the last lighthouse), then back to the cafeteria. #####
const WORDS = SPEC.words, VO = 17.834, END = SPEC.dur, LN = SPEC.lines;   // VO = end of the cafeteria part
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
  return { spec: { ...s, ...over }, print: over.print || [pick(Object.keys(PRINTS)), shirt, accent, seed], scarf: r() < .55 ? pick(PAL) : null, phones: null };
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

// ---------------- THE CAFETERIA. Everyone sits behind the tables facing +z, so the camera in front sees faces.
const CAF = group(scene, 0, 0, 0);
makeRoom(CAF, { w: 34, d: 44, back: -18, wall: '#ffd98a', ceiling: '#f4ecdc', lamps: 3, floor: '#7fb8c9' });
for (let i = 0; i < 17; i++) add(CAF, block(1, 1.1, .12, { r: .02 }), i % 2 ? '#e0453a' : '#ffffff', -16 + i * 2, 4.4, -17.9);   // checker strip along the wall
for (let i = 0; i < 16; i++) add(CAF, block(1, 1.1, .12, { r: .02 }), i % 2 ? '#ffffff' : '#e0453a', -15 + i * 2, 4.4, -17.9);
PROPS.bunting(CAF, -16, 16, 11.6, -15, 22); PROPS.bunting(CAF, -16, 16, 11.6, -5, 22);
PROPS.clock(CAF, 5.2, 9.2, -17.8, 12, 5);
const door = PROPS.door(CAF, 11, -17.8);
PROPS.poster(CAF, -13, 8.6, -17.8, 0, (c, w, h) => { c.fillStyle = '#2f7be0'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 50px sans-serif'; ['TACO', 'DAY'].forEach((s, i) => c.fillText(s, w / 2, 70 + i * 56)); c.font = '110px sans-serif'; c.fillText('🌮', w / 2, 270); }, 3.4, 4.2);
PROPS.poster(CAF, 0, 8.6, -17.8, 0, (c, w, h) => { c.fillStyle = '#3fb65a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 50px sans-serif'; ['EAT', 'YOUR', 'PEAS'].forEach((s, i) => c.fillText(s, w / 2, 80 + i * 76)); }, 3.4, 4.2);
for (const z of [-9, 1]) for (const s of [-1, 1]) PROPS.window(CAF, s * 16.85, 6.6, z, -s * 90);
const counter = group(CAF, -9, 0, -16); add(counter, block(9, 3, 2.2, { r: .1 }), '#cfd8e4', 0, 1.5, 0); add(counter, block(9.4, .3, 2.6, { r: .08 }), '#8f9bab', 0, 3.1, 0);
['#ffc928', '#e0453a', '#59b84a', '#ff8a1f'].forEach((c, i) => { add(counter, block(1.7, .3, 1.5, { r: .06 }), '#ffffff', -3.2 + i * 2.1, 3.35, 0); for (let j = 0; j < 5; j++) add(counter, ball(.26), c, -3.7 + i * 2.1 + (j % 3) * .5, 3.6, (j % 2) * .5 - .25); });

function longTable(x, z, w, col) { const g = group(CAF, x, 0, z); add(g, block(w, .3, 2.7, { r: .1 }), col, 0, 2.4, 0); add(g, block(w - .4, .2, 2.3, { r: .05 }), '#8f9bab', 0, 2.18, 0); for (const s of [-1, 1]) for (const d of [-1, 1]) add(g, tube(.12, 2.2), '#8f9bab', s * (w / 2 - .7), 1.1, d * .9); return g; }
function tray(parent, x, y, z, c = '#ff8a1f') { const g = group(parent, x, y, z); add(g, block(1.9, .1, 1.3, { r: .04 }), c, 0, .05, 0); add(g, tube(.22, .5, { top: .26 }), '#ffffff', .65, .35, -.2); add(g, ball(.2), '#59b84a', .1, .22, .3); add(g, ball(.2), '#e0453a', .45, .22, .35); return g; }
function fries(parent, x, y, z, s = 1) { const g = group(parent, x, y, z); g.scale.setScalar(s); add(g, block(.62, .62, .36, { r: .04 }), '#e0262b', 0, .31, 0); const r = rng(4); for (let i = 0; i < 9; i++) add(g, block(.09, .7, .09, { r: .01 }), '#ffd23f', -.24 + (i % 5) * .12, .72 + r() * .16, i < 5 ? -.07 : .08, 0, 0, (r() - .5) * 16); return g; }
longTable(0, 0, 13, '#4aa3e0'); longTable(-7.6, -8.6, 9, '#ffb03a'); longTable(4, -8.6, 9, '#5ac48a');
tray(CAF, -4.6, 2.55, -.1); tray(CAF, 4.6, 2.55, -.1, '#8d55ff'); for (const [x, c] of [[-10, '#e0453a'], [-5.4, '#3fb65a'], [1.8, '#ff8a1f'], [6.2, '#2f7be0']]) tray(CAF, x, 2.55, -8.4, c);

// Derek's chair: a gold throne with a crown on top
const throne = group(CAF, 0, 0, -2.7); add(throne, block(2.5, .3, 2, { r: .1 }), '#c8102e', 0, 1.35, 0); add(throne, block(2.7, 4.2, .35, { r: .1 }), '#ffc627', 0, 2.9, -1.05); add(throne, block(2.0, 3.1, .2, { r: .08 }), '#c8102e', 0, 3.1, -.85);
for (const s of [-1, 1]) { add(throne, block(.3, 1.35, 1.9, { r: .06 }), '#ffc627', s * 1.3, .68, 0); add(throne, ball(.3), '#ffc627', s * 1.3, 5.2, -1.05); }
for (let i = -1; i <= 1; i++) add(throne, once('crownp', () => shaded(new THREE.ConeGeometry(.32, .8, 4), .1)), '#ffc627', i * .65, 5.35, -1.05);
PROPS.chair(CAF, -4.6, -2.7, 0, '#3a6fc0'); const crumbChair = PROPS.chair(CAF, 0, 0, 0, '#3a6fc0');

// ---------------- cast
const tagTex = {};
function tag(k, txt, col, y = 6.1) { const key = txt + col, map = tagTex[key] = tagTex[key] || paint(512, 128, (c) => { c.font = '900 92px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = '#111'; c.strokeText(txt, 256, 66); c.fillStyle = col; c.fillText(txt, 256, 66); });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, depthTest: false })); sp.scale.set(4.4, 1.1, 1); sp.position.y = y; sp.renderOrder = 6; k.root.add(sp); sp.visible = false; return (a) => { sp.visible = a > 0; const s = a < .2 ? lerp(.3, 1.25, a / .2) : a < .32 ? lerp(1.25, 1, (a - .2) / .12) : 1; sp.scale.set(4.4 * s, 1.1 * s, 1); }; }
const me = person(CAF, 101, { shirt: '#ff8a1f', pants: '#2e3f66', hair: ['curly', '#2a1a10'], skin: '#a8714a', hat: undefined, glasses: '#2b2b2b', hoodie: false, pack: false, skirt: undefined, shoes: '#ffffff', face: { brow: '#2a1a10' }, print: ['stripes', '#ff8a1f', '#ffffff', 1] });
const crumbs = person(CAF, 102, { shirt: '#ff6fa5', pants: '#6b4aa0', hair: ['buns', '#6b3a1f'], skin: '#ffd9b8', hat: undefined, glasses: undefined, hoodie: false, pack: false, skirt: undefined, face: { brow: '#6b3a1f', blush: true, freckles: true }, print: ['hearts', '#ff6fa5', '#ffffff', 2] });
const derek = person(CAF, 103, { shirt: '#5b2a86', pants: '#1e1e24', hair: ['spiky', '#e8c36a'], skin: '#f5c79f', hat: undefined, glasses: undefined, hoodie: false, pack: false, skirt: undefined, shoes: '#ffc627', face: { brow: '#b0902a' }, print: ['camo', '#5b2a86', '#8d55ff', 3] }, 1.18);
add(derek.trunk, once('chain', () => { const g = new THREE.TorusGeometry(.5, .07, 8, 30); g.rotateX(Math.PI / 2 - .5); return shaded(g, .1); }), '#ffc627', 0, 1.65, .28); add(derek.trunk, block(.42, .42, .1, { r: .04 }), '#ffc627', 0, 1.22, .58);
// the new kid: yellow raincoat, red hair, green rubber boots
const kid = person(CAF, 104, { shirt: '#ffd23f', pants: '#2f6a78', hair: ['swoop', '#c2501e'], hat: undefined, skin: '#f5c79f', glasses: undefined, hoodie: true, pack: '#e0453a', skirt: undefined, shoes: '#3fb65a', face: { brow: '#3a2214' }, print: ['none'] });
const EXTRAS = [[-10, -11.3, 111], [-5.4, -11.3, 112], [1.8, -11.3, 113], [6.2, -11.3, 114]].map(([x, z, s], i) => { PROPS.chair(CAF, x, z, 0, ['#e0453a', '#3fb65a', '#8d55ff', '#ff8a1f'][i]); const [c, d, pr, h] = [['#3fb65a', '#ffffff', 'dots', 'long'], ['#2f7be0', '#ffd23f', 'zigzag', 'short'], ['#e0262b', '#ffffff', 'logo', 'pony'], ['#16a3a3', '#0e6b3b', 'plaid', 'spiky']][i]; return [person(CAF, s, { pack: false, hat: undefined, hair: [h, ['#1e1410', '#6b3a1f', '#e8c36a', '#111111'][i]], shirt: c, print: [pr, c, d, s] }), x, z, i]; });
[me, crumbs, ...EXTRAS.map((e) => e[0])].forEach((k) => { k.noCollide = true; });              // seated on purpose
const tMe = tag(me, 'SOGGY', '#7ad7f0'), tCr = tag(crumbs, 'CRUMBS', '#ffb03a'), tKid = tag(kid, 'NAPKIN', '#ffffff', 6.6);
const tableFries = fries(CAF, 0, 2.55, .3, 1.5), handFries = group(derek.elbowL, 0, -1.05, .35); fries(handFries, 0, -.3, 0, 1); handFries.rotation.x = Math.PI / 2;
const oneFry = add(kid.elbowR, block(.1, .7, .1, { r: .01 }), '#ffd23f', 0, -1.2, .3);
const crumbBits = group(crumbs.head); for (let i = 0; i < 9; i++) add(crumbBits, block(.13, .09, .11, { r: .02 }), '#d9a25a', .55 * Math.sin(i * 2.3), .72 + .03 * (i % 3), .5 * Math.cos(i * 2.3), 0, i * 40, 0);

// ---------------- time line
const FRY = L(1) + .35, CHR = L(1) + .8, NAM = WT('then') - .05, CRB = WT('my') - .05, SAT = L(5), ATE = WT('he', 5) - .05, LEAN = L(6), NAP = WT('napkin'), QUIET = L(8), STOOD = WT('and', 4) - .05, LAST = L(9) + .15;
const CH2 = WT('he', 2) - .05;
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, 1.4, 7.4, 12.4, 0, 5.0, -.6], [L(1), 1.0, 7.2, 11.4, 0, 5.0, -.6]] },                    // Derek does squats on our table
  { t0: L(1), close: true, cam: [[L(1), -1.6, 6.0, 7.0, -3.2, 3.9, -2.4], [CH2, -1.9, 5.8, 6.2, -3.2, 3.9, -2.4]] },         // takes my fries
  { t0: CH2, cam: [[CH2, 5.0, 6.6, 7.6, 2.9, 4.3, -2.6], [NAM, 4.7, 6.4, 7.0, 2.9, 4.3, -2.6]] },                             // pulls the chair out from under her
  { t0: NAM, close: true, cam: [[NAM, -2.6, 5.2, 6.8, -3.7, 4.2, -2.6], [L(2), -2.8, 5.2, 6.2, -3.7, 4.2, -2.6]] },            // and your name
  { t0: L(2), close: true, cam: [[L(2), -4.0, 5.0, 4.6, -4.6, 3.9, -2.6], [CRB, -4.2, 5.0, 3.8, -4.6, 3.9, -2.6]] },           // Soggy
  { t0: CRB, close: true, cam: [[CRB, 5.4, 5.0, 4.6, 4.6, 3.9, -2.6], [L(3), 5.2, 5.0, 3.8, 4.6, 3.9, -2.6]] },               // Crumbs
  { t0: L(3), cam: [[L(3), 0, 7.2, 10, 0, 3.8, -3], [L(4), 0, 6.6, 7.6, 0, 3.8, -3]] },                                    // Derek on his throne
  { t0: L(4), cam: [[L(4), 8.4, 6.4, -2.4, 11, 4.0, -13], [SAT, 8.8, 5.8, -.8, 10.8, 4.0, -9]] },                          // a new kid walks in
  { t0: SAT, cam: [[SAT, -2.2, 6.6, 7.8, .9, 3.9, -2.6], [ATE, -1.8, 6.4, 7.0, .9, 3.9, -2.6]] },                          // sat in Derek's chair
  { t0: ATE, close: true, cam: [[ATE, .7, 5.0, 4.8, 0, 3.8, -2.4], [LEAN, .5, 5.0, 4.2, 0, 3.8, -2.4]] },                   // ate Derek's fries
  { t0: LEAN, close: true, cam: [[LEAN, -1.6, 5.4, 6.0, 1.4, 4.2, -2.6], [L(7), -1.4, 5.4, 5.4, 1.4, 4.2, -2.6]] },           // Derek leans in
  { t0: L(7), close: true, cam: [[L(7), .2, 5.6, 5.0, 2.4, 4.5, -2.6], [NAP - .1, .3, 5.5, 4.4, 2.4, 4.5, -2.6]] },             // Derek's line
  { t0: NAP - .1, close: true, cam: [[NAP - .1, -.6, 5.2, 5.0, .2, 4.0, -2.6], [QUIET, -.5, 5.2, 4.3, .2, 4.0, -2.6]] },        // NAPKIN
  { t0: QUIET, cam: [[QUIET, 0, 10.5, 11.5, 0, 3.4, -6], [STOOD, 0, 9.8, 10.2, 0, 3.4, -6]] },                             // everybody turns
  { t0: STOOD, low: true, close: true, cam: [[STOOD, 2.4, 3.6, 8.0, .4, 4.6, -1.8], [L(9), 1.8, 3.6, 7.2, .3, 5.6, -1.4]] },    // he stands up on the table
  { t0: L(9), low: true, close: true, cam: [[L(9), .5, 6.4, 5.2, 0, 6.9, -.5], [VO, .1, 7.1, 2.7, 0, 7.36, -.5]] },           // My name is
];
const dark = overlay('#0a0820'), black = overlay('#000000'), bars = [0, 1].map(() => { const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('width', 1080); r.style.fill = '#000'; svg.append(r); return r; }),
  caps = [...WORDS.flatMap((w) => refCaptions([w], w[1] > LS(9) - .05 && w[1] < LE(11) ? { y: 1190, size: 96 } : { y: 1240, size: 96 }))];
// black bars close in during "My name is" until the picture is the same 1080x608 window the edit plays in (y 656 to 1264)
const setBars = (k) => { const h = 656 * k; bars[0].setAttribute('height', h); bars[1].setAttribute('y', 1920 - h); bars[1].setAttribute('height', h); };

// ---------------- THE EDIT: Rook Stormwhistle, keeper of the last lighthouse. A sea set far away at x = 1000; shot positions below are relative to it.
const CUT = 17.8 - .001, BEAT = .48, DROP = LE(11) + .25, BACK = DROP + 20 * BEAT, SX = 1000;
const SEA = group(scene, SX, 0, 0);
const seaGeo = new THREE.PlaneGeometry(240, 240, 110, 110).rotateX(-Math.PI / 2), seaBase = seaGeo.attributes.position.array.slice();
const seaMesh = new THREE.Mesh(seaGeo, new THREE.MeshStandardMaterial({ color: '#123f5c', roughness: .95, flatShading: true })); seaMesh.userData.detail = true; seaMesh.position.z = 40; SEA.add(seaMesh);
const wave = (x, z, t) => 1.5 * Math.sin(x * .13 + t * 2.1) + 1.2 * Math.sin(z * .17 - t * 2.6 + x * .05) + .5 * Math.sin(x * .5 + z * .4 + t * 4);
function seaUpdate(t) { const a = seaGeo.attributes.position.array; for (let i = 0; i < a.length; i += 3) a[i + 1] = wave(seaBase[i], seaBase[i + 2] + 40, t); seaGeo.attributes.position.needsUpdate = true; }
// the rock: stacked slabs, flat top at y = 10
{ const r = rng(31); add(SEA, block(26, 2, 26, { r: .3 }), '#5b6472', -3, 9, -8); for (let i = 0; i < 26; i++) { const a = r() * TAU, q = 11 + r() * 3, h = 6 + r() * 5; add(SEA, block(4 + r() * 4, h, 4 + r() * 4, { r: .3 }), ['#4a5260', '#5b6472', '#3d4552'][i % 3], -3 + Math.cos(a) * q, 9.2 - h / 2 - r() * 1.2, -8 + Math.sin(a) * q * .85, 0, r() * 90, 0); }
  for (let i = 0; i < 9; i++) { add(SEA, tube(.12, 1.8), '#8a5a35', -13 + i * 2.6, 10.9, 4.3); if (i < 8 && i !== 5) add(SEA, block(2.6, .14, .14, { r: .03 }), '#c9b28a', -11.7 + i * 2.6, 11.5, 4.3); } }
// the lighthouse: red and white bands, glowing lamp room, two turning beams
const LH = group(SEA, -9, 10, -11);
for (let i = 0; i < 7; i++) add(LH, tube(3.1 - i * .2, 2.6, { top: 2.9 - i * .2, seg: 24 }), i % 2 ? '#ffffff' : '#d8323a', 0, 1.3 + i * 2.6, 0);
add(LH, tube(2.7, .5, { seg: 24 }), '#2b2f3d', 0, 18.4, 0); const lampRoom = add(LH, tube(1.3, 2.6, { seg: 20 }), glowing('#ffe9a8', 2.4), 0, 20, 0); add(LH, once('lhroof', () => shaded(new THREE.ConeGeometry(2.1, 1.9, 20), .1)), '#d8323a', 0, 22.2, 0);
add(LH, block(1.8, 3.4, .3, { r: .05 }), '#5a3a22', 0, 1.7, 3.05); for (const y of [6.5, 11.5]) add(LH, block(1, 1.4, .3, { r: .05 }), glowing('#ffcf86', 1.6), 0, y, 2.6);
for (let i = 0; i < 10; i++) add(LH, tube(.06, 1.1), '#2b2f3d', 2.5 * Math.cos(i * TAU / 10), 19.2, 2.5 * Math.sin(i * TAU / 10));
const beamMat = new THREE.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
const beams = group(LH, 0, 20, 0); for (const d of [0, 180]) { const g = group(beams); g.rotation.y = d * D; const m = new THREE.Mesh(new THREE.CylinderGeometry(7, .8, 90, 20, 1, true).rotateX(Math.PI / 2).translate(0, 0, 45), beamMat); g.add(m); }
const lampL = new THREE.PointLight('#ffd890', 0, 60, 1.2); lampL.position.set(0, 14.5, 4); SEA.add(lampL);
// a fleet of little boats, each with a lantern
const BOATS = []; { const r = rng(8), cs = ['#c8743a', '#3f7a9a', '#8a4f6a', '#5a8a4a']; for (let i = 0; i < 22; i++) { const b = group(SEA); b.p = [(i % 6 - 2.5) * 9 + r() * 4, 18 + Math.floor(i / 6) * 9 + r() * 4, r() * TAU]; add(b, block(2.6, 1.1, 5, { r: .4 }), cs[i % 4], 0, .5, 0); add(b, block(2, .3, 4.2, { r: .1 }), '#e8d2a0', 0, 1.1, 0); add(b, tube(.09, 4), '#5a3a22', 0, 3, 0); add(b, block(.08, 1.6, 1.8, { r: .02 }), i % 2 ? '#ffffff' : '#ffd23f', 0, 3.6, -.95); b.lan = add(b, ball(.42), glowing('#ffb347', 2.6), 0, 5.2, 0); BOATS.push(b); } }
// the thing in the water: a huge smooth head, two yellow eyes, curling arms
const BEAST = group(SEA, 0, 0, 62), bSkin = plastic('#2a2350', { rough: .4 }), bSpot = plastic('#5a3f9a', { rough: .4 });
{ const h = add(BEAST, ball(11), bSkin, 0, 4, 0); h.scale.set(1.25, 1, .9); const r = rng(3); for (let i = 0; i < 14; i++) add(BEAST, ball(.8 + r() * .8), bSpot, (r() - .5) * 20, 9 + r() * 4, -5 - r() * 3); }
const bEyes = [-1, 1].map((s) => { const g = group(BEAST, s * 5.4, 7.5, -8.6); add(g, ball(2.6, { shade: 0 }), glowing('#ffe14a', 1.8)); const p = add(g, ball(1, { shade: 0 }), glowing('#0a0614', 1), 0, 0, -2.0); p.scale.set(.55, 2, .9); return g; });
const ARMS = Array.from({ length: 6 }, (_, i) => { const g = group(SEA), s = i < 3 ? -1 : 1, k = i % 3; g.at = [s * (15 + k * 8), 46 + k * 7 - (k === 2 ? 14 : 0), s]; g.seg = Array.from({ length: 18 }, (_, j) => { const b = add(g, ball(1.9 - j * .09), j % 3 ? bSkin : bSpot); return b; }); return g; });
function armUpdate(t, up) { ARMS.forEach((g, i) => { const [x, z, s] = g.at; let px = x, py = -6, a = Math.PI / 2; g.seg.forEach((b, j) => { b.position.set(px, py + (up - 1) * 24, z); a += s * (.05 + .012 * j) * (1 + .5 * Math.sin(t * 2.2 + i)) + .05 * Math.sin(t * 3 + i * 2 + j * .5); px += Math.cos(a) * 1.75; py += Math.sin(a) * 1.75; }); }); }
// rain and lightning
const RN = 700, rainPos = new Float32Array(RN * 6), rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3)); const rainM = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: '#a8d4f0', transparent: true, opacity: .5, fog: false })); rainM.frustumCulled = false; SEA.add(rainM);
const rainB = (() => { const r = rng(77); return Array.from({ length: RN }, () => [r() * 44 - 22, r() * 34, r() * 44 - 22]); })();
function rainUpdate(t, cx, cy, cz) { rainB.forEach(([x, y, z], i) => { const yy = ((y - t * 46) % 34 + 34) % 34; rainPos.set([cx + x + yy * .12, cy - 14 + yy, cz + z, cx + x + yy * .12 + .16, cy - 14 + yy + 1.3, cz + z], i * 6); }); rainGeo.attributes.position.needsUpdate = true; }
const bolt = group(SEA, 0, 0, 105), boltM = new THREE.MeshBasicMaterial({ color: '#f4fbff', fog: false }); { const r = rng(12); for (const [x0, y1] of [[-22, 0], [26, 0]]) { let x = x0, y = 62; while (y > y1) { const nx = x + (r() - .5) * 11, ny = y - 5 - r() * 5, l = Math.hypot(nx - x, ny - y); const m = new THREE.Mesh(new THREE.BoxGeometry(.7, l + .4, .7), boltM); m.position.set((x + nx) / 2, (y + ny) / 2, 0); m.rotation.z = -Math.atan2(nx - x, ny - y); bolt.add(m); x = nx; y = ny; } } }
const storm = add(scene, new THREE.SphereGeometry(230, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(8, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#0b1230'); g.addColorStop(.35, '#25386a'); g.addColorStop(.5, '#6a7fa8'); g.addColorStop(.56, '#2a4a66'); g.addColorStop(1, '#12283c'); c.fillStyle = g; c.fillRect(0, 0, 8, 256); }) })); storm.castShadow = false; storm.renderOrder = -2;
const lantern = group(kid.elbowR, 0, -1.25, .1); add(lantern, tube(.05, .5), '#2b2f3d', 0, -.2, 0); add(lantern, block(.62, .12, .62, { r: .03 }), '#2b2f3d', 0, -.45, 0); add(lantern, block(.46, .7, .46, { r: .05 }), glowing('#ffc04a', 2.8), 0, -.85, 0); add(lantern, block(.62, .12, .62, { r: .03 }), '#2b2f3d', 0, -1.25, 0);
// the eye outside the cafeteria window in the last shot
const winEye = group(CAF, 16.5, 6.6, 1); winEye.rotation.y = -90 * D; add(winEye, new THREE.PlaneGeometry(3.5, 4.4), new THREE.MeshBasicMaterial({ color: '#0c1024' }), 0, 0, -.1); const lidEye = group(winEye); { const e = add(lidEye, once('eyeD', () => new THREE.CircleGeometry(1.6, 40)), new THREE.MeshBasicMaterial({ color: '#ffe14a' })); const p = add(lidEye, once('eyeP', () => new THREE.CircleGeometry(1, 30)), new THREE.MeshBasicMaterial({ color: '#0a0614' }), 0, 0, .03); p.scale.set(.3, 1.3, 1); e.castShadow = p.castShadow = false; }

// Derek has backed away behind the table line by now, so he doesn't touch Crumbs
const M = (i) => DROP + i * 2 * BEAT, SPOKE = LS(14), EYE = LE(14) + .35;
const m = (i, a, b, o = {}) => ({ t0: M(i), sea: i, low: true, close: true, cam: [[M(i), ...a], [M(i + 1), ...b]], ...o });
SHOTS.push(
  { t0: CUT, sea: -2, low: true, close: true, cam: [[CUT, .5, 14.4, 4.1, 0, 14.6, 0], [L(11), .3, 14.4, 3.5, 0, 14.6, 0]] },                     // Rook Stormwhistle
  { t0: L(11) + .2, sea: -1, low: true, close: true, cam: [[L(11) + .2, 5.5, 12.2, 12, -1.6, 13.4, 0], [DROP, 4.8, 12.2, 10.6, -1.4, 13.4, 0]] }, // keeper of the last light
  m(0, [3.4, 17.5, -13, 2.2, 14.5, 20], [3, 17.3, -11, 2, 14.5, 20]),                 // from behind: lightning over the sea
  m(1, [10, 4.5, 11, 0, 4, 32], [8, 4.5, 12, 0, 4, 32]),                  // the little boats in the waves
  m(2, [7, 13.4, 9, 0, 13, -2], [7, 13.4, 11, 0, 13, 1]),                 // running with the lantern
  m(3, [0, 8, 22, 0, 9, 60], [0, 8, 27, 0, 9, 60]),                       // two eyes open
  m(4, [16, 7, 14, 0, 13, 52], [13, 7, 17, 0, 14, 52]),                   // the arms come up
  m(5, [2.4, 12, 7.4, .4, 14.6, 0], [1.8, 12, 6.4, .4, 15, 0]),           // lantern up
  m(6, [6, 21, 9, -9, 28, -11], [4, 22, 6, -9, 29.5, -11]),               // the big light turns on
  m(7, [-3, 21, -20, 0, 12, 46], [-2, 20, -17, 0, 12, 46]),               // the beam hits it
  m(8, [0, 38, -4, 0, 2, 32], [0, 34, 0, 0, 2, 34]),                      // every boat lights up
  m(9, [1.4, 13, 7.5, 0, 14.4, 0], [.6, 13.6, 4.6, 0, 14.7, 0]),          // Rook
  { t0: BACK, epi: true, cam: [[BACK, 0, 9.8, 10.2, 0, 4.4, -4], [L(13), 0, 9.4, 9.4, 0, 4.4, -4]] },                                              // back in the cafeteria, dead silent
  { t0: L(13), epi: true, close: true, cam: [[L(13), 2.3, 6.2, 2.6, 2.8, 4.9, -4.9], [L(14) + .3, 2.3, 6.1, 2.0, 2.8, 4.9, -4.9]] },                 // Derek: keep the chair
  { t0: L(14) + .3, epi: true, low: true, close: true, cam: [[L(14) + .3, -5.2, 6.9, .2, 0, 6.7, -.4], [EYE - .1, -4.6, 6.9, .2, 0, 6.7, -.4]] },  // he looks at the window
  { t0: EYE - .1, epi: true, low: true, close: true, cam: [[EYE - .1, -5, 8.6, -5.6, 9, 6.5, .6], [END, 7.5, 7.2, -1.6, 15, 6.6, 1]] },              // what's outside it
);

function update(t) {
  const sit = (k, x, z, s, more = {}) => pose(k, { ...POSES.sit(t, s), x, y: -.32, z, yaw: 0, ...more });
  const hush = t >= QUIET;
  // me
  sit(me, -4.6, -2.7, 0, { face: t < L(1) ? 'worry' : t < CH2 ? (t > FRY ? 'shock' : 'worry') : t < L(2) ? 'worry' : t < CRB ? 'sad' : t < L(5) ? 'worry' : 'shock', head: [0, t < L(1) ? 35 : hush || t > SAT ? 48 : t > L(1) && t < L(2) ? 28 : 0, 0] });
  // Crumbs: loses her chair, then sits on the floor with crumbs in her hair
  const fell = t >= CH2 + .35, k = smooth(CH2 + .35, CH2 + .6, t), dy = fell && t < L(2) ? -1.35 * k : 0;
  sit(crumbs, 4.6, -2.7, 1, { y: -.32 + dy, armL: fell && t < L(2) ? [150, 30, 10] : [42, 2, 34], armR: fell && t < L(2) ? [150, 30, 10] : [42, 2, 34], face: t < CH2 ? 'worry' : t < L(2) ? 'shock' : t < L(4) ? 'awkward' : 'shock', head: [0, t < L(1) || t > SAT ? -45 : 0, 0] });
  const moved = t > CH2 + .25 && t < L(2); crumbChair.position.set(4.6, 0, -2.7); crumbChair.visible = !moved;
  crumbBits.visible = t >= CRB && t < L(4) || t >= L(4); tMe(t >= NAM + .5 && t < L(3) ? t - NAM - .5 : 0); tCr(t >= CRB + .35 && t < L(3) ? t - CRB - .35 : 0);
  // Derek
  handFries.visible = t > FRY - .1 && t < CH2;
  if (t < L(1)) pose(derek, { ...OPENERS.franticSquats(t), x: 0, y: 2.55, z: 0, yaw: 0 });
  else if (t < CH2) pose(derek, { ...POSES.stand(t), x: -1.7, z: -2.6 + 0, yaw: -35, face: 'grin', armL: t < FRY - .1 ? [80, 4, 5] : [118, 4, 40], armR: [10, 14, 20], lean: 4 });
  else if (t < NAM) pose(derek, { ...POSES.stand(t), x: 1.2, z: -2.6, yaw: 35, face: 'happy', armL: [t > CH2 + .25 ? 165 : 70, 8, 8], armR: [t > CH2 + .25 ? 165 : 70, 8, 8] });
  else if (t < L(2)) pose(derek, { ...POSES.stand(t), x: -1.7, z: -2.6, yaw: -48, lean: 6, face: talk(t, NAM, L(2), 'grin', 'yell'), armL: [88, 2, 4], armR: [10, 14, 20] });
  else if (t < SAT) pose(derek, { ...POSES.sit(t), x: 0, y: -.45, z: -2.5, yaw: 0, face: t < L(4) ? 'grin' : 'sideeye', armL: [60, -16, 78], armR: [60, -16, 78], head: [-6, 0, 0] });
  else { const lean = smooth(LEAN, LEAN + .5, t), back = smooth(STOOD, STOOD + .6, t); pose(derek, { ...POSES.stand(t), x: 3.1 + .5 * back, z: -2.6, yaw: lerp(-55, -62, lean), lean: 14 * lean - 20 * back, head: [0, 0, 0], face: t < LEAN ? 'shock' : back > .2 ? 'scared' : talk(t, LS(7), LE(7), 'focus', 'yell'), armR: t > LS(7) && !hush ? [88, 6, 6] : [6, 10, 16], armL: [-10, 14, 20] }); }
  chairUp.visible = moved && t < NAM;
  // the new kid
  kid.root.visible = t >= L(4);
  if (t < SAT) { const q = clamp((t - L(4) - .1) / (SAT - L(4))), r = POSES.run(t * 8.2); pose(kid, { ...r, legL: r.legL.map((v) => v * .55), legR: r.legR.map((v) => v * .55), armL: [r.armL[0] * .4, 8, 12], armR: [r.armR[0] * .4, 8, 12], lean: 2, twist: 4, head: [0, 0, 0], x: 11, z: lerp(-16.4, -8.4, q), yaw: 0, face: 'smile' }); }
  else if (t < STOOD + .1) { const chew = t > ATE; pose(kid, { ...POSES.sit(t), x: 0, y: -.45, z: -2.45, yaw: 0, face: chew && t < LEAN ? (Math.floor(t * 7) % 2 ? 'smile' : 'yell') : 'smile', armR: chew && t < LEAN ? [118, -14, 62 + 18 * Math.sin(t * 9)] : [42, 2, 34], head: [0, t > LEAN && t < QUIET ? 38 : 0, 0] }); }
  else { const u = smooth(STOOD + .1, STOOD + .65, t); pose(kid, { ...mix({ ...POSES.sit(t), y: -.45 }, { ...POSES.stand(t) }, u), air: u < .5, x: 0, y: lerp(-.45, 2.55, smooth(0, .7, u)), z: lerp(-2.45, -.5, smooth(.45, 1, u)), yaw: 0, head: [t > L(9) ? -4 : 6, 0, 0], face: t > LS(9) ? (Math.floor(t * 7) % 2 ? 'go' : 'focus') : 'focus' }); }
  // ----- the edit and the ending
  const S = t >= CUT && t < BACK, epi = t >= BACK; lantern.visible = S;
  if (S) { const i = Math.floor((t - DROP) / (2 * BEAT)), q = clamp((t - M(2)) / .96);
    if (i === 2 && t > DROP) pose(kid, { ...POSES.run(t * 15), x: SX, y: 10.2, z: lerp(-5, 1.2, q), yaw: 0, face: 'go' });
    else pose(kid, { ...POSES.stand(t), x: SX, y: 10, z: 0, yaw: i === 0 && t > DROP ? 0 : 0, armR: t > DROP && (i === 5 || i === 7 || i >= 8) ? [i === 5 ? lerp(40, 168, smooth(M(5), M(5) + .3, t)) : 168, 10, 4] : [14, 12, 10], armL: [-8, 14, 12], lean: -2, face: t < DROP ? (t > LS(10) && t < LE(10) || t > LS(11) && t < LE(11) ? (Math.floor(t * 7) % 2 ? 'go' : 'focus') : 'focus') : i === 5 || i === 9 ? 'go' : 'focus' }); }
  if (epi) { pose(kid, { ...POSES.stand(t), x: 0, y: 2.55, z: -.5, yaw: lerp(0, t > EYE - .1 ? 90 : -90, smooth(L(14) - .1, L(14) + .25, t)), face: t > SPOKE && t < LE(14) ? (Math.floor(t * 7) % 2 ? 'smile' : 'go') : 'focus' });
    pose(derek, { ...POSES.stand(t), x: 2.9, z: -4.9, yaw: t < L(13) ? -58 : -18, lean: -6, face: t > LS(13) && t < LE(13) ? (Math.floor(t * 8) % 2 ? 'worry' : 'yell') : 'scared', ...(t < L(13) ? { armL: [70, -8, 50], armR: [70, -8, 50] } : { armL: [26, 14, 40], armR: [26, 14, 40] }) }); }
  winEye.visible = t >= EYE; lidEye.scale.y = Math.max(.02, smooth(EYE + .25, EYE + .5, t)) * (t > EYE + 1.15 && t < EYE + 1.27 ? .08 : 1); lidEye.position.x = .35 * smooth(EYE + 1.4, EYE + 1.6, t);
  oneFry.visible = t > ATE && t < LEAN; throne.visible = t >= L(3); tableFries.position.x = t > SAT ? -1.5 : t < L(1) ? 2.3 : 0; tableFries.visible = t < FRY - .1 ? t < L(1) : t >= L(3) && t < STOOD;
  tKid(t >= NAP && t < QUIET ? t - NAP : 0);
  // the room: chatting, then every head turns
  EXTRAS.forEach(([k2, x, z, i]) => sit(k2, x, z, i * 2, { face: hush || t > SAT ? 'shock' : ['smile', 'worry', 'grin', 'smile'][i], head: [0, hush ? clamp((-x) * 5, -40, 40) : 12 * Math.sin(t * 1.5 + i), 0] }));
}
const chairUp = PROPS.chair(CAF, 1.2, -2.0, 0, '#3a6fc0'); chairUp.position.y = 6.5; chairUp.visible = false;

const flash = overlay('#eaf6ff');
function renderAt(t) {
  const shot = shotAt(SHOTS, t), S = shot.sea !== undefined, last = t < CUT ? smooth(L(9) - .3, LS(9), t) : 0;
  CAF.children.forEach((o) => { if (o !== kid.root) { if (S && o.wasOn === undefined) { o.wasOn = o.visible; o.visible = false; } else if (!S && o.wasOn !== undefined) { o.visible = o.wasOn; delete o.wasOn; } } });
  SEA.visible = storm.visible = S;
  const beat = S && t > DROP ? (t - DROP) % (2 * BEAT) : 9, out = shot.epi ? smooth(EYE - .1, EYE + .3, t) : 0;   // out = the daylight goes away
  const strike = S ? Math.max(shot.sea === 0 || shot.sea === 9 || shot.sea === -2 ? Math.exp(-(t - shot.t0) * 6) : 0, shot.sea === 4 ? Math.exp(-Math.abs(t - shot.t0 - .5) * 12) : 0) : 0;
  if (S) { setLook({ sky: '#25386a', sun: .42 + 1.5 * strike, hemi: .5 + .4 * strike, sunColor: '#bcd4ff', ground: '#24405a', at: [SX, 0, 0], shadow: [-24, 24, 34, -24] }); scene.fog = new THREE.Fog('#3a5478', 45, 170); }
  else { setLook({ ...DAY_LOOK, sky: '#ffe9c0', sun: lerp(lerp(1.5, .9, last), .25, out), hemi: lerp(lerp(.95, .5, last), .3, out), at: [0, 0, -4], shadow: [-20, 20, 24, -22] }); scene.fog = null; }
  update(t);
  if (S) { const lit = t >= M(6), up = smooth(M(4) - .1, M(4) + .9, t), open = smooth(M(3) + .15, M(3) + .4, t);
    seaUpdate(t); armUpdate(t, up); BEAST.visible = t >= M(3); BEAST.position.y = -2 + .8 * Math.sin(t * 2); bEyes.forEach((e) => { e.scale.y = Math.max(.03, open) * (shot.sea === 7 ? .45 : 1); }); ARMS.forEach((g) => { g.visible = t >= M(4); });
    BOATS.forEach((b) => { const [x, z, ph] = b.p; b.position.set(x, wave(x, z, t) + .1, z); b.rotation.set(.16 * Math.sin(t * 2.4 + ph), ph * .3, .2 * Math.sin(t * 2 + ph)); b.visible = shot.sea !== 3; b.lan.visible = t < DROP || shot.sea !== 8 || t > M(8) + .12 + (z - 18) * .012; });
    beamMat.opacity = lit ? .3 : t < DROP ? .14 : .04; lampL.intensity = lit ? 34 : 14; lampRoom.scale.setScalar(shot.sea === 6 ? 1 + .25 * Math.exp(-beat * 5) : 1);
    beams.rotation.y = shot.sea === 7 || shot.sea === 8 ? lerp(-.5, .12, smooth(shot.t0, shot.t0 + .4, t)) : t * 1.3; beams.rotation.x = shot.sea === 7 ? .3 : .06; bolt.visible = strike > .15 && shot.sea >= 0; }
  const c = camFrom(shot.cam, t).map((v, i) => S && i % 3 === 0 ? v + SX : v); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  for (const h of [CH2 + .55, STOOD + .65, EYE + .3, ...(S && t > DROP ? [shot.t0] : [])]) if (t > h && t < h + .35) { const a = 1 - (t - h) / .35; sh = [.14 * a * Math.sin(t * 61), .14 * a * Math.sin(t * 47), 0, 1]; }
  camera.userData.close = !!shot.close; camera.userData.low = !!shot.low;
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.zoom = beat < 1 ? 1 + .14 * Math.exp(-beat * 9) + .05 * Math.exp(-Math.abs(beat - BEAT) * 14) * (beat > BEAT ? 1 : 0) : 1; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  if (S) { rainUpdate(t, camera.position.x - SX, camera.position.y, camera.position.z); storm.position.copy(camera.position); }
  stage.render(); caps.forEach((f) => f(t)); dark(t < CUT ? .22 * last + .25 * smooth(VO - .35, VO, t) : .3 * out);
  setBars(t < CUT ? smooth(LS(9), VO - .08, t) : S ? 1 - smooth(DROP - .02, DROP + .16, t) : 0);          // the window bursts open on the drop
  flash(S ? Math.min(.8, .55 * strike + (t > DROP ? .35 * Math.exp(-beat * 16) : 0)) : 0); black(t > END - .12 ? 1 : 0);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
