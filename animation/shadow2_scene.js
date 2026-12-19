// ##################################################################################################
// #  SCENE   "Where Shadows Go" Part 2 (finale)                                                     #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur;
const GRAY = (b) => ({ ...b, skin: '#9aa0aa', shirt: '#7d828c', pants: '#5d626c', shoes: '#4d525c', skirt: b.skirt ? '#6d727c' : undefined, hair: b.hair ? [b.hair[0], '#55585f'] : undefined, face: { brow: '#44474e' } });
const grinTex = paint(640, 360, (g) => { g.fillStyle = '#fff'; for (const x of [216, 424]) { g.beginPath(); g.ellipse(x, 150, 30, 40, 0, 0, TAU); g.fill(); } g.beginPath(); g.moveTo(150, 230); g.quadraticCurveTo(320, 360, 490, 230); g.quadraticCurveTo(320, 300, 150, 230); g.fill(); });

// ---------------- TOWN (x = 0) at night and in the morning
const TOWN = group(scene, 0, 0, 0);
makeStreet(TOWN, { length: 140 });
[[-13, -2, '#55658f'], [-13, 14, '#6d5a86'], [-13, -18, '#4f7a73'], [13, 10, '#7a5f5f'], [13, -6, '#56688f'], [13, -22, '#6f6a4f']].forEach(([x, z, c]) => PROPS.house(TOWN, x, z, x < 0 ? 90 : -90, c, '#3a2a3a'));
const lamps = [[-6.5, 18], [6.5, 4], [-6.5, -10], [6.5, -24]].map(([x, z]) => streetLamp(TOWN, x, z));
forest(TOWN, 40, -30, 30, -70, -40, 5, [0, -55, 5]);
const porch = group(TOWN, -8.2, 0, 14); add(porch, block(1.8, .3, 1.8, { r: .1 }), '#7a4e2e', 0, 1.5, 0); add(porch, block(1.8, 2, .3, { r: .1 }), '#7a4e2e', 0, 2.6, -.8);
const shadeT = makeShade(KID, TOWN), kidT = kid(KID, TOWN), roseT = kid(ROSE, TOWN); noShadow(kidT); noShadow(roseT);
const folks = [{ shirt: '#59b84a', pants: '#3a3f55', hair: ['spiky', '#2a1a10'] }, { shirt: '#ff6f91', skirt: '#6b4aa0', hair: ['pony', '#3a2214'] }, { shirt: '#f0882f', pants: '#2e3f66', hair: ['curly', '#111'] }].map((s) => { const k = kid(s, TOWN); noShadow(k); return k; });

// ---------------- BEDROOM (x = 1200)
const BED = group(scene, 1200, 0, 0);
makeRoom(BED, { w: 18, d: 30, back: -12, wall: '#3f4f86', ceiling: '#33406e', lamps: 0, floor: '#6d5240', skirting: '#b7c0dc' });
const bed = group(BED, -3.5, 0, -6); add(bed, block(5.2, 1.4, 9, { r: .2 }), '#6a4630', 0, .7, 0); add(bed, block(4.8, .8, 8.6, { r: .3 }), '#eef0f8', 0, 1.8, 0);
add(bed, block(5.4, 4, .5, { r: .2 }), '#6a4630', 0, 2, -4.5); const lump = add(bed, block(4.6, 2.2, 6.4, { r: .9 }), '#5a7ad0', 0, 2.9, .2);
nightWindow(BED, -8.85, 6.4, 1, 90, { moon: true });
const shadeW = makeShade(KID, BED);                    // the shadow at my window
const kidB = kid(KID, BED);
const moonB = new THREE.PointLight('#8fb0ff', 10, 22, 1.4); moonB.position.set(1193, 7, 1); scene.add(moonB);

