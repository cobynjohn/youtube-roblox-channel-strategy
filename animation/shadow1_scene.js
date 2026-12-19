// ##################################################################################################
// #  SCENE   "Where Shadows Go" Part 1                                                              #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur;

// ---------------- TOWN (x = 0): our street; the woods at the end of the road
const TOWN = group(scene, 0, 0, 0);
makeStreet(TOWN, { length: 140 });
[[-13, -2, '#55658f'], [-13, 14, '#6d5a86'], [-13, -18, '#4f7a73'], [13, 10, '#7a5f5f'], [13, -6, '#56688f'], [13, -22, '#6f6a4f']].forEach(([x, z, c]) => PROPS.house(TOWN, x, z, x < 0 ? 90 : -90, c, '#3a2a3a'));
const lamps = [[-6.5, 18], [6.5, 4], [-6.5, -10], [6.5, -24]].map(([x, z]) => streetLamp(TOWN, x, z));
forest(TOWN, 46, -30, 30, -70, -40, 5, [0, -55, 5]);
PROPS.poster(TOWN, 5.6, 3.2, -36, -20, (c, w, h) => { c.fillStyle = '#f2e6c8'; c.fillRect(0, 0, w, h); c.fillStyle = '#b3201a'; c.font = '900 58px sans-serif'; c.textAlign = 'center'; ['DO', 'NOT', 'FOLLOW'].forEach((s, i) => c.fillText(s, w / 2, 90 + i * 72)); }, 3, 3.6);
add(TOWN, tube(.12, 3.2), '#5a3a22', 5.6, 1.6, -36.3);
mailbox(TOWN, -7.6, 3.5, 90);
const porch = group(TOWN, -8.2, 0, 14); add(porch, block(1.8, .3, 1.8, { r: .1 }), '#7a4e2e', 0, 1.5, 0); add(porch, block(1.8, 2, .3, { r: .1 }), '#7a4e2e', 0, 2.6, -.8);
const kidT = kid(KID, TOWN), momT = kid(MOM, TOWN), rose = kid(ROSE, TOWN), dog = makeDog(TOWN);
noShadow(kidT);
const kidWin = kid(KID, TOWN);                       // me looking out of my upstairs window (front of our house faces +x at x = -9)
const myShade = makeShade(KID, TOWN), roseShade = makeShade(ROSE, TOWN);
const crowdShades = [KID, MOM, ROSE, GARY, { ...KID, hair: ['spiky', '#000'] }, { ...MOM, hair: ['pony', '#000'] }, { ...KID, hair: ['curly', '#000'] }].map((b) => makeShade(b, TOWN));
const moonL = new THREE.PointLight('#9fb6ff', 0, 60, 1.2); moonL.position.set(0, 20, 10); TOWN.add(moonL);

// ---------------- BEDROOM (x = 1200)
const BED = group(scene, 1200, 0, 0);
makeRoom(BED, { w: 18, d: 30, back: -12, wall: '#5a6aa0', ceiling: '#46558a', lamps: 0, floor: '#6d5240', skirting: '#b7c0dc' });
const closet = PROPS.door(BED, 4.5, -11.85);
const bed = group(BED, -3.5, 0, -6); add(bed, block(5.2, 1.4, 9, { r: .2 }), '#6a4630', 0, .7, 0); add(bed, block(4.8, .8, 8.6, { r: .3 }), '#eef0f8', 0, 1.8, 0);
add(bed, block(5.4, 4, .5, { r: .2 }), '#6a4630', 0, 2, -4.5); add(bed, block(3.2, .7, 1.5, { r: .3 }), '#ffffff', 0, 2.45, -3.4); const quilt = add(bed, block(4.9, .5, 5.4, { r: .25 }), '#5a7ad0', 0, 2.35, 1.3);
const winDay = PROPS.window(BED, -8.85, 6.4, 1, 90), winNight = nightWindow(BED, -8.85, 6.4, 1, 90);
const curtain = [-1, 1].map((s) => add(BED, block(.3, 5.6, 1.6, { r: .15 }), '#c95a5a', -8.6, 6.2, 1 + s * 2.6));
PROPS.shelf(BED, 0, -11.2, 0, 4);
const sunB = new THREE.SpotLight('#fff0c8', 0, 40, 30 * D, .6, 1); sunB.position.set(1190, 12, 1); sunB.target.position.set(1200, 0, -2); scene.add(sunB, sunB.target);
const kidB = kid(KID, BED); noShadow(kidB);

