// ##################################################################################################
// #  SCENE   "In this town, everyone has a superpower" Part 1 (Dec 20 2026). Story idea by the       #
// #  person: my power is freezing time, I'm bored at school. Lily (the new girl, my crush) can move  #
// #  in frozen time too; she snaps and everyone unfreezes except me. Ends asking viewers what to do. #
// #  First episode in the reference look (docs/REFERENCE-LOOK.md): a new shot every ~1.5 s, white   #
// #  one-word captions with a black edge, object close-ups (clock, paper ball), impact bursts.       #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur, LN = SPEC.lines;
const L = (i) => LN[i].start, LS = (i) => LN[i].say, LE = (i) => LN[i].end;
const WT = (w, n = 1) => { for (const x of WORDS) if (x[0].toLowerCase().replace(/[^a-z]/g, '') === w && --n === 0) return x[1]; return 0; };
FACES.smug = { eyes: 'dot', brow: 10, lift: -4, mouth: 'side', look: [10, 0] };
FACES.bored = { eyes: 'dot', brow: 6, lift: -10, mouth: 'line', look: [0, -8] };
FACES.crush = { eyes: 'happy', brow: -10, lift: 14, mouth: 'laugh' };
FACES.frozenL = { eyes: 'wide', brow: -18, lift: 22, mouth: 'o', look: [-34, 0] };
FACES.frozenR = { eyes: 'wide', brow: -18, lift: 22, mouth: 'o', look: [34, 0] };
FACES.frozen = { eyes: 'wide', brow: -18, lift: 22, mouth: 'o' };
const talk = (t, a, b, f = 'smile', on = 'happy') => t > a && t < b ? (Math.floor(t * 9) % 2 ? on : 'smile') : f;

// ---------- reusable look pieces (copied from look_test_scene.js)
function refCaptions(words, { y = 1090, size = 84 } = {}) {
  return words.map(([w, t0, t1]) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = w.replace(/[,.!?]+$/, '');
    el.style.fontSize = size + 'px'; el.style.fill = '#ffffff'; el.style.stroke = '#111'; el.style.strokeWidth = size * .12 + 'px'; el.style.paintOrder = 'stroke'; el.style.letterSpacing = '0'; svg.append(el);
    return (t) => { const a = t - t0, on = a >= 0 && t < t1; el.style.display = on ? '' : 'none'; const sc = a < .06 ? lerp(1.15, 1, a / .06) : 1; el.setAttribute('transform', `translate(540 ${y}) scale(${sc.toFixed(3)}) translate(0 ${(size * .35).toFixed(1)})`); };
  });
}
function impactLines(t0, { cx = 540, cy = 860, n = 22, color = '#ffffff', dur = .5 } = {}) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.append(g); const r = rng(9 + Math.round(t0 * 10));
  const Ls = Array.from({ length: n }, (_, i) => { const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); l.style.stroke = color; l.style.strokeLinecap = 'round'; g.append(l); return [l, (i + r() * .5) / n * TAU, .7 + r() * .6]; });
  return (t) => { const a = t - t0, on = a >= 0 && a < dur; g.style.display = on ? '' : 'none'; if (!on) return;
    for (const [l, ang, s] of Ls) { const r0 = (220 + 900 * a) * s, r1 = r0 + 260 * s; l.setAttribute('x1', cx + Math.cos(ang) * r0); l.setAttribute('y1', cy + Math.sin(ang) * r0); l.setAttribute('x2', cx + Math.cos(ang) * r1); l.setAttribute('y2', cy + Math.sin(ang) * r1); l.style.strokeWidth = (14 * (1 - a / dur)).toFixed(1) + 'px'; } };
}
function overlay(color) { const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('x', 0); r.setAttribute('y', 0); r.setAttribute('width', 1080); r.setAttribute('height', 1920); r.style.fill = color; r.style.opacity = 0; svg.prepend(r); return (o) => { r.style.opacity = o.toFixed(3); }; }
function sparkPoints(n, color, size = .12) {
  const r = rng(n), base = Array.from({ length: n }, () => [r() * TAU, r(), r() * TAU]), pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: new THREE.Color(color).multiplyScalar(2.5), size, transparent: true, depthWrite: false })); pts.frustumCulled = false; scene.add(pts);
  return (t, at, on = true, rad = .7) => { pts.visible = on; if (!on) return; for (let i = 0; i < n; i++) { const [a, k, ph] = base[i], q = (t * 1.6 + k) % 1;
    pos[i * 3] = at.x + Math.cos(a + t) * rad * q; pos[i * 3 + 1] = at.y + q * 1.2 + .15 * Math.sin(t * 9 + ph); pos[i * 3 + 2] = at.z + Math.sin(a + t) * rad * q; } geo.attributes.position.needsUpdate = true; };
}