// ---------------- KITCHEN (x = 1500): pancakes, sunny, nobody has a shadow
const KIT = group(scene, 1500, 0, 0);
makeRoom(KIT, { w: 20, d: 30, back: -12, wall: '#f2d8a8', ceiling: '#eadcc0', lamps: 1, floor: '#c9a37a' });
add(KIT, block(14, 3.4, 3, { r: .15 }), '#ffffff', 0, 1.7, -10.4); add(KIT, block(14.2, .3, 3.2, { r: .1 }), '#8a6a50', 0, 3.5, -10.4);
add(KIT, block(3.2, .2, 2.4, { r: .1 }), '#333', 2, 3.7, -10.2); const pan = group(KIT, 2, 3.95, -10); add(pan, tube(.9, .2, { seg: 24 }), '#222'); add(pan, block(1.6, .12, .25, { r: .05 }), '#222', 1.4, 0, 0);
const cakes = group(KIT, -2.2, 3.7, -10); for (let i = 0; i < 5; i++) add(cakes, tube(.75, .18, { seg: 24 }), '#d99a4a', 0, .1 + i * .2, 0); add(cakes, block(.4, .15, .4, { r: .05 }), '#ffe066', 0, 1.15, 0);
const table = group(KIT, 0, 0, -2); add(table, block(6, .4, 4, { r: .1 }), '#a8673a', 0, 2.8, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) add(table, tube(.14, 2.8), '#8a4f2a', a * 2.6, 1.4, b * 1.6);
PROPS.chair(KIT, -2, 1, 180, '#c0504d'); PROPS.chair(KIT, 2, 1, 180, '#c0504d'); PROPS.window(KIT, -9.85, 6.4, -4, 90);
const momK = kid(MOM, KIT), kidK = kid(KID, KIT), dogK = makeDog(KIT); noShadow(momK); noShadow(kidK); dogK.g.traverse((o) => { if (o.isMesh) o.castShadow = false; });
const momShadeMat = plastic(INKY);

// ---------------- WOODS (x = 2100): the field, the trees, the clearing full of gray people
const WOODS = group(scene, 2100, 0, 0);
add(WOODS, block(200, 1, 200, { r: .02, shade: 0 }), '#24402a', 0, -.5, 0).castShadow = false;
forest(WOODS, 120, -50, 50, -80, -10, 11, [0, -45, 16]);
forest(WOODS, 30, -60, -14, -10, 30, 12); forest(WOODS, 30, 14, 60, -10, 30, 13);
const kidW = kid(KID, WOODS); noShadow(kidW);
const people = []; { const r = rng(21), bases = [KID, MOM, ROSE, GARY, { ...KID, hair: ['spiky', '#000'] }, { ...MOM, hair: ['pony', '#000'] }, { ...KID, hair: ['curly', '#000'] }, { ...MOM, hair: ['bob', '#000'] }];
  for (let i = 0; i < 34; i++) { const a = r() * TAU, d = 4 + r() * 10; const k = kid(GRAY(bases[i % bases.length]), WOODS); noShadow(k); people.push({ k, x: Math.cos(a) * d, z: -45 + Math.sin(a) * d * .8, yaw: (Math.atan2(-Math.cos(a), -Math.sin(a) * .8 + .9) / D), ph: r() * 6 }); } }
const roseG = kid(GRAY(ROSE), WOODS), garyG = kid(GRAY(GARY), WOODS), momG = kid(GRAY(MOM), WOODS); [roseG, garyG, momG].forEach(noShadow);
const shadeWd = makeShade(KID, WOODS);
const redW = new THREE.PointLight(BLOOD, 0, 30, 1.4); redW.position.set(2100, 5, -36); scene.add(redW);