// ---------------- DOCTOR (x = 1500)
const DOC = group(scene, 1500, 0, 0);
makeRoom(DOC, { w: 18, d: 30, back: -12, wall: '#dfe8ee', ceiling: '#cfd9e0', lamps: 2, floor: '#b9c4cc', skirting: '#ffffff' });
add(DOC, block(6, 2.4, 3, { r: .2 }), '#7fb7c9', -4, 1.2, -9.5); add(DOC, block(6, .4, 3, { r: .2 }), '#ffffff', -4, 2.6, -9.5);
PROPS.poster(DOC, 5, 6.5, -11.85, 0, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; c.textAlign = 'center'; ['E', 'F P', 'T O Z', 'L P E D'].forEach((s, i) => { c.font = `900 ${90 - i * 18}px sans-serif`; c.fillText(s, w / 2, 90 + i * 80); }); }, 3, 4);
const gary = kid(GARY, DOC), kidD = kid(KID, DOC); noShadow(kidD);
const torch = group(gary.elbowR, 0, -1, .4); add(torch, tube(.18, .9), '#333', 0, 0, .3, 90); add(torch, ball(.2), glowing('#fff6d0', 1.15), 0, 0, .8);
const spot = new THREE.SpotLight('#fff6d8', 0, 40, 16 * D, .35, 1); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.position.set(1500 + 2, 5.2, -3); spot.target.position.set(1500 - 1.5, 4.8, -11.9); scene.add(spot, spot.target);

// ---------------- CAR (x = 1800): night drive home, mom in the mirror
const CAR = group(scene, 1800, 0, 0);
add(CAR, block(60, .5, 60, { shade: 0 }), '#0b0d14', 0, -.25, 0).castShadow = false;
add(CAR, block(7, 1.6, 2, { r: .3 }), '#2a2c35', 0, 4.2, 3.4); add(CAR, block(7.4, .4, 11, { r: .2 }), '#1d1f27', 0, 8.6, -1);
for (const x of [-1.8, 1.8]) { add(CAR, block(2.6, 3.2, .8, { r: .3 }), '#4a3a3a', x, 3.6, -.2); add(CAR, block(2.6, .8, 2.6, { r: .3 }), '#4a3a3a', x, 1.8, 1); }
add(CAR, block(7, 3.2, .8, { r: .3 }), '#4a3a3a', 0, 3.6, -5.4); add(CAR, block(7, .8, 2.6, { r: .3 }), '#4a3a3a', 0, 1.8, -4.2);
const mirror = group(CAR, 0, 7.4, 3.2); add(mirror, block(2.2, .7, .25, { r: .12 }), '#222'); const mirMat = new THREE.MeshBasicMaterial({ map: paint(256, 80, (c) => { c.fillStyle = '#1a1c2a'; c.fillRect(0, 0, 256, 80); c.fillStyle = '#f5c79f'; c.fillRect(60, 0, 140, 80); c.fillStyle = INK; for (const x of [100, 160]) { c.beginPath(); c.ellipse(x, 40, 9, 14, 0, 0, TAU); c.fill(); } c.strokeStyle = '#6b3a1f'; c.lineWidth = 7; for (const x of [100, 160]) { c.beginPath(); c.moveTo(x - 16, 18 + (x > 130 ? -6 : 6)); c.lineTo(x + 16, 18 + (x > 130 ? 6 : -6)); c.stroke(); } }) });
const mirFace = new THREE.Mesh(new THREE.PlaneGeometry(2, .55), mirMat); mirFace.position.set(0, 0, -.14); mirFace.rotation.y = Math.PI; mirror.add(mirFace);
const momC = kid(MOM, CAR), kidC = kid(KID, CAR);
const passL = new THREE.PointLight('#ffc070', 0, 30, 1.3); CAR.add(passL);

