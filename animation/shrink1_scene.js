// ##################################################################################################
// #  SCENE   "I Shrink When I Lie" (new series, Dec 20 2026, three.js house style). One kid, one     #
// #  power: every lie shrinks me an inch. Twist: Mom shrinks too, and Dad GROWS when he lies, so his #
// #  "I'm not mad" puts his head through the roof. Reuses the Room Outside town + bedroom builders.  #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur, LN = SPEC.lines;
const L = (i) => LN[i].start, LS = (i) => LN[i].say, LE = (i) => LN[i].end;
const WT = (w, n = 1) => { for (const x of WORDS) if (x[0].toLowerCase().replace(/[^a-z]/g, '') === w && --n === 0) return x[1]; return 0; };
const ME = { shirt: '#ff8a1f', pants: '#2e3f66', hair: ['swoop', '#4a2a17'], shoes: '#f2f2f2', face: { brow: '#4a2a17' } };
const LEO = { shirt: '#3fb65a', hoodie: true, pants: '#2e3f66', hat: ['cap', '#e0262b'], shoes: '#fff', face: { brow: '#2a1a10' } };
const DAD = { shirt: '#f2f2f2', pants: '#3a4a6a', hair: ['short', '#4a2a17'], glasses: '#2b2b2b', collar: '#cfe6ff', shoes: '#222', face: { brow: '#4a2a17' } };
const MOM = { shirt: '#e8604a', skirt: '#2e3f66', hair: ['long', '#6b3a1f'], shoes: '#fff', face: { brow: '#6b3a1f', blush: true } };
const TEACH = { shirt: '#9b7fd1', skirt: '#3a3a4a', hair: ['bob', '#222'], glasses: '#2b2b2b', shoes: '#222', face: { brow: '#222' } };
const kid = (s, parent, sc = 1) => { const k = makeKid(s); k.root.scale.setScalar(sc); parent.add(k.root); return k; };
const talk = (t, a, b, f = 'smile') => t > a && t < b ? (Math.floor(t * 9) % 2 ? 'happy' : 'smile') : f;
function bed(parent, x, z, yaw = 0, blanket = '#e84a5f') {
  const g = group(parent, x, 0, z); g.rotation.y = yaw * D;
  add(g, block(3.2, .9, 5.6, { r: .1 }), '#a8673a', 0, .6, 0); add(g, block(3.2, 2.6, .3, { r: .1 }), '#8a4f2a', 0, 1.3, -2.8);
  add(g, block(3, .6, 5.2, { r: .2 }), '#ffffff', 0, 1.3, 0); add(g, block(2.2, .4, 1, { r: .2 }), '#ffffff', 0, 1.8, -2.1); add(g, block(3.1, .3, 3.6, { r: .14 }), blanket, 0, 1.66, .8);
  return g;
}
function bedroom(parent, wall, floor = '#c48a52') {   // 14 x 14, ceiling 9, the ceiling is its own group so it can fly off
  const g = group(parent), tex = paint(64, 64, (c) => { c.fillStyle = wall; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(255,255,255,.12)'; for (let x = 0; x < 64; x += 16) c.fillRect(x, 0, 6, 64); });
  add(g, block(14, .4, 14, { r: .02, shade: 0 }), floor, 0, -.2, 0).castShadow = false;
  add(g, block(14, 9, .4, { r: .02 }), plastic('#ffffff', { map: tex }), 0, 4.5, -7); for (const s of [-1, 1]) add(g, block(.4, 9, 14, { r: .02 }), plastic('#ffffff', { map: tex }), s * 7, 4.5, 0);
  add(g, block(5, .1, 4, { r: .05, shade: 0 }), '#4a7fe0', 0, .05, 1).castShadow = false;
  const ceil = group(g, 0, 9, 0); add(ceil, block(14.6, .5, 14.6, { r: .04 }), '#efe6d4', 0, .25, 0); add(ceil, ball(.5), glowing('#fff3d0', 1.4), 0, -.3, 0);
  return { g, ceil };
}
function buildTown(parent) {
  const T = group(parent); makeStreet(T, { length: 160 });
  const houses = [[-17, 2, '#a0c8e8'], [-17, -16, '#e8a0a0'], [-17, 20, '#b4e0a0'], [17, -2, '#f2d27a'], [17, 16, '#c8b4e8'], [17, -20, '#ead39a']].map(([x, z, c]) => PROPS.house(T, x, z, x < 0 ? 90 : -90, c, '#7a4a3a'));
  [[-24, 30], [24, 28], [-25, -30], [25, -12], [-24, 12]].forEach(([x, z]) => PROPS.tree(T, x, z, 1.3, '#3f9e3a'));
  return { T, houses };
}
const cerealTex = () => paint(256, 384, (c) => { c.fillStyle = '#ffc627'; c.fillRect(0, 0, 256, 384); c.fillStyle = '#e0262b'; c.fillRect(0, 0, 256, 120);
  chalk(c, 'CRUNCH', 128, 62, 58, '#ffffff', 2); c.fillStyle = '#c8701a'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(50 + (i % 3) * 78, 180 + Math.floor(i / 3) * 70, 26, 0, TAU); c.fill(); } });
const drawingTex = () => paint(256, 200, (c) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 256, 200); c.strokeStyle = '#3a64c8'; c.lineWidth = 6; c.beginPath();
  for (let i = 0; i < 18; i++) c.lineTo(40 + (i * 37) % 180, 30 + (i * 53) % 140); c.stroke(); c.fillStyle = '#7dd23f'; c.fillRect(150, 120, 50, 40); });

