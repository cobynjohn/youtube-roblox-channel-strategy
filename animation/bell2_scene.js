// ##################################################################################################
// #  SCENE   "The Lie Bell" Part 2 (finale)                                                         #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur;
const KID = { shirt: '#3d6fe0', hoodie: true, pants: '#2e3f66', hair: ['short', '#4a2a17'], shoes: '#f2f2f2', face: { brow: '#4a2a17' } };
const MOM = { skin: '#f3c49c', shirt: '#2aa59a', pants: '#2aa59a', hair: ['long', '#6b3a1f'], shoes: '#ffffff', face: { brow: '#6b3a1f', blush: true } };
const FAKE = { ...MOM, skin: '#f2c39b', shirt: '#2aa59b', pants: '#2aa59b' };          // the thing: same look, its own materials so it can go pale
const SHERIFF = { skin: '#f4c6a1', shirt: '#c9a86a', pants: '#4a4030', hair: ['short', '#3a2a1a'], badge: ['star', '#ffd23f'], shoes: '#2a1a10', face: { brow: '#3a2a1a' } };
const EXTRA = [{ shirt: '#59b84a', pants: '#3a3f55', hair: ['spiky', '#2a1a10'] }, { shirt: '#ff6f91', skirt: '#6b4aa0', hair: ['pony', '#3a2214'] }, { shirt: '#8d55ff', pants: '#2e3f66', hair: ['buns', '#111'] }, { shirt: '#f0882f', pants: '#2e3f66', hat: ['beanie', '#2f7be0', '#fff'] }, { shirt: '#9a9aa4', pants: '#444', hair: ['short', '#ddd'] }];
const kid = (s, parent) => { const k = makeKid(s); parent.add(k.root); return k; };
const BONG = [4.81, 28.21, 44.71];

// ---------------- TOWN (x = 0): our street, our house, the church
const TOWN = group(scene, 0, 0, 0);
makeStreet(TOWN, { length: 140 });
[[-13, -2, '#55658f'], [-13, 14, '#6d5a86'], [-13, -18, '#4f7a73'], [13, 10, '#7a5f5f'], [13, -6, '#56688f'], [13, -22, '#6f6a4f']].forEach(([x, z, c]) => PROPS.house(TOWN, x, z, x < 0 ? 90 : -90, c, '#3a2a3a'));
[[-6.5, 18], [6.5, 4], [-6.5, -10], [6.5, -24]].forEach(([x, z]) => streetLamp(TOWN, x, z));
[[-9.5, 3.2], [-9.6, -7.4]].forEach(([x, z]) => PROPS.bush(TOWN, x, z, 1.3, '#2f6a3a'));
const bushR = group(TOWN, -9.4, 0, 3.2);
const CH = church(TOWN, 0, -46, 1.1);
// red eyes in our attic (front of our house is at x = -13 + 4, facing +x)
const eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(BLOOD).multiplyScalar(0) });
for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), eyeMat); e.position.set(-13 + 4.25, 11.4, -2 + s * .3); TOWN.add(e); }
add(TOWN, block(.2, 1.6, 1.6, { r: .05 }), '#0c0f1c', -13 + 4.12, 11.4, -2);
const sheriff = kid(SHERIFF, TOWN);
const sh = group(sheriff.head, 0, .55, 0); add(sh, tube(1.25, .1, { seg: 30 }), '#6b4a2a', 0, .1, 0); add(sh, tube(.66, .7, { top: .55, seg: 30 }), '#6b4a2a', 0, .5, 0);
const car = group(TOWN); add(car, block(3.6, 1.6, 7, { r: .4 }), '#f2f2f2', 0, 1.3, 0); add(car, block(3.2, 1.4, 3.6, { r: .4 }), '#1d2230', 0, 2.7, -.4);
for (const a of [-1, 1]) for (const b of [-1, 1]) add(car, tube(.7, .5, { seg: 18 }), '#151515', a * 1.75, .7, b * 2.3, 0, 0, 90);
const lbR = add(car, block(.9, .35, .6, { r: .1 }), glowing('#ff2a2a', 2.2), -.5, 3.6, -.4), lbB = add(car, block(.9, .35, .6, { r: .1 }), glowing('#2a5aff', 2.2), .5, 3.6, -.4);
const sirenL = new THREE.PointLight('#ff2a2a', 0, 24, 1.5); sirenL.position.set(0, 4.4, 0); car.add(sirenL);
const momT = kid(MOM, TOWN), kidT = kid(KID, TOWN);
const nb = [kid(EXTRA[0], TOWN), kid(EXTRA[1], TOWN), kid(EXTRA[4], TOWN), kid(EXTRA[3], TOWN)];
const momCar = group(TOWN); add(momCar, block(3.6, 1.6, 7, { r: .45 }), '#9a3a5a', 0, 1.3, 0); add(momCar, block(3.2, 1.4, 3.6, { r: .45 }), '#1d2230', 0, 2.7, -.4);
for (const a of [-1, 1]) for (const b of [-1, 1]) add(momCar, tube(.7, .5, { seg: 18 }), '#151515', a * 1.75, .7, b * 2.3, 0, 0, 90);
for (const a of [-1, 1]) add(momCar, ball(.3), glowing('#fff4c0', 2.5), a * 1.2, 1.5, 3.5);
const headL = new THREE.SpotLight('#fff1c4', 0, 50, 34 * D, .5, 1.2); headL.position.set(0, 1.6, 3.4); momCar.add(headL); headL.target.position.set(0, 0, 14); momCar.add(headL.target);

