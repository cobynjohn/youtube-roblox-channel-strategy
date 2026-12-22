// ##### ONE HOUR (Dec 21 2026) KIT: story. Story half for a sad edit, ends on "I was only gone an hour." An original backyard, brother and sister, told by the sister. #####
const DAYD = dome([[0, '#3f9ff0'], [.5, '#c9ecff'], [1, '#c9ecff']]), DUSK = dome([[0, '#5a4a9a'], [.34, '#f0826a'], [.5, '#ffd08a'], [1, '#ffd08a']]), WINT = dome([[0, '#93abc4'], [.5, '#dfe9f2'], [1, '#dfe9f2']]);
const NIGHT = dome([[0, '#070b26'], [.4, '#1b2a62'], [.52, '#3d4f94'], [1, '#3d4f94']]); { const r = rng(5); for (let i = 0; i < 170; i++) { const a = r() * TAU, e = .12 + r() * 1.2, m = add(NIGHT, ball(.35 + r() * .5, { shade: 0 }), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), 185 * Math.cos(a) * Math.cos(e), 185 * Math.sin(e), 185 * Math.sin(a) * Math.cos(e)); m.castShadow = false; } }
// ---------------- THE BACKYARD. Grass and leaves change colour with the seasons.
const Y = group(scene), grassM = plastic('#5fa348'), leafM = plastic('#58a848'), leafM2 = plastic('#6db84a'), summer = group(Y), winter = group(Y);
add(Y, block(260, 1, 260, { r: .02, shade: 0 }), grassM, 0, -.5, 0).castShadow = false;
function tree(x, z, s) { const g = group(Y, x, 0, z); g.scale.setScalar(s); add(g, tube(.7, 6, { top: .5 }), '#6b4a2e', 0, 3, 0); [[0, 8, 0, 2.8], [-2, 6.8, .6, 2], [2, 6.9, .4, 2.1], [.4, 6.6, 1.6, 1.9]].forEach(([a, b, c, r], i) => add(g, ball(r), i % 2 ? leafM : leafM2, a, b, c)); return g; }
const old1 = tree(10, -9, 1); tree(-19, -14, 1.3); tree(20, -20, 1.5); tree(-28, -30, 1.7); tree(4, -36, 1.6); tree(32, -30, 1.8);
for (let i = 0; i < 15; i++) add(Y, ball(10), i % 2 ? leafM : leafM2, -98 + i * 14, -2, -88 - (i % 3) * 7).scale.set(1.3, .7 + (i % 4) * .2, .5);
{ const swing = group(old1, -2.6, 0, 1.2); for (const q of [-1, 1]) add(swing, tube(.05, 4.2), '#e8d9a8', q * .7, 4, 0); add(swing, block(1.8, .2, .8), '#e0466a', 0, 1.9, 0); }
const HSE = group(Y, -7, 0, -19); add(HSE, block(15, 8.4, 8, { r: .05 }), '#f2c95a', 0, 4.2, 0); { const roof = add(HSE, once('roof', () => shaded(new THREE.CylinderGeometry(.01, 7.2, 4.4, 4, 1), .2)), '#b8483a', 0, 10.5, 0, 0, 45, 0); roof.scale.set(1.62, 1, 1.0); roof.rotation.order = 'YXZ'; }
add(HSE, block(1.5, 4, 1.5), '#a0563a', 4.4, 11, -1); add(HSE, block(2.2, 4.2, .3), '#3a7a8a', 2.6, 2.1, 4.05); add(HSE, ball(.16), '#ffd23f', 3.4, 2.1, 4.3); add(HSE, block(15.6, .5, 3.4), '#ffffff', 0, 5.2, 5.4); for (let i = 0; i < 5; i++) add(HSE, tube(.18, 5), '#ffffff', -7 + i * 3.5, 2.5, 6.8); const paneD = plastic('#a8dcf5', { rough: .2 }), paneN = glowing('#ffd98a', 1.5), panes = [[-4.8, 3], [-1.2, 3], [-4.8, 6.8], [0, 6.8], [4.8, 6.8]].map(([x, y]) => { add(HSE, block(2.5, 2.3, .2), '#ffffff', x, y, 4.02); return add(HSE, block(2, 1.8, .24, { r: .02 }), paneD, x, y, 4.05); });
for (let i = 0; i < 44; i++) { if (i === 21) continue; const x = -26 + i * 1.2; add(Y, block(.62, 2.6, .2, { r: .05 }), '#ffffff', x, 1.3, -11); add(Y, cone(.44, .5, 4), '#ffffff', x, 2.8, -11, 0, 45, 0); } for (const y of [.8, 1.9]) add(Y, block(53, .28, .16), '#f2f2f2', 0, y, -11.15);
tufts(summer, 90, [-18, 18, -10, 10], '#4a8f3a', 4, ['#ffffff', '#ffd23f', '#ff9ac0']);
for (let i = 0; i < 9; i++) { const g = group(summer, -13.5 + i * 1.75 + (i > 4 ? 9 : 0), 0, -9.6), h = 3.4 + (i * 37 % 10) / 8; add(g, tube(.1, h), '#4a8f3a', 0, h / 2, 0); add(g, ball(.7), '#ffc62a', 0, h, 0).scale.z = .25; add(g, ball(.36), '#5a3420', 0, h, .16).scale.z = .4; for (const q of [-1, 1]) add(g, ball(.35), '#5fa348', q * .36, h * .5, 0).scale.set(1.2, .3, .7); }
const wash = group(Y, 7.6, 0, -4.6); for (const q of [-1, 1]) { add(wash, tube(.14, 5.6), '#8a6a4a', q * 3.4, 2.8, 0); add(wash, block(1.4, .18, .18), '#8a6a4a', q * 3.4, 5.4, 0); } add(wash, tube(.04, 6.8), '#ffffff', 0, 5.4, 0, 0, 0, 90); const cloths = ['#e0466a', '#ffffff', '#3f8fd0', '#ffd23f', '#8d55c8'].map((c, i) => { const g = group(wash, -2.5 + i * 1.25, 5.4, 0); add(g, block(1.02, 1.5 + (i % 3) * .4, .08, { r: .04 }), c, 0, -.8 - (i % 3) * .2, 0); return g; });
for (let i = 0; i < 14; i++) add(winter, ball(1.4 + (i * 13 % 7) / 4), '#ffffff', -20 + i * 3.1, -.3, -9.6 + (i % 3) * .9).scale.y = .55; add(winter, block(15.8, .5, 3.7, { r: .4 }), '#ffffff', -7, 5.6, -13.6); add(winter, block(5.2, .22, 1.9, { r: .4 }), '#ffffff', -4.4, 2.42, .8).visible = false;
// a picnic table that fills up with saved cake
const T = group(Y, -4.4, 0, 1.4); add(T, block(5.4, .28, 2.2, { r: .08 }), '#c4553f', 0, 2.2, 0); for (const q of [-1, 1]) { add(T, block(.3, 2.1, 1.7), '#8a3a2c', q * 2, 1.05, 0); add(T, block(5.4, .22, .8, { r: .08 }), '#c4553f', 0, 1.2, q * 1.8); }
function slice(parent, x, y, z, s = 1, candle = true) { const g = group(parent, x, y, z); g.scale.setScalar(s); add(g, tube(.62, .08, { seg: 20 }), '#ffffff', 0, .04, 0); const w = once('wedge', () => { const sh = new THREE.Shape(); sh.moveTo(0, -.5); sh.lineTo(.42, .42); sh.lineTo(-.42, .42); sh.closePath(); const q = new THREE.ExtrudeGeometry(sh, { depth: .2, bevelEnabled: false }); q.rotateX(-Math.PI / 2); return shaded(q, .1); }); [['#f2cf86', .08], ['#ff8fb8', .28], ['#f2cf86', .48], ['#ff8fb8', .66]].forEach(([c, y2], i) => { add(g, w, c, 0, y2, 0).scale.y = i % 2 ? .55 : 1; }); if (candle) { add(g, tube(.05, .5), '#5ac0ff', 0, 1.0, -.1); g.fl = add(g, ball(.11), glowing('#ffb02a', 2.2), 0, 1.36, -.1); g.fl.scale.y = 1.5; g.fl.castShadow = false; } return g; }
const SL = []; for (let i = 0; i < 27; i++) SL.push(slice(T, -2.2 + (i % 9) * .55 + (i > 8 ? .1 : 0), 2.34, .7 - Math.floor(i / 9) * .62, .72, true));
[SL[0], SL[1], SL[2]] = [4, 2, 6].map((q) => SL[q]).map((g) => g); const order = [...new Set([...SL.slice(0, 3), ...T.children.filter((o) => o.fl)])];
// a post with height marks
const PO = group(Y, 3.5, 0, 1.2); add(PO, block(1.1, 5.4, .5, { r: .08 }), '#b98a5c', 0, 2.7, 0); add(PO, block(1.5, .3, .8), '#8a5a3a', 0, 5.5, 0);
PROPS.poster(PO, 0, 2.8, .27, 0, (c, w, h) => { c.fillStyle = '#b98a5c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4a2a18'; c.fillStyle = '#4a2a18'; c.lineWidth = 5; c.textAlign = 'left'; c.font = `900 ${w * .34}px sans-serif`; for (const [y, s] of [[.2, 'ME'], [.38, 'HIM'], [.58, 'ME'], [.78, 'ME']]) { c.fillStyle = c.strokeStyle = s === 'HIM' ? '#c8202e' : '#4a2a18'; c.beginPath(); c.moveTo(8, h * y); c.lineTo(w * .3, h * y); c.stroke(); c.fillText(s, w * .34, h * y + w * .12, w * .62); } }, 1.0, 4.6);
// ---------------- the washing machine rocket. Body y 1.2 to 5, the brother rides in the top.
const M = group(scene); add(M, block(3.8, 3.8, 3.4, { r: .2 }), '#f4f6f8', 0, 3.1, 0); add(M, block(3.9, .8, 3.5, { r: .1 }), '#5ab0c8', 0, 4.55, 0); add(M, block(3.0, .1, 2.6), '#20242c', 0, 5.0, 0);
for (let i = 0; i < 3; i++) add(M, ball(.2), ['#ff5a5a', '#ffd23f', '#5aff8a'][i], .4 + i * .5, 4.55, 1.76); add(M, block(1.1, .4, .1), '#20242c', -1, 4.55, 1.76);
const drum = group(M, 0, 3.0, 1.72); add(drum, tube(1.15, .2, { seg: 36 }), '#a9b3bf', 0, 0, 0, 90); add(drum, tube(.93, .24, { seg: 36 }), '#3a8fc0', 0, 0, .02, 90); const socks = group(drum, 0, 0, .16); ['#ff6fa5', '#ffd23f', '#ffffff', '#6fe08a'].forEach((c, i) => add(socks, block(.5, .28, .08, { r: .1 }), c, .46 * Math.cos(i * 1.57), .46 * Math.sin(i * 1.57), 0, 0, 0, i * 70));
for (const [x, z, a] of [[-2, 1.2, 0], [2, 1.2, 0], [-2, -1.2, 0], [2, -1.2, 0]]) { add(M, block(.35, 2.4, 1.3, { r: .1 }), '#e0402e', x * 1.12, 1.3, z, 0, a, x > 0 ? 14 : -14); } for (const q of [-1, 1]) { add(M, tube(.42, 3), '#c8ccd4', q * 2.35, 3.3, -.2); add(M, cone(.46, .9, 14), '#e0402e', q * 2.35, 5.2, -.2); } for (let i = 0; i < 4; i++) add(M, block(1.5, .16, .06), '#8a8f9a', 0, 3.9, 1.74).visible = false;
PROPS.poster(M, 0, 1.5, 1.73, 0, (c, w, h) => { c.fillStyle = '#f4f6f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#e0402e'; c.textAlign = 'center'; c.font = `900 ${h * .86}px sans-serif`; c.fillText('MOON', w / 2, h * .8, w * .94); }, 2.2, .56);
const nozzle = [-1, 0, 1].map((q) => { add(M, tube(.5, .6, { top: .32 }), '#4a4f5a', q * 1.1, 1, 0); const f = add(M, cone(.55, 3, 12), glowing('#ff9a2a', 2), q * 1.1, -.6, 0, 180); const f2 = add(M, cone(.3, 1.8, 12), glowing('#fff0a0', 2.4), q * 1.1, -.1, .1, 180); f.castShadow = f2.castShadow = false; return [f, f2]; });
const smoke = [...Array(26)].map((_, i) => { const m = add(scene, ball(1), plastic('#e8e6ea', { rough: 1 })); m.castShadow = false; m.a = i * 2.4; m.d = .4 + (i * 7 % 10) / 10; return m; }), suds = [...Array(26)].map((_, i) => { const m = add(scene, ball(.24 + (i % 4) * .09), plastic('#eaf8ff', { rough: .1 })); m.castShadow = false; return m; });
const scorch = add(Y, tube(2.6, .04, { seg: 24 }), '#2a2622', 0, .03, -2);
// ---------------- cast: the same purple top and yellow flower at every age
const SK = '#c98e62', flower = (k) => { const g = group(k.head, .72, .5, .48); for (let i = 0; i < 5; i++) add(g, ball(.15), '#ffd23f', .19 * Math.cos(i * 1.257), .19 * Math.sin(i * 1.257), 0).scale.z = .5; add(g, ball(.12), '#ff8a1f', 0, 0, .07); };
const gal = (seed, hair, sc, o = {}) => { const k = person(scene, seed, { ...NOHAT, shirt: '#8d55c8', pants: '#3a5a8a', hair, skin: SK, shoes: '#ffffff', face: { brow: '#3a2214', blush: true }, print: ['hearts', '#8d55c8', '#e8c8ff', 1], ...o }, sc); flower(k); return k; };
const kid = gal(501, ['pony', '#5a3218'], .74), teen = gal(502, ['pony', '#5a3218'], 1.0), gran = gal(503, ['buns', '#d5d6de'], .98, { glasses: '#4a4a55', scarf: '#f2e2c8', skirt: '#5a4a7a', face: { brow: '#c8c8d0', blush: true } });
const bro = person(M, 504, { ...NOHAT, shirt: '#f2f2f2', pants: '#e0402e', hair: ['short', '#5a3218'], skin: SK, shoes: '#2f7be0', face: { brow: '#3a2214', freckles: true }, print: ['stripes', '#f2f2f2', '#e0402e', 1] }, .86); bro.noCollide = true; bro.legL.visible = bro.legR.visible = false;
{ const hat = group(bro.head, 0, .52, 0); add(hat, once('colander', () => shaded(new THREE.SphereGeometry(1.06, 28, 14, 0, TAU, 0, Math.PI / 2), .1)), plastic('#c4ccd6', { rough: .25 }), 0, -.02, 0).scale.y = .78; add(hat, tube(1.14, .12, { seg: 28 }), '#a9b3bf', 0, .02, 0); add(hat, ball(.16), '#e0402e', 0, .86, 0); for (const q of [-1, 1]) { add(hat, tube(.3, .2, { seg: 18 }), '#ff8a1f', q * .36, .28, .86, 72); add(hat, tube(.21, .24, { seg: 18 }), '#8fe0ff', q * .36, .28, .88, 72); } }
const tears = [-1, 1].map((q) => { const m = add(gran.head, ball(.1), plastic('#8fdcff', { rough: .1 }), q * .36, -.3, .98); m.scale.set(.8, 1.4, .6); return m; }), plateK = slice(kid.trunk, 0, .4, 1.6, 1.15), plateT = slice(teen.trunk, 1.15, .55, 1.55, .95), plateG = slice(gran.trunk, 0, .45, 1.8, 1.05);
const leaf = falling(40, block(.34, .05, .28), plastic('#e8873a'), 22, 14), snow = falling(130, ball(.09), plastic('#ffffff'), 22, 16), petals = falling(26, block(.2, .04, .16), plastic('#ffb8d4'), 20, 14), fly = falling(24, ball(.07), glowing('#e8ff7a', 2), 18, 8);