// ---------------- TOWN (x = 0)
const TOWN = group(scene, 0, 0, 0); const town = buildTown(TOWN);
const me = kid(ME, TOWN), leo = kid(LEO, TOWN), teacher = kid(TEACH, TOWN, 1.15), bigDad = kid(DAD, TOWN, 3.4);
const paper = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), new THREE.MeshStandardMaterial({ map: drawingTex(), roughness: .9, side: THREE.DoubleSide }));
group(leo.elbowR, 0, -1.1, .5).add(paper); paper.rotation.y = Math.PI;
// ---------------- MY ROOM (x = 1200)
const ROOM = group(scene, 1200, 0, 0); const room = bedroom(ROOM, '#8fb8e8');
bed(ROOM, -3.4, -3.6, 0, '#ffc627'); PROPS.desk(ROOM, 4, -5.4, 0, { paper: false });
const box = add(ROOM, block(1.6, 2.4, .6, { r: .05 }), plastic('#ffffff', { map: cerealTex() }), 1.6, 1.2, .6, 0, -18, 0);
const pack = group(ROOM, -1.2, 0, 2.2); add(pack, block(1.4, .9, 2.4, { r: .4 }), '#e0262b', 0, .45, 0); add(pack, block(1.3, .2, 1.2, { r: .1 }), '#b81d22', 0, .95, .7);
const meR = kid(ME, ROOM), mom = kid(MOM, ROOM, 1.15), dad = kid(DAD, ROOM, 1.2), meSleep = kid(ME, pack, .22);
meSleep.root.rotation.x = -90 * D;
const inHand = group(ROOM, 1.0, 2.7, 1.9), meHeld = makeKid(ME); inHand.add(meHeld.root);   // standing on Mom's palms

