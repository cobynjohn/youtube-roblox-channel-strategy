// ##################################################################################################
// #  SCENE   "The Lie Bell" Part 1                                                                  #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur;
const KID = { shirt: '#3d6fe0', hoodie: true, pants: '#2e3f66', hair: ['short', '#4a2a17'], shoes: '#f2f2f2', face: { brow: '#4a2a17' } };
const MOM = { shirt: '#2aa59a', pants: '#2aa59a', hair: ['long', '#6b3a1f'], shoes: '#ffffff', face: { brow: '#6b3a1f', blush: true } };
const NORA = { shirt: '#c45ab3', skirt: '#4a3a7a', hair: ['bob', '#d9a14a'], glasses: '#2b2b2b', shoes: '#4a3a7a', face: { brow: '#a0702a' } };
const THEO = { skin: '#b07a52', shirt: '#f2b134', pants: '#3a5a8c', hair: ['curly', '#1e1410'], shoes: '#e0453a', face: { brow: '#1e1410' } };
const GARY = { shirt: '#2d2f3e', pants: '#2d2f3e', hair: ['short', '#9a9aa4'], badge: ['star', '#ffd23f'], collar: '#ffffff', shoes: '#111', face: { brow: '#7a7a84' } };
const EXTRA = [{ shirt: '#59b84a', pants: '#3a3f55', hair: ['spiky', '#2a1a10'] }, { shirt: '#ff6f91', skirt: '#6b4aa0', hair: ['pony', '#3a2214'] }, { shirt: '#8d55ff', pants: '#2e3f66', hair: ['buns', '#111'] }, { shirt: '#f0882f', pants: '#2e3f66', hat: ['beanie', '#2f7be0', '#fff'] }];
const kid = (s, parent) => { const k = makeKid(s); parent.add(k.root); return k; };

// bell hits in this part (narration "Once." and each "Bong.")
const BONG = [3.3, 13.64, 19.69, 20.35, 21.0, 46.82, 56.04, 57.48];

// ---------------- TOWN (x = 0): a dark street that ends at the church
const TOWN = group(scene, 0, 0, 0);
makeStreet(TOWN, { length: 140 });
[[-13, 14, '#55658f'], [-13, -2, '#6d5a86'], [-13, -18, '#4f7a73'], [13, 10, '#7a5f5f'], [13, -6, '#56688f'], [13, -22, '#6f6a4f']].forEach(([x, z, c], i) => PROPS.house(TOWN, x, z, x < 0 ? 90 : -90, c, '#3a2a3a'));
[[-6.5, 18], [6.5, 4], [-6.5, -10], [6.5, -24]].forEach(([x, z]) => streetLamp(TOWN, x, z));
[[-20, 24], [20, 20], [-21, -30], [21, -34]].forEach(([x, z]) => PROPS.tree(TOWN, x, z, 1.2, '#2f5a3a'));
const CH = church(TOWN, 0, -46, 1.1);
const kidT = kid(KID, TOWN);
const folk = [kid(EXTRA[0], TOWN), kid(EXTRA[1], TOWN)];

// ---------------- CLASSROOM (x = 300)
const CLASS = group(scene, 300, 0, 0);
makeRoom(CLASS, { w: 22, d: 30, back: -14, wall: '#a7a2c9', ceiling: '#8f8bb0', lamps: 2, floor: '#b98a60' });
chalkboard(CLASS, 0, 7.2, -13.8, 10, 4, (c, w, h) => { chalk(c, 'NO LIES', w / 2, h * .3, h * .3, '#ffffff', 5); chalk(c, 'EVER', w / 2, h * .66, h * .22, '#ffd23f', 9); });
PROPS.bigDesk(CLASS, -5.5, -9); PROPS.apple(CLASS, -6.5, 2.9, -9); PROPS.globe(CLASS, -3.8, 2.9, -9);
nightWindow(CLASS, 10.85, 6.4, -4, -90, { moon: false });
PROPS.clock(CLASS, 6, 9.6, -13.8, 10, 10);
const nora = kid(NORA, CLASS);
const seats = [[-5, 1, THEO], [0, 1, EXTRA[2]], [5, 1, KID], [-5, 7, EXTRA[0]], [0, 7, EXTRA[1]], [5, 7, EXTRA[3]]];
const students = seats.map(([x, z, s]) => { PROPS.desk(CLASS, x, z - 1.7, 180); PROPS.chair(CLASS, x, z + .3, 180, '#3a6fc0'); return kid(s, CLASS); });
const theo = students[0];
const cookie = add(CLASS, tube(.42, .14, { seg: 20 }), '#c98a45', -5.6, 2.5, -1.4);
for (let i = 0; i < 5; i++) add(CLASS, ball(.09), '#7a4a20', -5 + (i % 3) * .3 - .3, 2.4, -.9 - (i % 2) * .4);