// ---------------- CLASSROOM (origin): students face -z toward the board
const KIDS = {
  ME: { shirt: '#3d6fe0', hoodie: true, pants: '#2e3f66', hair: ['swoop', '#4a2a17'], shoes: '#f2f2f2', face: { brow: '#4a2a17' } },
  LILY: { shirt: '#ff6fa5', skirt: '#6b4aa0', hair: ['long', '#5a2e14'], shoes: '#ffffff', face: { brow: '#3a2214', blush: true, freckles: true } },
  MAX: { shirt: '#f2b134', pants: '#3a5a8c', hair: ['spiky', '#e8c36a'], shoes: '#e0453a', face: { brow: '#b0902a' } },
  ZOE: { skin: '#b07a52', shirt: '#8d55ff', pants: '#2e3f66', hair: ['buns', '#1e1410'], shoes: '#fff', face: { brow: '#1e1410', blush: true } },
  ANA: { shirt: '#59b84a', pants: '#3a3f55', hair: ['curly', '#2a1a10'], shoes: '#fff', face: { brow: '#2a1a10' } },
  BEN: { shirt: '#f0882f', pants: '#2e3f66', hat: ['beanie', '#2f7be0', '#fff'], shoes: '#fff', face: { brow: '#2a1a10' } },
  GRANT: { shirt: '#f2f2f2', pants: '#3a4a6a', hair: ['short', '#9a9aa4'], glasses: '#2b2b2b', collar: '#cfe6ff', badge: ['star', '#e0262b'], shoes: '#222', face: { brow: '#7a7a84' } },
};
const CLASS = group(scene, 0, 0, 0);
makeRoom(CLASS, { w: 22, d: 30, back: -14, wall: '#f3d9a8', ceiling: '#f4ecdc', lamps: 2, floor: '#c48a52' });
chalkboard(CLASS, 0, 7.2, -13.8, 10, 4, (c, w, h) => { chalk(c, 'MATH', w / 2, h * .26, h * .22, '#ffd23f', 5); chalk(c, '7 x 8 = ?', w / 2, h * .66, h * .3, '#ffffff', 9); });
PROPS.bigDesk(CLASS, -6, -9); PROPS.apple(CLASS, -7, 2.9, -9); PROPS.globe(CLASS, -4.4, 2.9, -9);
for (const z of [-6, 3]) PROPS.window(CLASS, 10.85, 6.4, z, -90);
PROPS.clock(CLASS, 6, 9.6, -13.8, 10, 10);
PROPS.poster(CLASS, -10.8, 6.4, -4, 90, (c, w, h) => { c.fillStyle = '#2f7be0'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '900 54px sans-serif'; c.textAlign = 'center'; ['USE', 'YOUR', 'POWERS', 'NICELY'].forEach((s, i) => c.fillText(s, w / 2, 90 + i * 70)); });
PROPS.shelf(CLASS, -10.4, 6, 90, 6);
const kid = (s) => { const k = makeKid(s); CLASS.add(k.root); return k; };
const seats = { MAX: [-5, 1], ANA: [0, 1], ME: [5, 1], ZOE: [-5, 7], LILY: [0, 7], BEN: [5, 7] };
for (const [x, z] of Object.values(seats)) { PROPS.desk(CLASS, x, z - 1.7, 180); PROPS.chair(CLASS, x, z + .3, 180, '#3a6fc0'); }
const K = {}; for (const n of Object.keys(KIDS)) K[n] = kid(KIDS[n]);
K.GRANT.root.scale.setScalar(1.2);
const donut = group(CLASS, -5.2, 2.95, -8.6); add(donut, once('donut', () => shaded(new THREE.TorusGeometry(.32, .16, 12, 24).rotateX(Math.PI / 2), .1)), '#d9a05a'); add(donut, once('icing', () => shaded(new THREE.TorusGeometry(.32, .1, 10, 24).rotateX(Math.PI / 2), 0)), '#ff7fb6', 0, .08, 0);
const mustache = add(K.GRANT.head, block(.9, .16, .08, { r: .06 }), '#1b1b1b', 0, -.2, HEAD.r + .03); mustache.castShadow = false;
const hold = (k, make) => { const g = group(k.elbowR, 0, -1, .4); make(g); return g; };
const marker = hold(K.ME, (g) => { add(g, tube(.08, .8), '#111', 0, .1, .2, 90, 0, 0); add(g, tube(.085, .2), '#e0262b', 0, .1, .62, 90, 0, 0); });
const paper = add(CLASS, ball(.32, { shade: .3 }), '#f4f4f0', 0, 0, 0); paper.scale.set(1, .9, 1.1);
const pencil = group(CLASS); add(pencil, tube(.06, 1.1), '#ffc928', 0, 0, 0, 90, 0, 0); add(pencil, tube(.06, .2, { top: .005 }), '#e8c08a', 0, 0, -.65, -90, 0, 0);
const sparks = sparkPoints(140, '#ffb347'), maxGlow = sparkPoints(60, '#bfe8ff', .1);
const caps = refCaptions(WORDS);
const meMats = []; K.ME.root.traverse((o) => { if (o.isMesh && o.material && o.material.color && !o.material.map) { o.material = o.material.clone(); meMats.push([o.material, o.material.color.clone()]); } });
const ICE = new THREE.Color('#bfe6ff');

