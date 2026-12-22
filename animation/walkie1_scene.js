// ##### WALKIE TALKIE (Dec 21 2026) KIT: story. Story half for a sad edit, ends on "Wait! What's your name?" Two original kids, one red bridge, two seasons. #####
const WDAY = dome([[0, '#5a9ae0'], [.5, '#d4e6f6'], [1, '#d4e6f6']]), WDUSK = dome([[0, '#3a3f86'], [.34, '#c86a8a'], [.5, '#ffc090'], [1, '#ffc090']]), SDUSK = dome([[0, '#e0705a'], [.32, '#ff9a5a'], [.5, '#ffdc8a'], [1, '#ffdc8a']]);
const WNIGHT = dome([[0, '#060a24'], [.35, '#142456'], [.52, '#2c4484'], [1, '#2c4484']]); { const r = rng(5); for (let i = 0; i < 130; i++) { const a = r() * TAU, e = .1 + r() * 1.2; add(WNIGHT, ball(.35 + r() * .5, { shade: 0 }), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), 185 * Math.cos(a) * Math.cos(e), 185 * Math.sin(e), 185 * Math.sin(a) * Math.cos(e)).castShadow = false; }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 22; j++) { const m = add(WNIGHT, new THREE.PlaneGeometry(7, 26 - i * 5), new THREE.MeshBasicMaterial({ color: ['#46e8b0', '#5ab8ff', '#a86aff'][i], transparent: true, opacity: .16, fog: false, side: THREE.DoubleSide, depthWrite: false }), -66 + j * 6.2, 62 + i * 14 + 5 * Math.sin(j * .7 + i), -150); m.castShadow = false; m.rotation.y = .5 * Math.sin(j * .9); } }
// ---------------- MATERIALS that change with the season
const G0 = scene, groundM = plastic('#dfe9f4'), rockM = plastic('#8a93a8'), pineM = plastic('#2f6a52'), hillM = plastic('#a9bcd6'), riverM = plastic('#a8d4ea', { rough: .2 }), snowM = plastic('#f0f6fc'), RED = '#d8302a';
const gx = (x, w) => { const m = add(G0, block(w, 18, 220, { r: .02, shade: 0 }), rockM, x, -9.4, -40); m.castShadow = false; const g = add(G0, block(w, .5, 220, { r: .02, shade: 0 }), groundM, x, -.25, -40); g.castShadow = false; }; gx(-68, 120); gx(68, 120);
add(G0, block(18, .4, 220, { shade: 0 }), riverM, 0, -16, -40).castShadow = false; for (let i = 0; i < 16; i++) add(G0, ball(1 + (i * 7 % 5) / 4), rockM, -7 + (i * 5.3 % 14), -15.6, 6 - i * 6);
for (const [x, z, h, r] of [[-46, -120, 60, 34], [-10, -135, 78, 40], [32, -125, 56, 34], [70, -110, 64, 36], [-84, -110, 66, 38], [106, -90, 50, 30]]) { add(G0, cone(r, h, 7), hillM, x, h / 2 - 8, z, 0, x * 3); add(G0, cone(r * .36, h * .36, 7), '#ffffff', x, h * .82 - 7.4, z, 0, x * 3).scale.set(1.06, 1, 1.06); }
for (const [x, z, s] of [[-13, -9, 1.3], [-17, -16, 1.7], [-12, -25, 1.4], [-22, -7, 1.5], [13, -10, 1.4], [16, -18, 1.7], [12, -28, 1.3], [21, -12, 1.2], [-26, -22, 2], [24, -30, 2], [30, -14, 1.3], [58, -13, 1.6], [36, -24, 1.8], [46, -28, 2.0], [62, -24, 1.9], [28, -4, 1.1], [60, -3, 1.2]]) pine(G0, x, z, s, pineM, snowM);
// ---------------- THE BIG RED BRIDGE, x -10 to 10
const B = group(scene); for (let i = 0; i < 20; i++) add(B, block(.92, .3, 5, { r: .05 }), i % 2 ? '#a8643e' : '#9a5834', -9.5 + i, -.05, 0); for (const q of [-1, 1]) { add(B, block(20.4, .7, .4), RED, 0, -.4, q * 2.6);
  for (let i = 0; i < 11; i++) add(B, block(.22, 1.5, .22), RED, -10 + i * 2, .75, q * 2.4); add(B, block(20.4, .22, .3), RED, 0, 1.55, q * 2.4); add(B, block(20.4, .14, .2), RED, 0, .85, q * 2.4);
  for (const s of [-1, 1]) { add(B, block(.9, 13, .9, { r: .1 }), RED, s * 6.4, 5, q * 2.6); add(B, block(1.2, .5, 1.2), '#ffd23f', s * 6.4, 11.7, q * 2.6); }
  if (q < 0) for (let i = 0; i <= 48; i++) { const u = i / 48 * 2 - 1, y = 3.4 + 8 * u * u; add(B, ball(.17), RED, u * 6.4, y, q * 2.6); if (i % 6 === 0) add(B, tube(.05, y - 1.5), RED, u * 6.4, 1.5 + (y - 1.5) / 2, q * 2.6); } }