// ---------------- time line
const UP = L(1) + .05, GOOD = WT('hour') - .12, WIN = WT('and', 2) - .06, POP = WT('was') - .15, LAND = WT('landed') + .02, HER = WT('gone', 2) - .1;
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, .8, 7.4, 13.8, -1.2, 4.6, -1], [L(1), .4, 7, 12.6, -1.0, 4.8, -1]] },
  { t0: L(1), low: true, cam: [[L(1), 1.2, 4.6, 15, -1.0, 5.2, -1], [L(2), 1.4, 5, 15.6, -1.0, 7.0, -1]] },
  { t0: L(2), close: true, cam: [[L(2), 1.6, 10.6, 8.2, .1, 9.8, -2], [GOOD, 1.2, 10.8, 7.0, .1, 10.2, -2]] },
  { t0: GOOD, low: true, cam: [[GOOD, -3.6, 4.6, 14.5, -2.4, 6.5, -1], [L(3), -3.6, 4.6, 14.8, -2.2, 9.5, -1]] },
  { t0: L(3), look: 'dusk', close: true, cam: [[L(3), -2.8, 5.6, 8.8, -4.3, 3.1, .5], [L(4), -3.0, 5.4, 8.0, -4.3, 3.1, .5]] },
  { t0: L(4), look: 'fall', close: true, cam: [[L(4), -2.8, 5.6, 8.8, -4.3, 3.1, .5], [WIN, -2.9, 5.5, 8.4, -4.3, 3.1, .5]] },
  { t0: WIN, look: 'winter', close: true, cam: [[WIN, -2.8, 5.6, 8.8, -4.3, 3.1, .5], [L(5), -2.9, 5.5, 8.4, -4.3, 3.1, .5]] },
  { t0: L(5), look: 'spring', close: true, cam: [[L(5), 5.6, 5.8, 11.4, 4.9, 3.4, 1.2], [L(6), 5.4, 5.6, 10.2, 4.9, 3.7, 1.2]] },
  { t0: L(6), look: 'dusk', close: true, cam: [[L(6), -2.8, 6.0, 9.4, -4.3, 3.5, .5], [L(7), -3.0, 5.8, 8.2, -4.3, 3.7, .5]] },
  { t0: L(7), look: 'night', low: true, cam: [[L(7), -4.4, 5.2, 14.5, -2.2, 8.0, -1], [LAND, -4.2, 5.4, 14.5, -2.0, 5.0, -1], [L(8), -3.4, 5.6, 13.5, -1.6, 4.8, -1]] },
  { t0: L(8), look: 'night', close: true, cam: [[L(8), 1.4, 7.4, 8.4, .1, 5.8, -2], [L(9), 1.1, 7.2, 7.4, .1, 6.0, -2]] },
  { t0: L(9), look: 'night', close: true, cam: [[L(9), -.9, 7.0, 5.2, .1, 6.2, -2], [L(10), -.6, 6.9, 4.6, .1, 6.2, -2]] },
  { t0: L(10), look: 'night', cam: [[L(10), 1.6, 7.4, 14.4, -2.0, 4.3, -1], [HER, 1.2, 7.2, 13.8, -2.1, 4.3, -1]] },
  { t0: HER, look: 'night', close: true, cam: [[HER, -2.4, 5.8, 8.4, -4.3, 4.2, 2.6], [VO, -3.2, 5.3, 6.6, -4.3, 4.45, 2.6]] },
];
const at = { at: [0, 0, 0], shadow: [-24, 24, 24, -28] }, day = { ...DAY_LOOK, sun: 1.05, hemi: .42, ground: '#7a9a5a', ...at, fog: ['#c9ecff', 80, 240], dome: DAYD };
const looks = { day, spring: day, dusk: { sky: '#ffc890', sun: .95, hemi: .36, sunColor: '#ffa868', ground: '#8a5a5a', ...at, fog: ['#ffc890', 60, 190], dome: DUSK }, fall: { sky: '#ffdfb0', sun: 1, hemi: .4, sunColor: '#ffd090', ground: '#a8744a', ...at, fog: ['#ffd9a8', 60, 190], dome: DAYD },
  winter: { sky: '#dfe9f2', sun: .55, hemi: .5, sunColor: '#e8f0ff', ground: '#a8b8c8', ...at, fog: ['#dfe9f2', 26, 120], dome: WINT }, night: { sky: '#5a70b8', sun: .62, hemi: .42, sunColor: '#9ab4ff', ground: '#2a3a5a', ...at, fog: ['#3d4f94', 50, 180], dome: NIGHT } };