// ---------------- the time line
const SNAP = WT('snapped', 1) + .15, UNF = WT('snapped', 3) + .15, FAIL = WT('snapped', 2) + .1, LILY_SNAP = LE(12) - .05;
const ft = (t) => t < SNAP ? t : t < UNF ? SNAP : t - (UNF - SNAP);    // everyone else's clock
const frozen = (t) => t >= SNAP && t < UNF;
const tint = overlay('#7fbfff'), flash = overlay('#ffffff');
const hits = [impactLines(SNAP, { color: '#dff2ff' }), impactLines(WT('pencil') + .55, { cx: 600, cy: 700, n: 14, dur: .35 }), impactLines(LILY_SNAP, { color: '#ffd0ec' })];
const PEN_HIT = WT('pencil') + .55;
const endB = endBadge('WHAT SHOULD I DO?', VO - .9);

// ---------------- shots   cam: [t, cx, cy, cz, lx, ly, lz] (real lens position); hand: true = close on my snapping hand
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, 5.8, 4.6, -4.6, 7.6, 3.4, 1.6], [3, 5.9, 4.4, -4.0, 7.6, 3.4, 1.6]] },                 // frantic squats by my desk
  { t0: 3.0, cam: [[3, 9, 9.5, -12, 0, 2.6, 3], [L(1), 8.4, 9, -11, 0, 2.6, 3]] },                                         // everyone has a superpower
  { t0: L(1), cam: [[L(1), -2.6, 7, -4.2, -5, 6.4, 1], [WT('zoe') - .1, -2.9, 6.8, -3.6, -5, 6.4, 1]] },                   // Max can fly
  { t0: WT('zoe') - .1, cam: [[WT('zoe') - .1, -2.4, 4.6, 2.2, -5, 3.6, 6], [L(2), -2.8, 4.5, 2.8, -5, 3.6, 6]] },          // Zoe shoots sparks
  { t0: L(2), cam: [[L(2), 6.2, 5.2, -4.6, 5, 4.2, 1], [L(3), 6.0, 5.1, -3.8, 5, 4.2, 1]] },                               // mine is freezing time
  { t0: L(3), cam: [[L(3), 7.2, 5.6, 5.2, -2, 4.6, -9], [SNAP - .5, 7.0, 5.4, 4.6, -2, 4.6, -9]] },                         // boring math class, over my shoulder
  { t0: SNAP - .5, hand: true },                                                                                            // SNAP
  { t0: L(4), cam: [[L(4), 0, 9, 15, 0, 3, -4], [WT('teacher'), 0, 8.6, 14, 0, 3, -4]] },                                 // everything stopped
  { t0: WT('teacher'), cam: [[WT('teacher'), -2.6, 6, -4.2, -3.4, 5.7, -9.5], [WT('paper'), -2.7, 6, -4.8, -3.4, 5.7, -9.5]] },   // the teacher
  { t0: WT('paper'), cam: [[WT('paper'), -.2, 6.6, 1.2, -2, 6, -3], [WT('clock'), -.6, 6.5, .2, -2, 6, -3]] },               // the paper ball
  { t0: WT('clock'), cam: [[WT('clock'), 6, 9.6, -9.0, 6, 9.6, -13.8], [L(5), 6, 9.6, -10.2, 6, 9.6, -13.8]] },              // even the clock
  { t0: L(5), cam: [[L(5), .4, 6.2, -6.4, -3.3, 5.6, -9.2], [L(6), .1, 6.2, -6.9, -3.3, 5.6, -9.2]] },                      // mustache on Mister Grant
  { t0: L(6), cam: [[L(6), 7.0, 5.4, -4.4, 5, 4.2, 1], [L(7), 6.8, 5.3, -3.8, 5, 4.2, 1]] },                                   // a pencil hits my head
  { t0: L(7), cam: [[L(7), 3.8, 5.0, -3.4, 1, 4.2, 7], [L(8), 3.4, 4.9, -2.6, 1, 4.2, 7]] },                                 // somebody else was moving
  { t0: L(8), cam: [[L(8), 1.2, 5.0, 1.6, 0, 4.3, 7], [L(9), 1.0, 5.0, 2.2, 0, 4.3, 7]] },                                    // Lily: finally
  { t0: L(9), cam: [[L(9), .6, 4.9, 2.0, 0, 4.3, 7], [WT('crush') - .2, .5, 4.8, 2.8, 0, 4.3, 7]] },                         // it was Lily, the new girl
  { t0: WT('crush') - .2, cam: [[WT('crush') - .2, 5.6, 5.0, -3.8, 5, 4.2, 1], [L(10), 5.5, 4.9, -3.0, 5, 4.2, 1]] },         // my crush
  { t0: L(10), cam: [[L(10), 2.0, 5.0, 1.8, 0, 4.3, 7], [L(11), 1.7, 5.0, 2.4, 0, 4.3, 7]] },                               // snap again, I dare you
  { t0: L(11), hand: true },                                                                                                // I snapped
  { t0: WT('nothing') - .1, cam: [[WT('nothing') - .1, 6.2, 5.0, -4.2, 5, 4.2, 1], [L(12), 6.0, 4.9, -3.6, 5, 4.2, 1]] },    // nothing happened
  { t0: L(12), cam: [[L(12), 1.0, 5.2, 1.6, 0, 4.6, 7], [L(13), .8, 5.2, 2.2, 0, 4.6, 7]] },                                 // Lily: my turn
  { t0: L(13), cam: [[L(13), 8.6, 8.6, -8, 2.6, 3, 3], [L(14), 8.2, 8.2, -7, 2.6, 3, 3]] },                                 // everyone moves again, except me
  { t0: L(14), cam: [[L(14), 4.3, 5.8, -6.8, 4.3, 4.7, 2], [L(15), 4.3, 5.6, -5.8, 4.3, 4.7, 2]] },                     // Lily whispers
  { t0: L(15), cam: [[L(15), 5.4, 4.7, -2.6, 5, 4.3, 1], [VO + 1, 5.25, 4.6, -1.5, 5, 4.3, 1]] },                          // I can't move. What should I do?
];
const isHand = (shot) => !!shot.hand;