for (const s of [-1, 1]) { add(B, block(1, .8, 6.2), RED, s * 6.4, 10.4, 0); add(B, block(1.2, .5, 7.4), RED, s * 6.4, 11.9, 0); const l = group(B, s * 6.4, 9.6, 0); add(l, ball(.55), glowing('#ffb04a', 1.8), 0, -.5, 0); add(l, tube(.3, .2), '#3a2a2a', 0, .05, 0); }
const bsnow = group(B); for (const q of [-1, 1]) add(bsnow, block(20.4, .2, .42, { r: .3 }), snowM, 0, 1.74, q * 2.4); add(bsnow, block(20, .1, 4.4), snowM, 0, .12, 0);
// summer only
const SUM = group(scene); tufts(SUM, 60, [-26, -10.5, -9, 3], '#4a9a3a', 4, ['#ffffff', '#ffd23f', '#ff7fae']); tufts(SUM, 60, [10.5, 26, -9, 3], '#4a9a3a', 7, ['#ffffff', '#ffd23f', '#8d7bff']); const flies = [...Array(12)].map((_, i) => { const g = group(SUM); g.w = [-1, 1].map((q) => { const w = group(g); add(w, block(.34, .04, .4, { r: .1 }), ['#ffd23f', '#ff7fae', '#5ac0ff'][i % 3], q * .18, 0, 0); return w; }); return g; });
// ---------------- THE SNOWY VILLAGE at x 44
const V = group(scene, 44, 0, 0); function cabin(x, z, yaw, c, w = 7) { const g = group(V, x, 0, z); g.rotation.y = yaw * D; for (let i = 0; i < 7; i++) add(g, block(w, .82, 6, { r: .3 }), i % 2 ? c : '#8a5434', 0, .4 + i * .8, 0); const pr = once('gable' + w, () => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, 3.4); s.closePath(); const q = new THREE.ExtrudeGeometry(s, { depth: 5.8, bevelEnabled: false }); q.translate(0, 0, -2.9); return shaded(q, .1); }); add(g, pr, c, 0, 5.6, 0);
  for (const q of [-1, 1]) add(g, block(w * .74, .6, 7.2, { r: .3 }), snowM, q * w * .29, 7.5, 0, 0, 0, -q * Math.atan(6.8 / w) / D); add(g, block(1.1, 3, 1.1), '#8a8f9a', w * .27, 8.6, -1); add(g, block(1.7, 3.2, .2), '#c8402e', -1.4, 1.7, 3.05); add(g, block(2.1, 1.7, .16), '#f4e8d0', 1.6, 2.9, 3.05); add(g, block(1.7, 1.3, .2), glowing('#ffd07a', 1.4), 1.6, 2.9, 3.07); return g; }
