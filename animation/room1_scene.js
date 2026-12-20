// ##################################################################################################
// #  SCENE   "Room Outside" (new series, Dec 20 2026): in this town, whatever you do in your room,   #
// #  you have to do outside. Clues: clouds on strings, the sun clicks off at nine, the sky shakes.  #
// #  Twist: the town is a toy on a giant girl's bedroom floor. Hook for Part 2: her clouds hang on  #
// #  strings too. Opens with the frantic squats opener (person's 3-second rule).                    #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur, LN = SPEC.lines;
const L = (i) => LN[i].start, LS = (i) => LN[i].say, LE = (i) => LN[i].end;
const WT = (w, n = 1) => { for (const x of WORDS) if (x[0].toLowerCase().replace(/[^a-z]/g, '') === w && --n === 0) return x[1]; return 0; };
const ME = { shirt: '#5aa0e8', stripe: '#ffffff', pants: '#5aa0e8', hair: ['swoop', '#4a2a17'], shoes: '#f2f2f2', face: { brow: '#4a2a17' } };   // pajamas
const LEO = { shirt: '#3fb65a', hoodie: true, pants: '#2e3f66', hat: ['cap', '#e0262b'], shoes: '#fff', face: { brow: '#2a1a10' } };
const MIA = { shirt: '#ff8fd0', skirt: '#7a4ac1', hair: ['buns', '#4a2a17'], shoes: '#fff', face: { brow: '#4a2a17', blush: true, freckles: true } };
const DAD = { shirt: '#f2f2f2', pants: '#3a4a6a', hair: ['short', '#4a2a17'], glasses: '#2b2b2b', collar: '#cfe6ff', shoes: '#222', face: { brow: '#4a2a17' } };
const MOM = { shirt: '#e8604a', skirt: '#2e3f66', hair: ['long', '#6b3a1f'], shoes: '#fff', face: { brow: '#6b3a1f', blush: true } };
const GIRL = { shirt: '#9b5fe0', pants: '#2e3f66', hair: ['pony', '#e8a03a'], shoes: '#fff', face: { brow: '#b0702a', blush: true, freckles: true } };   // the giant
const kid = (s, parent, sc = 1) => { const k = makeKid(s); k.root.scale.setScalar(sc); parent.add(k.root); return k; };
const talk = (t, a, b, f = 'smile') => t > a && t < b ? (Math.floor(t * 9) % 2 ? 'happy' : 'smile') : f;
const hold = (K, make) => { const g = group(K.elbowR, 0, -1, .4); make(g); return g; };
function bed(parent, x, z, yaw = 0, blanket = '#e84a5f', made = true) {   // 3 wide, 5.4 long, head end at -z
  const g = group(parent, x, 0, z); g.rotation.y = yaw * D;
  add(g, block(3.2, .9, 5.6, { r: .1 }), '#a8673a', 0, .6, 0); add(g, block(3.2, 2.6, .3, { r: .1 }), '#8a4f2a', 0, 1.3, -2.8);
  add(g, block(3, .6, 5.2, { r: .2 }), '#ffffff', 0, 1.3, 0); add(g, block(2.2, .4, 1, { r: .2 }), '#ffffff', 0, 1.8, -2.1);
  const b = add(g, block(3.1, .3, 3.6, { r: .14 }), blanket, 0, 1.66, .8); if (!made) { b.rotation.z = 8 * D; b.position.x = .6; }
  return g;
}
function car(parent, color = '#2f7be0') { const g = group(parent); add(g, block(3.4, 1.4, 6.4, { r: .4 }), color, 0, 1.2, 0); add(g, block(3, 1.3, 3.4, { r: .4 }), color, 0, 2.5, -.4);
  add(g, block(3.05, .9, 3.2, { r: .3 }), '#a9dcf7', 0, 2.6, -.4); for (const x of [-1.6, 1.6]) for (const z of [-2, 2]) add(g, tube(.6, .5), '#222', x, .6, z, 0, 0, 90); return g; }