const SETX = { TOWN: 0, ROOM: 1200 }, SETS = { TOWN, ROOM };
const T1 = Math.max(3, L(1)), TEETH = WT('teeth'), HW = WT('homework'), AMAZ = WT('amazing'), YES = WT('yes'), COOK = WT('cooking'), SHR = WT('shrinking'), ROOF = WT('roof');
// my size: one inch per lie, then cereal-box size by Friday, then even smaller after "yes"
function mySize(t) { let s = 1; for (const [a, d] of [[TEETH, .08], [HW, .08], [AMAZ, .08]]) s -= d * smooth(a, a + .5, t); s = lerp(s, .3, smooth(L(4), L(4) + .4, t)); return s - .1 * smooth(YES, YES + .6, t); }
const dadSize = (t) => 1.2 + .6 * smooth(SHR, SHR + .8, t) + 1.2 * smooth(LS(13), LS(13) + 1.2, t);
const SHOTS = [
  { t0: 0, set: 'TOWN', opener: true, cam: [[0, -4.4, 4.4, 10.4, -10.4, 2.6, 4.4], [3, -5, 4, 9.6, -10.4, 2.6, 4.4]] },          // frantic squats on the lawn
  { t0: T1, set: 'ROOM', cam: [[T1, 2.6, 4.6, 6.6, .4, 3.2, 0], [L(2), 2, 4.4, 5.8, .4, 3, 0]] },                                // told Mom I brushed my teeth
  { t0: L(2), set: 'TOWN', cam: [[L(2), 6.8, 4.4, 11, 6.8, 3, .3], [L(3), 6.8, 4.2, 10, 6.8, 3, .3]] },                    // teacher: dog ate my homework
  { t0: L(3), set: 'TOWN', cam: [[L(3), 7.1, 4, 3.6, 7.1, 3, -7], [L(4), 7.1, 3.8, 2.6, 7.1, 3, -7]] },                 // Leo's drawing
  { t0: L(4), set: 'ROOM', cam: [[L(4), 4.4, 2.4, 5.6, 1, 1.1, .6], [L(5), 3.6, 1.8, 4.2, 1, 1, .6]] },                            // cereal box size
  { t0: L(5), set: 'ROOM', cam: [[L(5), .4, 2.2, 5, -1.2, .6, 2.2], [L(6), 0, 1.8, 4.4, -1.2, .6, 2.2]] },                          // backpack sleeping bag
  { t0: L(6), set: 'ROOM', cam: [[L(6), 3.6, 4.6, 9, .8, 4.2, 1], [L(7), 3.2, 4.8, 8.2, .8, 4.4, 1]] },                              // Mom picks me up
  { t0: L(7), set: 'ROOM', cam: [[L(7), 3, 5, 7.8, .8, 4.6, 1], [L(9), 2.6, 5, 7, .8, 4.6, 1]] },                              // are you okay, sweetie / yes
  { t0: L(9), set: 'ROOM', cam: [[L(9), 3.2, 5, 8, .8, 4.8, 1], [COOK, 3, 5, 7.6, .8, 4.6, 1], [L(10), 2.2, 1.6, 4.4, .8, .8, 1.2]] },  // me too... she shrinks
  { t0: L(10), set: 'ROOM', cam: [[L(10), 1.4, .7, 4.4, -.2, 3, -3], [L(11), 1.4, .7, 4.4, -.2, 4.4, -2]] },                               // Dad walks in, seen from the floor
  { t0: L(11), set: 'ROOM', cam: [[L(11), 2.6, 3.4, 5.6, -.4, 6, -1.4], [L(12), 2.4, 3.4, 5.2, -.4, 6.4, -1.4]] },                  // Dad grows when he lies
  { t0: L(12), set: 'ROOM', cam: [[L(12), .4, .8, 3.4, -.4, 6, -1.6], [L(13), .4, .8, 3.4, -.4, 8, -1.6]] },                       // I'm not mad about the shrinking
  { t0: L(13), set: 'ROOM', shake: true, cam: [[L(13), 1.6, 1, 5, -.4, 8, -1.6], [L(14), 1.6, 1, 5, -.4, 14, -1.6]] },             // head through the roof
  { t0: L(14), set: 'TOWN', cam: [[L(14), 4, 6, 16, -16, 12, 2], [VO + 2, 3, 6, 14, -16, 14, 2]] },                              // stuck up there, "totally fine"
];
const caps = wordCaptions(WORDS, { special: { lie: { text: 'LIE', color: BLOOD, size: 160, tilt: -4 }, shrink: { text: 'SHRINK', color: '#7fd8ff', size: 160, tilt: 3 }, inch: { text: 'INCH', color: '#7fd8ff', size: 140 },
  grows: { text: 'GROWS', color: '#7dff6a', size: 170, tilt: -4 }, roof: { text: 'ROOF!', color: '#ffffff', size: 170, tilt: 4 }, mistake: { text: 'MISTAKE', color: BLOOD, size: 140 }, fine: { text: 'FINE', color: '#7dff6a', size: 160 } } });
const endB = endBadge('FOLLOW FOR PART 2', VO + .15);