cabin(-9, -10, 18, '#a8683e'); cabin(1.5, -13, 0, '#7a4a30', 8); cabin(12, -9, -22, '#b8784a'); lights(V, [[-9, 7.4, -5.5], [-1, 8.2, -6.5], [6, 8.2, -6.5], [12, 7, -5]], 40, 1.8);
for (let i = 0; i < 16; i++) add(V, ball(1.1 + (i * 13 % 7) / 5), snowM, -16 + i * 2.2, -.3, -5.2 + (i * 5 % 3) - 1).scale.y = .5;
{ const s = group(V, 6.6, 0, -2.6); add(s, ball(1.1), snowM, 0, .9, 0); add(s, ball(.8), snowM, 0, 2.3, 0); add(s, ball(.58), snowM, 0, 3.35, 0); add(s, cone(.1, .6, 6), '#ff8a1f', 0, 3.35, .75, 90); for (const q of [-1, 1]) add(s, ball(.08), '#1b1b22', q * .2, 3.5, .52); add(s, tube(.5, .7), '#20242c', 0, 4.05, 0); add(s, tube(.75, .1), '#20242c', 0, 3.75, 0); add(s, tube(.62, .22), RED, 0, 2.95, 0); }
const IG = group(V, -5.6, 0, -1.4); add(IG, once('ig', () => shaded(new THREE.SphereGeometry(3.1, 28, 14, 0, TAU, 0, Math.PI / 2), .1)), plastic('#cfe2f4'), 0, 0, 0); for (let j = 1; j < 4; j++) { const a = j * .38; add(IG, once('igr' + j, () => shaded(new THREE.TorusGeometry(3.12 * Math.cos(a), .045, 6, 40), 0)), '#9ab8d4', 0, 3.12 * Math.sin(a), 0, 90); } for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) { const a = (i + j * .5) / 12 * TAU, e = .19 + j * .38; const m = add(IG, block(.09, 1.1, .09), '#9ab8d4', 3.1 * Math.cos(e) * Math.cos(a), 3.1 * Math.sin(e), 3.1 * Math.cos(e) * Math.sin(a)); m.lookAt(IG.localToWorld(new THREE.Vector3(0, 0, 0))); m.rotateX(0); }
add(IG, tube(1.25, 1.6, { seg: 24 }), '#cfe2f4', 0, 1.0, 3.1, 90); add(IG, tube(.95, 1.7, { seg: 24 }), '#16223e', 0, .95, 3.12, 90); const LAMP = group(V, .6, 0, 1.4); add(LAMP, tube(.4, .2), '#c8302a', 0, .1, 0); add(LAMP, ball(.36), glowing('#ffc25a', 2.4), 0, .55, 0); add(LAMP, tube(.4, .16), '#c8302a', 0, .95, 0);
const hole = add(V, ball(1.5), snowM, 0, -.3, 0); hole.scale.set(1.2, .5, 1.1); const spray = [...Array(26)].map((_, i) => { const m = add(V, ball(.16 + (i % 4) * .06), snowM); m.castShadow = false; return m; });
// ---------------- HER ROOM at x -60: the only hint is the fan
const R = group(scene, -60, 0, 30); add(R, block(16, .3, 14), '#c08a5a', 0, -.1, 0); for (let i = 0; i < 9; i++) add(R, block(1.76, 11, .3, { r: .06 }), i % 2 ? '#f2dcc0' : '#ecd0ae', -7 + i * 1.75, 5.4, -4); lights(R, [[-7, 8.6, -3.6], [0, 9, -3.6], [7, 8.6, -3.6]], 26, 1.4, ['#ffe2a0', '#ff9ac0', '#8fe0ff']);
const pin = (x, y, c1, c2, yaw) => PROPS.poster(R, x, y, -3.8, 0, (c, w, h) => { c.fillStyle = c1; c.fillRect(0, 0, w, h); c.fillStyle = c2; c.beginPath(); c.arc(w / 2, h * .45, w * .28, 0, TAU); c.fill(); c.fillRect(w * .2, h * .82, w * .6, h * .06); }, 1.7, 2.1); pin(-3.2, 6.4, '#5ab0e0', '#ffd23f'); pin(3.3, 6.9, '#ffe2c0', '#ff6f6f'); add(R, block(7, 1.4, 4.4, { r: .2 }), '#5ac8b0', 0, .8, -1.4); add(R, block(7.2, 2.6, .4, { r: .2 }), '#a8643e', 0, 2.1, -3.5); add(R, block(2.4, .8, 1.3, { r: .5 }), '#ffffff', -2, 1.8, -2.8);
const FAN = group(R, -2.7, .5, -3); add(FAN, block(1.4, 2.4, 1.4), '#a8643e', 0, 1.2, 0); add(FAN, tube(.4, .16), '#e8eef4', 0, 2.5, 0); add(FAN, tube(.1, 1), '#e8eef4', 0, 3, 0); const blades = group(FAN, 0, 3.7, .2); for (let i = 0; i < 4; i++) add(blades, block(.35, .9, .06, { r: .3 }), '#5ac0ff', .42 * Math.sin(i * 1.571), .42 * Math.cos(i * 1.571), 0, 0, 0, -i * 90); add(FAN, once('fring', () => shaded(new THREE.TorusGeometry(1, .07, 8, 30), 0)), '#e8eef4', 0, 3.7, .3);
// ---------------- cast
const flip = group(scene), boy = person(flip, 601, { ...NOHAT, shirt: '#ff8a1f', pants: '#2b3a5a', hat: ['beanie', '#2f7be0', '#ffffff'], skin: '#f5c79f', shoes: '#7a4a2a', scarf: '#ffe27a', face: { brow: '#6b3a1f', blush: true, freckles: true }, print: ['stripes', '#ff8a1f', '#ff7208', 1] });
const girl = person(scene, 602, { ...NOHAT, shirt: '#3fc0b0', pants: '#f2f2f2', hair: ['long', '#141018'], skin: '#c98e62', shoes: '#ff6fa5', face: { brow: '#141018', blush: true }, print: ['none'] }); girl.noCollide = false;
{ const h = group(girl.head, -.62, .62, .5); for (let i = 0; i < 5; i++) add(h, ball(.17), '#ff5a7a', .2 * Math.cos(i * 1.257), .2 * Math.sin(i * 1.257), 0).scale.z = .5; add(h, ball(.13), '#ffe27a', 0, 0, .08); }
function radio(k, c) { const g = group(k.elbowR, 0, -1.3, -.1), led = glowing('#ff3a2a', 2.4); add(g, block(.72, 1.25, .42, { r: .12 }), c); add(g, tube(.07, 1.1), '#1b1b22', -.22, 1.1, 0); add(g, block(.5, .1, .06), '#1b1b22', 0, .2, .23); add(g, block(.5, .1, .06), '#1b1b22', 0, .02, .23); add(g, block(.5, .1, .06), '#1b1b22', 0, -.16, .23); g.led = add(g, ball(.12), led, .2, .5, .22); g.led.m = led; g.rotation.set(180 * D, 0, 0); return g; }
const rb = radio(boy, '#ffd23f'), rg = radio(girl, '#ff8fb8');
const snow = falling(170, ball(.09), plastic('#ffffff'), 24, 17), warm = falling(26, ball(.07), glowing('#fff0a0', 1.8), 20, 10);