function update(t, shot) {
  const T = ft(t), fz = frozen(t);
  // ----- me
  const iced = t >= UNF;
  let meP;
  if (t < 3) meP = { ...OPENERS.franticSquats(t), x: 7.6, z: 1.6, yaw: 200 };
  else if (t >= L(5) && t < L(6)) { const k = clamp((t - L(5) - .2) / 1.0); meP = { ...POSES.stand(t), x: -2.9, z: -7.4, yaw: 196, face: 'grin', armR: [150 + 10 * Math.sin(t * 16), -14, 40], armL: [10, 6, 8], head: [-14, 0, 0] }; mustache.scale.x = Math.max(.01, k); }
  else if (t >= L(14) - .2 && false) meP = null;
  else {
    let face = 'smile', armR = [42, 2, 34], head = [0, 0, 0];
    if (t >= L(2) && t < L(3)) face = 'smug';
    if (t >= L(3) && t < SNAP - .5) { face = 'bored'; head = [10, 0, 14]; }
    if ((t >= SNAP - .5 && t < L(4)) || (t >= L(11) && t < WT('nothing'))) { armR = [128, 18, 84]; face = 'smug'; }
    if (t >= L(4) && t < L(5)) face = 'grin';
    if (t >= L(6)) face = t > PEN_HIT && t < L(7) ? 'wince' : 'shock';
    if (t >= L(7) && t < L(9)) head = [0, -60, 0];
    if (t >= WT('crush') - .2 && t < L(10)) face = 'crush';
    if (t >= L(10) && t < L(11)) { face = 'smug'; head = [0, -50, 0]; }
    if (t >= WT('nothing') - .1 && t < UNF) { face = 'awkward'; head = [0, -40, 0]; }
    meP = { ...POSES.sit(t), x: 5, y: -.32, z: 1, yaw: 180, face, armR, head };
    if (iced) meP = { ...POSES.sit(UNF), x: 5, y: -.32, z: 1, yaw: 180, armR: [10, 30, 90], armL: [10, 30, 90], head: [0, -40, 0], face: t < L(15) ? 'frozen' : (Math.floor((t - L(15)) * 1.6) % 2 ? 'frozenL' : 'frozenR') };
  }
  if (!(t >= L(5) && t < L(6))) mustache.scale.x = t >= L(6) ? 1 : .01;
  mustache.visible = t >= L(5) + .2;
  pose(K.ME, meP);
  marker.visible = t >= L(5) && t < L(6);
  const ice = iced ? smooth(UNF, UNF + .5, t) * .65 : 0; meMats.forEach(([m, c]) => m.color.copy(c).lerp(ICE, ice));
  // ----- classmates (their clock stops while time is frozen)
  const sitK = (n, extra = {}) => { const [x, z] = seats[n]; pose(K[n], { ...POSES.sit(T, x + z), x, y: -.32, z, yaw: 180, ...extra }); };
  const laugh = t >= UNF;
  { const up = 2.2 + .3 * Math.sin(T * 2.4); pose(K.MAX, { ...POSES.cheer(T * .3), x: -5, y: up, z: 1, yaw: 180, air: true, face: laugh ? 'happy' : 'happy', legL: [70, 4, 60], legR: [64, 4, 56] }); maxGlow(T, new THREE.Vector3(-5, up, 1), true, 1.2); }
  sitK('ZOE', { armL: [84, -10, 20], armR: [84, -10, 20], face: 'grin' });
  { const h = new THREE.Vector3(); K.ZOE.elbowR.getWorldPosition(h); h.z -= .9; h.y -= .4; sparks(T, h, true, .9); }
  sitK('ANA', { face: laugh ? 'happy' : 'focus', head: laugh ? [-10, 30, 0] : [0, 0, 0] });
  sitK('BEN', { face: laugh ? 'happy' : 'blink', head: laugh ? [-10, -30, 0] : [10, 0, 0] });
  // ----- Lily: moves in frozen time; snaps; leans in to whisper
  { let p = { ...POSES.sit(t), x: 0, y: -.32, z: 7, yaw: 180, face: 'smile' };
    if (t >= LS(6) && t < PEN_HIT) p.armR = [150, 10, 20];                                                       // she throws the pencil
    if (t >= L(8) && t < L(10)) p.face = talk(t, LS(8), LE(8), 'smile', 'happy');
    if (t >= L(9) && t < L(10)) p.face = WT('crush') - .2 < t ? 'smile' : 'blink';
    if (t >= L(10) && t < L(12)) p.face = talk(t, LS(10), LE(10), 'sideeye', 'grin');
    if (t >= L(12) && t < L(13)) { p.face = talk(t, LS(12), LE(12), 'grin', 'grin'); p.armR = [130, 18, t < LILY_SNAP ? 90 : 60]; }
    if (t >= L(13) && t < L(14)) p.face = 'grin';
    if (t >= L(14)) p = { ...POSES.stand(t), x: 3.4, z: 2.6, yaw: 155, lean: 4, face: talk(t, LS(14), LE(14), 'grin', 'grin'), head: [-4, 20, 8] };
    if (t >= L(15)) p = { ...POSES.stand(t), x: 2, z: -2, yaw: 160, face: 'grin' };
    pose(K.LILY, p); }
  // ----- Mister Grant talks at the board, frozen mid-sentence, notices the mustache at the end
  pose(K.GRANT, { ...POSES.stand(T), x: -3.4, z: -9.5, yaw: 15, face: laugh ? 'shock' : (fz ? 'yell' : talk(T, 0, 99, 'smile', 'yell')), armR: [90 + 10 * Math.sin(T * 4), 30, 40], head: laugh ? [0, 20, 0] : [0, 6 * Math.sin(T * 2), 0] });
  donut.visible = true;
  // ----- the paper ball: thrown by Ben, frozen in the air, then flies on and hits Mister Grant
  { const a = clamp((T - (SNAP - .7)) / 1.5); paper.position.set(lerp(5, -3.2, a), 4 + 3.4 * Math.sin(Math.PI * a) + (a > .95 ? 1.2 : 0), lerp(6.4, -9.2, a)); paper.visible = T > SNAP - .7 && a < 1; paper.rotation.set(T * 4, T * 3, 0); }
  // ----- the pencil from Lily to my head
  { const a = clamp((t - (PEN_HIT - .4)) / .4); pencil.visible = t > PEN_HIT - .4 && t < PEN_HIT + .5; const hit = t >= PEN_HIT;
    pencil.position.set(lerp(.4, 4.6, a), hit ? 4.4 - 2.5 * clamp((t - PEN_HIT) / .4) : lerp(4.6, 5.0, a) + .5 * Math.sin(Math.PI * a), lerp(6.4, 1.6, a)); pencil.rotation.set(hit ? (t - PEN_HIT) * 14 : -.3, Math.atan2(4.2, -4.8), 0); }
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  setLook({ ...DAY_LOOK, sky: '#bfe3ff', hemi: .85, at: [0, 0, -2], shadow: [-14, 14, 18, -18] });
  scene.fog = null;
  update(t, shot);
  let c;
  if (isHand(shot)) { const p = new THREE.Vector3(); K.ME.elbowR.getWorldPosition(p); p.y -= .6; c = [p.x + .9, p.y + .5, p.z - 3.6, p.x, p.y, p.z]; }
  else c = camFrom(shot.cam, t);
  { const k = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let j = 0; j < 3; j++) c[j] = c[j + 3] + (c[j] - c[j + 3]) / k; }
  let sh = [0, 0, 0, 1];
  if (shot.opener) sh = openerShake(t);
  for (const h0 of [SNAP, LILY_SNAP, PEN_HIT]) if (t > h0 && t < h0 + .45) { const a = 1 - (t - h0) / .45; sh = [.18 * a * Math.sin(t * 61), .18 * a * Math.sin(t * 47), 0, 1]; }
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix();
  camera.rotateZ(-.6 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  stage.render();
  tint(frozen(t) ? .14 : 0);
  flash(Math.max(0, ...[SNAP, LILY_SNAP].map((h) => t > h ? .75 * Math.exp(-(t - h) * 7) : 0)));
  caps.forEach((f) => f(t)); hits.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
