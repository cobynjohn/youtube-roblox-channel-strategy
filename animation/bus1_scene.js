// ##### WAITING FOR THE BUS (Dec 21 2026) KIT: story. Story half for a sad edit, ends on "I only told one lie." An original park, pianist and girl. #####
const SUN = dome([[0, '#4aa8f0'], [.5, '#cdeeff'], [1, '#cdeeff']]), GOLD = dome([[0, '#e88a6a'], [.4, '#ffc07a'], [.52, '#ffe6b0'], [1, '#ffe6b0']]), GREY = dome([[0, '#6f7f92'], [.5, '#a9b6c4'], [1, '#a9b6c4']]);
// ---------------- THE PARK: a white bandstand, a pond, willows, and an old bus stop
const P = group(scene); add(P, block(240, 1, 240, { r: .02, shade: 0 }), '#5fa348', 0, -.5, 0).castShadow = false; for (let i = 0; i < 17; i++) add(P, ball(9), i % 2 ? '#4f9a4a' : '#6cb052', -88 + i * 11, -1, -72 - (i % 3) * 7).scale.set(1.3, .8 + (i % 4) * .22, .6);
add(P, block(26, 1, 7, { r: .02, shade: 0 }), '#cdb383', 0, -.45, 3.5).castShadow = false; add(P, block(6, 1, 60, { r: .02, shade: 0 }), '#cdb383', 9.5, -.46, -20).castShadow = false;
const pond = add(P, once('pond', () => shaded(new THREE.CylinderGeometry(11, 11, .1, 48), 0)), plastic('#58b8d8', { rough: .15 }), -9, .06, -24); pond.scale.x = 1.5; pond.castShadow = false;
for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; add(P, block(1.6, .7, 1.3, { r: .4 }), i % 2 ? '#c9c4b8' : '#aba697', -9 + Math.cos(a) * 16.8, .2, -24 + Math.sin(a) * 11.4, 0, i * 40, 0); }
[[-18, -8, 1.5, '#6db84a'], [18, -10, 1.4, '#8cc652'], [-24, -30, 2, '#58a848'], [6, -40, 2.2, '#6db84a'], [24, -30, 1.8, '#a4cc58'], [-14, 10, 1.3, '#8cc652'], [16, 9, 1.2, '#6db84a'], [-34, -14, 2, '#6db84a']].forEach(([x, z, s, c]) => PROPS.tree(P, x, z, s, c));
tufts(P, 90, [-20, 20, -14, -5], '#4f9a3c', 4, ['#ffffff', '#ff7fae', '#ffd23f', '#8d7bff']); tufts(P, 40, [-16, 16, 7.4, 14], '#4f9a3c', 6, ['#ffffff', '#ffd23f']);
const band = group(P, -2.6, 0, -2.6); add(band, tube(6, .5, { seg: 8 }), '#ffffff', 0, .02, 0); add(band, tube(5.7, .52, { seg: 8 }), '#b9855a', 0, .06, 0);
for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * TAU; if (Math.sin(a) > .2) continue; add(band, tube(.2, 8.6), '#ffffff', Math.cos(a) * 5.3, 4.4, Math.sin(a) * 5.3); }
add(band, cone(7.2, 3.6, 8), '#c8485a', 0, 10.4, 0, 0, 22.5, 0); add(band, ball(.5), '#ffd23f', 0, 12.4, 0); lights(band, [[-4.9, 8.4, -2], [0, 8.4, 5.2], [4.9, 8.4, -2]], 22, 1.4, ['#ffe2a0']);
// the park piano: low back, so we see his face over it
const PI = group(P, -2.6, .3, -.9); add(PI, block(4.6, 2.2, 1.3, { r: .1 }), '#8a4a32', 0, 1.55, .9); add(PI, block(4.8, .22, 1.6, { r: .06 }), '#a85c3e', 0, 2.75, .85); add(PI, block(4.4, .3, .9), '#8a4a32', 0, 2.0, -.1); for (const s of [-1, 1]) add(PI, block(.3, 2, .3), '#6b3826', s * 2, 1, -.4);
for (let i = 0; i < 16; i++) add(PI, block(.24, .1, .75), '#ffffff', -1.95 + i * .26, 2.2, -.15); for (let i = 0; i < 15; i++) if (![2, 6, 9, 13].includes(i)) add(PI, block(.13, .12, .42), '#1b1b22', -1.82 + i * .26, 2.28, .02);
for (let i = 0; i < 5; i++) add(PI, ball(.22), ['#ffd23f', '#ff7fae', '#ffffff'][i % 3], -1.6 + i * .8, 1.4 + (i % 2) * .4, 1.56).scale.z = .2; add(P, block(2.2, .3, 1.4), '#6b3826', -2.6, 1.75, -2.9); for (const s of [-1, 1]) add(P, block(.25, 1.4, 1), '#6b3826', -2.6 + s * .8, 1, -2.9);
const paper = paint(256, 180, (c) => { c.fillStyle = '#ffe27a'; c.fillRect(0, 0, 256, 180); c.strokeStyle = 'rgba(120,80,20,.35)'; c.lineWidth = 3; for (let y = 40; y < 170; y += 32) { c.beginPath(); c.moveTo(18, y); c.lineTo(238, y); c.stroke(); } c.strokeStyle = '#5a3a8a'; c.lineWidth = 5; for (const [y, n] of [[34, 5], [66, 6], [98, 4]]) for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(24 + i * 36, y); c.quadraticCurveTo(32 + i * 36, y - 20, 40 + i * 36, y); c.quadraticCurveTo(46 + i * 36, y + 8, 50 + i * 36, y - 6); c.stroke(); } c.fillStyle = '#e0466a'; c.font = '44px sans-serif'; c.fillText('♥', 196, 160); });
const noteMat = new THREE.MeshStandardMaterial({ map: paper, side: THREE.DoubleSide, roughness: .9 }), note = add(PI, new THREE.PlaneGeometry(1.5, 1.05), noteMat, .2, 3.4, .75, -8, 6, 3);
// the bus stop: a bench, a bent sign with ivy on it
const BS = group(P, 4.6, 0, -1); add(BS, block(4.4, .3, 1.7, { r: .08 }), '#3f8f86', 0, 1.45, 0); add(BS, block(4.4, 1.3, .25, { r: .08 }), '#3f8f86', 0, 2.7, -.85); for (const q of [-1, 1]) add(BS, block(.3, 1.4, 1.5), '#4a4a52', q * 1.9, .7, 0);
const SG = group(BS, 3.3, 0, -.8); SG.rotation.z = -4 * D; add(SG, tube(.12, 7.4), '#7a7468', 0, 3.7, 0); add(SG, block(2.1, 2.1, .16, { r: .4 }), '#2f6fb8', 0, 6.6, .08); PROPS.poster(SG, 0, 6.6, .18, 0, (c, w, h) => { c.fillStyle = '#2f6fb8'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 96px sans-serif'; c.fillText('BUS', w / 2, h * .62); c.fillStyle = 'rgba(150,80,30,.55)'; for (const [x, y, r] of [[20, 20, 34], [230, 220, 44], [40, 230, 24]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } }, 1.9, 1.9);
PROPS.poster(SG, 0, 4.7, .16, 0, (c, w, h) => { c.fillStyle = '#f2ead2'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a2a2a'; c.textAlign = 'center'; c.font = '900 50px sans-serif'; c.fillText('LAST BUS', w / 2, h * .42, w * .9); c.font = '900 74px sans-serif'; c.fillText('2017', w / 2, h * .84); }, 1.8, 1.2);
{ const r = rng(12); for (let i = 0; i < 26; i++) add(SG, ball(.17), i % 3 ? '#3f8f3a' : '#62b04a', .2 * Math.sin(i * 1.4), .4 + i * .15, .2 * Math.cos(i * 1.4)).scale.set(1.3, .9, .5); }
// ---------------- pigeons
function pigeon(parent) { const g = group(parent), h = group(g, 0, .72, .32); add(g, block(.5, .46, .86, { r: .5 }), '#8a93a6', 0, .42, 0); add(g, block(.3, .16, .4, { r: .1 }), '#6a7386', 0, .5, -.56, 14); add(h, block(.34, .4, .34, { r: .4 }), '#5a7a86', 0, 0, 0); add(h, cone(.08, .2, 6), '#ffb03a', 0, 0, .25, 90); for (const q of [-1, 1]) { add(h, ball(.055), '#ff7a2a', q * .17, .05, .08); add(g, block(.06, .2, .06), '#ff7a5a', q * .13, .1, .05); } g.h = h; g.w = [-1, 1].map((q) => { const w = group(g, q * .25, .55, 0); add(w, block(.7, .07, .5, { r: .1 }), '#a7b0c2', q * .3, 0, 0); return w; }); g.scale.setScalar(1.25); return g; }
const PG = [[-4.5, 3.15, .1], [-3.2, 3.15, .1], [-1.9, 3.15, .1], [-.7, 3.15, .1], [-5.4, 0, 3.4], [-3.4, 0, 4.4], [-1.2, 0, 3.7], [.7, 0, 4.6], [1.6, 0, 2.7]].map((p, i) => { const g = pigeon(P); g.p = p; g.yaw = [160, 190, 170, 200, 150, 170, 200, 215, 230][i]; return g; });
// ---------------- cast
const me = person(P, 401, { ...NOHAT, shirt: '#2f8f8a', pants: '#3a3f55', hair: ['swoop', '#1e1a24'], skin: '#e8b48a', shoes: '#ffffff', face: { brow: '#1e1a24' }, print: ['plaid', '#2f8f8a', '#e8d9a8', 1] });
const girl = person(P, 402, { ...NOHAT, shirt: '#f4bb22', skirt: '#f4bb22', hair: ['curly', '#3a2016'], skin: '#a8714a', shoes: '#e0466a', face: { brow: '#2a1a10', blush: true }, print: ['dots', '#f4bb22', '#ffffff', 2] });
for (const q of [-1, 1]) add(girl.head, block(.3, .34, .16, { r: .3 }), '#e0466a', .5 + q * .2, .72, .5, 0, 0, q * 22); add(girl.head, ball(.1), '#ff7fae', .5, .72, .6);
const old = person(P, 403, { ...NOHAT, shirt: '#7a5a8a', pants: '#5a4632', hair: ['short', '#e8e8ec'], hat: ['cap', '#5a6a4a'], skin: '#f5c79f', shoes: '#4a3a2a', face: { brow: '#d8d8dc' }, print: ['none'] }, 1.08); add(old.head, block(1.2, .42, .6, { r: .4 }), '#e8e8ec', 0, -.5, .36);
const broom = group(old.elbowR, 0, -1.05, .3); add(broom, tube(.07, 5), '#b98a5c', 0, .6, 0); add(broom, block(1, .8, .3, { r: .1 }), '#e8c36a', 0, -2.1, 0); 
[me, girl].forEach((k) => { k.noCollide = true; });       // seated at the piano and on the bench on purpose
const umb = group(girl.elbowR, 0, -1.0, .2); add(umb, tube(.05, 3), '#4a3a2a', 0, 1.2, 0); add(umb, cone(2.3, 1.1, 10), '#e0466a', 0, 3.1, 0); umb.rotation.x = 90 * D;
const held = add(me.trunk, new THREE.PlaneGeometry(1.25, .9), noteMat, 0, 1.62, 1.5, -50, 180, 0);
const rain = falling(190, block(.045, .8, .045), glowing('#cfe4ff', .9)), leaf = falling(26, block(.3, .05, .24), plastic('#e8973a')), puffs = falling(24, block(.2, .04, .12), plastic('#ffffff'));

// ---------------- time line
const D2 = WT('she', 2) - .06, D3 = WT('she', 3) - .06, D1 = L(3), CLAP = L(4), GO = WT('pigeons', 2) - .1, NOTE = L(8), READ = WT('piano', 2) - .1, LIE = L(9), HIM = WT('one', 2) - .25;
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, -2.2, 6.4, 9.6, -2.4, 3.6, -1], [L(1), -2.4, 6.0, 8.2, -2.5, 3.8, -1]] },
  { t0: L(1), cam: [[L(1), 2.6, 6.6, 11.5, 2.4, 3.5, -1], [L(2), 3.4, 6.2, 10, 3.2, 3.5, -1]] },
  { t0: L(2), close: true, cam: [[L(2), 3.2, 5.0, 6.8, 4.8, 3.9, -1], [D1, 3.6, 4.8, 5.6, 4.9, 3.9, -1]] },
  { t0: D1, cam: [[D1, 2.2, 7.4, 14, 1.2, 3.2, -1], [D2, 2.0, 7.2, 13.2, 1.3, 3.2, -1]] },
  { t0: D2, look: 'gold', cam: [[D2, 2.2, 7.4, 14, 1.2, 3.2, -1], [D3, 2.0, 7.2, 13.2, 1.3, 3.2, -1]] },
  { t0: D3, look: 'grey', cam: [[D3, 2.2, 7.4, 14, 1.2, 3.2, -1], [CLAP, 2.6, 6.8, 12, 2.0, 3.6, -1]] },
  { t0: CLAP, close: true, cam: [[CLAP, 3.4, 5.4, 7.6, 4.2, 4.0, -1], [GO, 3.2, 5.4, 7.2, 4.2, 4.0, -1]] },
  { t0: GO, cam: [[GO, .8, 6.6, 13.4, .8, 4.0, -1], [L(5), .8, 6.8, 14.2, .8, 5.0, -1]] },
  { t0: L(5), look: 'grey', cam: [[L(5), 2.4, 7.2, 13.6, 1.4, 3.2, -1], [L(6), 3.0, 6.6, 11.4, 2.8, 3.2, -1]] },
  { t0: L(6), look: 'grey', cam: [[L(6), 7.2, 6.4, 11.5, 6.6, 3.8, 1], [L(7), 7.0, 6.2, 10.4, 6.6, 3.8, 1]] },
  { t0: L(7), look: 'grey', close: true, low: true, cam: [[L(7), 7.6, 4.8, 9.6, 9.0, 4.9, .4], [NOTE, 8.0, 4.8, 8.2, 9.1, 5.0, .2]] },
  { t0: NOTE, look: 'gold', close: true, cam: [[NOTE, -.6, 5.8, 7.4, -2.5, 3.9, -1], [READ, -1.4, 5.4, 5.8, -2.5, 3.9, -1]] },
  { t0: READ, look: 'gold', close: true, cam: [[READ, -1.6, 6.4, 5.4, -2.6, 4.2, -2], [LIE, -1.8, 6.2, 4.6, -2.6, 4.2, -2]] },
  { t0: LIE, look: 'dream', close: true, cam: [[LIE, 3.6, 5.0, 7.4, 4.6, 4.0, -1], [HIM, 3.8, 4.9, 6.4, 4.6, 4.0, -1]] },
  { t0: HIM, look: 'gold', close: true, low: true, cam: [[HIM, -2.0, 5.9, 4.4, -2.6, 4.3, -2.4], [VO, -2.4, 5.5, 2.9, -2.6, 4.35, -2.4]] },
];
const looks = { day: { ...DAY_LOOK, sun: 1.05, hemi: .42, ground: '#7a9a5a', at: [0, 0, 0], shadow: [-24, 24, 24, -28], fog: ['#cdeeff', 80, 230], dome: SUN }, gold: { sky: '#ffd8a0', sun: 1.0, hemi: .36, sunColor: '#ffb870', ground: '#a8744a', at: [0, 0, 0], shadow: [-24, 24, 24, -28], fog: ['#ffd8a0', 45, 150], dome: GOLD },
  grey: { sky: '#a9b6c4', sun: .55, hemi: .62, sunColor: '#c8d6ea', ground: '#5a6a5a', at: [0, 0, 0], shadow: [-24, 24, 24, -28], fog: ['#a9b6c4', 28, 90], dome: GREY }, dream: { sky: '#fff0c8', sun: 1.25, hemi: .5, sunColor: '#ffdf9a', ground: '#d8b070', at: [0, 0, 0], shadow: [-24, 24, 24, -28], fog: ['#fff0c8', 18, 90], dome: GOLD } };