// ---------------- HOME (x = 900): living room with the front door
const HOME = group(scene, 900, 0, 0);
makeRoom(HOME, { w: 18, d: 32, back: -14, wall: '#4f629a', ceiling: '#3e4f80', lamps: 0, floor: '#7d5e48', skirting: '#c6cfe6' });
const door = PROPS.door(HOME, 0, -13.85);
const bolt = group(door, .4, 4.6, .4); add(bolt, block(.7, .7, .2, { r: .08 }), '#d7d2c4'); add(bolt, block(.18, .5, .22, { r: .06 }), '#b58b3a', 0, 0, .16);
const knob = group(door, 1.2, 3.5, .32); add(knob, ball(.26), '#ffd667'); add(knob, block(.12, .5, .12, { r: .04 }), '#e0b84a', 0, 0, .2);
const winN = nightWindow(HOME, -8.85, 6.4, -5, 90), winD = PROPS.window(HOME, -8.8, 6.4, -5, 90);
PROPS.clock(HOME, -5.5, 9.4, -13.8, 7, 0);
couch(HOME, 4.5, -1, -90); tv(HOME, -6.8, -1, 90);
const chair = PROPS.chair(HOME, 0, -9, 180, '#7a4e2e');
const sun = new THREE.PointLight('#ffd9a0', 0, 30, 1.2); sun.position.set(893, 7, -5); scene.add(sun);
const redH = new THREE.PointLight(BLOOD, 0, 26, 1.4); redH.position.set(900, 2, -11.5); scene.add(redH);
const momH = kid(MOM, HOME), kidH = kid(KID, HOME);
const phone = add(momH.elbowR, block(.3, .6, .1, { r: .05 }), '#222', 0, -.9, .5);