// ---------------- shots
const SETX = { TOWN: 0, BED: 1200, KIT: 1500, WOODS: 2100 }, SETS = { TOWN, BED, KIT, WOODS };
const SHOTS = [
  { t0: 0, set: 'BED', cam: [[0, -4.6, 5.4, 5.6, -7, 4.8, 1], [2.26, -4.4, 5.2, 4.8, -7, 4.8, 1]] },                    // me at the window, scared
  { t0: 2.26, set: 'TOWN', cam: [[2.26, 9, 5, 12, 5, 2, 5], [3.45, 9.6, 5.4, 13, 5, 2, 5]] },                           // no shadow under the lamp
  { t0: 3.45, set: 'TOWN', cam: [[3.45, -8.2, 8, -4.5, 0, 1, 6], [5.87, -8.2, 8, -4.5, 0, 1.4, 5]] },                   // it's in the street (my view)
  { t0: 5.87, set: 'TOWN', cam: [[5.87, 6, 3.6, 14, -4, 4, -1], [7.25, 4, 3.6, 10, -7, 5, -3]] },                       // it walks to our house
  { t0: 7.25, set: 'BED', cam: [[7.25, -3.4, 6.2, 2.6, -8.8, 6.2, 1], [8.98, -4.4, 6.2, 2.2, -8.8, 6.2, 1]] },          // tap tap tap
  { t0: 8.98, set: 'BED', cam: [[8.98, -4.8, 6.2, 1.2, -8.8, 6.2, 1], [10.3, -5.4, 6.2, 1.1, -8.8, 6.2, 1]] },
  { t0: 10.33, set: 'BED', cam: [[10.33, -5.6, 6.4, 1, -8.8, 6.4, 1], [14.3, -6.2, 6.4, 1, -8.8, 6.4, 1]] },             // hand on the glass, pointing
  { t0: 14.36, set: 'BED', cam: [[14.36, -1.6, 5.4, 4.4, -4, 4.8, 1.8], [17.9, -2.2, 5.3, 3.4, -4, 4.8, 1.8]] },        // my face
  { t0: 17.93, set: 'BED', cam: [[17.93, 3, 7, 6, -3.5, 2.6, -6], [21.5, 2, 6.6, 3, -3.5, 2.6, -6]] },                  // under the blanket
  { t0: 21.51, set: 'KIT', cam: [[21.51, 4, 6, 6, 0, 4.4, -8], [23.9, 3, 6, 4, 1, 4.6, -8]] },                          // pancakes
  { t0: 23.93, set: 'KIT', cam: [[23.93, 1.2, 5.4, -2.8, 1.2, 5.4, -7.6], [26.3, 1.2, 5.3, -3.6, 1.2, 5.4, -7.6]] },    // her smile, too wide
  { t0: 26.33, set: 'KIT', cam: [[26.33, -2, 11, 1, 1, 0, -6], [27.79, -1.6, 10, 0, 1, 0, -6.4]] },                     // the floor
  { t0: 27.79, set: 'KIT', cam: [[27.79, -4, 4, 2, 1, 1.4, -6.8]] },                                                     // no shadow
  { t0: 29.2, set: 'KIT', cam: [[29.2, -7.4, 4, 5, -3, 1.4, -1]] },                                                        // the dog
  { t0: 30.27, set: 'TOWN', cam: [[30.27, -2, 4.6, 20, -8.2, 2.6, 14], [31.7, -2.6, 4.2, 19, -8.2, 2.6, 14]] },        // Grandma Rose
  { t0: 31.71, set: 'TOWN', cam: [[31.71, 0, 8, 24, 0, 2, 4], [33.3, 0, 8.4, 22, 0, 2, 2]] },                           // everyone on the street
  { t0: 33.36, set: 'WOODS', cam: [[33.36, 6, 4, 26, 0, 3, 14], [35.8, 4, 4.4, 14, 0, 3, -2]] },                        // run across the field
  { t0: 35.89, set: 'WOODS', cam: [[35.89, 2, 4.6, 0, 0, 3.4, -14], [37.8, 1, 4.6, -16, 0, 3.4, -30]] },                // into the woods
  { t0: 37.85, set: 'WOODS', cam: [[37.85, 0, 5, -24, 0, 4, -45], [39.3, 0, 5.4, -27, 0, 4, -45]] },                    // a clearing
  { t0: 39.35, set: 'WOODS', cam: [[39.35, 0, 9, -26, 0, 3, -48], [41, 0, 10, -24, 0, 3, -48]] },                       // hundreds of people
  { t0: 41.03, set: 'WOODS', cam: [[41.03, 3, 5.4, -30, 0, 4.4, -40], [41.9, 2.6, 5.4, -31, 0, 4.4, -40]] },
  { t0: 41.9, set: 'WOODS', cam: [[41.9, -2.6, 5, -33, -3.6, 4.4, -38]] },                                               // Grandma Rose
  { t0: 42.95, set: 'WOODS', cam: [[42.95, 2.6, 5.4, -34, 3.6, 5, -39]] },                                               // Doctor Gary
  { t0: 43.82, set: 'WOODS', cam: [[43.82, 0, 5.4, -32.6, 0, 5, -37], [44.6, 0, 5.4, -33.4, 0, 5, -37]] },              // and my mom
  { t0: 44.68, set: 'WOODS', cam: [[44.68, 6, 7, -26, 0, 3.6, -46], [47.4, 4, 7, -24, 0, 3.6, -46]] },                  // thin and gray
  { t0: 47.47, set: 'WOODS', cam: [[47.47, 5.4, 5.4, -34, .3, 4.8, -34.6], [50.5, 4.8, 5.4, -34.4, .3, 4.8, -34.6]] },     // mom grabs me
  { t0: 50.55, set: 'WOODS', cam: [[50.55, 2.6, 5.2, -35.2, .3, 4.8, -33.6], [52, 2.4, 5.2, -35, .3, 4.8, -33.6]] },        // I understand
  { t0: 52.07, set: 'TOWN', cam: [[52.07, 0, 4, 20, 0, 3, -20], [54.1, 0, 4.4, 18, 0, 3, -20]] },                        // shadows walking home
  { t0: 54.1, set: 'KIT', cam: [[54.1, 4, 6, 4, 1, 4.6, -8], [56, 3, 6, 2.6, 1, 4.6, -8]] },                             // ...and pretending
  { t0: 56.07, set: 'WOODS', cam: [[56.07, .3, 5, -31, .3, 4.4, -22], [58.3, .2, 5, -31.4, .3, 4.6, -25]] },             // my shadow steps out of the trees
  { t0: 58.33, set: 'WOODS', cam: [[58.33, .3, 5.6, -30, .3, 5.6, -25], [62, .3, 5.8, -28.2, .3, 5.8, -25]] },            // "it's my turn now"
];
const caps = wordCaptions(WORDS, { special: { tap: { text: 'TAP', color: '#ffffff', size: 190, tilt: -5, y: 1380 } } });
const endB = endBadge('THE END', VO + .3);