const SEAT = (t, o = {}) => ({ ...POSES.sit(t), x: -2.6, y: 0, z: -2.7, yaw: 0, ...o });
function update(t, shot) {
  const play = t < L(5), wild = t < L(1), away = t >= L(5) && t < LIE, sad = t >= L(5), key = wild ? 26 : 13;
  // the pianist
  if (shot.t0 === L(6) || shot.t0 === L(7)) pose(me, { ...POSES.stand(t), x: 4.9, z: 1.6, yaw: 62, head: [-6, 0, 0], armL: [40, 6, 30], armR: [40, 6, 30], face: t < L(7) ? (Math.floor(t * 8) % 2 ? 'shock' : 'worry') : 'shock' });
  else if (t >= READ) pose(me, SEAT(t, { armL: [44, -16, 60], armR: [44, -16, 60], head: [t < HIM ? 20 : lerp(20, -4, smooth(HIM + .1, HIM + .9, t)), 0, 0], face: t < HIM ? 'worry' : 'cry' }));
  else { const n = play ? 1 : 0; pose(me, SEAT(t, { armL: [62 + n * (wild ? 24 : 8) * Math.sin(t * key), 4, 28], armR: [62 - n * (wild ? 24 : 8) * Math.sin(t * key), 4, 28], lean: wild ? 8 + 10 * Math.sin(t * 13) : 8, head: [wild ? 16 * Math.sin(t * 26) : t >= NOTE ? 14 : 2, wild ? 14 * Math.sin(t * 9) : t > L(1) ? (t >= NOTE ? 4 : 42) : 0, 0], face: wild ? (Math.floor(t * 6) % 2 ? 'yell' : 'happy') : t < L(2) ? 'shock' : t < L(5) ? 'smile' : t >= NOTE ? 'shock' : 'sad' })); }
  held.visible = t >= READ; note.visible = t >= NOTE && t < READ;
  // the girl
  girl.root.visible = !away && !wild && t < HIM; umb.visible = shot.t0 === D3;
  const G = { x: 4.6, y: -.45, z: -1, yaw: 0 };
  if (t < L(2)) { const u = clamp((t - L(1)) / .6), j = smooth(L(1) + .6, L(1) + .92, t); if (u < 1) pose(girl, { ...POSES.run(t * 13), lean: 2, x: lerp(8.4, 5.4, u), z: 1.3, yaw: -90, face: 'happy' }); else pose(girl, { ...mix({ ...POSES.stand(t), air: true, y: 0 }, { ...POSES.sit(t), y: -.45 }, j), air: true, x: lerp(5.4, 4.6, j), z: lerp(1.3, -1, j), yaw: lerp(-90, -8, j), face: 'smile' }); girl.root.position.y += .8 * Math.sin(Math.PI * j); }
  else if (t < D1) pose(girl, { ...POSES.sit(t), ...G, armR: [70 + 14 * Math.sin(t * 9), 16, 74], head: [0, 18 * Math.sin(t * 2.4), 6], face: t < LE(2) && t > LS(2) ? (Math.floor(t * 9) % 2 ? 'happy' : 'smile') : 'sideeye' });
  else if (t < CLAP) { const r = shot.t0 === D3; pose(girl, { ...POSES.sit(t), ...G, legL: [88, 2, 80 + (r ? 0 : 26 * Math.sin(t * 8))], legR: [88, 2, 80 - (r ? 0 : 26 * Math.sin(t * 8))], armR: r ? [88, -4, 86] : [42, 2, 34], head: [0, -34, 0], roll: r ? 0 : 4 * Math.sin(t * 6), face: shot.t0 === D2 ? 'happy' : 'smile' }); }
  else { const c = Math.abs(Math.sin(t * 15)); pose(girl, { ...POSES.sit(t), ...G, y: -.45 + (t < LIE ? .22 * c : 0), armL: [84, t < LIE ? lerp(-18, 22, c) : -4, 26], armR: [84, t < LIE ? lerp(-18, 22, c) : -4, 26], head: [0, t < LIE ? -18 : -4, 5], face: t < LIE ? (Math.floor(t * 7) % 2 ? 'happy' : 'yell') : Math.floor(t * 8) % 2 ? 'happy' : 'smile' }); if (t >= LIE) girl.root.position.y = -.45; }
  // old man
  old.root.visible = shot.t0 === L(6) || shot.t0 === L(7); pose(old, { ...POSES.stand(t), x: t < L(7) ? 9.2 : 10.4, z: 1.4, yaw: t < L(7) ? -48 : -26, armR: t < L(7) ? [44 + 10 * Math.sin(t * 9), 8, 30] : t > LS(7) + .4 ? [70, 26, 70] : [10, 6, 20], armL: [6, 6, 14], head: [2, t < L(7) ? -10 : 5 * Math.sin(t * 3), 0], face: t > LS(7) && t < LE(7) && Math.floor(t * 8) % 2 ? 'shock' : 'sad' });
  broom.visible = t < L(7);
  // pigeons bob to the music, then leave
  PG.forEach((g, i) => { const f = Math.max(0, t - GO - i * .03); g.visible = t < L(5) && !(shot.t0 === D3); const u = f > 0; g.position.set(g.p[0] + (u ? f * (3 + i * .5) * (i % 2 ? 1 : -.6) : 0), g.p[1] + (u ? f * (7 + i % 3) : .12 * Math.abs(Math.sin(t * 10 + i))), g.p[2] + (u ? f * 1.5 : 0)); g.rotation.y = (g.yaw + (wild ? 20 * Math.sin(t * 5 + i) : 0)) * D; g.h.rotation.x = .5 * Math.sin(t * 13 + i); g.w.forEach((w, q) => { w.rotation.z = (q ? 1 : -1) * (u ? 1.1 * Math.sin(t * 40 + i) : -.9); }); });
  rain(t, shot.t0 === D3, [1.5, 0, 0], 26, 0); leaf(t, away && shot.look !== 'dream', [1.5, 0, -2], 2.4, 1.4); puffs(t, shot.look === 'dream', [2, 0, -2], .8, 1.2);
}
runScene({ SHOTS, update, looks, hits: [[GO, .1]], freeze: LE(9) + .15, push: .12 });
</script>
</div>
</body></html>