// ---------------- time line
const POPT = WT('found') + .62, ANS = WT('and') - .06, LAUGH = WT('she') - .06, WIDE = WT('the', 4) - .05, DIE = L(9), ASK = WT('and', 3) - .05;
const V0 = [44, 0, 0], CX = 44;
const BR = [0, 6.0, 12.2, 0, 4.4, 0];
const SHOTS = [
  { t0: 0, look: 'wday', opener: true, cam: [[0, 45.2, 6.8, 12, 44, 3.2, 0], [ANS, 44.8, 6.6, 10.6, 44, 3.4, 0]] },
  { t0: ANS, look: 'wday', close: true, cam: [[ANS, 43.2, 6.0, 8.0, 44, 4.2, 0], [L(1), 43.4, 5.8, 7.0, 44, 4.3, 0]] },
  { t0: L(1), look: 'room', close: true, cam: [[L(1), -59.2, 6.2, 38.6, -59.8, 4.2, 29], [L(2), -59.4, 6.0, 37.8, -59.8, 4.2, 29]] },
  { t0: L(2), look: 'wday', close: true, cam: [[L(2), 45.6, 5.8, 7.6, 44, 4.2, 0], [L(3), 45.2, 5.7, 6.8, 44, 4.3, 0]] },
  { t0: L(3), look: 'wnight', cam: [[L(3), 42.6, 6.6, 13.2, 41.6, 3.4, 0], [LAUGH, 42.2, 6.2, 12.0, 41.4, 3.4, 0]] },
  { t0: LAUGH, look: 'room', close: true, cam: [[LAUGH, -60.8, 6.0, 38.2, -59.8, 4.0, 29], [L(4), -60.4, 5.8, 37.2, -59.8, 4.0, 29]] },
  { t0: L(4), look: 'wdusk', cam: [[L(4), 17.5, 6.6, 13.5, 14.6, 4, 0], [WIDE, 15.5, 6.6, 13.5, 11.8, 4, 0]] },
  { t0: WIDE, look: 'wdusk', low: true, cam: [[WIDE, 3.4, 5.4, 22, 0, 5.6, 0], [L(5), 2.4, 5.8, 20, 0, 5.6, 0]] },
  { t0: L(5), look: 'sdusk', close: true, low: true, cam: [[L(5), .8, 4.0, 6.6, .1, 4.9, 0], [L(6), .6, 4.0, 6.0, .1, 4.9, 0]] },
  { t0: L(6), look: 'wdusk', cam: [[L(6), 1.4, 6.8, 15, .4, 4.2, 0], [L(7), .8, 6.4, 12.6, .2, 4.2, 0]] },
  { t0: L(7), look: 'sdusk', cam: [[L(7), ...BR], [L(8), 0, 5.8, 11.4, 0, 4.4, 0]] },
  { t0: L(8), look: 'wdusk', cam: [[L(8), ...BR], [DIE, 0, 5.8, 11.4, 0, 4.4, 0]] },
  { t0: DIE, look: 'wdusk', close: true, cam: [[DIE, 1.6, 5.6, 7.4, .55, 4.5, .4], [ASK, 1.5, 5.5, 6.0, .75, 4.7, .4]] },
  { t0: ASK, look: 'wdusk', close: true, cam: [[ASK, 1.8, 5.8, 8.0, 0, 4.3, 0], [L(10), 1.4, 5.6, 7.2, 0, 4.4, 0]] },
  { t0: L(10), look: 'wdusk', close: true, cam: [[L(10), -.9, 5.6, 7.4, 0, 4.35, 0], [VO, -.4, 5.4, 6.0, 0, 4.4, 0]] },
];
const looks = { wday: { sky: '#d4e6f6', sun: .72, hemi: .46, sunColor: '#fff4e0', ground: '#a8b8d0', at: V0, shadow: [-24, 24, 24, -28], fog: ['#d4e6f6', 50, 230], dome: WDAY }, wnight: { sky: '#4a64b0', sun: .5, hemi: .42, sunColor: '#9ab4ff', ground: '#2a3a6a', at: V0, shadow: [-24, 24, 24, -28], fog: ['#2c4484', 45, 190], dome: WNIGHT },
  wdusk: { sky: '#ffc0a0', sun: .72, hemi: .4, sunColor: '#ffb0a0', ground: '#6a6aa0', at: [0, 0, 0], shadow: [-26, 26, 24, -28], fog: ['#f8b89a', 55, 230], dome: WDUSK }, sdusk: { sky: '#ffd890', sun: 1.0, hemi: .4, sunColor: '#ffc070', ground: '#8a7a4a', at: [0, 0, 0], shadow: [-26, 26, 24, -28], fog: ['#ffdc8a', 60, 250], dome: SDUSK },
  room: { sky: '#fff0dc', sun: .8, hemi: .5, sunColor: '#fff0d8', ground: '#c09a7a', at: [-60, 0, 30], shadow: [-16, 16, 16, -16], fog: null, dome: null } };