// ---------------- shots
const SETX = { TOWN: 0, BED: 1200, DOC: 1500, CAR: 1800 }, SETS = { TOWN, BED, DOC, CAR };
const SHOTS = [
  { t0: 0, set: 'TOWN', cam: [[0, 3.6, 5.2, 13.2, 3, 4.4, 6], [2.85, 4.6, 7, 16, 3, 3, 2]] },                          // me, my shadow on the street
  { t0: 2.85, set: 'TOWN', cam: [[2.85, 8, 3.8, 16, 3, 2.4, 4], [4.4, 7.4, 4, 17, 2, 2.4, 2]] },
  { t0: 4.4, set: 'TOWN', cam: [[4.4, 0, 5, 24, 0, 3.4, -4], [6.58, 0, 5.4, 26, 0, 3.4, -10]] },                          // shadows peel up
  { t0: 6.58, set: 'TOWN', cam: [[6.58, 0, 5, 8, 0, 3, -40], [10.5, 0, 5, -2, 0, 3, -50]] },                 // they slide to the woods
  { t0: 10.52, set: 'TOWN', cam: [[10.52, 4.4, 3.4, -31, 5.6, 3.2, -36], [12.2, 4.8, 3.3, -32.4, 5.6, 3.2, -36]] },    // DO NOT FOLLOW
  { t0: 12.2, set: 'TOWN', cam: [[12.2, 3, 6, 26, -4, 2.6, 11], [15.5, 2, 6, 24, -3, 2.6, 9]] },           // Grandma Rose's shadow leaves
  { t0: 15.5, set: 'TOWN', cam: [[15.5, 2, 6, 24, -4, 2.2, 10], [16.66, 1, 5.6, 22, -6, 2.2, 13]] },           // ...and comes back at sunrise
  { t0: 16.66, set: 'BED', cam: [[16.66, 2.6, 6.4, 3.4, -3.4, 3, -6], [19.0, 1.8, 6, 2, -3.4, 3, -6]] },               // my bed, Tuesday
  { t0: 19.02, set: 'BED', cam: [[19.02, 2.8, 5.6, -1, -4, 3.6, -5], [21.2, 2.2, 5.4, -2, -4, 3.6, -5]] },              // sun shining in
  { t0: 21.21, set: 'TOWN', cam: [[21.21, -1, 4.6, 12, -5.6, 2.4, 5], [22.24, -1.6, 4.4, 11, -5.6, 2.4, 5]] },          // mom's shadow
  { t0: 22.24, set: 'TOWN', cam: [[22.24, -.4, 3.4, 9.6, -3.4, 1.4, 6.2], [23.39, -.8, 3.4, 9, -3.4, 1.4, 6.2]] },      // the dog's shadow
  { t0: 23.39, set: 'TOWN', cam: [[23.39, -3.6, 5.4, 9, -7.6, 2.4, 3.5], [24.82, -3.8, 5.4, 8.4, -7.6, 2.4, 3.5]] },    // the mailbox's shadow
  { t0: 24.82, set: 'TOWN', cam: [[24.82, -1.6, 7, 12.4, -2.6, 2.4, 6.4], [25.58, -1.6, 7.4, 13.2, -2.6, 2.4, 6.4]] },  // and me: nothing
  { t0: 25.58, set: 'BED', cam: [[25.58, 1, 3, 3.6, -3.4, 1.2, -2.4]] },                                                // under the bed
  { t0: 26.74, set: 'BED', cam: [[26.74, 1.6, 5.4, -3, 4.5, 4, -11.8]] },                                               // the closet
  { t0: 27.61, set: 'BED', cam: [[27.61, -2, 5.8, 6, -8.6, 5.6, 1]] },                                                   // the curtains
  { t0: 28.71, set: 'TOWN', cam: [[28.71, -2.6, 16, 10.6, -2.6, 0, 6.4], [32.3, -2.6, 13, 9.6, -2.6, 0, 6.4]] },        // spin, jump, wave: from above
  { t0: 32.36, set: 'TOWN', cam: [[32.36, -.6, 13, 11, -2.6, 0, 6.4], [33.68, -.8, 12, 10.4, -2.6, 0, 6.4]] },             // just empty floor
  { t0: 33.68, set: 'DOC', cam: [[33.68, 5, 6, 4, -1, 4.4, -6], [35.36, 4, 6, 2, -1, 4.4, -6]] },                       // Doctor Gary
  { t0: 35.36, set: 'DOC', cam: [[35.36, 4.2, 5.6, -2, -1.4, 4.8, -8.6], [37.18, 3.8, 5.5, -3.4, -1.4, 4.8, -8.6]] },   // flashlight to my face
  { t0: 37.18, set: 'DOC', cam: [[37.18, -5, 6, -1, -1.5, 5, -11.8], [38.6, -4.4, 6, -2.4, -1.5, 5, -11.8]] },                // nothing on the wall
  { t0: 38.61, set: 'DOC', cam: [[38.61, -.6, 5.8, -8.4, 2, 5.2, -6.4], [41.6, -.2, 5.8, -8.8, 2, 5.2, -6.4]] },               // switches it off, don't worry
  { t0: 41.68, set: 'DOC', cam: [[41.68, -2.6, 5, -1.6, 2, 4, -6.4], [42.97, -2.2, 5, -2.2, 2, 4, -6.4]] },  // his hands shaking
  { t0: 42.97, set: 'CAR', cam: [[42.97, -1.2, 6.2, 7.4, -1, 5, -1], [45.2, -1, 6, 6.2, -.6, 5, -1.5]] },                          // the drive home
  { t0: 45.2, set: 'CAR', cam: [[45.2, 0, 7.4, -1, 0, 7.4, 3.2], [46.7, 0, 7.4, .6, 0, 7.4, 3.2]] },                    // her eyes in the mirror
  { t0: 46.7, set: 'BED', cam: [[46.7, -3, 6.4, 4, -8.6, 6.2, 1], [48.8, -5, 6.4, 2.4, -8.6, 6.2, 1]] },               // at my window that night
  { t0: 48.88, set: 'TOWN', cam: [[48.88, -8.2, 8, -4.5, 0, 0, -10], [51.5, -8.2, 8.2, -4.5, 0, 0, -24]] },                 // every shadow slides away (my view)
  { t0: 51.51, set: 'TOWN', cam: [[51.51, -8.2, 8, -4.5, 0, 1, 6]] },                                                       // except one
  { t0: 52.36, set: 'TOWN', cam: [[52.36, 6, 4.6, 16, 0, 3.4, 6], [55.8, 3, 4.4, 12, 0, 3.4, 6]] },                     // a shadow alone in the street
  { t0: 55.85, set: 'TOWN', cam: [[55.85, 2.6, 4, 10.6, 0, 3.6, 6], [57.3, 2, 4.4, 9.6, 0, 3.6, 6]] },                 // shaped like me
  { t0: 57.34, set: 'TOWN', cam: [[57.34, 1, 6.4, 8.6, 0, 6.6, 6]] },                                                    // same messy hair
  { t0: 58.4, set: 'TOWN', cam: [[58.4, 1.2, 4.6, 9, 0, 4, 6]] },                                                        // same hoodie
  { t0: 59.24, set: 'TOWN', cam: [[59.24, 4, 3, 10, 0, 5.4, 6], [61.6, 3, 3.4, 9, 0, 5.6, 6]] },                         // turns its head
  { t0: 60.26, set: 'TOWN', cam: [[60.26, 2, 2.8, 6, -9, 6.8, -4.5], [61.6, 0, 3, 5, -9, 6.8, -4.5]] },                // up at my window
  { t0: 61.67, set: 'TOWN', cam: [[61.67, -8.2, 7, -4.5, 0, 3.6, 6], [63.7, -8.2, 7, -4.5, 0, 3.4, 6]] },              // it waves (my view)
  { t0: 63.72, set: 'TOWN', cam: [[63.72, -8.2, 7, -4.5, 0, 3.4, 6], [67, -8.4, 7, -4.5, -6, 3.4, 0]] },              // walking to our house
];
const caps = wordCaptions(WORDS, { special: { nothing: { text: 'NOTHING', color: '#b8c0d8', size: 160 }, tuesday: { text: 'TUESDAY', color: BLOOD, size: 170, tilt: -4 } } });
const endB = endBadge('FOLLOW FOR PART 2', VO + .2);