// ---------------- BEDROOM (x = 1200): my bed, the closet
const BED = group(scene, 1200, 0, 0);
makeRoom(BED, { w: 18, d: 30, back: -12, wall: '#3f4f86', ceiling: '#33406e', lamps: 0, floor: '#6d5240', skirting: '#b7c0dc' });
const closet = PROPS.door(BED, 4.5, -11.85);
const cGapMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0) });
const cGap = new THREE.Mesh(new THREE.PlaneGeometry(3.1, .14), cGapMat); cGap.position.set(4.5, .08, -11.55); BED.add(cGap);
const bed = group(BED, -3.5, 0, -6); add(bed, block(5.2, 1.4, 9, { r: .2 }), '#6a4630', 0, .7, 0); add(bed, block(4.8, .8, 8.6, { r: .3 }), '#eef0f8', 0, 1.8, 0);
add(bed, block(5.4, 4, .5, { r: .2 }), '#6a4630', 0, 2, -4.5); add(bed, block(3.2, .7, 1.5, { r: .3 }), '#ffffff', 0, 2.45, -3.4);
add(bed, block(4.9, .5, 5.4, { r: .25 }), '#5a7ad0', 0, 2.35, 1.3);
nightWindow(BED, -8.85, 6.4, 1, 90);
PROPS.clock(BED, -2, 9.2, -11.8, 6, 59);
PROPS.shelf(BED, 0, -11.2, 0, 4);
const nightL = new THREE.PointLight('#8fb0ff', 6, 22, 1.5); nightL.position.set(1195, 7, 1); scene.add(nightL);
const redB = new THREE.PointLight(BLOOD, 0, 24, 1.4); redB.position.set(1204.5, 1.5, -10); scene.add(redB);
const kidB = kid(KID, BED), fake = kid(FAKE, BED);
const fakeSkin = plastic(FAKE.skin), fakeShirt = plastic(FAKE.shirt);

