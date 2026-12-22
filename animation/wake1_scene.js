// ##### DON'T WAKE HIM (Dec 22 2026) KIT: story. Story half for a surprise edit: a new kid in pyjamas asleep on the school bus, in the bully's seat. Ends on "You woke me up." and cuts as his sleep mask lifts. All characters are ours. #####
const MORN = dome([[0, '#5aa8ec'], [.36, '#bfe2f6'], [.5, '#ffe6bc'], [1, '#ffe6bc']]), ICE = dome([[0, '#4f8fd8'], [.45, '#cfe6f8'], [1, '#e8f2fa']]);
// ---------------- THE BUS. Floor y 0, back wall z -15, windscreen z 14, aisle down the middle. Everyone faces +z.
const BUS = group(scene), YEL = '#ffc21f', noSh = (m) => { m.castShadow = false; return m; }, WX = 6.6;
noSh(add(BUS, block(13.4, .4, 30, { r: .02, shade: 0 }), '#5a6472', 0, -.2, -.5)); add(BUS, block(3.6, .06, 29, { r: .02, shade: 0 }), '#39424e', 0, .03, -.5); for (const q of [-1, 1]) add(BUS, block(.16, .08, 29, { shade: 0 }), YEL, q * 1.85, .05, -.5);
noSh(add(BUS, block(13.4, .3, 30, { r: .02, shade: 0 }), '#f6efdc', 0, 10, -.5));
for (const q of [-1, 1]) {
  const door = q > 0; noSh(add(BUS, block(.4, 4, door ? 22.6 : 30, { r: .02 }), YEL, q * WX, 2, door ? -4.2 : -.5)); noSh(add(BUS, block(.4, 2.2, 30, { r: .02 }), YEL, q * WX, 8.9, -.5));
  for (let z = -15; z <= 14.4; z += 4.86) if (!(door && z > 8 && z < 13)) noSh(add(BUS, block(.44, 4, .7, { r: .05 }), YEL, q * WX, 5.9, z));
  add(BUS, block(.12, .3, 22, { r: .1 }), '#1f242c', q * (WX - .24), 3.4, -4); add(BUS, tube(.09, 27), '#d8dee6', q * 2.9, 8.7, -1, 90);
  for (let i = 0; i < 7; i++) add(BUS, block(.05, .9, .9, { r: .2 }), ['#ff5a5a', '#5ac0ff', '#7ade6a', '#ff8be0', '#ffffff', '#b48aff', '#ff9a3a'][(i + (q > 0 ? 3 : 0)) % 7], q * (WX - .23), 1.6 + (i % 3) * .5, -12 + i * 3, i * 25);
}
noSh(add(BUS, block(13.4, 10, .4, { r: .02 }), YEL, 0, 5, -15.2)); for (const q of [-1, 1]) { const w = PROPS.window(BUS, q * 4.7, 6.6, -14.9); w.scale.setScalar(.66); }
// Brock's sign, over the middle of the back bench
const plank = group(BUS, 0, 7.6, -14.7); plank.rotation.z = -3 * D;
PROPS.poster(plank, 0, 0, 0, 0, (c, w, h) => { c.fillStyle = '#7a4a28'; c.fillRect(0, 0, w, h); c.fillStyle = '#5f381d'; for (let i = 1; i < 4; i++) c.fillRect(0, i * h / 4, w, 3); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.font = `900 ${h * .43}px sans-serif`; c.fillText("BROCK'S", w / 2, h * .29); c.fillStyle = '#ffd23f'; c.fillText('SEAT', w / 2, h * .74); }, 5.2, 2.7);
for (const q of [-1, 1]) add(BUS, tube(.05, 1), '#d8dee6', q * 1.8, 9.4, -14.6);
// benches
function bench(x, z, w, c) { const g = group(BUS, x, 0, z); add(g, block(w, .5, 2.2, { r: .5 }), c, 0, 1.2, 0); add(g, block(w, 2.7, .5, { r: .6 }), c, 0, 2.5, -1.25, -4); add(g, block(w - .2, .14, .56, { r: .4 }), '#1f242c', 0, 3.86, -1.35); for (const s of [-1, 1]) add(g, tube(.1, 1), '#8f9bab', s * (w / 2 - .4), .5, 0); return g; }
const ROWS = [-7.2, -2.2, 2.8]; for (const z of ROWS) for (const q of [-1, 1]) bench(q * 4.55, z, 3.5, '#2f8f86'); bench(0, -13, 12.6, '#7a3fa0');
// ceiling: light strips, string lights, paper stars that swing
const strips = [-13, -8, -3, 2, 7].map((z) => { const m = new THREE.MeshBasicMaterial({ color: '#fff6dc' }); noSh(add(BUS, block(3, .12, 1.3, { shade: 0 }), m, 0, 9.8, z)); return m; });
for (const q of [-1, 1]) lights(BUS, [[q * 6.2, 8.6, -14], [q * 6.2, 8.6, -9.5], [q * 6.2, 8.6, -5], [q * 6.2, 8.6, -.5], [q * 6.2, 8.6, 4]], 30, 1.7, undefined, .7); lights(BUS, [[-6.2, 9.6, -14.7], [-3, 9.6, -14.7], [0, 9.8, -14.7], [3, 9.6, -14.7], [6.2, 9.6, -14.7]], 26, 1.7, undefined, .4);
const stars = [...Array(9)].map((_, i) => { const g = group(BUS, (i % 2 ? 1 : -1) * 3.9, 9.8, -11.5 + i * 2.1); add(g, tube(.02, 1.1), '#ffffff', 0, -.55, 0); const s = add(g, badge('star'), ['#ffd23f', '#ff7fae', '#7ad7f0', '#9be36a'][i % 4], 0, -1.4, 0); s.scale.setScalar(1.1); return g; });
// front: windscreen, dashboard, wheel, folding door
noSh(add(BUS, block(13.4, 3.4, .4), YEL, 0, 1.7, 14.4)); noSh(add(BUS, block(13.4, 1.4, .4), YEL, 0, 9.3, 14.4)); add(BUS, block(.4, 6, .4), YEL, 0, 6, 14.4); add(BUS, block(12, 1, 1.6, { r: .3 }), '#2b323d', 0, 3.3, 13.4);
const wheel = group(BUS, -4, 4, 12.3); wheel.rotation.x = -50 * D; add(wheel, once('swheel', () => shaded(new THREE.TorusGeometry(1.1, .13, 10, 34), 0)), '#1b1f27'); add(wheel, block(2, .16, .12), '#1b1f27'); bench(-4.2, 10, 2.8, '#2b323d'); { const f = group(BUS, 2.4, 3.8, 13.4); for (let i = 0; i < 5; i++) add(f, ball(.2), '#ff7fae', .3 * Math.cos(i * 1.257), .5 + .3 * Math.sin(i * 1.257), 0); add(f, ball(.17), '#ffd23f', 0, .5, .12); }
const leaves = [0, 1].map((i) => { const g = group(BUS, WX, 0, i ? 12.4 : 8.0); add(g, block(.2, 7.6, 2.1), '#e0453a', 0, 3.9, i ? -1.05 : 1.05); add(g, block(.24, 3, 1.4), '#bfe6ff', 0, 5, i ? -1.05 : 1.05); return g; });
// backpacks and a ball on the floor and on benches
PROPS.backpack(BUS, 2.2, -5.2, '#e0453a').rotation.y = .5; PROPS.backpack(BUS, -2.3, .2, '#2f7be0').rotation.y = -.4; const ballB = add(BUS, ball(.55), '#ff8a1f', 0, .6, 3);
// ---------------- OUTSIDE, rolling past
const OUT = group(scene); noSh(add(OUT, block(150, 1, 260, { shade: 0 }), '#c9a24a', 0, -3.6, 0)); noSh(add(OUT, block(17, 1, 260, { shade: 0 }), '#565b66', 0, -3.5, 0));
const roll = []; { const r = rng(12); for (let i = 0; i < 30; i++) { const s = i % 2 ? 1 : -1, g = i % 5 === 4 ? group(OUT) : PROPS.tree(OUT, 0, 0, 1.6 + r() * .7, ['#e8762a', '#f2b32a', '#d8432e', '#c9582a'][i % 4]); if (i % 5 === 4) { add(g, block(8, 7, 8), ['#e8d8c0', '#9ac4d8', '#e8a0a0'][i % 3], 0, 3.5, 0); add(g, cone(7.4, 4.6, 4), '#7a3a30', 0, 9.2, 0, 0, 45); } g.w = [s * (15 + r() * 14), i * 6]; roll.push(g); } }
// ---------------- ALASKA at x 200
const AK = group(scene, 200, 0, 0); noSh(add(AK, block(120, 1, 120, { shade: 0 }), '#eef5fc', 0, -.5, 0)); for (const [x, h, r] of [[-22, 26, 17], [2, 34, 20], [24, 24, 15]]) { add(AK, cone(r, h, 6), '#8fa8c8', x, h / 2 - 2, -44, 0, x * 5); add(AK, cone(r * .42, h * .42, 6), '#ffffff', x, h * .8 - 2, -44, 0, x * 5).scale.set(1.05, 1, 1.05); } for (const [x, z, s] of [[-9, -12, 1.4], [-14, -18, 1.8], [10, -13, 1.5], [15, -20, 1.9], [4, -22, 1.6]]) pine(AK, x, z, s, '#2f6a58', '#ffffff');
{ const s = group(AK, -3.5, 0, -2.8); add(s, tube(.16, 5.2), '#7a4a28', 0, 2.6, -.2); PROPS.poster(s, 0, 5.2, 0, 6, (c, w, h) => { c.fillStyle = '#1f6a4a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 ${h * .5}px sans-serif`; c.fillText('ALASKA', w / 2, h * .54); }, 4.4, 1.7); add(s, block(4.5, .3, .5, { r: .5 }), '#ffffff', 0, 6.15, 0); }
const bear = group(AK, 3.6, 0, -1.6); add(bear, block(2.5, 3.6, 2.2, { r: 2 }), '#f6f3ea', 0, 2.2, 0); const bhead = group(bear, 0, 4.7, .2); add(bhead, block(1.9, 1.6, 1.6, { r: 2 }), '#f6f3ea'); add(bhead, block(.9, .7, .6, { r: 1.5 }), '#e4dfd0', 0, -.25, .95); add(bhead, ball(.17), '#1b1b22', 0, -.02, 1.27); for (const q of [-1, 1]) { add(bhead, ball(.11), '#1b1b22', q * .42, .25, .82); add(bhead, ball(.32), '#f6f3ea', q * .8, .85, 0); add(bear, block(.95, 1.1, 1.2, { r: 1.5 }), '#f6f3ea', q * .75, .5, .3); } const bearArm = group(bear, -1.35, 3.3, .2); add(bearArm, block(.8, 2.3, .9, { r: 1.5 }), '#f6f3ea', 0, -1, 0); const bearArm2 = group(bear, 1.35, 3.3, .2); add(bearArm2, block(.8, 2.3, .9, { r: 1.5 }), '#f6f3ea', 0, -1, 0);
const flakes = falling(150, ball(.09), plastic('#ffffff'), 22, 16);
// ---------------- cast
const zed = person(BUS, 701, { ...NOHAT, shirt: '#6f7fe0', pants: '#6f7fe0', hair: ['curly', '#3a1e14'], skin: '#c98e62', shoes: '#ff9ac0', face: { blush: true }, print: ['stripes', '#6f7fe0', '#e8ecff', 1] });
for (const s of ['L', 'R']) for (const q of [-1, 1]) add(zed['knee' + s], block(.16, .5, .12, { r: .4 }), '#ffc4da', q * .24, -.5, .62);   // bunny slippers
const maskT = paint(512, 160, (c, w, h) => { c.fillStyle = '#ff5fa0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffffff'; c.lineWidth = 9; c.strokeRect(6, 6, w - 12, h - 12); for (const q of [-1, 1]) { const x = w / 2 + q * 84; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, 82, 54, 52, 0, 0, TAU); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 6; c.stroke(); c.fillStyle = '#111'; c.beginPath(); c.arc(x - q * 16, 92, 24, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - q * 22, 82, 8, 0, TAU); c.fill(); } });
const mask = group(zed.head, 0, .12, 0); { const m = new THREE.Mesh(new THREE.CylinderGeometry(.84, .84, .52, 30, 1, true, -66 * D, 132 * D), new THREE.MeshStandardMaterial({ map: maskT, roughness: .7, side: THREE.DoubleSide })); m.castShadow = true; mask.add(m); add(mask, once('strap', () => shaded(new THREE.CylinderGeometry(.82, .82, .16, 34, 1, true), 0)), '#d83a80'); }
const bub = new THREE.Mesh(new THREE.SphereGeometry(1, 30, 22), new THREE.MeshStandardMaterial({ color: '#bfeaff', transparent: true, opacity: .5, roughness: .1, depthWrite: false })); zed.head.add(bub); const shine = noSh(add(bub, ball(.13, { shade: 0 }), glowing('#ffffff', 1.4), -.42, .5, .72));
const pops = [...Array(14)].map((_, i) => noSh(add(BUS, ball(.13), glowing('#d8f4ff', 1.2))));
const kids = [[-1, 0, { shirt: '#ff8a1f', hair: ['spiky', '#e8c36a'], skin: '#f5c79f', print: ['camo', '#ff8a1f', '#ffc060', 1] }], [1, 0, { shirt: '#3fb65a', hair: ['buns', '#1e1410'], skin: '#7a4f33', print: ['dots', '#3fb65a', '#ffffff', 2] }], [-1, 1, { shirt: '#ff6fa5', hair: ['pony', '#6b3a1f'], skin: '#ffd9b8', print: ['hearts', '#ff6fa5', '#ffffff', 3], face: { freckles: true } }],
  [1, 1, { shirt: '#2f7be0', hair: ['short', '#111111'], skin: '#e8b48a', glasses: '#2b2b2b', print: ['plaid', '#2f7be0', '#ffd23f', 4] }], [-1, 2, { shirt: '#16a3a3', hair: ['bob', '#b5501f'], skin: '#f5c79f', print: ['zigzag', '#16a3a3', '#ffe27a', 5] }], [1, 2, { shirt: '#ffc627', hat: ['beanie', '#8d55ff', '#ffffff'], skin: '#a8714a', print: ['logo', '#ffc627', '#2b2b35', 6] }]].map(([q, r, o], i) => { const k = person(BUS, 710 + i, { ...NOHAT, ...o }); k.at = [q * 4.4, ROWS[r]]; return k; });
const brock = person(BUS, 720, { ...NOHAT, shirt: '#2b2b35', pants: '#5a4632', hair: ['short', '#15100e'], skin: '#e8b48a', shoes: '#c8102e', face: {}, print: ['logo', '#a3161f', '#ffffff', 2] }, 1.25); { add(brock.head, block(1.0, .13, .12), '#15100e', 0, .43, .74); for (const s of ['L', 'R']) add(brock['elbow' + s], block(.94, .3, .96), '#1b1b22', 0, -.55, 0); }
const driver = person(BUS, 721, { ...NOHAT, shirt: '#7a8fb0', pants: '#2b2b35', hair: ['bob', '#c8c8d0'], skin: '#ffd9b8', glasses: '#c8102e', print: ['none'] });
const exile = person(AK, 722, { ...NOHAT, shirt: '#ffd23f', pants: '#ff6f4f', hair: ['short', '#6b3a1f'], skin: '#f5c79f', shoes: '#3fb65a', print: ['camo', '#ffd23f', '#ff9a3a', 3] }); const suit = group(AK, -1.9, 0, 1.2); add(suit, block(1.4, 1.7, .7, { r: .5 }), '#8a4f2a', 0, .95, 0); add(suit, block(.5, .3, .16), '#3a2214', 0, 1.95, 0); add(suit, block(1.44, .14, .74), '#ffd23f', 0, 1.3, 0);
const horn = group(kids[1].elbowR, 0, -1.25, .1); add(horn, tube(.26, .9), '#e0262b', 0, 0, 0); add(horn, cone(.55, 1, 16), '#ffffff', 0, -.9, 0);
const kevin = group(BUS); { add(kevin, block(1, .8, 1.3, { r: .6 }), '#ffffff', 0, .5, 0); add(kevin, block(.75, .8, .75, { r: .5 }), '#ffffff', 0, 1.2, .4); kevin.beak = add(kevin, block(.5, .16, .5, { r: .2 }), '#ff8a1f', 0, 1.0, .95); add(kevin, block(.5, .14, .5, { r: .2 }), '#ff9a2f', 0, 1.18, .95); for (const q of [-1, 1]) { add(kevin, ball(.09), '#111111', q * .22, 1.4, .78); add(kevin, block(.14, .45, .8, { r: .3 }), '#e4e8f0', q * .55, .55, -.05); } add(kevin, block(.6, .3, .12), '#e0262b', 0, .72, .72); }
[zed, driver, ...kids].forEach((k) => { k.noCollide = true; });   // seated on purpose

// ---------------- time line
const CLOSE = WT('asleep') - .1, ALA = WT('the', 3) - .04, YELL = WT('we', 2) - .05, HORN = WT('we', 3) - .05, KEV = WT('we', 4) - .05, STEP = WT('and') - .03, FACE = L(4) + .12, SNORE = L(5) + .3, FIN = L(6) + .08, POKE = LE(6) - .02, POP = POKE + .3, HUSH = POP + .24, WAKE = LS(7) - .22, LIFT = LE(7) + .55, BUMPS = [.06, .5, 1.02];
const SHOTS = [
  { t0: 0, look: 'bus', close: true, cam: [[0, 0, 8.3, 11.5, 0, 4.3, -6], [CLOSE, 0, 7.8, 8.5, 0, 4.2, -8]] },
  { t0: CLOSE, look: 'bus', close: true, cam: [[CLOSE, 1.0, 6.2, -2.6, 0, 4.4, -12.6], [L(1), .7, 5.9, -4.2, 0, 4.3, -12.6]] },
  { t0: L(1), look: 'bus', low: true, close: true, cam: [[L(1), 1.6, 5.0, -3.4, 0, 5.4, -14], [ALA, 1.1, 5.2, -2.6, 0, 5.0, -13.5]] },
  { t0: ALA, look: 'ice', close: true, cam: [[ALA, 199.6, 6.4, 16, 199.8, 4.2, 0], [L(2), 199.6, 6.0, 13.6, 199.8, 4.1, 0]] },
  { t0: L(2), look: 'bus', cam: [[L(2), -1.0, 7.6, .5, 0, 4.4, -12], [YELL, -.6, 7.2, -.5, 0, 4.4, -12]] },
  { t0: YELL, look: 'bus', close: true, cam: [[YELL, 0, 6.4, .8, 0, 4.3, -12.4], [HORN, 0, 6.2, -.2, 0, 4.3, -12.4]] },
  { t0: HORN, look: 'bus', close: true, cam: [[HORN, -1.6, 6.0, -1.6, .6, 4.3, -12.4], [KEV, -1.4, 5.9, -2.6, .6, 4.3, -12.4]] },
  { t0: KEV, look: 'bus', close: true, cam: [[KEV, .8, 6.2, -1.2, 0, 4.9, -12.6], [L(3), .5, 6.0, -2.4, 0, 4.9, -12.6]] },
  { t0: L(3), look: 'bus', close: true, cam: [[L(3), -4.4, 7.0, -.5, 4.6, 4.2, 10.4], [STEP, -4.2, 6.6, 1.2, 4.6, 4.2, 10.4]] },
  { t0: STEP, look: 'bus', low: true, close: true, cam: [[STEP, -.7, 5.4, -7.5, 0, 4.4, 7], [FACE, -.6, 5.0, -7.0, 0, 4.8, 5]] },
  { t0: FACE, look: 'bus', low: true, close: true, cam: [[FACE, 1.9, 4.2, -14.6, 0, 5.4, -6.4], [SNORE, 1.6, 4.2, -14.3, 0, 5.5, -6.4]] },
  { t0: SNORE, look: 'bus', close: true, cam: [[SNORE, 1.3, 5.3, -6.8, .1, 4.1, -12.6], [FIN, 1.1, 5.2, -7.4, .1, 4.1, -12.6]] },
  { t0: FIN, look: 'bus', low: true, close: true, cam: [[FIN, -1.0, 4.6, -13.8, 0, 5.8, -6.4], [POKE, -.7, 4.8, -12.6, 0, 5.9, -6.4]] },
  { t0: POKE, look: 'bus', close: true, cam: [[POKE, -5.9, 6.6, -7.6, 0, 4.7, -10.6], [HUSH, -5.8, 6.4, -7.9, 0, 4.7, -10.8]] },
  { t0: HUSH, look: 'bus', close: true, cam: [[HUSH, 0, 7.8, -14.4, 0, 4.4, -4], [WAKE, 0, 7.6, -13.9, 0, 4.5, -4]] },
  { t0: WAKE, look: 'bus', low: true, close: true, cam: [[WAKE, 0, 4.6, -4.8, 0, 4.3, -12.6], [LE(7), 0, 4.4, -6.6, 0, 4.25, -12.6], [VO, .1, 4.3, -8.0, .15, 4.25, -12.6]] },
];
const looks = { bus: { sky: '#bfe2f6', sun: .82, hemi: .62, sunColor: '#ffe9c4', ground: '#c8b08a', at: [0, 0, -3], shadow: [-18, 18, 20, -20], fog: null, dome: MORN }, ice: { sky: '#cfe6f8', sun: .75, hemi: .5, sunColor: '#fff4e0', ground: '#b8c8e0', at: [200, 0, 0], shadow: [-20, 20, 20, -24], fog: ['#d8eaf8', 40, 130], dome: ICE } };
const spot = new THREE.PointLight('#ffd9a0', 0, 14, 1.2); BUS.add(spot); spot.position.set(1.6, 6.4, -8.6);
const bump = (t) => BUMPS.reduce((s, b) => { const a = t - b; return s + (a > 0 && a < .42 ? Math.sin(Math.PI * a / .42) : 0); }, 0);
const walk = (ph) => { const s = Math.sin(ph), c = Math.cos(ph); return { legL: [30 * s, 2, 6 + 30 * Math.max(0, c)], legR: [-30 * s, 2, 6 + 30 * Math.max(0, -c)], armL: [-22 * s, 14, 20], armR: [22 * s, 14, 20], roll: 4 * c }; };
function update(t, shot) {
  const ice = shot.look === 'ice', at = (i) => shot.t0 === i; BUS.visible = OUT.visible = !ice; AK.visible = ice; flakes(t, ice, [200, 0, -2], 3.4, 1);
  if (ice) { const s = Math.sin(t * 44); pose(exile, { ...POSES.stand(t), x: 0, z: 1.2, armL: [44, -14, 96 + 4 * s], armR: [44, -14, 96 - 4 * s], roll: 2.2 * s, legL: [4, -3, 10], legR: [4, -3, 10], head: [4, 0, 3 * s], face: 'worry' }); const w = Math.sin(t * 13); bearArm2.rotation.z = (150 + 18 * w) * D; bearArm.rotation.z = -10 * D; bhead.rotation.z = .12 * w; return; }
  // the ride
  const b = bump(t), stop = smooth(L(3), L(3) + .5, t), jig = (1 - stop) * .05 * Math.sin(t * 31); BUS.position.y = b * .35 + jig + (t > L(3) + .85 ? -.22 * Math.max(0, wobble(t - L(3) - .85, 9, 3)) : 0); BUS.rotation.z = (t > STEP - .3 && t < FACE ? -1.6 * D * Math.exp(-(t - STEP + .3) * 2.4) * Math.sin((t - STEP + .3) * 9) : 0);
  const road = Math.min(t, L(3)) * 26 + 6 * stop; roll.forEach((g) => { const z = ((g.w[1] + road) % 180) - 110; g.position.set(g.w[0], -3.1, -z - 20); });
  stars.forEach((g, i) => { g.rotation.x = .22 * (1 - .7 * stop) * Math.sin(t * 5 + i) + .5 * b * Math.sin(i * 3); g.rotation.z = .15 * Math.sin(t * 4.1 + i * 2); });
  ballB.position.set(.8 * Math.sin(t * 2.2), .6 + b * 2.6, 3 - t * .2); ballB.visible = t < L(2); wheel.rotation.z = .3 * Math.sin(t * 5) * (1 - stop);
  const op = smooth(L(3) + .5, L(3) + .8, t); leaves.forEach((g, i) => { g.rotation.y = (i ? -1 : 1) * 82 * D * op; });
  // lights die from the front of the bus to the back once he's awake
  const off = [4, 3, 2, 1, 0].map((n) => LE(7) + .06 + n * .24), dead = strips.map((m, i) => t > off[i] ? 1 : 0); strips.forEach((m, i) => { const f = t > POP && t < off[i] && Math.sin(t * 57 + i * 2) > .55 ? .35 : 1; m.color.set('#fff6dc').multiplyScalar(dead[i] ? .06 : 1.15 * f); });
  const gone = t > LE(7) ? dead.reduce((a, q) => a + q, 0) / 5 : 0, quiet = t > POP ? .16 : 0; stage.sun.intensity *= 1 - quiet - .72 * gone; stage.hemi.intensity *= 1 - quiet - .68 * gone; scene.environmentIntensity = .32 * (1 - .8 * gone); spot.intensity = 30 * gone;
  // the new kid. Nothing moves him.
  const woke = smooth(POP + .05, POP + .5, t), up = smooth(LE(7) + .02, LIFT, t), lift = smooth(LIFT, VO - .02, t), sn = (Math.sin((t - .2) * 4.6) + 1) / 2, say = t > LS(7) && t < LE(7);
  pose(zed, { ...POSES.sit(t), still: true, x: 0, y: -.35, z: -12.7, yaw: 0, lean: lerp(-5, 3, woke), legL: [84, 5, 78], legR: [84, 5, 78], armL: [lerp(22, 36, woke), 7, lerp(18, 36, woke)], armR: [lerp(lerp(22, 36, woke), 112, up), lerp(7, -14, up), lerp(lerp(18, 36, woke), 112, up)], head: [lerp(2 + 5 * sn, 6 - 7 * smooth(WAKE + .1, LE(7), t), woke), 0, lerp(20, 0, woke)], face: t < POP ? 'snore' : say && Math.floor(t * 8) % 2 ? 'mutter' : 'asleep' });
  if (up > 0) { zed.armR.rotation.order = 'YXZ'; zed.armR.rotation.set(-lerp(36, 98 + 8 * lift, up) * D, -46 * up * D, lerp(7, 0, up) * D); zed.elbowR.rotation.set(-lerp(36, 98, up) * D, 0, -34 * up * D); } else zed.armR.rotation.order = 'XYZ';   // his hand on the edge of the mask
  zed.root.visible = shot.t0 !== FACE && shot.t0 !== FIN && shot.t0 !== HUSH;
  mask.position.set(0, .12 + .15 * lift, .06 * lift); mask.rotation.x = -.2 * lift;
  const big = t > FIN ? .95 : t > SNORE ? lerp(.45, .95, smooth(SNORE, SNORE + .7, t)) : .3 + .36 * sn; bub.visible = t < POP; bub.scale.setScalar(big); bub.position.set(.1, -.2, .74 + big * .96);
  pops.forEach((m, i) => { const a = t - POP; m.visible = a > 0 && a < .34; const an = i * 2.4; m.position.set(Math.cos(an) * (.8 + 6 * a), 4.2 + Math.sin(an) * (.8 + 6 * a), -10.9 + (i % 3) * .3); m.scale.setScalar(Math.max(.05, 1 - a / .34)); });
  // the others
  const helpers = t >= L(2) && t < L(3), late = t >= L(3), wide = shot.t0 === HUSH;
  kids.forEach((k, i) => { const [x, z] = k.at, q = Math.sign(x), fly = b * (1.5 + .5 * Math.sin(i * 4)); k.root.visible = true; horn.visible = false;
    if (t < CLOSE + .2) { const f = clamp(b * 1.4); pose(k, { ...POSES.sit(t, i), x, y: -.35 + fly, z, armL: [lerp(60, 172 + 14 * Math.sin(t * 25 + i), f), 14 + 14 * f, 12], armR: [lerp(60, 172 - 14 * Math.sin(t * 25 + i), f), 14 + 14 * f, 12], roll: 9 * f * Math.sin(i * 5 + t * 9), face: ['scared', 'yell2', 'happy', 'shock', 'scared', 'yell2'][i] }); }
    else if (helpers && i < 2) { const s = Math.sin(t * 26 + i), base = { ...POSES.sit(t, i), x: q * 4.0, y: -.35, z: -12.4, yaw: -q * 38, roll: q * 8, head: [0, -q * 30, 0] };
      if (t < YELL) pose(k, { ...base, armL: [70 + 10 * s, 0, 20], armR: [70 - 10 * s, 0, 20], face: 'worry' });
      else if (t < HORN) pose(k, { ...base, x: q * 3.7, lean: 8 + 4 * s, armL: [104, -10, 96], armR: [104, -10, 96], face: s > 0 ? 'yell2' : 'yell' });
      else if (t < KEV) pose(k, i ? { ...base, x: 4.6, yaw: -84, head: [0, 0, 0], armL: [100, 30, 118], armR: [84, 2, 4 + 3 * s], face: 'wince' } : { ...base, x: -4.4, armL: [128, -4, 118], armR: [128, -4, 118], face: 'wince' });
      else pose(k, { ...base, x: q * 4.1, armL: [50, 0, 60], armR: [50, 0, 60], face: 'worry' }); }
    else if (late && t < FACE) { const d = smooth(STEP - .35 + i * .04, STEP - .1 + i * .04, t); pose(k, { ...POSES.sit(t, i), x: x + q * .2, y: -.35 - 1.5 * d, z, lean: 4 + 24 * d, armL: [lerp(42, 150, d), 6, lerp(34, 110, d)], armR: [lerp(42, 150, d), 6, lerp(34, 110, d)], face: 'scared' }); }
    else if (t >= FACE) { const s = Math.sin(t * 38 + i); pose(k, { ...POSES.sit(t, i), x: x + q * .15, y: wide ? .1 : -.5, z, yaw: t < HUSH ? 0 : 0, armL: [118, -10, 118], armR: [118, -10, 118], roll: .8 * s, face: i % 2 ? 'scared' : 'shock' }); k.root.rotation.y = 180 * D; k.root.position.z = z + .9; }
    else pose(k, { ...POSES.sit(t, i), x, y: -.35, z, face: 'worry' }); });
  horn.visible = t >= HORN && t < KEV;
  const kv = t >= KEV && t < L(3); kevin.visible = kv; if (kv) { const s = Math.abs(Math.sin((t - KEV) * 13)); kevin.position.set(-.35, 5.0 + .25 * s, -12.7); kevin.rotation.set(0, .2 * Math.sin(t * 6), .1 * Math.sin(t * 13)); kevin.beak.rotation.x = .5 * s; }
  // the driver ducks too
  pose(driver, { ...POSES.sit(t), x: -4.2, y: -.35, z: 10, armL: [70, 0, 10], armR: [70, 0, 10], lean: t > STEP - .3 ? 26 : 4, face: 'worry' });
  // Brock
  brock.root.visible = t > L(3) + .74;
  if (t < STEP) { const u = clamp((t - L(3) - .75) / .5); pose(brock, { ...walk(t * 12), x: lerp(8.4, 3.6, u), y: lerp(-1.2, 0, u), z: 10.2, yaw: -90, face: 'focus' }); }
  else if (t < FACE) pose(brock, { ...walk((t - STEP) * 11), x: 0, z: 8.6 - (t - STEP) * 5.4, yaw: 180, head: [10, 0, 0], face: 'focus' });
  else { const poke = smooth(POKE, POP, t), fear = t > HUSH, tk = Math.floor(t * 9) % 2 ? 'go' : 'focus', ang = t < POKE - .05 ? [18, 24, 30] : [lerp(18, 84, poke), lerp(24, -24, poke), lerp(30, 0, poke)];
    pose(brock, { ...POSES.stand(t), x: 0, z: fear ? -7.4 : lerp(-6.4, -8.3, smooth(POKE - .12, POKE + .16, t)), yaw: 180, lean: fear ? -6 : t > SNORE ? 12 : 7, armL: fear ? [70, 14, 60] : [18, 26, 30], armR: fear ? [70, 14, 60] : ang, head: [fear ? 0 : 16, 0, t < SNORE && t > FACE ? 4 : 0], face: fear ? 'shock' : t > LS(4) && t < LE(4) || t > LS(6) && t < LE(6) ? tk : 'focus' });
    kids[0].root.visible = shot.t0 !== POKE; brock.root.visible = shot.t0 !== WAKE && shot.t0 !== SNORE; }
}
runScene({ SHOTS, update, looks, hits: [[.06, .3], [.5, .3], [HORN + .25, .3], [L(3) + .1, .2], [STEP - .25, .18], [POP, .22]], freeze: LE(7), slow: 1, drain: .45, push: .05 });
</script>
</div>
</body></html>