delete looks.room.dome;
const HEAR = { armR: [92, -20, 104] }, SPEAK = { armR: [78, -22, 112] };
function update(t, shot) {
  const S = shot.look, win = S[0] === 'w', sum = S === 'sdusk'; groundM.color.set(shot.t0 === L(5) ? '#e0a058' : sum ? '#62a848' : S === 'wnight' ? '#b8c8e4' : S === 'wdusk' ? '#d8d4e6' : '#d4e0ee'); rockM.color.set(shot.t0 === L(5) ? '#b87848' : sum ? '#a8805a' : '#8a93a8'); pineM.color.set(shot.t0 === L(5) ? '#c07a40' : sum ? '#3f8f3a' : '#2f6a52'); hillM.color.set(shot.t0 === L(5) ? '#e8a860' : sum ? '#8ab86a' : '#93a6c4'); riverM.color.set(shot.t0 === L(5) ? '#f0b878' : sum ? '#3fb0d8' : '#a8d4ea'); snowM.visible = !sum; bsnow.visible = !sum; SUM.visible = sum; R.visible = S === 'room'; V.visible = win && shot.look !== 'wdusk'; B.visible = S === 'wdusk' || sum;
  blades.rotation.z = t * 23;
  const headFirst = t < POPT, inV = S === 'wday' || S === 'wnight'; boy.root.visible = win; girl.root.visible = !win; hole.visible = t < L(1); LAMP.visible = S === 'wnight'; IG.visible = S === 'wnight';
  // the boy
  flip.position.set(0, 0, 0); flip.rotation.set(0, 0, 0);
  if (headFirst) { flip.position.set(CX, 4.5 + .22 * Math.abs(Math.sin(t * 19)), 0); flip.rotation.set(0, .5 * Math.sin(t * 6), Math.PI); const k = Math.sin(t * 27); pose(boy, { air: true, legL: [20 + 62 * k, 14, 40 + 34 * k], legR: [20 - 62 * k, 14, 40 - 34 * k], armL: [0, 20, 10], armR: [0, 20, 10] }); boy.root.position.y = 0; }
  else if (t < ANS) { const u = clamp((t - POPT) / .34); pose(boy, { ...POSES.stand(t), air: u < 1, x: CX, y: u < 1 ? -1.6 * (1 - u) + 1.4 * Math.sin(Math.PI * u) : 0, z: 0, armR: [150, 14, 14], armL: [120, 40, 20], head: [-6, 0, 0], face: 'happy' }); }
  else if (t < L(1)) pose(boy, { ...POSES.stand(t), x: CX, z: 0, yaw: -4, ...HEAR, armL: [70, 40, 60], head: [0, -8, 6 * Math.sin(t * 20)], face: 'shock' });
  else if (t < L(3)) pose(boy, { ...POSES.stand(t), x: CX, z: 0, yaw: 6, ...SPEAK, armL: [14, 20 + 6 * Math.sin(t * 8), 40], head: [0, 14 * Math.sin(t * 5), 0], face: 'awkward' });
  else if (S === 'wnight') { boy.noCollide = false; pose(boy, { ...POSES.sit(t), x: 43.2, y: -1.3, z: 1.0, yaw: -8, ...SPEAK, armL: [60 + 26 * Math.sin(t * 9), 26, 50], head: [0, 6 * Math.sin(t * 6), 0], face: Math.floor(t * 8) % 2 ? 'happy' : 'smile' }); }
  else if (t < WIDE) pose(boy, { ...POSES.run(t * 11), lean: 4, x: 15.4 - (t - L(4)) * 2.4, z: 0, yaw: -70, armR: SPEAK.armR, face: 'happy' });
  else if (t < L(5)) pose(boy, { ...POSES.run(t * 11), lean: 4, x: 5.4 - (t - WIDE) * 3.0, z: 0, yaw: -78, face: 'happy' });
  else if (t < L(7)) { const n = t > WT('nobody') - .1; pose(boy, { ...POSES.stand(t), x: 0, z: 0, yaw: n ? 34 * Math.sin((t - L(6)) * 3.4) : 0, armR: SPEAK.armR, armL: n ? [30, 40, 30] : [150 + 14 * Math.sin(t * 15), 24, 14], head: [0, n ? 30 * Math.sin((t - L(6)) * 3.4) : 0, 0], face: n ? 'worry' : 'happy' }); }
  else if (t < DIE) pose(boy, { ...POSES.stand(t), x: 0, z: 0, ...HEAR, armL: [16, 34, 40], roll: .8 * Math.sin(t * 40), head: [0, 8 * Math.sin(t * 2), 0], face: 'shock' });
  else if (t < ASK) pose(boy, { ...POSES.stand(t), x: 0, z: 0, yaw: 0, ...HEAR, armL: [70, 30, 96], roll: 1.2 * Math.sin(t * 34), head: [0, 22, 0], face: 'worry' });
  else if (t < L(10)) pose(boy, { ...POSES.stand(t), x: 0, z: 0, yaw: 10, armR: [70, -14, 84], armL: [40, 14, 50], head: [t < WT('asked') ? 5 : 0, 0, 0], face: t < WT('asked') ? 'sad' : 'shock' });
  else pose(boy, { ...POSES.stand(t), x: 0, z: 0, yaw: -4, armR: [80, -24, 116], armL: [84, 26, 90], lean: 9, roll: 2 * Math.sin(t * 17), head: [-8, 5 * Math.sin(t * 14), 0], face: t < LE(10) - .05 && Math.floor(t * 9) % 2 ? 'yell' : t < LE(10) - .05 ? 'yell2' : 'plead' });
  const dying = t > DIE; rb.led.scale.setScalar(dying ? (t > LE(9) + 1.2 ? .4 : Math.sin(t * (24 - (t - DIE) * 3)) > 0 ? 1.8 : .5) : 1.1); rb.led.m.emissiveIntensity = dying ? (rb.led.scale.x > 1 ? 3 : .1) : 1.6;
  // the girl
  if (S === 'room') { const l = t > LAUGH; pose(girl, { ...POSES.sit(t), x: -60, y: 0, z: 30.2, yaw: 4, armR: SPEAK.armR, armL: l ? [40 + 30 * Math.abs(Math.sin(t * 9)), 6, 60] : [30, 24, 60], lean: l ? -8 + 8 * Math.sin(t * 9) : 2, head: [l ? -8 + 8 * Math.sin(t * 9) : 0, l ? 0 : 8 * Math.sin(t * 3), 6], face: l ? (Math.floor(t * 8) % 2 ? 'happy' : 'yell') : talk(t, LS(1), LE(1)) }); }
  else if (sum) { const w = t < L(6); pose(girl, { ...POSES.stand(t), x: 0, z: 0, yaw: w ? 0 : 14 * Math.sin(t * 3), armR: SPEAK.armR, armL: w ? [160, 24 + 22 * Math.sin(t * 15), 12] : [92, -8, 104 + 16 * Math.sin(t * 24)], head: [0, w ? 6 * Math.sin(t * 6) : 16 * Math.sin(t * 3), w ? 6 : 0], face: w ? talk(t, LS(5), LE(5), 'happy') : t < WT('where') - .1 ? 'wince' : 'worry' }); }
  spray.forEach((m, i) => { const u = (t * 2.2 + i * .171) % 1; m.visible = t < ANS && (headFirst || t < POPT + .4); const a = i * 2.4; m.position.set(Math.cos(a) * (1 + 2.4 * u), .4 + 4.6 * u - 4.4 * u * u, Math.sin(a) * (1 + 2.4 * u)); });
  flies.forEach((g, i) => { g.position.set(-6 + i * 1.15 + 1.2 * Math.sin(t * 1.4 + i), 3 + 1.6 * Math.sin(t * 1.9 + i * 2) + (i % 4), -3.4 - (i % 3)); g.w.forEach((w, q) => { w.rotation.z = (q ? 1 : -1) * Math.sin(t * 26 + i); }); });
  snow(t, win, [inV ? CX : t < WIDE && S === 'wdusk' ? 14 : 0, S === 'wdusk' ? -2 : 0, -7], S === 'wday' ? 1.6 : 2.4, .8); warm(t, sum, [0, 0, 0], .5, 1.6);
}
runScene({ SHOTS, update, looks, hits: [[POPT, .25], [L(7), .15]], freeze: LE(10) + .1, push: .12 });
</script>
</div>
</body></html>