function mailbox(parent, x, z) { const g = group(parent, x, 0, z); add(g, tube(.12, 3), '#8a5a35', 0, 1.5, 0); add(g, block(.9, .9, 1.6, { r: .4 }), '#3a64c8', 0, 3.3, 0); add(g, block(.08, .7, .2), '#e0262b', .5, 3.6, .4); return g; }
function bucket(parent, x, y, z) { const g = group(parent, x, y, z); add(g, tube(.55, 1, { top: .7 }), '#b9c2cc', 0, .5, 0); add(g, tube(.66, .05), '#4fb0ff', 0, .92, 0);
  const fish = group(g, 0, 1.02, 0); add(fish, ball(.22), '#ff8a1f').scale.set(1.3, .9, .7); add(fish, ball(.12), '#ff8a1f', -.32, 0, 0).scale.set(.6, 1.2, .3); add(fish, ball(.04), INK, .18, .06, .12); g.fish = fish; return g; }
function cloudOnString(parent, x, y, z, s = 1, len = 120) { const c = PROPS.cloud(parent, x, y, z, s); add(parent, tube(.04 * s + .02, len, { shade: 0 }), '#f4f4f4', x, y + len / 2, z); return c; }
function noteTex() { return paint(512, 380, (c) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 512, 380); c.strokeStyle = '#9ec5f0'; c.lineWidth = 3; for (let y = 60; y < 380; y += 44) { c.beginPath(); c.moveTo(0, y); c.lineTo(512, y); c.stroke(); }
  chalk(c, 'NO PLAYING', 256, 70, 84, '#e0262b', 4); chalk(c, 'IN YOUR', 256, 180, 84, '#e0262b', 5); chalk(c, 'ROOM', 256, 290, 84, '#e0262b', 6); }); }