// ---------------- shots
const SETX = { TOWN: 0, HOME: 900, BED: 1200 }, SETS = { TOWN, HOME, BED };
const SHOTS = [
  { t0: 0, set: 'BED', cam: [[0, 5.8, 3.4, 2.4, 6.4, 2.8, -4], [2.36, 5.6, 3.3, 1.2, 6.4, 2.8, -4]] },                   // me against the wall, scared
  { t0: 2.36, set: 'HOME', cam: [[2.36, 0, 4.6, -3, 0, 4, -13.6], [4.81, 0, 4.4, -6.5, 0, 4, -13.6]] },               // the front door, red
  { t0: 4.81, set: 'TOWN', cam: [[4.81, 4, 18.5, -26, 0, 19.5, -46], [5.76, 3.4, 18.3, -27, 0, 19.5, -46]] },          // the bell
  { t0: 5.76, set: 'BED', cam: [[5.76, 2, 6.5, 8, 6.4, 3.4, -4], [8.44, 3.6, 5, 4, 6.4, 3, -4]] },                     // sitting against the wall all night
  { t0: 8.44, set: 'HOME', cam: [[8.44, .4, 4.6, -6.5, 0, 4.4, -13.6]] },                                              // forty one
  { t0: 9.26, set: 'BED', cam: [[9.26, 6.4, 3.4, -.2, 6.4, 3, -4]] },                                                   // forty two (my face)
  { t0: 10.1, set: 'HOME', cam: [[10.1, -.4, 3.6, -9, 0, 3.6, -13.6]] },                                               // forty three
  { t0: 10.98, set: 'BED', cam: [[10.98, -2, 9.2, -8.4, -2, 9.2, -11.8], [12.74, -2, 9.2, -9.2, -2, 9.2, -11.8]] },  // 6:59
  { t0: 12.74, set: 'TOWN', cam: [[12.74, 6, 4, 14, -2, 2.4, 6], [14.11, 5, 4.4, 10, -5, 2.4, 2]] },                       // mom's car pulls in
  { t0: 14.11, set: 'HOME', cam: [[14.11, 2.4, 4.6, -6, 0, 3.6, -13.4], [16.04, 2, 5, -4, 0, 4.2, -13]] },            // footsteps, keys, door opens
  { t0: 16.04, set: 'HOME', cam: [[16.04, 3.4, 5.6, -3, 0, 4.8, -10.5], [18.1, 2.8, 5.6, -4.5, 0, 4.8, -10.5]] },     // mom: sorry I'm late
  { t0: 18.11, set: 'HOME', cam: [[18.11, 1.2, 5.3, -11.8, 1.8, 4.8, -6], [19.87, 1.3, 5.2, -11.4, 1.8, 4.8, -6]] },  // silence. really her
  { t0: 19.87, set: 'HOME', cam: [[19.87, -6, 6, -4, 0, 4.2, -9], [22.1, -5.4, 6, -3, 0, 4.2, -9]] },                  // the hug
  { t0: 22.17, set: 'HOME', cam: [[22.17, 3, 5.6, -2.5, -.5, 4.8, -9.5], [25.2, 2.4, 5.6, -4, -.5, 4.8, -9.5]] },     // told her, she calls the sheriff
  { t0: 25.26, set: 'TOWN', cam: [[25.26, 4, 5.4, 6, -5.5, 4.6, -3], [28.2, 2.6, 5.4, 3.5, -5.5, 4.6, -3]] },         // the sheriff on our lawn
  { t0: 28.21, set: 'TOWN', cam: [[28.21, -4, 18.6, -28, 0, 19.5, -46]] },                                             // BONG
  { t0: 28.85, set: 'TOWN', cam: [[28.85, -8.2, 5.6, -9.4, -5.5, 6.0, -3], [29.97, -8.0, 5.6, -9.8, -5.5, 6.0, -3]] }, // he goes pale
  { t0: 29.97, set: 'TOWN', cam: [[29.97, -3, 5.4, 2, 6, 4.4, 10], [32.36, -3, 5.4, 0, 6, 4.4, -6]] },                    // neighbors staring
  { t0: 32.36, set: 'TOWN', cam: [[32.36, -4, 5, 9, -9.4, 2, 3.2], [33.45, -5, 4.4, 7, -9.4, 2, 3.2]] },             // the bushes
  { t0: 33.45, set: 'TOWN', cam: [[33.45, -1, 3, 1, -8.8, 11, -2], [34.74, -2.2, 3.4, .2, -8.8, 11.2, -2]] },         // the attic window
  { t0: 34.74, set: 'TOWN', cam: [[34.74, 3.4, 4, 14, 0, 2.5, 0], [36.69, 3.2, 4.4, 16, 0, 2.5, -20]] },              // drives away fast
  { t0: 36.69, set: 'HOME', cam: [[36.69, -2.5, 6, 2, -8.5, 5.4, -5], [38.5, -2.5, 6, 0, -8.5, 5.4, -5]] },           // mom locks the window
  { t0: 38.57, set: 'HOME', cam: [[38.57, 3.4, 4.6, -5, 0, 3, -12.5], [40.5, 2.8, 4.6, -6.5, 0, 3, -12.5]] },         // chair under the handle
  { t0: 40.56, set: 'BED', cam: [[40.56, 4.5, 7, 6, -3.5, 3, -6], [44.7, 3.2, 6.4, 3, -3.5, 3.2, -6]] },               // mom in my room
  { t0: 44.71, set: 'TOWN', cam: [[44.71, 3, 18.4, -27, 0, 19.5, -46]] },                                              // BONG
  { t0: 45.35, set: 'BED', cam: [[45.35, -3.2, 5.6, 2.2, -3.6, 4.8, -6]] },                                            // I sit up
  { t0: 47.25, set: 'BED', cam: [[47.25, -1.4, 5.6, -2.4, -1.6, 5.2, -6.6], [48.2, -1.5, 5.5, -3.2, -1.6, 5.2, -6.6]] }, // she doesn't answer
  { t0: 48.22, set: 'BED', cam: [[48.22, -2.6, 4.6, -2.2, -2.6, 2.6, -5.6], [50.1, -2.6, 4.2, -3.2, -2.6, 2.6, -5.6]] }, // her hand, colder
  { t0: 50.14, set: 'BED', cam: [[50.14, 1.2, 5.4, -1, 4.5, 4.2, -11.8], [53.2, 2.2, 5, -4.5, 4.5, 4, -11.8]] },       // knocks on the closet
  { t0: 53.24, set: 'BED', cam: [[53.24, 4.5, 3.4, -5, 4.5, 2.4, -11.8], [57.8, 4.5, 3, -8, 4.5, 2.2, -11.8]] },        // voice from inside the closet
  { t0: 57.86, set: 'TOWN', cam: [[57.86, 3.6, 17.6, -30, 0, 18.4, -46], [59, 3, 18, -29, 0, 18.4, -46]] },            // the bell, silent
  { t0: 58.99, set: 'BED', cam: [[58.99, -1.2, 5.6, -1.6, -1.8, 5.3, -6.6], [62, -1.5, 5.5, -3.4, -1.8, 5.3, -6.6]] },  // who's holding my hand
];
const caps = wordCaptions(WORDS, { special: { bong: { text: 'BONG', color: BLOOD, size: 200, tilt: -5, y: 1380 }, silence: { text: 'silence', color: '#b8c0d8', size: 120 } } });
const endB = endBadge('THE END', VO + .3);