const day = (t) => t > 15.5 && t < 46.7;
function update(t) {
  // street lamps and moon at night
  // ----- opening: my shadow lies behind me, then peels up and walks off
  pose(kidT, { ...POSES.stand(t), x: 3, z: 6, yaw: 0, face: t < 2.85 ? 'worry' : 'shock', head: [t < 2.6 ? 16 : 0, t > 2.85 ? 160 * smooth(2.85, 3.4, t) : 0, 0] });
  kidT.root.visible = t < 6.58 || (t > 21.2 && t < 33.7);
  { const up = smooth(2.9, 4.0, t), go = Math.max(0, t - 4.2);
    placeShade(myShade, { x: 4.4, z: t < 4.2 ? 5.7 : 5.7 - 1.5 * go, yaw: go > 0 ? 180 : 0, up: t < 2.85 ? 0 : up, p: go > 0 ? POSES.run(t * 7) : {} });
    myShade.piv.visible = t < 12.2; if (t > 6.58) placeShade(myShade, { x: 1.5, z: -20 - (t - 6.58) * 5, yaw: 180, up: 1, p: POSES.run(t * 7) }); }
  // crowd of shadows: peel up in front of houses, go down the road
  crowdShades.forEach((S, i) => { const side = i % 2 ? 1 : -1, z0 = [14, 10, -2, -6, 18, 4, -14][i], t0 = 3.4 + i * .35, up = smooth(t0, t0 + .9, t), go = Math.max(0, t - t0 - 1);
    let x = side * 8, z = z0; if (go > 0) { x = lerp(side * 8, side * 2.2, clamp(go / 1.5)); z = z0 - go * 6; }
    if (t > 46.7) { const g = Math.max(0, t - 48.9 - i * .25); x = side * lerp(8, 2.4, clamp(g / 1.2)); z = z0 - g * 7; placeShade(S, { x, z, yaw: 180, up: smooth(48.9 + i * .25, 49.4 + i * .25, t), p: POSES.run(t * 7 + i) }); }
    else placeShade(S, { x, z, yaw: go > 0 ? 180 : 90 * -side, up, p: go > 0 ? POSES.run(t * 7 + i) : {} });
    S.piv.visible = (t > 2.85 && t < 12.2) || (t > 46.7 && t < 52.4); });
  // ----- Grandma Rose on her porch; her shadow leaves, and comes back at sunrise
  pose(rose, { ...POSES.sit(t), x: -8.2, y: -.25, z: 14, yaw: 90, face: 'smile', head: [0, t > 13 ? 30 : 0, 0] });
  { const leave = smooth(13, 15.2, t), back = smooth(15.6, 16.5, t);
    if (t < 15.5) placeShade(roseShade, { x: lerp(-7, 2, leave), z: lerp(14, 4, leave), yaw: 140, up: smooth(12.4, 13, t), p: leave > 0 ? POSES.run(t * 6) : {} });
    else placeShade(roseShade, { x: lerp(2, -6.3, back), z: lerp(6, 14, back), yaw: -60, up: 1 - smooth(16.2, 16.6, t), p: back < 1 ? POSES.run(t * 6) : {} });
    roseShade.piv.visible = t > 12.2 && t < 16.66; rose.root.visible = t > 12 && t < 16.7; }
  // ----- the sunny yard: mom, dog, mailbox have shadows. I don't.
  pose(momT, { ...POSES.stand(t), x: -5.6, z: 5, yaw: 60, face: 'smile', armR: [110, 20, 20] });
  momT.root.visible = t > 21.2 && t < 22.24;
  dog.g.position.set(-3.4, 0, 6.2); dog.g.rotation.y = 60 * D; dog.tail.rotation.y = 30 * Math.sin(t * 14) * D; dog.g.visible = t > 21.2 && t < 24.82;
  if (t > 24.82) { const a = t - 28.71; let p = { ...POSES.stand(t), face: 'worry' }, yaw = 0, y = 0;
    if (t > 28.71 && t < 29.7) yaw = 360 * smooth(28.71, 29.6, t);
    if (t > 29.7 && t < 30.48) { const k = (t - 29.7) / .78; p = { ...POSES.hop(k), face: 'yell' }; y = 2.4 * Math.sin(Math.PI * k); }
    if (t > 30.48 && t < 31.67) p = { ...POSES.cheer(t), face: 'yell' };
    if (t > 31.67) p = { ...POSES.stand(t), face: 'scared', head: [30, 0, 0] };
    pose(kidT, { ...p, x: -2.6, y, z: 6.4, yaw, air: y > 0 }); }
  else if (t > 21.2) pose(kidT, { ...POSES.stand(t), x: -1.2, z: 7, yaw: -40, face: 'smile' });
  // window face
  pose(kidWin, { ...POSES.stand(t), x: -9.6, y: 2.1, z: -4.5, yaw: 90, face: t > 59.3 ? 'scared' : 'worry' }); kidWin.root.visible = t > 46.7;
  // ----- the lone shadow in the street, shaped like me
  { const turn = smooth(59.3, 60.1, t), walk = Math.max(0, t - 63.72), wave = t > 61.67 && t < 63.72;
    if (t > 51.5) { placeShade(myShade, { x: lerp(0, -6.5, clamp(walk / 3)), z: lerp(6, 0, clamp(walk / 3)), yaw: lerp(0, -60, turn) - (walk > 0 ? 40 : 0), up: 1, p: { ...(walk > 0 ? POSES.run(t * 6) : wave ? { armR: [170, 20 + 15 * Math.sin(t * 9), 10] } : POSES.stand(t)), head: [-25 * turn, 0, 0] } }); myShade.piv.visible = true; } }
  lamps.forEach((g) => { g.children.forEach((o) => { if (o.isLight) o.intensity = day(t) ? 0 : 26; }); });
  moonL.intensity = day(t) ? 0 : 30;
  // ----- bedroom
  winDay.visible = day(t); winNight.visible = !day(t); sunB.intensity = t > 19.02 && t < 46.7 ? 110 : 0;
  if (t < 19.02) pose(kidB, { air: true, x: -3.5, y: .45, z: -7.4, yaw: 0, legL: [88, 2, 0], legR: [88, 2, 0], lean: -70, face: 'blink', head: [-10, 0, 0] });
  else if (t < 25.58) pose(kidB, { air: true, x: -3.5, y: .45, z: -7.4, yaw: 0, legL: [88, 2, 0], legR: [88, 2, 0], lean: lerp(-70, 0, smooth(19.1, 19.8, t)), face: 'smile', head: [0, -40, 0] });
  else if (t < 26.74) pose(kidB, { ...POSES.crouch(), x: -.4, z: -2.4, yaw: -90, face: 'worry' });
  else if (t < 27.61) pose(kidB, { ...POSES.stand(t), x: 3.2, z: -8, yaw: 160, face: 'worry' });
  else if (t < 46.7) pose(kidB, { ...POSES.stand(t), x: -6.2, z: 1, yaw: -90, armL: [100, 30, 20], face: 'worry' });
  else pose(kidB, { ...POSES.stand(t), x: -7.2, z: 1, yaw: -90, face: 'worry', head: [0, 0, 0] });
  closet.rotation.y = t > 26.74 && t < 27.61 ? -80 * D * smooth(26.8, 27.1, t) : 0;
  curtain[0].position.z = 1 - 2.6 - (t > 27.7 && t < 28.71 ? 1.2 * smooth(27.7, 28, t) : 0); curtain[1].position.z = 1 + 2.6 + (t > 27.7 && t < 28.71 ? 1.2 * smooth(27.7, 28, t) : 0);
  // ----- doctor
  const torchOn = t > 35.36 && t < 38.9;
  pose(gary, { ...POSES.stand(t), x: 2, z: -6.4, yaw: -110, armR: torchOn ? [90, 8, 10] : t > 41.68 ? [40, 10, 60] : [10, 6, 8], armL: t > 41.68 ? [40, 10, 60] : [10, 6, 8], face: t > 38.61 ? 'awkward' : 'focus', head: [0, 0, 0] });
  if (t > 41.68) { gary.armR.rotation.z += 6 * Math.sin(t * 60) * D; gary.armL.rotation.z += 6 * Math.sin(t * 57) * D; }
  pose(kidD, { ...POSES.stand(t), x: -1.4, z: -8.6, yaw: 60, face: torchOn ? 'wince' : 'worry' });
  spot.intensity = torchOn ? 900 : 0; torch.visible = t > 34 && t < 41.6;
  // ----- car
  pose(momC, { ...POSES.sit(t), x: -1.8, y: .2, z: 1, yaw: 0, armL: [70, 0, 20], armR: [70, 0, 20], face: 'sideeye', head: [-8, 0, 0] });
  pose(kidC, { ...POSES.sit(t), x: 1.6, y: .2, z: -4.2, yaw: 0, face: 'worry' });
  const ph = ((t * .9) % 1); passL.position.set(-6, 9, lerp(30, -30, ph)); passL.intensity = 60 * Math.sin(Math.PI * ph);
  return { shake: 0 };
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  for (const k in SETS) SETS[k].visible = k === shot.set;
  const ox = SETX[shot.set];
  if (shot.set === 'TOWN') { if (day(t)) setLook({ sky: t < 16.7 ? '#f0a070' : '#9ec8ee', sun: t < 16.7 ? 1.2 : 2.2, hemi: t < 16.7 ? .7 : 1.0, sunColor: '#fff2dc', ground: '#6a6a5a', at: [-4, 0, 6], shadow: [-16, 16, 16, -16] }); else setLook({ sky: '#0e1530', sun: .45, hemi: .45, ground: '#1d2748', at: [0, 0, -10], shadow: [-30, 30, 30, -60] }); }
  if (shot.set === 'BED') setLook({ sky: '#141d38', sun: day(t) ? .7 : .25, hemi: day(t) ? .8 : .34, ground: '#2a3560', at: [1200, 0, -4] });
  if (shot.set === 'DOC') setLook({ sky: '#cfd9e0', sun: .6, hemi: .7, sunColor: '#ffffff', ground: '#9aa4ac', at: [1500, 0, -6] });
  if (shot.set === 'CAR') setLook({ sky: '#05060c', sun: .2, hemi: .55, ground: '#111522', at: [1800, 0, 0] });
  if (shot.set === 'TOWN' && day(t)) { stage.sun.position.set(-4 - 30, 14, 6 + 6); stage.sun.target.position.set(-4, 0, 6); stage.sun.target.updateMatrixWorld(); }   // low sun: long shadows
  update(t);
  const c = camFrom(shot.cam, t);
  camera.position.set(c[0] + ox, c[1], c[2]); camera.lookAt(c[3] + ox, c[4], c[5]); camera.rotateZ(-.8 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  stage.render();
  caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