const SEAS = { day: ['#5fa348', '#58a848', '#6db84a'], dusk: ['#6a9a48', '#5a9a40', '#6aa844'], fall: ['#a89a48', '#e07a2a', '#d8482e'], winter: ['#f2f6fa', '#e8eef4', '#ffffff'], spring: ['#6ab850', '#ff9ec4', '#ffc4dc'], night: ['#3f7a50', '#3a7a50', '#468a58'] };
const HOLD = { armL: [58, -6, 38], armR: [58, -6, 38] };
function update(t, shot) {
  const S = shot.look || 'day', wild = t < L(1), gone = t >= L(3) && t < L(7), late = t >= L(7), fire = !gone && t > UP - .3 && t < LAND + .1, sea = SEAS[S]; grassM.color.set(sea[0]); leafM.color.set(sea[1]); leafM2.color.set(sea[2]);
  summer.visible = S !== 'winter' && S !== 'fall'; winter.visible = S === 'winter'; panes.forEach((p) => { p.material = S === 'night' || S === 'dusk' ? paneN : paneD; }); old1.scale.setScalar(t < L(5) ? .8 : t < L(6) ? 1.0 : 1.35); cloths.forEach((c, i) => { c.rotation.x = (S === 'winter' ? .1 : .3) * Math.sin(t * 3 + i * .8); }); wash.visible = !(late || shot.t0 === L(6)); scorch.visible = t > UP;
  // machine
  M.visible = !gone; const up = t < L(2) ? 4 * smooth(UP, L(2), t) : t < GOOD ? 4.4 + .3 * Math.sin(t * 5) : 4.4 + 60 * Math.pow(Math.max(0, t - GOOD), 2.2), dn = 26 * Math.pow(1 - clamp((t - L(7)) / (LAND - L(7))), 1.6), sh = wild ? 1 : fire ? .35 : 0;
  M.position.set(.22 * sh * Math.sin(t * 57), (late ? dn : up) + (wild ? .5 * Math.abs(Math.sin(t * 17)) : 0), -2); M.rotation.set(0, wild ? .22 * Math.sin(t * 21) : fire ? .05 * Math.sin(t * 9) : 0, wild ? .13 * Math.sin(t * 29) : 0); socks.rotation.z = wild ? t * 16 : fire ? t * 9 : 0;
  nozzle.forEach(([f, g], i) => { f.visible = g.visible = fire; f.scale.y = .8 + .35 * Math.sin(t * 43 + i * 2); g.scale.y = .9 + .3 * Math.sin(t * 51 + i); });
  suds.forEach((m, i) => { const u = (t * 1.5 + i * .137) % 1; m.visible = wild; m.position.set((i % 2 ? 1 : -1) * (1.7 + 1.6 * Math.abs(Math.sin(i * 2.1))) * (1 + .7 * u), 5 + 5 * u - 3 * u * u, -2 + 2 * Math.cos(i * 2.1) * (1 + u)); });
  const s0 = late ? LAND - .25 : t < GOOD ? UP : GOOD, su = clamp((t - s0) / 1.7); smoke.forEach((m) => { m.visible = !gone && t > s0 && su < 1; const d = 1.5 + 6.5 * Math.sqrt(su) * m.d; m.position.set(Math.cos(m.a) * d, .5 + su * 1.2, -2 + Math.sin(m.a) * d); m.scale.setScalar(Math.max(.01, 1.1 * m.d * Math.sin(Math.PI * Math.min(1, su * .8 + .15)) * (1 - su))); });
  // brother
  const inside = late && t < POP; bro.root.visible = !gone && !inside; const rise = late ? smooth(POP, POP + .28, t) : 1, B = { air: true, x: 0, z: .25, y: lerp(-.5, 3.0, rise) + (late && t < L(9) ? .3 * Math.sin(Math.PI * clamp((t - POP) / .5)) : 0), yaw: 0 };
  if (wild) pose(bro, { ...POSES.stand(t), ...B, armL: [t * 900 % 360, 20, 10], armR: [180 + t * 900 % 360, 20, 10], head: [10 * Math.sin(t * 27), 18 * Math.sin(t * 11), 0], face: Math.floor(t * 7) % 2 ? 'yell' : 'happy' });
  else if (t < L(2)) pose(bro, { ...POSES.cheer(t), ...B, face: 'happy' });
  else if (t < L(3)) pose(bro, { ...POSES.stand(t), ...B, yaw: t < GOOD ? 0 : -14, armL: [10, 30, 20], armR: [158 + 16 * Math.sin(t * 13), 24, 14], head: [10, 6 * Math.sin(t * 4), 0], face: talk(t, LS(2), LE(2)) });
  else pose(bro, { ...POSES.stand(t), ...B, yaw: t > L(10) ? -34 : -6, armL: t < L(9) ? [150 + 12 * Math.sin(t * 13), 26, 12] : [30, 24, 40], armR: t < L(9) ? [150 - 12 * Math.sin(t * 13), 26, 12] : [30, 24, 40], head: [6, t < L(9) ? 0 : 10 * Math.sin(t * 2.2), 0], face: t < L(9) ? 'happy' : t < L(10) ? talk(t, LS(9), LE(9)) : talk(t, LS(10), HER) });
  // sister, young
  kid.root.visible = t < L(5); plateK.visible = t >= L(3); const amt = 1;
  if (wild) pose(kid, { ...POSES.panic(t), x: -4.4, z: .4, yaw: 24, face: 'shock' }); else if (t < L(3)) pose(kid, { ...POSES.stand(t), x: -4.4, z: .4, yaw: t < L(2) ? 34 : 12, armR: t < GOOD ? [6, 6, 10] : [160 + 14 * Math.sin(t * 14), 20, 12], head: [-24, 10, 0], face: t < L(2) ? 'shock' : 'happy' });
  else pose(kid, { ...POSES.stand(t), ...HOLD, x: -4.4, z: -1.1, yaw: 4, head: [S === 'winter' ? 4 : t < L(4) ? -12 + 4 * Math.sin(t * 2) : -8, 10 * Math.sin(t * 1.6), 0], face: S === 'dusk' ? 'smile' : S === 'fall' ? 'worry' : 'sad' });
  teen.root.visible = t >= L(5) && t < L(6); const pat = Math.abs(Math.sin(t * 6)); pose(teen, { ...POSES.stand(t), x: 5.9, z: 1.6, yaw: -6, armR: [50, 0, 40], armL: [166 + 6 * pat, 6, 60], head: [0, -8, 0], face: t < WT('taller') ? 'smile' : 'worry' });
  gran.root.visible = t >= L(6); tears.forEach((m, i) => { const u = clamp((t - HER - .35 - i * .3) / 1.1); m.visible = u > 0; m.position.y = lerp(-.02, -.26, u); }); plateG.visible = true;
  if (t < L(7)) pose(gran, { ...POSES.stand(t), ...HOLD, x: -4.4, z: -1.2, yaw: 4, lean: 8, head: [2, 8 * Math.sin(t * 1.4), 0], face: 'sad' }); else pose(gran, { ...POSES.stand(t), ...HOLD, x: -4.4, z: t < L(8) || t >= L(10) ? 2.6 : 2.6, yaw: t < HER ? 46 : lerp(26, 14, smooth(HER, VO, t)), lean: 4, head: t < LAND ? [-22 + 18 * smooth(L(7), LAND, t), 0, 0] : [t < HER ? -2 : 3, 0, 0], face: t < HER ? 'shock' : 'cry' });
  // cake on the table
  const n = t < L(3) ? 0 : t < L(4) ? 0 : t < WIN ? 1 : t < L(6) ? 2 : 27; order.forEach((g, i) => { g.visible = i < n; g.fl.scale.y = 1.4 + .3 * Math.sin(t * 19 + i); }); T.position.set(late ? -6.4 : -4.4, 0, late ? -1.8 : 1.4);
  leaf(t, S === 'fall', [-4, 0, 0], 2.6, 1.6); snow(t, S === 'winter', [-4, 0, 0], 2.6, .9); petals(t, S === 'spring', [4, 0, 0], 1.6, 1.4); fly(t, shot.t0 === HER || S === 'dusk', [-4, .5, -1], .3, 1.6);
}
runScene({ SHOTS, update, looks, hits: [[UP, .12], [GOOD, .3], [LAND, .45]], freeze: LE(10) + .1, push: .12 });
</script>
</div>
</body></html>