function update(t, shot) {
  const s = mySize(t);
  // ----- town: me (opener + teacher + Leo), teacher, Leo, and giant Dad stuck in our house at the end
  me.root.visible = shot.set === 'TOWN' && t < L(4); me.root.scale.setScalar(s);
  if (t < 3) pose(me, { ...OPENERS.franticSquats(t), x: -10.4, z: 4.4, yaw: 60 });
  else if (t < L(3)) pose(me, { ...POSES.stand(t), x: 5.4, z: .4, yaw: 55, face: talk(t, LS(2), HW, 'awkward'), armR: [40, 10, 30] });
  else pose(me, { ...POSES.stand(t), x: 5.8, z: -6.6, yaw: 55, face: talk(t, LS(3), AMAZ, 'awkward') });
  teacher.root.visible = t < L(3); pose(teacher, { ...POSES.stand(t), x: 8.2, z: .2, yaw: -55, face: 'sideeye', armL: [10, 30, 100], armR: [10, 30, 100] });
  pose(leo, { ...POSES.stand(t), x: 8.4, z: -7.4, yaw: -55, face: t > AMAZ ? 'happy' : 'smile', armR: [70, 10, 40] });
  bigDad.root.visible = t > L(14); { const g = 3.4 + .5 * smooth(WT('fine') - .2, WT('fine') + .8, t); bigDad.root.scale.setScalar(g);
    pose(bigDad, { ...POSES.stand(t), x: -17.4, y: 0, z: 2, yaw: 90, face: talk(t, LS(14), LE(14), 'awkward'), armR: [150, 20, 30], armL: [10, 10, 10] }); }
  // ----- my room
  meR.root.scale.setScalar(s);
  meR.root.visible = (t >= T1 && t < L(2)) || (t >= L(4) && t < L(5)) || t >= COOK;
  if (t < L(2)) pose(meR, { ...POSES.stand(t), x: 1.6, z: 1, yaw: -40, face: talk(t, LS(1), TEETH, 'awkward') });
  else if (t < L(5)) pose(meR, { ...POSES.stand(t), x: .4, z: .8, yaw: 20, face: 'shock', head: [-10, 0, 0] });
  else pose(meR, { ...POSES.stand(t), x: .2, z: 1.4, yaw: t > L(10) ? 180 : 30, face: t > L(12) ? 'scared' : t > L(10) ? 'shock' : 'worry', head: [t > L(10) ? -30 : 0, 0, 0] });
  meSleep.root.visible = t >= L(5) && t < L(6); pose(meSleep, { ...POSES.stand(t), x: 0, y: 1.0, z: 1.8, yaw: 0, face: Math.floor(t * 1.5) % 3 ? 'blink' : 'smile', air: true }); meSleep.root.rotation.x = -90 * D;
  pack.visible = t >= L(4);
  box.visible = t >= L(4) && t < L(6);
  // Mom: watches the teeth lie, then holds tiny me, then shrinks on "cooking"
  mom.root.visible = (t >= T1 && t < L(2)) || (t >= L(6) && t < L(10)) || t >= L(10);
  const ms = 1.15 - .88 * smooth(COOK, COOK + .6, t); mom.root.scale.setScalar(ms);
  if (t < L(2)) pose(mom, { ...POSES.stand(t), x: -1.2, z: -.6, yaw: 40, face: t > TEETH ? 'sideeye' : 'smile', armL: [10, 30, 100], armR: [10, 30, 100] });
  else if (t < COOK) pose(mom, { ...POSES.stand(t), x: .8, z: 0, yaw: 10, face: talk(t, LS(7), LE(7), talk(t, LS(9), LE(9), t > YES ? 'shock' : 'worry')), armL: [78, -14, 24], armR: [78, -14, 24], head: [18, 0, 0] });
  else pose(mom, { ...POSES.stand(t), x: 1.2, z: 1.2, yaw: t > L(10) ? 180 : -20, face: t > L(12) ? 'scared' : t > L(10) ? 'shock' : talk(t, LS(9), LE(9), 'awkward'), head: [t > L(10) ? -30 : 0, 0, 0] });
  inHand.visible = t >= L(6) && t < COOK; meHeld.root.scale.setScalar(s);
  pose(meHeld, { ...POSES.stand(t), x: 0, z: 0, yaw: 10, face: talk(t, LS(8), YES, t > YES ? 'awkward' : 'worry'), air: true });
  // Dad walks in, then grows each lie; his head goes through the ceiling
  dad.root.visible = t >= L(10) && t < L(14); dad.root.scale.setScalar(dadSize(t));
  { const k = smooth(L(10), L(10) + 1.6, t), walk = k < 1 ? POSES.run(t * 7) : POSES.stand(t);
    pose(dad, { ...(k < 1 ? { ...walk, lean: 2, armL: [12, 8, 20], armR: [12, 8, 20] } : POSES.stand(t)), x: -.4, z: lerp(-5.6, -1.6, k), yaw: 0, face: talk(t, LS(12), LE(12), t > L(13) ? 'awkward' : 'smile'), head: [12, 0, 0] }); }
  { const k = smooth(LS(13) + .6, LS(13) + 1.6, t); room.ceil.position.set(lerp(0, 16, k), 9 + 34 * k, 0); room.ceil.rotation.z = -38 * D * k; }
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  for (const k in SETS) SETS[k].visible = k === shot.set;
  const ox = SETX[shot.set]; scene.fog = null;
  if (shot.set === 'TOWN') setLook({ ...DAY_LOOK, at: [-6, 0, 2], shadow: [-30, 30, 30, -30] });
  else setLook({ ...DAY_LOOK, at: [ox, 0, 0], shadow: [-10, 10, 10, -10] });
  update(t, shot);
  const c = camFrom(shot.cam, t);
  { const k = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let j = 0; j < 3; j++) c[j] = c[j + 3] + (c[j] - c[j + 3]) / k; }
  let sh = [0, 0, 0, 1];
  if (shot.opener) sh = openerShake(t);
  if (shot.shake) { const a = Math.max(0, 1 - Math.abs(t - LS(13) - 1) / 1.2); sh = [.4 * a * Math.sin(t * 61), .4 * a * Math.sin(t * 47), 0, 1]; }
  camera.position.set(c[0] + ox + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3] + ox, c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix();
  camera.rotateZ(-.8 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  stage.render();
  caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