function update(t) {
  const sw = bongSwing(BONG, t), fl = bongFlash(BONG, t);
  CH.bell.rotation.z = sw * D; CH.red.intensity = 260 * fl;
  // TOWN: mom's car arrives at dawn; sheriff visit at morning; neighbors; car drives away
  { const k = smooth(12.74, 14.0, t); momCar.position.set(lerp(2, -5.5, smooth(13.4, 14.0, t)), 0, lerp(30, 2, k)); momCar.rotation.y = lerp(180, 120, smooth(13.4, 14.0, t)) * D; headL.intensity = t < 15 ? 260 : 0; }
  const leave = smooth(34.74, 36.6, t);
  car.position.set(lerp(-3, 2.5, smooth(34.74, 35.3, t)), 0, lerp(6, -60, easeIn(clamp((t - 34.9) / 1.8)))); car.rotation.y = (180 - 20 * smooth(34.74, 35.2, t) * (1 - smooth(35.2, 35.6, t))) * D;
  const siren = Math.sin(t * 14) > 0; lbR.material = glowing('#ff2a2a', siren ? 2.6 : .4); lbB.material = glowing('#2a5aff', siren ? .4 : 2.6); sirenL.color.set(siren ? '#ff2a2a' : '#2a5aff'); sirenL.intensity = t > 25 ? 40 : 0;
  { const look = t < 32.36 ? 0 : t < 33.45 ? 1 : t < 34.74 ? 2 : 3, a = t - 34.74;
    const sp = look === 3 ? { ...POSES.run(t * 15), x: lerp(-5.5, -3.2, clamp(a / .5)), z: lerp(-3, 4.5, clamp(a / .5)), yaw: 40, face: 'scared' }
      : { ...POSES.stand(t), x: -5.5, z: -3, yaw: t > 28.85 && t < 29.97 ? -158 : look === 1 ? 20 : -70, face: t > 28.21 ? (look ? 'worry' : 'shock') : 'smile', head: [look === 2 ? -40 : 0, look === 2 ? -80 : 0, 0], armR: t < 28.21 ? [40, 20, 40] : [10, 6, 8] };
    plastic(SHERIFF.skin).color.set(SHERIFF.skin).lerp(new THREE.Color('#c9d2dc'), smooth(28.9, 29.6, t));
    pose(sheriff, sp); sheriff.root.visible = t > 25 && a < .55; }
  pose(momT, { ...POSES.stand(t, 1), x: -7.6, z: -4.4, yaw: 90, face: t > 28.21 ? 'worry' : 'focus' });
  pose(kidT, { ...POSES.stand(t, 2), x: -7.2, z: -1.6, yaw: 100, face: t > 28.21 ? 'scared' : 'worry' });
  nb.forEach((k, i) => pose(k, { ...POSES.stand(t, i), x: 6.2, z: [10, 5, -1, -5][i], yaw: -90 + (t > 30.4 + i * .3 ? 0 : 60), face: 'focus' }));
  for (const k of [momT, kidT, ...nb]) k.root.visible = t > 25 && t < 37;
  momCar.visible = t > 12.5 && t < 25; car.visible = t > 25;
  eyeMat.color.set(BLOOD).multiplyScalar(t > 33.9 && t < 34.74 ? 2.5 * smooth(33.9, 34.2, t) : 0);
  bushR.rotation.z = t > 32.5 && t < 33.4 ? 4 * Math.sin(t * 30) * D : 0;
  // HOME
  const morning = t > 12.74 && t < 40.5; winN.visible = !morning; winD.visible = morning; sun.intensity = morning ? 40 : 0;
  redH.intensity = t < 12 ? 30 + 30 * Math.sin(t * 3) : 0;
  const KN = [8.5, 9.3, 10.15], kn = KN.reduce((s, k) => s + Math.max(0, wobble(t - k, 30, 9)), 0);
  door.position.z = -13.85 + .05 * kn; door.rotation.z = .5 * kn * D;
  knob.rotation.z = t > 14.9 && t < 15.5 ? -40 * smooth(14.9, 15.2, t) * D : 0;
  door.rotation.y = t > 15.3 && t < 17 ? -75 * D * smooth(15.3, 15.7, t) * (1 - smooth(16.6, 17, t)) : 0;
  { let mp;
    if (t < 15.4) mp = { x: 0, z: -18 };
    else if (t < 19.87) mp = { ...mix(POSES.stand(t), POSES.run(t * 6), .3 * (1 - smooth(16.6, 17, t))), x: 0, z: lerp(-14, -10.5, smooth(15.4, 16.8, t)), yaw: 0, face: 'smile', armL: [10, 8, 30] };
    else if (t < 22.17) { const a = t - 19.87; mp = { ...POSES.stand(t), x: 0, z: -10.5, yaw: 0, armL: [80, 30, 60], armR: [80, 30, 60], side: 8 * wobble(a - .3, 6, 2), face: 'happy' }; }
    else if (t < 36.69) mp = { ...POSES.stand(t), x: -.5, z: -10, yaw: 20, armR: t > 24.27 ? [150, 10, 140] : [10, 6, 8], face: 'worry', head: [0, t > 24.27 ? -15 : 0, 0] };
    else if (t < 38.57) { const k = smooth(36.69, 37.6, t); mp = { ...mix(POSES.stand(t), POSES.run(t * 6), .3 * (1 - k)), x: lerp(-.5, -6.6, k), z: lerp(-10, -5, k), yaw: -90, armL: [140, 10, 30], armR: [140, 10, 30], face: 'focus' }; }
    else { const k = smooth(38.6, 39.8, t); mp = { ...POSES.stand(t), x: lerp(-2, -.2, k), z: lerp(-6.5, -9.2, k), yaw: 180, lean: 20 * k, armL: [70, 10, 20], armR: [70, 10, 20], face: 'focus' }; }
    pose(momH, mp); momH.root.visible = t > 15.3; phone.visible = t > 24.27 && t < 26; }
  chair.position.set(lerp(-2, 0, smooth(38.6, 39.8, t)), 0, lerp(-6, -12.2, smooth(38.6, 39.8, t))); chair.rotation.x = -14 * D * smooth(39.4, 39.8, t);
  { let kp;
    if (t < 19.87) kp = { ...POSES.stand(t), x: 4.2, z: -7.5, yaw: 220, face: t > 18.11 ? 'happy' : t > 16 ? 'shock' : 'worry' };
    else if (t < 22.17) { const k = smooth(19.9, 20.5, t), a = t - 19.87; kp = { ...mix(POSES.run(t * 12), POSES.stand(t), k), x: lerp(4.2, .1, k), z: lerp(-7.5, -8.6, k), yaw: 180, armL: [80, 30, 60], armR: [80, 30, 60], side: -8 * wobble(a - .3, 6, 2), face: 'happy' }; }
    else kp = { ...POSES.stand(t), x: 1.6, z: -8, yaw: 220, armL: [40 + 30 * Math.sin(t * 6), 20, 50], armR: [40 - 30 * Math.sin(t * 6), 20, 50], face: 'worry' };
    pose(kidH, kp); kidH.root.visible = t > 14 && t < 26; }
  // BED: against the wall (night 1), then in bed with "mom"
  if (t < 40.56) pose(kidB, { air: true, x: 6.4, y: -1.8, z: -4, yaw: -20, legL: [110, 6, 150], legR: [110, 6, 150], armL: [80, -10, 90], armR: [80, -10, 90], lean: 10, head: [10 + (t > 9.26 && t < 10.1 ? -20 : 0), 0, 0], face: t > 9.26 && t < 10.98 ? 'scared' : 'worry' });
  else { const up = smooth(45.35, 45.8, t); pose(kidB, { air: true, x: -3.0, y: .45, z: -5.4, yaw: 0, legL: [88, 2, 0], legR: [88, 2, 0], armL: [20, 10, 20], armR: [30, -10, 30], lean: lerp(-40, 0, up), head: [0, t > 45.8 ? 50 : 0, 0], face: t < 44.71 ? 'blink' : t < 47.25 ? 'shock' : t < 58.99 ? 'scared' : 'scared' }); }
  { const turn = smooth(59.6, 61.2, t), pale = smooth(47.25, 50.5, t);
    fakeSkin.color.set(FAKE.skin).lerp(new THREE.Color('#9aa7b8'), pale);
    pose(fake, { ...POSES.sit(t), x: -1.6, y: .1, z: -6.6, yaw: 0, armL: [60, 0, 20], armR: [40, 10, 20], head: [0, lerp(-55, 0, turn), 0], face: t < 44.71 ? 'blink' : turn > .5 ? 'grin' : 'smile' });
    fake.root.visible = t > 40.56; }
  const CK = [51.2, 51.5, 51.8], ck = CK.reduce((s, k) => s + Math.max(0, wobble(t - k, 30, 9)), 0);
  closet.position.z = -11.85 + .05 * ck; closet.rotation.z = .5 * ck * D;
  cGapMat.color.set('#ffb070').multiplyScalar(t > 53.24 ? 1.3 + .3 * Math.sin(t * 4) : 0);
  redB.intensity = t > 58.99 ? 60 * smooth(58.99, 60, t) : t > 47.25 ? 14 : 0;
  nightL.intensity = t > 58.99 ? 3 : 6;
  return { shake: .05 * bongShake(BONG, t) + .03 * (kn + ck) };
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  for (const k in SETS) SETS[k].visible = k === shot.set;
  const ox = SETX[shot.set];
  if (shot.set === 'TOWN') { if (t > 12.5 && t < 40) setLook({ sky: t < 15 ? '#d98a6a' : '#9ec8ee', sun: t < 15 ? .8 : 1.5, hemi: t < 15 ? .6 : 1.0, sunColor: t < 15 ? '#ffb08a' : '#fff2dc', ground: '#6a6a5a', at: [-4, 0, 0], shadow: [-30, 30, 30, -30] }); else setLook({ sky: '#0e1530', sun: .55, hemi: .45, ground: '#1d2748', at: [0, 0, -10], shadow: [-30, 30, 30, -60] }); }
  if (shot.set === 'HOME') setLook({ sky: '#141d38', sun: t > 12.74 && t < 40.5 ? .9 : .3, hemi: t > 12.74 && t < 40.5 ? .9 : .35, ground: '#2a3560', at: [900, 0, -6] });
  if (shot.set === 'BED') setLook({ sky: '#141d38', sun: .25, hemi: t > 58.99 ? .22 : .34, ground: '#2a3560', at: [1200, 0, -4] });
  const u = update(t);
  const c = camFrom(shot.cam, t), s = u.shake;
  camera.position.set(c[0] + ox + s * .6 * Math.sin(t * 50), c[1] + s * Math.sin(t * 43), c[2]);
  camera.lookAt(c[3] + ox, c[4] + s * .5, c[5]); camera.rotateZ((-.8 * Math.sin(t * 1.1) + 8 * s) * D); camera.updateMatrixWorld();
  stage.render();
  caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