const day = (t) => (t > 21.51 && t < 33.36) || (t > 54.1 && t < 56.07);
function update(t) {
  lamps.forEach((g) => g.children.forEach((o) => { if (o.isLight) o.intensity = day(t) ? 0 : 26; }));
  // ----- TOWN
  pose(kidT, { ...POSES.stand(t), x: 5.4, z: 4.6, yaw: 20, face: 'worry', head: [30, 0, 0] }); kidT.root.visible = t > 2.26 && t < 3.45;
  { const walk = smooth(5.9, 7.2, t);
    placeShade(shadeT, { x: lerp(0, -7.2, walk), z: lerp(6, -3.5, walk), yaw: t < 5.87 ? -60 : -100, up: 1, p: t > 5.87 && t < 7.25 ? POSES.run(t * 6) : { ...POSES.stand(t), head: [-25, 0, 0] } }); shadeT.piv.visible = t > 3.45 && t < 7.25; }
  pose(roseT, { ...POSES.sit(t), x: -8.2, y: -.25, z: 14, yaw: 90, face: 'grin' }); roseT.root.visible = t > 30 && t < 31.71;
  folks.forEach((k, i) => { const z = [10, 2, -6][i] + (t - 31.7) * (i % 2 ? -1.4 : 1.4); pose(k, { ...mix(POSES.stand(t, i), POSES.run(t * 6 + i), .4), x: [-5, 5, -4.4][i], z, yaw: i % 2 ? 180 : 0, face: 'grin' }); k.root.visible = t > 31.7 && t < 33.4; });
  // shadows walking home at the reveal (reuse my shade + folks as black)
  if (t > 52.07 && t < 54.1) { placeShade(shadeT, { x: -2, z: -18 + (t - 52.07) * 5, yaw: 0, up: 1, p: POSES.run(t * 6) }); shadeT.piv.visible = true; }
  // ----- BEDROOM
  if (t < 7.25 || (t > 14.36 && t < 17.93)) pose(kidB, { ...POSES.stand(t), x: t < 7.25 ? -6.8 : -4, z: t < 7.25 ? 1 : 1.8, yaw: t < 7.25 ? 40 : 30, face: 'scared', head: [0, t < 7.25 ? -45 : 0, 0] });
  kidB.root.visible = t < 7.25 || (t > 14.36 && t < 17.93);
  if (t > 14.36 && t < 17.93) kidB.trunk.position.x = .05 * Math.sin(t * 40);
  { const taps = [7.25, 7.83, 8.41], tp = taps.reduce((s, k) => s + Math.max(0, wobble(t - k, 30, 8)), 0), point = t > 12.4 && t < 14.36;
    placeShade(shadeW, { x: -8.74, z: 1, yaw: 90, up: 1, p: { ...POSES.stand(t), armR: point ? [90, 60 + 30 * Math.sin(t * 8), 0] : [95 + 8 * tp, 0, 20 + 30 * tp], armL: [10, 6, 8] } });
    shadeW.piv.position.y = 1.4; shadeW.piv.visible = t > 7.0 && t < 17.93; }
  lump.visible = t > 17.93; lump.scale.set(1 + .02 * Math.sin(t * 30), 1, 1);
  moonB.intensity = 10;
  // ----- KITCHEN
  { const wide = smooth(24.6, 25.4, t);
    pose(momK, { ...POSES.stand(t), x: 1.2, z: -7.6, yaw: t > 23.93 ? 0 : 180, armR: t < 23.93 ? [70, 10, 40] : [10, 6, 8], face: t > 24.6 ? 'grin' : 'smile', head: [0, 10 * Math.sin(t * 3), 6 * Math.sin(t * 3)] });
    momK.head.scale.set(1 + .45 * wide, 1, 1);
    // the pretender flickers black for a moment at the reveal
    const fl = t > 55 && ((t > 55.0 && t < 55.12) || (t > 55.4 && t < 55.5)); momK.root.traverse((o) => { if (o.isMesh && o !== momK.faceMat) { if (fl) { o.userData.m ??= o.material; o.material = momShadeMat; } else if (o.userData.m) o.material = o.userData.m; } }); }
  pose(kidK, { ...POSES.stand(t), x: -1.6, z: -3.4, yaw: 160, face: t > 26.33 ? 'shock' : 'worry', head: [t > 26.33 && t < 29.2 ? 30 : 0, 0, 0] }); kidK.root.visible = t < 27.79;
  dogK.g.position.set(-3, 0, -1); dogK.g.rotation.y = 40 * D; dogK.tail.rotation.y = 30 * Math.sin(t * 14) * D;
  pan.rotation.z = t < 23.93 ? 4 * Math.sin(t * 6) * D : 0;
  // ----- WOODS
  { let kp; if (t < 37.85) { const k = clamp((t - 33.36) / 4.5); kp = { ...POSES.run(t * 15), x: lerp(0, 0, k), z: lerp(22, -26, k), yaw: 180, face: 'focus' }; }
    else if (t < 47.47) kp = { ...POSES.stand(t), x: 0, z: -29.5, yaw: 180, face: 'shock' };
    else if (t < 56.07) kp = { ...POSES.stand(t), x: .3, z: -33.6, yaw: 180, armL: [70, 20, 50], armR: [70, 20, 50], face: t > 50.55 ? 'shock' : 'scared' };
    else kp = { ...POSES.stand(t), x: .3, z: -33.6, yaw: lerp(180, 0, smooth(56.2, 56.9, t)), face: 'scared' };
    pose(kidW, kp); }
  people.forEach((p, i) => pose(p.k, { ...POSES.stand(t, p.ph), x: p.x, z: p.z, yaw: 20 * Math.sin(p.ph), face: 'worry', lean: 3 * Math.sin(t * .8 + p.ph), head: [10, 0, 0] }));
  pose(roseG, { ...POSES.stand(t), x: -3.6, z: -38, yaw: 25, face: 'worry' });
  pose(garyG, { ...POSES.stand(t), x: 3.6, z: -39, yaw: -20, face: 'worry' });
  { const grab = t > 47.47 ? smooth(47.5, 48.2, t) : 0; pose(momG, { ...POSES.stand(t), x: lerp(0, .3, grab), z: lerp(-37, -35.4, grab), yaw: 0, armL: [lerp(10, 80, grab), 30, 60], armR: [lerp(10, 80, grab), 30, 60], face: t > 47.47 ? 'yell' : 'worry' }); }
  { const out = smooth(56.2, 57.6, t); placeShade(shadeWd, { x: .3, z: lerp(-18, -25, out), yaw: 180, up: 1, p: out < 1 && t > 56.2 ? POSES.run(t * 5) : POSES.stand(t) });
    shadeWd.piv.visible = t > 56.07; shadeWd.k.faceMat.map = grinTex; shadeWd.k.faceMat.opacity = t > 56.07 ? smooth(57.6, 58.3, t) : 0; }
  redW.intensity = t > 58.33 ? 90 * smooth(58.33, 59.2, t) : 0;
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  for (const k in SETS) SETS[k].visible = k === shot.set;
  const ox = SETX[shot.set];
  if (shot.set === 'TOWN') { if (day(t)) setLook({ sky: '#9ec8ee', sun: 2.0, hemi: 1.0, sunColor: '#fff2dc', ground: '#6a6a5a', at: [-2, 0, 8], shadow: [-24, 24, 24, -24] }); else setLook({ sky: '#0e1530', sun: .45, hemi: .45, ground: '#1d2748', at: [0, 0, -10], shadow: [-30, 30, 30, -60] }); }
  if (shot.set === 'BED') setLook({ sky: '#141d38', sun: .25, hemi: .34, ground: '#2a3560', at: [1200, 0, -4] });
  if (shot.set === 'KIT') setLook({ sky: '#f2d8a8', sun: 1.6, hemi: .9, sunColor: '#fff2dc', ground: '#a08060', at: [1500, 0, -5] });
  if (shot.set === 'WOODS') setLook({ sky: t > 58.33 ? '#1a0a10' : '#1c2433', sun: .5, hemi: .55, sunColor: '#c8d0e0', ground: '#1d2a22', at: [2100, 0, -36], shadow: [-30, 30, 30, -30] });
  scene.fog = shot.set === 'WOODS' ? (scene.fog || new THREE.Fog('#1c2433', 14, 70)) : null;
  update(t);
  const c = camFrom(shot.cam, t), s = t > 14.36 && t < 17.93 ? .03 : 0;
  camera.position.set(c[0] + ox + s * Math.sin(t * 50), c[1] + s * Math.sin(t * 43), c[2]); camera.lookAt(c[3] + ox, c[4], c[5]); camera.rotateZ(-.8 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  stage.render();
  caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