// a simple bedroom, 14 x 14, ceiling 9 (own builder so the roof can lift off)
function bedroom(parent, wall, floor = '#c48a52') {
  const g = group(parent), tex = paint(64, 64, (c) => { c.fillStyle = wall; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(255,255,255,.12)'; for (let x = 0; x < 64; x += 16) c.fillRect(x, 0, 6, 64); });
  add(g, block(14, .4, 14, { r: .02, shade: 0 }), floor, 0, -.2, 0).castShadow = false;
  add(g, block(14, 9, .4, { r: .02 }), plastic('#ffffff', { map: tex }), 0, 4.5, -7); for (const s of [-1, 1]) add(g, block(.4, 9, 14, { r: .02 }), plastic('#ffffff', { map: tex }), s * 7, 4.5, 0);
  add(g, block(5, .1, 4, { r: .05, shade: 0 }), '#4a7fe0', 0, .05, 1).castShadow = false;   // rug
  const ceil = group(g, 0, 9, 0); add(ceil, block(14.6, .5, 14.6, { r: .04 }), '#efe6d4', 0, .25, 0); add(ceil, ball(.5), glowing('#fff3d0', 1.4), 0, -.3, 0);
  const win = add(g, block(3.4, 3.4, .1), '#a9dcf7', 6.78, 5, -1, 0, 90); for (const [w, h, y, z] of [[3.8, .3, 6.8, 0], [3.8, .3, 3.2, 0], [.3, 3.8, 5, -1.8], [.3, 3.8, 5, 1.8]]) add(g, block(.3, h, w > 1 ? w : .3), '#fff', 6.75, y, -1 + (w > 1 ? 0 : z));
  return { g, ceil, win };
}

// ---------------- TOWN (x = 0): our street. Houses at x = +-17 so the front lawns are wide enough for beds
function buildTown(parent, mini = false) {
  const T = group(parent); makeStreet(T, { length: 160 });
  const houses = [[-17, 2, '#a0c8e8'], [-17, -16, '#e8a0a0'], [-17, 20, '#b4e0a0'], [17, -2, '#f2d27a'], [17, 16, '#c8b4e8'], [17, -20, '#ead39a']].map(([x, z, c]) => PROPS.house(T, x, z, x < 0 ? 90 : -90, c, '#7a4a3a'));
  [[-24, 30], [24, 28], [-25, -30], [25, -12], [-24, 12]].forEach(([x, z]) => PROPS.tree(T, x, z, 1.3, '#3f9e3a'));
  return { T, houses };
}
const TOWN = group(scene, 0, 0, 0); buildTown(TOWN);
const lawnBed = bed(TOWN, -10.2, 2.4, 90, '#ffc627'), sleeper = group(TOWN, -10.2, 0, 2.4); sleeper.rotation.y = 90 * D;
const meBed = kid(ME, sleeper); meBed.root.rotation.x = -90 * D; meBed.root.position.set(0, 2.2, -.2);
const me = kid(ME, TOWN), leo = kid(LEO, TOWN), mia = kid(MIA, TOWN, .85), dad = kid(DAD, TOWN, 1.2), mom = kid(MOM, TOWN, 1.15);
const bag = add(TOWN, ball(1.3, { shade: .2 }), '#e0262b', 6.2, .5, -1.4); bag.scale.set(1, .5, 1);
const leoTV = tv(TOWN, 6.2, -6, 0); add(TOWN, tube(.06, 14), '#222', 9.6, .05, -6, 90, 0, 90);   // extension cord to the house
const pad = hold(leo, (g) => add(g, block(.9, .2, .5, { r: .1 }), '#222', 0, -.2, .2));
const miaDesk = PROPS.desk(TOWN, 0, 12, 0), miaChair = PROPS.chair(TOWN, 0, 13.6, 180, '#ff6f91');
const theCar = car(TOWN, '#2f7be0');
mailbox(TOWN, -7.6, 9); const brush = hold(dad, (g) => { add(g, tube(.06, .9), '#4fb0ff', 0, .3, .2); add(g, block(.14, .14, .3), '#fff', 0, .78, .3); });
const foam = add(dad.head, ball(.22), '#ffffff', 0, -.42, .76); foam.scale.set(1.4, .7, .6);
const fishBucket = bucket(TOWN, -11.4, .4, -1.6);
const clouds = [[-30, 30, -60, 3], [8, 34, -80, 3.6], [34, 28, -40, 2.8], [-6, 26, -30, 2.2], [24, 40, -110, 4]].map(([x, y, z, s]) => cloudOnString(TOWN, x, y, z, s, 160));
const sun = add(TOWN, ball(7), glowing('#fff1a0', 3), 36, 62, -150);

// ---------------- MY ROOM (x = 1200) and MIA'S ROOM (x = 1400)
const ROOM = group(scene, 1200, 0, 0); const myRoom = bedroom(ROOM, '#8fb8e8');
bed(ROOM, -3.4, -3.6, 0, '#ffc627'); PROPS.desk(ROOM, 4, -5.4, 0, { paper: false }); PROPS.poster(ROOM, 2.5, 5.4, -6.75, 0, (c, w, h) => { c.fillStyle = '#2f7be0'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffc627'; c.beginPath(); c.arc(w / 2, h / 2, w / 3, 0, TAU); c.fill(); });
const meRoom = kid(ME, ROOM), giant = kid(GIRL, ROOM, 16);
giant.root.rotation.x = 90 * D;   // face down, looking into the room from above (positioned in update)
const MIAROOM = group(scene, 1400, 0, 0); bedroom(MIAROOM, '#f7b6d2', '#d9a46a');
const miaBedMade = bed(MIAROOM, -3.4, -3.6, 0, '#9b7fd1', true), miaBedMessy = bed(MIAROOM, -3.4, -3.6, 0, '#9b7fd1', false);
const miaR = kid(MIA, MIAROOM, .85), DOLLS = [{ shirt: '#ffc627', skirt: '#e84a5f', hair: ['long', '#e8c36a'], shoes: '#fff' }, { shirt: '#3fb6a8', pants: '#333', hair: ['short', '#111'], shoes: '#fff' }, { shirt: '#ff8fd0', skirt: '#555', hair: ['bob', '#6b3a1f'], shoes: '#fff' }];
const dolls = DOLLS.map((s) => kid(s, MIAROOM, .26));
const note = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.4), new THREE.MeshStandardMaterial({ map: noteTex(), roughness: .9 })); note.rotation.x = -Math.PI / 2; note.rotation.z = 6 * D; note.position.set(1.4, .14, 1.6); MIAROOM.add(note);

// ---------------- GIANT ROOM (x = 2400): the girl's bedroom, our town is a toy on her floor
const BIG = group(scene, 2400, 0, 0);
makeRoom(BIG, { w: 34, d: 40, h: 18, back: -20, wall: '#f7c6d9', ceiling: '#fff0f4', floor: '#c9a27a', lamps: 1 });
add(BIG, block(14, .06, 12, { r: .02, shade: 0 }), '#6fbf9a', 0, .03, -4).castShadow = false;   // play mat
const mini = group(BIG, 0, .1, -4); mini.scale.setScalar(.075); const miniTown = buildTown(mini);
const myMiniHouse = miniTown.houses[0];
const lamp = group(BIG, -6.5, 0, -8); add(lamp, tube(1.1, .3), '#e0e0e8', 0, .15, 0); add(lamp, tube(.12, 6), '#e0e0e8', 0, 3, 0); const shade = group(lamp, 1.6, 6.2, 0);
add(shade, tube(.9, 1.4, { top: .4 }), '#ffc627', 0, 0, 0, 0, 0, -30); const bulb = add(shade, ball(.5), glowing('#fff1a0', 3), .3, -.6, 0);
const bulbLight = new THREE.PointLight('#ffe7a0', 60, 30, 1.6); bulbLight.position.set(-4.6, 5.4, -8); BIG.add(bulbLight);
for (const [x, z, s] of [[-3, -6, .5], [2, -7, .6], [4, -2, .45], [-1, -1, .4]]) { add(BIG, tube(.015, 14, { shade: 0 }), '#ffffff', x, 11 + 3.5, z); PROPS.cloud(BIG, x, 4 + s * 2, z, s * .5); }
bed(BIG, 11, -14, 0, '#9b5fe0'); BIG.children[BIG.children.length - 1].scale.setScalar(2.4);
const girl = kid(GIRL, BIG), tinyMe = group(girl.elbowR, 0, -1.25, .55); const tm = makeKid(ME); tm.root.scale.setScalar(.14); tinyMe.add(tm.root);

// ---------------- HER WINDOW (x = 3600), at my size: I stand on the sill, outside is HER town with clouds on strings
const WIN = group(scene, 3600, 0, 0);
const wallM = '#f7c6d9'; for (const [w, h, x, y] of [[200, 120, 0, -60], [200, 120, 0, 170], [70, 120, -65, 55], [70, 120, 65, 55]]) add(WIN, block(w, h, 4, { r: .2 }), wallM, x, y, 0);
add(WIN, block(66, 3, 14, { r: .4 }), '#ffffff', 0, -1.5, 3); for (const x of [-31, 31]) add(WIN, block(4, 112, 6), '#ffffff', x, 56, 0); add(WIN, block(66, 4, 6), '#ffffff', 0, 110, 0);
const out = group(WIN, 0, -60, 0);   // giant outside: ground far below
add(out, block(600, 2, 500, { shade: 0 }), '#5fbf4f', 0, 0, -250).castShadow = false; add(out, block(36, 2.2, 500, { shade: 0 }), '#4a4d57', 0, .2, -250).castShadow = false;
[[-50, -40, '#a0c8e8'], [50, -80, '#f2d27a'], [-50, -130, '#e8a0a0'], [50, -180, '#b4e0a0']].forEach(([x, z, c]) => { const h = PROPS.house(out, x, z, x < 0 ? 90 : -90, c, '#7a4a3a'); h.scale.setScalar(4); });
[[-40, 110, -110, 6], [36, 130, -170, 7], [4, 96, -60, 4], [70, 120, -90, 5]].forEach(([x, y, z, s]) => cloudOnString(out, x, y, z, s, 400));
const meWin = kid(ME, WIN);

// ---------------- shots   cam: [t, cx, cy, cz, lx, ly, lz] (real lens position)
const SETX = { TOWN: 0, ROOM: 1200, MIAROOM: 1400, BIG: 2400, WIN: 3600 }, SETS = { TOWN, ROOM, MIAROOM, BIG, WIN };
const CLICK1 = WT("click", 1), CLICK2 = WT("click", 2), SHAKE = WT("shakes"), LIFT = WT("roof");
const SHOTS = [
  { t0: 0, set: 'TOWN', opener: true, cam: [[0, -3.4, 4.6, 9.6, -10.4, 2.6, 4], [3, -4, 4, 9, -10.4, 2.6, 4]] },              // frantic squats next to my bed on the lawn
  { t0: 3.0, set: 'TOWN', cam: [[3, -5.5, 9, 9, -10.2, 1.6, 2.6], [L(2), -6.2, 8, 8, -10.2, 1.8, 2.6]] },                         // I sleep on the front lawn
  { t0: L(2), set: 'TOWN', cam: [[L(2), 1.6, 4.2, -6.6, 6, 2.2, -2.2], [L(3), 2.2, 4, -6.2, 6, 2.4, -2.6]] },                     // Leo games on the sidewalk
  { t0: L(3), set: 'TOWN', cam: [[L(3), 0, 4.6, 6.4, 0, 3.4, 12.4], [L(4), 0, 4.2, 7.2, 0, 3.4, 12.4]] },                         // Mia homework in the street
  { t0: L(4), set: 'TOWN', cam: [[L(4), 9, 7, 18, 0, 2, 10], [L(5), 8, 6, 15, 0, 2, 10]] },                                        // cars drive around her
  { t0: L(5), set: 'TOWN', cam: [[L(5), -4.6, 6, 13.6, -9.4, 5, 9.6], [L(6), -5, 6, 13, -9.4, 5.2, 9.6]] },                        // Dad brushes his teeth at the mailbox
  { t0: L(6), set: 'TOWN', cam: [[L(6), -8.6, 2.6, -.4, -11.4, 1.2, -1.6], [L(7), -9, 2.4, -.8, -11.4, 1.2, -1.6]] },             // goldfish bucket on the porch
  { t0: L(7), set: 'ROOM', cam: [[L(7), 4, 5.4, 6, -1, 2.6, -3], [L(8), 2.6, 4.8, 4.4, -1, 2.6, -3]] },                            // empty, perfectly clean bedroom
  { t0: L(8), set: 'TOWN', cam: [[L(8), -2.6, 5, 10.6, -9.2, 4.2, 5], [L(9), -3.2, 5, 10, -9.2, 4.2, 5]] },                      // I asked Mom
  { t0: L(9), set: 'TOWN', cam: [[L(9), -5.6, 5.8, 9.6, -10.2, 5.4, 6.2], [L(10), -6, 5.8, 9.2, -10.2, 5.4, 6.2]] },                 // Mom: because it's the rule
  { t0: L(10), set: 'TOWN', cam: [[L(10), -3.6, 4.8, 9.4, -9.2, 4.2, 5], [L(11), -4, 4.8, 9, -9.2, 4.2, 5]] },                    // she says that about everything
  { t0: L(11), set: 'TOWN', cam: [[L(11), 0, 6, 20, -6, 26, -30], [SHAKE - .3, 0, 8, 20, -6, 60, -30]] },                          // clouds never move, strings go up forever
  { t0: SHAKE - .3, set: 'TOWN', shake: true, cam: [[SHAKE - .3, 4, 8, 26, -4, 4, 6], [L(12), 3, 8, 24, -4, 5, 6]] },              // the whole sky shakes
  { t0: L(12), set: 'TOWN', cam: [[L(12), -2, 4, 30, 10, 26, -60], [L(13), -2, 4, 30, 14, 34, -80]] },                             // every night at nine, the sun clicks off
  { t0: L(13), set: 'MIAROOM', cam: [[L(13), 1.6, 3.6, 6.6, -.4, 1.4, 1.6], [L(14), 1.2, 3.2, 6, -.4, 1.4, 1.6]] },                // Mia plays with dolls in her room
  { t0: L(14), set: 'MIAROOM', cam: [[L(14), 5, 7, 7, 0, 1, -1], [L(15), 3.4, 6.4, 5.4, 1.2, .4, 1.4]] },                          // next morning: bed made, dolls lined up, the note
  { t0: L(15), set: 'MIAROOM', cam: [[L(15), 1.4, 5.4, 1.7, 1.4, 0, 1.6], [L(16), 1.4, 4.8, 1.7, 1.4, 0, 1.6]] },                  // NO PLAYING IN YOUR ROOM
  { t0: L(16), set: 'ROOM', night: true, cam: [[L(16), 3.6, 4.8, 5, -3, 2.6, -2.8], [L(17), 2.8, 4.4, 4, -3, 2.6, -2.8]] },        // I stayed in my room
  { t0: L(17), set: 'ROOM', night: true, cam: [[L(17), 2.8, 4.4, 4, -3, 2.6, -2.8], [L(18), 2.4, 4.2, 3.6, -3, 2.6, -2.8]] },      // at nine, click
  { t0: L(18), set: 'ROOM', night: true, cam: [[L(18), 1.5, 3, 3, -.6, 7, -1], [L(19), 1.2, 2.6, 2.6, 0, 20, -1]] },               // the roof lifts off, a giant eye
  { t0: L(19), set: 'ROOM', night: true, cam: [[L(19), 1, 2.4, 3, 0, 30, -1], [L(20), .6, 2.4, 2.4, 0, 30, -1]] },                 // MOM! one of my dolls...
  { t0: L(20), set: 'BIG', cam: [[L(20), 0, 1.6, -9, 0, .6, -4], [L(20) + 1.6, 0, 3.2, -14, 0, 1.6, -3], [L(21), 0, 6, -24, 0, 4, 0]] },   // pull back: our town is a toy
  { t0: L(21), set: 'BIG', cam: [[L(21), -1, 4.4, -16, -5, 5, -8], [LS(21) + 1.6, -1, 5, -15, -5, 5.4, -8], [L(22), 2, 3, -15, 1, 6, -5]] },   // the sun is her lamp, the clouds hang from her ceiling
  { t0: L(22), set: 'BIG', cam: [[L(22), 2.2, 3.6, -1.4, 0, 3.2, 4], [L(23), 1.8, 3.6, -.8, 0, 3.2, 4]] },                            // she picks me up with two fingers
  { t0: L(23), set: 'BIG', cam: [[L(23), .9, 3.4, .2, .3, 3.2, 4], [L(24), .7, 3.4, .6, .3, 3.2, 4]] },                              // you know the rule
  { t0: L(24), set: 'BIG', cam: [[L(24), 6, 6, -2, 4, 5.4, 8], [L(25), 6, 7, 2, 6, 6, 14]] },                                      // she carries me to her window
  { t0: L(25), set: 'WIN', cam: [[L(25), 2, 6, 14, 0, 14, -60], [VO + 2, 1.6, 6.4, 12, 0, 40, -100]] },                                 // outside: clouds on strings
];
const caps = wordCaptions(WORDS, { special: { outside: { text: 'OUTSIDE', color: '#7dff6a', size: 150, tilt: -4 }, click: { text: 'CLICK!', color: '#ffffff', size: 170, tilt: 4 }, string: { text: 'STRING', color: '#9fe3ff', size: 150 },
  strings: { text: 'STRINGS', color: '#9fe3ff', size: 160, tilt: -3 }, toy: { text: 'TOY', color: '#ff4fa8', size: 180, tilt: -5 }, eye: { text: 'EYE', color: BLOOD, size: 170 }, room: { text: 'ROOM', color: '#ff6a4a', size: 140 } } });
const endB = endBadge('FOLLOW FOR PART 2', VO + .15);
const isNight = (t) => (t >= CLICK1 && t < L(13)) || (t >= L(16) && t < L(20)) || (t >= L(13) && t < L(14));

function update(t, shot) {
  const day = !isNight(t);
  // ----- me
  me.root.visible = shot.set === 'TOWN' && (t < 3 || (t >= L(8) && t < L(11)) || (t >= SHAKE - .3 && t < L(12)));
  if (t < 3) { pose(me, { ...OPENERS.franticSquats(t), x: -10.6, z: 4.6, yaw: 60 }); }
  else if (t < L(11)) pose(me, { ...POSES.stand(t), x: -8.2, z: 3.8, yaw: 25, face: t < L(9) ? 'smile' : t < L(10) ? 'worry' : 'awkward' });
  else pose(me, { ...POSES.stand(t), x: -4, z: 7, yaw: 20, face: 'shock', head: [-24, 0, 0] });
  meBed.root.visible = t >= 3 && t < L(8); pose(meBed, { ...POSES.stand(t), x: 0, y: 2.2, z: 2.6, yaw: 0, face: Math.floor(t * 1.3) % 4 ? 'blink' : 'smile', armR: [150 + 20 * Math.sin(t * 9), 20, 20], air: true }); meBed.root.rotation.x = -90 * D;
  // ----- Leo on his bean bag, gaming
  pose(leo, { ...POSES.sit(t), x: 6.2, y: -1.0, z: -1.2, yaw: 180, face: Math.floor(t * 3) % 3 ? 'focus' : 'go', armL: [60, 10, 70], armR: [60, 10, 70] });
  leoTV.l.intensity = 20;
  // ----- Mia at her desk in the street; the car swerves around her
  pose(mia, { ...POSES.sit(t), x: 0, y: -.2, z: 13.2, yaw: 180, face: t > L(4) && t < L(5) ? 'sideeye' : 'focus', armR: [60 + 8 * Math.sin(t * 14), 6, 50] });
  { const k = clamp((t - L(4)) / (L(5) - L(4) + .6)), z = lerp(-30, 50, k), x = -2.5 + 2.4 * Math.exp(-(((z - 12) / 7) ** 2)) * -1; theCar.position.set(x, 0, z); theCar.rotation.y = -Math.atan2(2.4 * -2 * (z - 12) / 49 * Math.exp(-(((z - 12) / 7) ** 2)), 1); theCar.visible = t > L(4) - .1 && t < L(5); }
  // ----- Dad at the mailbox, brushing
  pose(dad, { ...POSES.stand(t), x: -9.4, z: 9.6, yaw: 60, face: 'smile', armR: [118, 30, 120 + 14 * Math.sin(t * 22)] });
  fishBucket.fish.rotation.y = t * 1.6; fishBucket.fish.position.set(.2 * Math.cos(t * 1.6), 1.02, -.2 * Math.sin(t * 1.6));
  // ----- Mom: because it's the rule, sweetie
  pose(mom, { ...POSES.stand(t), x: -10.2, z: 6.2, yaw: 70, face: talk(t, LS(9), LE(9), t > L(10) ? 'grin' : 'smile'), armR: [10, 6, 8] });
  mom.root.visible = t >= L(8) && t < L(11);
  // ----- clouds and sun: the sun clicks off at nine; the whole sky shakes
  sun.visible = t < CLICK1 || t > L(20);
  // ----- my room: empty in the day, me on the bed at night; the roof lifts off and the giant looks in
  meRoom.root.visible = t >= L(16); pose(meRoom, { ...POSES.sit(t), x: -3.4, y: -.1, z: -2.4, yaw: 0, face: t < L(17) ? 'focus' : t < LIFT ? 'worry' : 'scared', head: [t > LIFT ? -40 : 0, 0, 0], armL: t > LIFT ? [134, -12, 118] : [42, 2, 34], armR: t > LIFT ? [134, -12, 118] : [42, 2, 34] });
  { const k = smooth(LIFT - .2, LIFT + 1.4, t); myRoom.ceil.position.set(lerp(0, 18, k), 9 + 40 * k, 0); myRoom.ceil.rotation.z = -40 * D * k;
    const g = smooth(LIFT + .6, LIFT + 2.2, t); giant.root.visible = t > LIFT; pose(giant, { ...POSES.stand(t), x: 0, y: lerp(64, 33, g), z: -73.6, yaw: 0, face: talk(t, LS(19), LE(19), t > LE(19) ? 'grin' : 'shock'), air: true }); giant.root.rotation.x = 90 * D; }
  // ----- Mia's room: playing with dolls (night), next morning dolls lined up + the note
  const morning = t >= L(14);
  miaR.root.visible = !morning; pose(miaR, { ...POSES.sit(t), x: -.6, y: -1.6, z: .4, yaw: 15, face: 'happy', armL: [60 + 10 * Math.sin(t * 6), 10, 40], armR: [60 - 10 * Math.sin(t * 6), 10, 40] });
  dolls.forEach((d, i) => { if (!morning) pose(d, { ...POSES.cheer(t, i), x: -1.6 + i * .8, y: .02, z: 2.6 + (i % 2) * .3, yaw: 200 - i * 20, face: 'happy' }); else pose(d, { ...POSES.stand(t), x: -4.6 + i * 1.1, y: 1.95, z: -5.6, yaw: 0, face: 'smile' }); });
  miaBedMade.visible = morning; miaBedMessy.visible = !morning; note.visible = morning;
  // ----- giant room: the girl sits by the town; picks me up; walks to the window
  { const up = smooth(L(22) + .1, L(22) + 1.2, t); let gx = 0, gz = 4, yaw = 180, p = POSES.sit(t);
    if (t >= L(24)) { const k = smooth(L(24), L(25), t); gx = lerp(0, 6, k); gz = lerp(4, 12, k); yaw = lerp(180, 0, smooth(L(24), L(24) + .6, t)); p = POSES.run(t * 6); }
    pose(girl, { ...p, x: gx, y: t < L(24) ? -1.6 : 0, z: gz, yaw, face: talk(t, LS(23), LE(23), t > L(22) ? 'grin' : 'smile'), armR: t >= L(22) ? [lerp(42, 112, up), lerp(2, 30, up), lerp(34, 96, up)] : [42, 2, 34] });
    tinyMe.visible = t >= L(22) + .6; pose(tm, { ...POSES.panic(t), x: 0, z: 0, yaw: 180 + 40, face: 'scared', air: true });
    myMiniHouse.visible = true; }
  // ----- the window: me on the sill
  pose(meWin, { ...POSES.stand(t), x: 0, y: 0, z: 4, yaw: 180, face: 'shock', head: [-20, 0, 0] });
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  for (const k in SETS) SETS[k].visible = k === shot.set;
  const ox = SETX[shot.set]; scene.fog = null;
  if (shot.set === 'TOWN') { if (isNight(t)) setLook({ sky: '#1a1840', sun: .45, hemi: .5, ground: '#2a2a58', at: [0, 0, 0], shadow: [-30, 30, 30, -60] }); else setLook({ ...DAY_LOOK, at: [-6, 0, 6], shadow: [-24, 24, 24, -30] }); }
  if (shot.set === 'ROOM' || shot.set === 'MIAROOM') { if (isNight(t) && !(t >= L(16) && t < CLICK2)) setLook({ sky: '#141826', sun: .3, hemi: .45, ground: '#202a40', at: [ox, 0, 0] }); else setLook({ ...DAY_LOOK, at: [ox, 0, 0], shadow: [-10, 10, 10, -10] });
    if (t > LIFT && shot.set === 'ROOM') setLook({ sky: '#fff0f4', sun: 1.0, hemi: 1.0, sunColor: '#ffe7b0', ground: '#c9a27a', at: [ox, 0, 0], shadow: [-10, 10, 10, -10] }); }
  if (shot.set === 'BIG') setLook({ sky: '#f7c6d9', sun: .9, hemi: 1.0, sunColor: '#fff3dc', ground: '#c9a27a', at: [ox, 0, -2], shadow: [-20, 20, 20, -24] });
  if (shot.set === 'WIN') setLook({ ...DAY_LOOK, at: [ox, 0, 0], shadow: [-40, 40, 40, -40] });
  update(t, shot);
  const c = camFrom(shot.cam, t);
  { const k = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let j = 0; j < 3; j++) c[j] = c[j + 3] + (c[j] - c[j + 3]) / k; }   // c is where the lens really sits (style lock dollies back)
  let sh = [0, 0, 0, 1];
  if (shot.opener) sh = openerShake(t);
  if (shot.shake || (t > LIFT && t < LIFT + 1.2)) { const a = shot.shake ? Math.max(0, 1 - Math.abs(t - SHAKE - .4) / 1.4) : 1 - (t - LIFT) / 1.2; sh = [.5 * a * Math.sin(t * 61), .5 * a * Math.sin(t * 47), 0, 1]; }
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