// ---------------- TOWN SQUARE (x = 600): the mayor's playground speech
const SQ = group(scene, 600, 0, 0);
add(SQ, block(120, 1, 120, { r: .02, shade: 0 }), '#3f6e3a', 0, -.5, 0).castShadow = false;
add(SQ, block(30, .4, 24, { r: .1, shade: 0 }), '#8d8a95', 0, -.1, -2).castShadow = false;
add(SQ, block(9, 1.4, 5, { r: .15 }), '#7a4e2e', 0, .7, -6);
add(SQ, block(2.2, 3.6, 1.4, { r: .12 }), '#5a3a22', 0, 3.2, -4.6);
PROPS.poster(SQ, -6.5, 6, -9, 10, (c, w, h) => { c.fillStyle = '#ffe9a8'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8301f'; c.font = '900 46px sans-serif'; c.textAlign = 'center'; ['NEW', 'PLAYGROUND', 'BY', 'SUMMER!'].forEach((s, i) => c.fillText(s, w / 2, 70 + i * 62)); c.fillStyle = '#2f7be0'; c.fillRect(30, h - 70, w - 60, 30); }, 5, 6.5);
const CH2 = church(SQ, 14, -48, 1.0);
[[-14, -16], [16, -20], [-20, 6], [22, 2]].forEach(([x, z]) => PROPS.tree(SQ, x, z, 1.3, '#4c8a46'));
const gary = kid(GARY, SQ);
const hat = group(gary.head, 0, .62, 0); add(hat, tube(.95, .12, { seg: 30 }), '#15151c', 0, .06, 0); add(hat, tube(.62, 1.1, { seg: 30 }), '#15151c', 0, .6, 0); add(hat, tube(.64, .18, { seg: 30 }), '#b8282c', 0, .25, 0);
const suitcase = group(SQ); add(suitcase, block(1.6, 1.2, .5, { r: .1 }), '#7a3a1f'); add(suitcase, block(.6, .25, .12, { r: .05 }), '#3a1a0a', 0, .7, 0);
const crowd = [kid(EXTRA[0], SQ), kid(EXTRA[3], SQ), kid(EXTRA[2], SQ)];

// ---------------- HOME (x = 900): living room with the front door
const HOME = group(scene, 900, 0, 0);
makeRoom(HOME, { w: 18, d: 32, back: -14, wall: '#4f629a', ceiling: '#3e4f80', lamps: 0, floor: '#7d5e48', skirting: '#c6cfe6' });
const door = PROPS.door(HOME, 0, -13.85);
const bolt = group(door, .4, 4.6, .4); add(bolt, block(.7, .7, .2, { r: .08 }), '#d7d2c4'); const boltKnob = add(bolt, block(.18, .5, .22, { r: .06 }), '#b58b3a', 0, 0, .16);
const knob = group(door, 1.2, 3.5, .32); add(knob, ball(.26), '#ffd667'); add(knob, block(.12, .5, .12, { r: .04 }), '#e0b84a', 0, 0, .2);
const gapMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3030').multiplyScalar(0) });
const gap = new THREE.Mesh(new THREE.PlaneGeometry(3.1, .14), gapMat); gap.position.set(0, .08, -13.55); gap.rotation.x = -Math.PI / 2 * 0; HOME.add(gap);
PROPS.clock(HOME, -5.5, 9.4, -13.8, 12, 0);
nightWindow(HOME, -8.85, 6.4, -5, 90);
const sofa = couch(HOME, 4.5, -1, -90);
const TV = tv(HOME, -6.8, -1, 90);
const lampT = group(HOME, 6.8, 0, -9); add(lampT, block(2, 2.6, 1.8, { r: .1, y0: 1.3 }), '#6a4630'); add(lampT, tube(.16, 1.5), '#d8c7a0', 0, 3.35, 0); const shade = add(lampT, tube(.8, 1.1, { top: .48 }), glowing('#ffcf7a', 1.6), 0, 4.55, 0);
const warm = new THREE.PointLight('#ffb760', 14, 20, 1.6); warm.position.set(906.8, 5, -9); scene.add(warm);
const redH = new THREE.PointLight(BLOOD, 0, 26, 1.4); redH.position.set(900, 2, -11.5); scene.add(redH);
const kidH = kid(KID, HOME), mom = kid(MOM, HOME);
const bag = group(mom.armL); add(bag, block(.9, 1.1, .4, { r: .12 }), '#9a3a5a', 0, -1.6, .2);
const blanket = group(HOME); add(blanket, block(3.2, 2.2, 3.4, { r: .6 }), '#c9b7e8');
const bowl = group(HOME); add(bowl, tube(.5, .45, { top: .65, seg: 20 }), '#f2f2f2'); add(bowl, tube(.6, .05, { seg: 20 }), '#ffe0a0', 0, .2, 0);

// ---------------- the shot list: [t0, set, camera keys (world coords, set offsets added below)]
const SETX = { TOWN: 0, CLASS: 300, SQ: 600, HOME: 900 }, SETS = { TOWN, CLASS, SQ, HOME };
const SHOTS = [
  { t0: 0, set: 'TOWN', cam: [[0, 2.6, 5.0, 12.2, 1.6, 4.6, 5], [3.2, 3.2, 9, 22, 0, 9, -20]] },          // face, then rise to reveal the church
  { t0: 3.22, set: 'TOWN', cam: [[3.22, 4, 18.5, -26, 0, 19.5, -46], [5, 3.2, 18, -28, 0, 19.5, -46]] },   // the bell
  { t0: 5.04, set: 'TOWN', cam: [[5.04, -2.5, 3.4, 20, 0, 4.6, 0], [7.08, -1, 4.2, 15, 0, 4.6, 0]] },       // street, folks
  { t0: 7.08, set: 'CLASS', cam: [[7.08, -.5, 6.2, -2.2, -3.4, 5, -9.5], [10.3, -1.2, 6, -3.4, -3.4, 5, -9.5]] },        // Miss Nora
  { t0: 10.31, set: 'CLASS', cam: [[10.31, 7.5, 5.2, -3.5, 5, 4.4, 1], [11.41, 7.2, 5.0, -2.8, 5, 4.4, 1]] }, // me, nodding
  { t0: 11.41, set: 'CLASS', cam: [[11.41, -4.4, 4.6, -5.5, -5, 4.2, 1], [13.6, -4.7, 4.5, -4.4, -5, 4.2, 1]] }, // Theo
  { t0: 14.27, set: 'CLASS', cam: [[14.27, 0, 8, -10, 0, 3.4, 4], [16.68, 0, 8.6, -11.5, 0, 3.4, 4]] },      // class laughs
  { t0: 16.68, set: 'SQ', cam: [[16.68, 0, 6, 16, 0, 5.4, -4], [19.6, 0, 6.2, 12, 0, 5.6, -4]] },            // mayor speech
  { t0: 19.69, set: 'SQ', cam: [[19.69, .4, 6.6, 1.5, 0, 6.6, -4.5]] },
  { t0: 20.35, set: 'SQ', cam: [[20.35, -.6, 6.8, .4, 0, 6.8, -4.5]] },
  { t0: 21.0, set: 'SQ', cam: [[21.0, 0, 6.9, -.6, 0, 6.9, -4.5]] },
  { t0: 21.66, set: 'SQ', cam: [[21.66, -2, 6, 10, 3, 4, -3], [22.59, -1, 6, 9, 8, 4, -2]] },             // he runs away
  { t0: 22.59, set: 'HOME', cam: [[22.59, 3, 6.2, 2, 0, 4.6, -10.5], [24.5, 2.4, 6, -.5, 0, 4.6, -10.5]] },  // mom leaving
  { t0: 24.58, set: 'HOME', cam: [[24.58, -5.2, 5.8, -4.6, 0, 4.6, -9.2], [29.1, -4.4, 5.8, -3.6, 0, 4.6, -10.5]] },
  { t0: 29.11, set: 'HOME', cam: [[29.11, .6, 5.3, -12.4, 1.4, 4.8, -8.6], [30.47, .7, 5.2, -12, 1.4, 4.8, -8.6]] }, // silence. true.
  { t0: 30.47, set: 'HOME', cam: [[30.47, 3.6, 5, -11.4, .4, 4.6, -13.6]] },                                 // the lock
  { t0: 31.59, set: 'HOME', cam: [[31.59, -2.4, 4.6, 1.2, 4.2, 3.4, -1], [34.7, -1.4, 4.4, .2, 4.2, 3.4, -1]] }, // cereal and cartoons
  { t0: 34.76, set: 'HOME', cam: [[34.76, -5.5, 9.4, -9.6, -5.5, 9.4, -13.8], [36.0, -5.5, 9.4, -10.4, -5.5, 9.4, -13.8]] }, // clock 12
  { t0: 36.0, set: 'HOME', cam: [[36.0, 1, 5.6, -2, 0, 4.2, -13], [37.1, .8, 5.4, -3.5, 0, 4.2, -13]] },      // knocks
  { t0: 37.16, set: 'HOME', cam: [[37.16, 0, 4.4, -1, 4.2, 3.6, -1], [38.4, .6, 4.3, -1, 4.2, 3.6, -1]] },   // under the blanket
  { t0: 38.43, set: 'HOME', cam: [[38.43, .4, 4.4, -2.5, 0, 3.6, -13.6], [40.5, .4, 4.3, -6, 0, 3.4, -13.6]] }, // mom's voice: the door from the couch
  { t0: 40.49, set: 'HOME', cam: [[40.49, -2.6, 5.2, -12.6, 2.4, 4.2, -4], [42.27, -2.4, 5.2, -12.6, .8, 4.4, -9]] }, // I walk to the door
  { t0: 42.27, set: 'HOME', cam: [[42.27, 5.6, 6, -6, 0, 4.4, -12], [44.7, 4.6, 5.8, -7.4, 0, 4.4, -12]] },  // hand on the lock
  { t0: 44.76, set: 'TOWN', cam: [[44.76, 0, 9, 30, 0, 14, -46], [47.4, 0, 12, 4, 0, 18, -46]] },             // far away, the bell
  { t0: 47.47, set: 'HOME', cam: [[47.47, 2.6, 5.6, -12.4, 0, 4.6, -6], [48.7, 2.4, 5.6, -12.4, 0, 4.4, -4]] }, // backing away
  { t0: 48.77, set: 'HOME', cam: [[48.77, 0, 3.4, -6, 0, 2.6, -13.6], [50.5, 0, 3.0, -8, 0, 2.4, -13.6]] },    // laugh, red under the door
  { t0: 50.55, set: 'HOME', cam: [[50.55, 1.1, 3.7, -11.4, 1.2, 3.5, -13.5], [54.7, 1.15, 3.6, -11.9, 1.2, 3.5, -13.5]] }, // the knob
  { t0: 54.76, set: 'HOME', cam: [[54.76, 0, 5, -5, 0, 4.4, -13.6], [56.0, 0, 5, -6, 0, 4.4, -13.6]] },
  { t0: 56.04, set: 'TOWN', cam: [[56.04, 3, 18.4, -27, 0, 19.5, -46]] },
  { t0: 56.68, set: 'HOME', cam: [[56.68, 1.4, 5.3, -9.4, 2.8, 4.8, -5]] },                                    // my face
  { t0: 57.48, set: 'TOWN', cam: [[57.48, -3, 18.8, -28, 0, 19.5, -46]] },
  { t0: 58.15, set: 'HOME', cam: [[58.15, -.6, 4.6, -2, 0, 4, -13.6], [60.5, -.4, 4.4, -8.5, 0, 4, -13.6]] },     // slow push on the door
  { t0: 60.51, set: 'TOWN', cam: [[60.51, 3.6, 17.6, -30, 0, 18.4, -46], [64, 2.4, 18.6, -27, 0, 18.4, -46]] }, // the bell, silent
];
const caps = wordCaptions(WORDS, { special: { bong: { text: 'BONG', color: BLOOD, size: 200, tilt: -5, y: 1380 }, silence: { text: 'silence', color: '#b8c0d8', size: 120 }, true: { text: 'TRUE', color: '#7dff9a', size: 150 } } });
const endB = endBadge('FOLLOW FOR PART 2', VO + .2);

// ---------------- what everyone does
function update(t, shot) {
  const sw = bongSwing(BONG, t), fl = bongFlash(BONG, t);
  for (const C of [CH, CH2]) { C.bell.rotation.z = sw * D; C.red.intensity = 260 * fl; }
  // town: me in the street, frightened when the bell rings
  pose(kidT, { ...POSES.stand(t), x: 1.6, z: 5, yaw: t < 3 ? 0 : -10, head: [t > 1 ? -12 : 0, t > 1 && t < 3.2 ? -30 : 0, 0], face: t < 1.5 ? 'worry' : t < 3.3 ? 'sideeye' : 'shock' });
  folk.forEach((f, i) => { const z = -4 + i * 9 + (t - 5) * (i ? -1.4 : 1.2), ph = t * 7 + i; pose(f, { ...mix(POSES.stand(t, i), POSES.run(ph), .45), x: i ? -2.8 : 3.4, z, yaw: i ? 180 : 0, face: 'worry' }); });
  // class
  const nGest = Math.sin(t * 3);
  pose(nora, { ...POSES.stand(t), x: -3.4, z: -9.5, yaw: 15, armR: [70 + 10 * nGest, 30, 40], face: 'happy', head: [0, 6 * nGest, 0] });
  students.forEach((k, i) => { const [x, z] = seats[i]; const laugh = t > 14.27 && t < 16.7 && i !== 0; const bob = laugh ? Math.abs(Math.sin(t * 11 + i)) * .25 : 0;
    pose(k, { ...POSES.sit(t, i), x, y: -.32 + bob, z, yaw: 180, face: laugh ? 'happy' : i === 2 && t > 10.3 && t < 11.4 ? 'smile' : 'smile', head: [i === 2 && t > 10.4 && t < 11.4 ? 10 * Math.sin((t - 10.4) * 6) : laugh ? -14 : 0, laugh ? 20 * Math.sin(t * 2 + i) : 0, 0] }); });
  { const hit = t > 13.64, a = t - 13.64; pose(theo, { ...POSES.sit(t), x: -5, y: -.32 + (hit && a < .5 ? .9 * Math.sin(Math.PI * a / .5) : 0), z: 1, yaw: 180,
      armR: hit ? [130, 30, 100] : [60 + 12 * Math.sin(t * 5), 10, 70], armL: hit ? [130, 30, 100] : [42, 2, 34], face: hit ? (t > 14.27 ? 'awkward' : 'shock') : 'grin', head: [0, hit ? 0 : 8 * Math.sin(t * 2), 0] }); }
  cookie.visible = t < 13.64;
  // square: mayor at the podium
  { const run = t > 21.66, a = t - 21.66, scare = t > 19.69 ? (t > 21 ? 3 : t > 20.35 ? 2 : 1) : 0;
    const gx = run ? 0 + 9 * Math.max(0, a - .1) : 0, gz = run ? -4.5 + 6 * clamp(a * 2) : -4.5;
    const p = run ? { ...POSES.run(t * 15), yaw: 70, face: 'scared' } : scare ? { ...POSES.stand(t), armL: [30 + 20 * scare, 30, 60], armR: [30 + 20 * scare, 30, 60], lean: -4 * scare, face: ['smile', 'awkward', 'shock', 'scared'][scare] } : { ...POSES.point(t), face: 'grin' };
    pose(gary, { ...p, x: gx, y: run && a > .3 ? 0 : 1.4, z: gz }); suitcase.position.set(gx + .8, run ? 1.7 : -9, gz + .4); suitcase.visible = run;
    crowd.forEach((k, i) => pose(k, { ...POSES.stand(t, i), x: [-9, -6, 7][i], z: 3 + (i % 2), yaw: 180, face: scare ? 'shock' : 'smile', head: [0, 0, 0] })); }
  // home
  const night = t > 34.76;
  warm.intensity = night ? 0 : 14; shade.material = glowing('#ffcf7a', night ? .25 : 1.6);
  const tvOn = t > 31.4 && t < 34.76; TV.l.intensity = tvOn ? 18 + 8 * Math.sin(t * 9) * Math.sin(t * 3.3) : 0; TV.scr.color.set(tvOn ? '#7fc4ff' : '#0c0f18').multiplyScalar(tvOn ? 1.4 + .3 * Math.sin(t * 7) : 1);
  const voiceGlow = t > 38.43 && t < 42.3 ? .35 : 0, laughGlow = t > 48.77 ? .7 + .3 * Math.sin(t * 5) : 0;
  redH.intensity = night ? (8 + 60 * fl + 30 * laughGlow + 18 * voiceGlow) : 60 * fl;
  gapMat.color.set(t > 38.43 ? '#ffb070' : '#000').multiplyScalar(t > 48.77 ? 0 : t > 38.43 ? 1.6 : 0); if (t > 48.77) gapMat.color.set(BLOOD).multiplyScalar(1.4 + .8 * laughGlow);
  // knocks + doorknob
  const KN = [36.25, 36.55, 36.85, 38.1], kn = KN.reduce((s, k) => s + Math.max(0, wobble(t - k, 30, 9)), 0);
  door.position.z = -13.85 + .05 * kn; door.rotation.z = .5 * kn * D;
  knob.rotation.z = t < 51.6 ? 0 : t < 52.4 ? -40 * smooth(51.6, 52.3, t) * D : t < 53.0 ? (-40 + 40 * smooth(52.4, 52.6, t)) * D : t < 53.8 ? 40 * smooth(53.0, 53.3, t) * D : 40 * (1 - smooth(53.9, 54.3, t)) * D;
  const rattle = t > 53.9 && t < 54.6 ? .04 * Math.sin(t * 80) : 0; door.position.x = rattle;
  boltKnob.rotation.z = t > 30.9 ? 90 * D * smooth(30.9, 31.2, t) : 0;
  // mom: at the door, kisses my head, leaves (door swings open)
  { const a = t - 22.59, leave = smooth(27.4, 28.4, t), kiss = smooth(25.2, 25.7, t) * (1 - smooth(26.3, 26.8, t));
    mom.root.visible = t < 28.6;
    pose(mom, { ...POSES.stand(t), x: lerp(-1.6, 0, leave), z: lerp(-9.6, -13.2, leave), yaw: lerp(20, 180, smooth(27.0, 27.4, t)), lean: 22 * kiss, armR: t > 27.6 ? [120, 20, 10] : [10, 6, 8], face: kiss > .5 ? 'blink' : 'smile', head: [kiss * 10, 0, 0] });
    door.rotation.y = -70 * D * smooth(27.6, 28.0, t) * (1 - smooth(28.5, 28.9, t)); }
  // me at home: by the door, then locking it, then on the couch, then at the door again
  let kp;
  if (t < 30.47) kp = { ...POSES.stand(t), x: 1.4, z: -8.6, yaw: 200, face: t > 29.1 ? 'focus' : 'smile', head: [t > 25.2 && t < 26.8 ? 8 : -6, 0, 0] };
  else if (t < 31.59) kp = { ...POSES.stand(t), x: .4, z: -11.2, yaw: 180, armR: [110, 8, 20], face: 'focus' };
  else if (t < 38.43) kp = { ...POSES.sit(t), x: 4.5, y: -.1, z: -1, yaw: -90, armR: t < 34.76 ? [60, 8, 80] : [42, 2, 34], face: t < 33.6 ? 'smile' : t < 34.76 ? 'blink' : t < 36.2 ? 'blink' : 'scared', head: [t > 33.6 && t < 34.76 ? 18 : 0, t > 36.2 ? 60 : 0, 0] };
  else if (t < 40.49) kp = { ...POSES.sit(t), x: 4.5, y: -.1, z: -1, yaw: -90, face: 'scared', head: [0, 60, 0] };
  else if (t < 42.27) { const k = smooth(40.49, 42.1, t); kp = { ...mix(POSES.stand(t), POSES.run(t * 5), .3), x: lerp(4.5, .6, k), z: lerp(-1, -11, k), yaw: lerp(-90, 180, smooth(40.5, 41.0, t)), face: 'worry' }; }
  else if (t < 47.47) { const k = smooth(42.4, 44.4, t); kp = { ...POSES.stand(t), x: .6, z: -11, yaw: 180, armR: [20 + 85 * k, 8, 30 - 20 * k], face: t > 46.82 ? 'shock' : 'worry' }; }
  else { const k = smooth(47.47, 48.7, t); kp = { ...POSES.stand(t), x: lerp(.6, 2.8, k), z: lerp(-11, -5, k), yaw: 180, armL: [60, 20, 60], armR: [60, 20, 60], face: 'scared', lean: -8 }; }
  pose(kidH, kp);
  blanket.visible = t > 34.76 && t < 38.43; blanket.position.set(4.6, 2.2, -1);
  bowl.visible = t > 31.59 && t < 34.76; bowl.position.set(4.3, 3.3, -.2);
  // town folk only in the opening
  return { shake: .05 * bongShake(BONG, t) + .03 * kn, fl };
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  for (const k in SETS) SETS[k].visible = k === shot.set;
  const ox = SETX[shot.set];
  if (shot.set === 'TOWN') setLook({ sky: '#0e1530', sun: .55, hemi: .45, ground: '#1d2748', at: [0, 0, -10], shadow: [-30, 30, 30, -60] });
  if (shot.set === 'CLASS') setLook({ sky: '#30385c', sun: .9, hemi: .9, sunColor: '#fff2dc', ground: '#6d6a8a', at: [300, 0, -3] });
  if (shot.set === 'SQ') setLook({ sky: '#e08a5a', sun: 1.1, hemi: .8, sunColor: '#ffc89a', ground: '#7a5a50', at: [600, 0, -4], shadow: [-22, 22, 22, -26] });
  if (shot.set === 'HOME') setLook({ sky: '#141d38', sun: t > 34.76 ? .25 : .55, hemi: t > 34.76 ? .32 : .62, ground: '#2a3560', at: [900, 0, -6] });
  const u = update(t, shot);
  const c = camFrom(shot.cam, t), sh = u.shake;
  camera.position.set(c[0] + ox + sh * .6 * Math.sin(t * 50), c[1] + sh * Math.sin(t * 43), c[2]);
  camera.lookAt(c[3] + ox, c[4] + sh * .5, c[5]); camera.rotateZ((-.8 * Math.sin(t * 1.1) + 8 * sh) * D); camera.updateMatrixWorld();
  stage.render();
  caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
