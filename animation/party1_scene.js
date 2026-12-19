// ##################################################################################################
// #  SCENE   "Party Town" (new series, Dec 19 2026): in this town all we do is party at ASU.         #
// #  Crazy things happen every Friday; the next morning nobody talks about it. Girl voice for Kayla.#
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur;
const ME = { shirt: '#8c1d40', hoodie: true, pants: '#2e3f66', hair: ['short', '#4a2a17'], shoes: '#f2f2f2', face: { brow: '#4a2a17' } };   // maroon + gold, no logos
const KAYLA = { shirt: '#ffc627', skirt: '#4a5fc1', hair: ['long', '#7a3b1c'], shoes: '#ffffff', face: { brow: '#7a3b1c', blush: true } };
const SCOOT = { shirt: '#3fb6a8', pants: '#3a3f55', hat: ['cap', '#e0262b'], shoes: '#222', face: { brow: '#333' } };
const MAN = { shirt: '#c81e1e', hoodie: true, pants: '#1b1b22', hair: ['spiky', '#1a0d0d'], shoes: '#111', face: { brow: '#1a0d0d' } };
const TEACH = { shirt: '#f4f6f8', pants: '#3a4a6a', hair: ['short', '#9a9aa4'], glasses: '#2b2b2b', collar: '#cfe6ff', shoes: '#222', face: { brow: '#7a7a84' } };
const CROWD = [
  { shirt: '#e84a5f', pants: '#2e3f66', hair: ['curly', '#2a1a10'], shoes: '#fff' }, { shirt: '#59b84a', skirt: '#333', hair: ['long', '#e8c36a'], shoes: '#fff', face: { blush: true } },
  { shirt: '#2f7be0', pants: '#222', hat: ['beanie', '#ffc627'], shoes: '#fff' }, { shirt: '#ff8fd0', pants: '#3a3f55', hair: ['bob', '#111'], shoes: '#fff', face: { blush: true } },
  { shirt: '#ffc627', pants: '#2e3f66', hair: ['spiky', '#6b3a1f'], shoes: '#fff' }, { shirt: '#9b7fd1', skirt: '#5a4a8a', hair: ['buns', '#3a2010'], shoes: '#fff' },
  { shirt: '#8c1d40', pants: '#222', hair: ['swoop', '#c48a3a'], shoes: '#fff' }, { shirt: '#3fb6a8', pants: '#555', hair: ['short', '#111'], shoes: '#fff' },
];
const kid = (s, parent) => { const k = makeKid(s); parent.add(k.root); return k; };
const talk = (t, a, b) => t > a && t < b ? (Math.floor(t * 9) % 2 ? 'happy' : 'smile') : 'smile';   // cheap mouth flap while she speaks
function palm(parent, x, z, s = 1) {
  const g = group(parent, x, 0, z); g.scale.setScalar(s); const top = group(g, 0, 0, 0);
  for (let i = 0; i < 6; i++) add(top, tube(.32 - i * .02, 2.2), '#8a6a45', 0, 1.1 + i * 2.1, 0);
  const crown = group(top, 0, 12.6, 0);
  for (let i = 0; i < 8; i++) { const f = group(crown); f.rotation.y = i * 45 * D; const leaf = add(f, block(.9, .16, 5.4, { r: .08 }), '#3f9e3a', 0, 0, 2.6); leaf.rotation.x = 28 * D; }
  return { g, top };
}
function scooter(parent) { const g = group(parent); add(g, block(.8, .2, 3, { r: .08 }), '#222', 0, .35, 0); add(g, tube(.1, 4), '#ccc', 0, 2.3, 1.3); add(g, block(2, .2, .2, { r: .08 }), '#222', 0, 4.3, 1.3);
  for (const z of [-1.2, 1.3]) add(g, ball(.3), '#111', 0, .3, z); return g; }
function icedCoffee(parent, x = 0, y = 0, z = 0) { const g = group(parent, x, y, z); add(g, tube(.32, 1, { top: .38 }), '#b07a4a', 0, .5, 0); add(g, block(.8, .12, .8, { r: .3 }), '#fff', 0, 1.05, 0); add(g, tube(.05, .9), '#2fd06a', .12, 1.4, 0); return g; }
const hold = (K, make) => { const g = group(K.elbowR, 0, -1, .4); make(g); return g; };

// ---------------- TOWN (x = 0): party street, houses both sides, lake at the far end
const TOWN = group(scene, 0, 0, 0);
makeStreet(TOWN, { length: 140 });
[[-13, 14, '#c96a4a'], [-13, -2, '#e0b25a'], [-13, -18, '#d98a6a'], [13, 10, '#e6c88a'], [13, -6, '#c47a5a'], [13, -22, '#ead39a']].forEach(([x, z, c]) => PROPS.house(TOWN, x, z, x < 0 ? 90 : -90, c, '#7a3b2a'));
const palms = [[-7.6, 22], [7.6, 16], [-7.6, 6], [7.6, -4], [-7.6, -10], [7.6, -14], [-7.6, -26]].map(([x, z], i) => palm(TOWN, x, z, .9 + (i % 3) * .1));
add(TOWN, block(70, .3, 30, { shade: 0 }), plastic('#2f86c9', { rough: .15 }), 0, -.05, -50).castShadow = false;   // the lake
const lightsG = group(TOWN); const bulbs = [];
for (let z = -20; z <= 20; z += 8) for (let i = 0; i <= 10; i++) { const x = -7 + i * 1.4, y = 9 - 1.6 * Math.sin(Math.PI * i / 10); bulbs.push(add(lightsG, ball(.22), glowing(['#ff4fa8', '#ffd23f', '#4fe0ff', '#7dff6a'][(i + z) & 3], 2), x, y, z)); }
const dj = group(TOWN, 0, 0, -12); add(dj, block(6, 2.6, 2, { r: .15 }), '#1d1f27', 0, 1.3, 0); for (const s of [-1, 1]) add(dj, block(1.6, 4.4, 1.6, { r: .12 }), '#111', s * 4, 2.2, 0);
const party = [new THREE.PointLight('#ff3fa0', 0, 40, 1.4), new THREE.PointLight('#3fd0ff', 0, 40, 1.4)]; party[0].position.set(-4, 7, -4); party[1].position.set(4, 7, 4); party.forEach((l) => TOWN.add(l));
const lamps = [[-6.5, 18], [6.5, 4], [-6.5, -10], [6.5, -24]].map(([x, z]) => streetLamp(TOWN, x, z));
const crowd = CROWD.concat(CROWD.slice(0, 6)).map((s, i) => { const k = kid(s, TOWN); k.spot = [(i % 5 - 2) * 2.2 + (i > 9 ? 1 : 0), -2 - Math.floor(i / 5) * 2.6 + (i % 2) * .6]; k.stick = hold(k, (g) => add(g, tube(.09, 1.4), glowing(['#7dff6a', '#ff4fa8', '#4fe0ff'][i % 3], 2.4), 0, 0, .3, 90)); k.cup = hold(k, (g) => icedCoffee(g, 0, -.4, .2)); return k; });
const me = kid(ME, TOWN), kayla = kid(KAYLA, TOWN), scoot = kid(SCOOT, TOWN), man = kid(MAN, TOWN);
const deck = scooter(TOWN), parked = [scooter(TOWN), scooter(TOWN), scooter(TOWN)];
parked.forEach((s, i) => { s.position.set(-5.4 + i * .1, 0, 10 + i * 1.6); s.rotation.set(0, 80 * D, 12 * D); });
man.root.scale.setScalar(1.35);
for (const s of [-1, 1]) add(man.head, once('horn', () => shaded(new THREE.ConeGeometry(.16, .5, 8), .2)), '#e0262b', s * .5, 1.15, .15);   // tiny horns under the spiky hair
const manCups = hold(man, (g) => icedCoffee(g, 0, -.4, .2));
const kaylaCup = hold(kayla, (g) => icedCoffee(g, 0, -.4, .2)), myCup = hold(me, (g) => icedCoffee(g, 0, -.4, .2));
const bush = PROPS.bush(TOWN, 9.6, 2, 1.4); const phone = group(TOWN, 9.1, 1.4, 3.2); add(phone, block(.7, 1.3, .12, { r: .08 }), '#111'); const recDot = add(phone, ball(.08), glowing('#ff2020', 3), .2, .5, .08);
const puddles = [-1, 1].map((s) => { const p = add(TOWN, ball(.6, { shade: .1 }), '#f2f2f2', 0, .05, 0); p.scale.set(1, .12, 1.4); return p; });
const storm = group(TOWN, 0, 0, -90); const dustMat = plastic('#c89b62', { rough: 1 }); dustMat.transparent = true; dustMat.opacity = .92;
for (let i = 0; i < 14; i++) { const r = 9 + (i * 37 % 7); add(storm, ball(r, { shade: .3 }), dustMat, -60 + i * 9.5, r * .7 + (i % 3) * 4, (i % 2) * 6); }
for (let i = 0; i < 9; i++) { const r = 8 + (i * 13 % 5); add(storm, ball(r, { shade: .3 }), dustMat, -45 + i * 11, 22 + r + (i % 2) * 5, -4); }
const splash = group(TOWN, 0, 0, -44); for (let i = 0; i < 10; i++) add(splash, ball(.5), plastic('#bfe8ff'), Math.cos(i) * 1.5, 0, Math.sin(i) * 1.5);

// ---------------- CLASS (x = 1200): lecture room, the scooter guy completely dry; TV with the news
const CLASS = group(scene, 1200, 0, 0);
makeRoom(CLASS, { w: 22, d: 30, back: -12, wall: '#efe3cf', floor: '#b9875a', lamps: 2 });
chalkboard(CLASS, -2, 6.4, -11.8, 10, 4, (c, w, h) => { c.fillStyle = '#fff'; c.font = '700 60px sans-serif'; c.fillText('Monday: Intro to Nothing', 40, 110); c.fillText('Happened', 40, 190); });
[[-5, -2], [0, -2], [5, -2], [-5, 4], [0, 4], [5, 4]].forEach(([x, z]) => { PROPS.desk(CLASS, x, z, 0); PROPS.chair(CLASS, x, z + 1.6, 180); });
const classmates = [CROWD[1], CROWD[2], CROWD[3], CROWD[6], CROWD[7]].map((s) => kid(s, CLASS));
const scootC = kid(SCOOT, CLASS), teach = kid(TEACH, CLASS), meC = kid(ME, CLASS);
const news = tv(CLASS, 8.4, -9, -30);
const newsPic = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 2.3), new THREE.MeshBasicMaterial({ map: paint(410, 230, (c) => { c.fillStyle = '#1e5fd0'; c.fillRect(0, 0, 410, 230); c.fillStyle = '#e0262b'; c.fillRect(0, 150, 410, 80); c.fillStyle = '#fff'; c.font = '900 40px sans-serif'; c.fillText('TEMPE NEWS', 20, 60); c.font = '900 30px sans-serif'; c.fillText('NOTHING HAPPENED', 20, 200); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(330, 70, 40, 0, TAU); c.fill(); }) }));
newsPic.position.set(0, 3.8, .18); news.g.add(newsPic);

// ---------------- PHONE (x = 1500): the group chat, full frame
const PHONE = group(scene, 1500, 0, 0);
add(PHONE, block(80, 80, 1, { shade: 0 }), '#2a2440', 0, 0, -3).castShadow = false;
add(PHONE, block(6.4, 12.4, .6, { r: .5 }), '#151518', 0, 6, 0);
const chat = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 11.4), new THREE.MeshBasicMaterial({ map: paint(290, 570, (c) => { c.fillStyle = '#f4f4f8'; c.fillRect(0, 0, 290, 570); c.fillStyle = '#ddd'; c.fillRect(0, 0, 290, 60); c.fillStyle = '#111'; c.font = '700 22px sans-serif'; c.fillText('Dorm Squad (14)', 60, 38);
  const msg = (y, txt, me) => { c.font = '600 20px sans-serif'; const w = c.measureText(txt).width + 30; c.fillStyle = me ? '#2f7be0' : '#e3e3ea'; c.beginPath(); c.roundRect(me ? 280 - w : 10, y, w, 42, 18); c.fill(); c.fillStyle = me ? '#fff' : '#111'; c.fillText(txt, (me ? 280 - w : 10) + 15, y + 28); };
  msg(90, 'good morning!!', 0); msg(150, 'anyone want breakfast', 0); msg(210, 'DID U SEE THE STORM??', 1); msg(270, 'what storm lol', 0); msg(330, 'sunny all night', 0); msg(390, 'go back to sleep', 0); }) }));
chat.position.set(0, 6, .32); PHONE.add(chat);

// ---------------- shots   cam: [t, cx, cy, cz, lx, ly, lz]
const SETX = { TOWN: 0, CLASS: 1200, PHONE: 1500, BLACK: 0 }, SETS = { TOWN, CLASS, PHONE };
const SHOTS = [
  { t0: 0, set: 'TOWN', cam: [[0, 1.6, 5.4, 9, 0, 5, 3], [1.6, 1.2, 5.6, 10.5, 0, 5.4, 3]] },                       // me, dancing, storm looming
  { t0: 1.6, set: 'TOWN', cam: [[1.6, 9, 12, 24, 0, 3, -2], [5.9, 4, 10, 20, 0, 3, -6]] },                          // wide party street
  { t0: 5.9, set: 'TOWN', cam: [[5.9, -3, 5, 10, 0, 4.5, -2], [8.3, -1.6, 5.2, 9, 1, 4.5, -3]] },                        // glow sticks, scooters
  { t0: 8.3, set: 'TOWN', cam: [[8.3, 4, 6, 26, 0, 12, -30], [12.4, 2, 7, 22, 0, 10, -20]] },                       // the dust storm rolls in
  { t0: 12.4, set: 'TOWN', cam: [[12.4, 3, 4.6, 6, 0, 4, -3], [13.8, 2, 4.4, 5, 0, 4, -3]] },                       // we kept dancing
  { t0: 13.8, set: 'TOWN', cam: [[13.8, -1, 9, -4, 6, 9, -26], [16.1, -1, 8, -6, 3, 3, -42]] },              // scooter off the roof, into the lake
  { t0: 16.1, set: 'TOWN', cam: [[16.1, 0, 7, 22, 0, 9, 4], [18.8, 0, 8, 26, 0, 10, 2]] },                          // palm trees dance
  { t0: 18.8, set: 'TOWN', cam: [[18.8, 2.4, 2.4, 9, 0, .6, 4], [21.8, 1.8, 2, 7.6, 0, .4, 4]] },                   // my shoes melt
  { t0: 21.8, set: 'TOWN', cam: [[21.8, 2, 5, 20, -6, 4, 6], [23.9, 0, 5, 16, -8, 4, 2]] },                         // morning: I run to Kayla
  { t0: 23.9, set: 'TOWN', cam: [[23.9, -3.4, 5.4, -.6, -7.6, 5, 1.6], [25.8, -3.8, 5.4, 0, -7.6, 5, 1.6]] },        // Kayla: what party?
  { t0: 25.8, set: 'CLASS', cam: [[25.8, 2.6, 5.4, 2.8, 0, 4.4, -.4], [27.9, 2, 5.2, 2.2, 0, 4.4, -.4]] },                       // scooter guy in class, dry
  { t0: 27.9, set: 'TOWN', cam: [[27.9, 0, 7, 24, 0, 9, 4], [29.6, 0, 7.4, 26, 0, 9, 4]] },                         // palms perfectly still
  { t0: 29.6, set: 'TOWN', cam: [[29.6, 2.4, 2.4, 9, 0, .6, 4], [31.2, 2, 2.2, 8.2, 0, .6, 4]] },                   // shoes back on my feet
  { t0: 31.2, set: 'CLASS', cam: [[31.2, -1, 6, -2, -6, 4.6, -9], [32.85, -1.6, 6, -2.8, -6, 4.6, -9]] },                      // not the teachers
  { t0: 32.85, set: 'CLASS', cam: [[32.85, 6.6, 4.6, -5, 8.4, 3.8, -9], [33.4, 6.4, 4.6, -5.6, 8.4, 3.8, -9]] },     // not the news
  { t0: 33.42, set: 'PHONE', cam: [[33.42, 0, 6, 13, 0, 6, 0], [34.75, 0, 6, 11.5, 0, 6, 0]] },                     // not even the group chat
  { t0: 34.75, set: 'TOWN', cam: [[34.75, 5, 3.6, 9, 9.2, 1.6, 2.4], [37.3, 6.2, 2.8, 7.4, 9.2, 1.6, 2.4]] },             // phone in the bush, record
  { t0: 37.3, set: 'TOWN', rec: true, fix: true, cam: [[37.3, 9, 4, 4.5, 0, 4, -6], [39.1, 8.8, 4.1, 4.3, 0, 4, -6]] },    // REC: dust, music, screaming
  { t0: 39.1, set: 'TOWN', rec: true, fix: true, cam: [[39.1, 9, 4, 4.5, 0, 4, -6], [41.4, 8.8, 4.1, 4.3, 0, 4, -6]] },      // 3 AM, everyone froze
  { t0: 41.4, set: 'TOWN', rec: true, fix: true, cam: [[41.4, 9, 4, 4.5, 0, 4, -12], [44.1, 8.8, 4.1, 4.3, 0, 4, -20]] },    // walk in a line
  { t0: 44.1, set: 'TOWN', rec: true, fix: true, cam: [[44.1, 9, 4, 4.5, 0, 6, -30], [47.2, 9, 4, 4.5, 0, 6.6, -30]], zoom: [44.1, 47.2, 1, 2.2] },   // man in a red hoodie
  { t0: 47.2, set: 'TOWN', rec: true, fix: true, cam: [[47.2, 9, 4, 4.5, -1, 5, -24]], zoom: [47.2, 49.2, 2, 2.4] },       // one sip, smiled
  { t0: 49.2, set: 'TOWN', rec: true, fix: true, cam: [[49.2, 9, 4, 4.5, 0, 7.6, -30]], zoom: [49.2, 52.5, 2.6, 4.2] },    // he looks at my phone; the smile
  { t0: 52.55, set: 'BLACK', rec: true, cam: [[52.55, 0, 0, 10, 0, 0, 0]] },                                       // the video ended
  { t0: 53.7, set: 'TOWN', cam: [[53.7, -6.4, 5, 7, -6, 4, 14.6], [56.6, -6, 5, 8, -6, 4, 14.6]] },                       // Kayla at my door with a coffee
  { t0: 56.6, set: 'TOWN', cam: [[56.6, -7.8, 5.4, 11.4, -4.6, 5, 14.4], [57.9, -7.5, 5.4, 11.8, -4.6, 5, 14.4]] },        // here, you look tired
  { t0: 57.9, set: 'TOWN', cam: [[57.9, -4.4, 5.2, 12, -7.6, 4.8, 15], [60.2, -4.8, 5.2, 12.6, -7.6, 4.8, 15]] },    // I take a sip
  { t0: 60.2, set: 'TOWN', cam: [[60.2, -7.6, 5.4, 11.4, -4.6, 5.2, 14.4], [VO + 2, -7, 5.4, 12.2, -4.6, 5.2, 14.4]] },   // nothing weird ever happens here (her smile)
];
const caps = wordCaptions(WORDS, { special: { party: { text: 'PARTY', color: '#ff4fa8', size: 150, tilt: -4 }, nothing: { text: 'NOTHING', color: '#b8c0d8', size: 150 }, froze: { text: 'FROZE', color: '#9fe3ff', size: 160 }, smile: { text: 'SMILE', color: BLOOD, size: 170, tilt: 3 } } });
const endB = endBadge('FOLLOW FOR MORE', VO + .2);
// phone-recording overlay (svg): red REC dot + time stamp, then static when the video ends
const recG = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.append(recG);
recG.innerHTML = '<rect x="40" y="40" width="1000" height="1840" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/><circle cx="110" cy="130" r="22" fill="#ff2020"/><text x="150" y="150" style="font-size:60px;fill:#fff;stroke-width:0;text-anchor:start">REC</text><text id="ts" x="1000" y="150" style="font-size:56px;fill:#fff;stroke-width:0;text-anchor:end">1:12 AM</text>';
const tsEl = recG.querySelector('#ts');
const night = (t) => t < 21.8 || (t >= 34.75 && t < 53.7);
const dancing = (t) => t < 21.8 || (t >= 37.3 && t < 39.3);

function update(t) {
  const beat = Math.sin(t * 2 * Math.PI * 2);   // 120 bpm
  // ----- crowd: dance on the beat, freeze at 3 AM, walk to the man in a line, take a coffee and grin
  crowd.forEach((k, i) => { const [sx, sz] = k.spot; let p, x = sx, z = sz, yaw = 0, face = 'happy';
    if (dancing(t)) { p = i % 3 ? POSES.cheer(t, i) : POSES.yell(t, i); if (t > 12.4 && t < 13.8) face = 'dizzy'; }
    else if (t < 41.45) { p = { ...POSES.cheer(39.2, i) }; face = 'blink'; }
    else { const g = clamp((t - 41.45 - i * .12) / 4.5); x = lerp(sx, 0, smooth(0, .3, g)); z = lerp(sz, -24 + i * 1.3, g); yaw = 180; p = g < 1 ? POSES.run(t * 5 + i) : POSES.stand(t, i); face = t > 47.3 ? 'grin' : 'blink'; }
    pose(k, { ...p, x, z, yaw, face, y: dancing(t) ? .3 * Math.max(0, beat) : 0 });
    k.root.visible = night(t) && t < 52.55; k.stick.visible = t < 21.8 || t < 39.3; k.cup.visible = t > 46.2; if (t > 46.2) k.stick.visible = false; });
  // ----- me
  if (t < 18.8) pose(me, { ...(t < 12.4 ? POSES.cheer(t) : POSES.yell(t)), x: 0, z: 3, yaw: 10, face: t > 8.3 && t < 12.4 ? 'shock' : 'happy', y: .3 * Math.max(0, beat) });
  else if (t < 21.8) { const sink = smooth(19.4, 21.4, t); pose(me, { ...POSES.stand(t), x: 0, z: 4, y: -.5 * sink, yaw: 0, face: 'wince' }); puddles.forEach((p, i) => { p.position.set((i ? .55 : -.55), .05, 4.2); p.scale.set(1 + 1.4 * sink, .12, 1.4 + 1.6 * sink); p.visible = true; }); }
  else if (t < 23.9) { const k = (t - 21.8) / 2.1; pose(me, { ...POSES.run(t * 8), x: lerp(0, -6.8, k), z: lerp(10, 4, k), yaw: -110, face: 'worry' }); }
  else if (t < 29.6) pose(me, { ...POSES.stand(t), x: -6.4, z: 6, yaw: -110, face: 'worry' });
  else if (t < 31.2) pose(me, { ...POSES.stand(t), x: 0, z: 4, yaw: 0, face: 'awkward' });
  else if (t < 37.3) { const k = smooth(34.8, 36, t); pose(me, { ...(k < 1 ? POSES.crouch() : POSES.stand(t)), armR: [80 * (1 - k) + 20, 10, 10], x: 7.4, z: .2, yaw: 60, face: 'focus' }); }
  else if (t < 53.7) me.root.visible = false;
  else pose(me, { ...POSES.stand(t), x: -7.6, z: 15, yaw: 90, face: t > 60.2 ? 'smile' : t > 58 ? 'blink' : 'worry', armR: t > 57.9 ? [130, 10, 50] : [10, 6, 8] });
  me.root.visible = !(t >= 37.3 && t < 53.7);
  if (!(t > 18.8 && t < 21.8)) puddles.forEach((p) => { p.visible = false; });
  myCup.visible = t > 57.6;
  // ----- Kayla: on her porch in the morning; at my door with coffee at the end. Her smile gets too wide on the last line.
  if (t < 30) pose(kayla, { ...POSES.stand(t), x: -7.6, z: 1.6, yaw: 90, face: t < 25.7 ? talk(t, 23.98, 25.6) : 'sideeye', armR: t > 24 && t < 25.6 ? [40, 40, 62] : [10, 6, 8] });
  else pose(kayla, { ...POSES.stand(t), x: -4.6, z: 14.4, yaw: -90, face: t > 56.7 && t < 57.7 ? talk(t, 56.7, 57.6) : 'grin', armR: t < 57.9 ? [80, 6, 8] : [10, 6, 8] });
  kayla.root.visible = (t > 21.8 && t < 29.6) || t > 53.7; kaylaCup.visible = t > 53.7 && t < 57.9;
  kayla.head.scale.x = t > 60.6 ? lerp(1, 1.45, smooth(60.6, 61.4, t)) : 1;
  // ----- scooter guy: off the roof (house at x 13, z -22, roof ~12 high) into the lake
  { const k = clamp((t - 13.9) / 1.9), x = lerp(10, 2, k), y = k < .2 ? 12.2 : lerp(12.2, -1, ((k - .2) / .8) ** 2), z = lerp(-22, -44, k);
    pose(scoot, { ...(k < .25 ? POSES.stand(t) : POSES.flail(t)), x, y: y + .4, z, yaw: -150, face: k < .25 ? 'go' : 'yell', air: true });
    deck.position.set(x, y, z); deck.rotation.y = -150 * D; scoot.root.visible = deck.visible = t > 13.8 && t < 16.1;
    splash.visible = t > 15.7 && t < 16.1; splash.children.forEach((b, i) => { const a = t - 15.7; b.position.y = 6 * a - 14 * a * a + (i % 3) * .2; }); }
  // ----- palms: dance with the music, then stand perfectly still in the morning
  palms.forEach((p, i) => { p.top.rotation.z = t > 16.1 && t < 18.8 ? 16 * D * Math.sin(t * 2 * Math.PI + i) : (t < 21.8 ? 2 * D * Math.sin(t * 1.3 + i) : 0); p.top.rotation.x = t > 16.1 && t < 18.8 ? 6 * D * Math.cos(t * 2 * Math.PI + i) : 0; });
  // ----- the dust storm: far away in frame 1, rolls in 8.3-12.4, swallows the party; back again on the recording
  { let z = -120; if (t < 1.6) z = -95; else if (t > 8.3 && t < 13.8) z = lerp(-110, 10, smooth(8.3, 12, t)); else if (t > 37.3 && t < 39.3) z = 0;
    storm.position.z = z; storm.visible = z > -119; }
  // ----- the man at the end of the street
  { const turn = smooth(49.3, 50.4, t); pose(man, { ...POSES.stand(t), x: 0, z: -30, yaw: lerp(30, 0, turn), face: t > 50.9 ? 'grin' : 'smile', armR: t < 49 ? [80, 10, 8] : [10, 6, 8], head: [t > 50.9 ? -8 : 0, 0, 0] });
    man.head.scale.x = lerp(1, 1.55, smooth(50.9, 51.8, t)); man.root.visible = t > 43.9 && t < 52.55; manCups.visible = t < 49; }
  // ----- phone in the bush
  phone.visible = t > 35.3 && t < 37.3; recDot.visible = Math.floor(t * 2) % 2 === 0; bush.visible = true;
  // ----- party lights
  party.forEach((l, i) => { l.intensity = night(t) && dancing(t) ? 50 + 40 * Math.sin(t * 9 + i * 3) : 0; });
  bulbs.forEach((b, i) => { b.visible = night(t) && (t < 39.1 || Math.floor(t * 4 + i) % 2 === 0) && t < 41.4 || (night(t) && t < 39.1); });
  lightsG.visible = night(t); dj.visible = t < 41.4; parked.forEach((p) => { p.visible = night(t); });
  lamps.forEach((g) => g.children.forEach((o) => { if (o.isLight) o.intensity = night(t) ? 26 : 0; }));
  // ----- class
  pose(scootC, { ...POSES.sit(t), x: 0, y: -.2, z: -.4, yaw: 0, face: 'smile' }); pose(meC, { ...POSES.sit(t), x: 5, y: -.2, z: -.4, yaw: -20, face: 'worry', head: [0, -40, 0] });
  classmates.forEach((k, i) => { const [x, z] = [[-5, -.4], [-5, 5.6], [0, 5.6], [5, 5.6], [10, 5.6]][i]; pose(k, { ...POSES.sit(t, i), x, y: -.2, z, yaw: 0, face: 'smile' }); });
  pose(teach, { ...POSES.point(t), x: -6, z: -9, yaw: 30, face: 'smile' });
  news.l.intensity = 20;
  return { shake: 0 };
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  for (const k in SETS) SETS[k].visible = k === shot.set;
  const ox = SETX[shot.set];
  scene.fog = null;
  if (shot.set === 'TOWN') {
    if (night(t)) setLook({ sky: '#1a1840', sun: .5, hemi: .55, ground: '#2a2a58', at: [0, 0, 0], shadow: [-30, 30, 30, -60] });
    else setLook({ ...DAY_LOOK, at: [-4, 0, 6], shadow: [-24, 24, 24, -30] });
    const dust = t > 10 && t < 13.8 ? smooth(10.4, 12.2, t) : (t > 37.3 && t < 39.3 ? .8 : 0);
    if (dust > 0) { scene.fog = new THREE.Fog('#c89b62', lerp(200, 4, dust), lerp(400, 40, dust)); scene.background.set('#b08050'); }
    if (t > 18.8 && t < 21.8) { scene.background.set('#ff7a3a'); stage.hemi.groundColor.set('#ff5020'); }   // midnight heat
    if (shot.rec) setLook({ sky: '#141826', sun: .35, hemi: .5, ground: '#202a40', at: [0, 0, -12], shadow: [-30, 30, 30, -60] });
  }
  if (shot.set === 'CLASS') setLook({ sky: '#efe3cf', sun: .9, hemi: 1.0, sunColor: '#fff6e6', ground: '#c9a27a', at: [1200, 0, -2] });
  if (shot.set === 'PHONE') setLook({ sky: '#2a2440', sun: .8, hemi: 1.0, sunColor: '#ffffff', ground: '#3a3460', at: [1500, 0, 0] });
  if (shot.set === 'BLACK') { setLook({ sky: '#000000', sun: 0, hemi: 0, at: [0, 0, 0] }); }
  if (shot.rec && scene.fog) scene.background.set('#6a5030');
  update(t);
  const c = camFrom(shot.cam, t);
  if (shot.fix) { const k = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let j = 0; j < 3; j++) c[j] = c[j + 3] + (c[j] - c[j + 3]) / k; }   // fix: c is where the lens really sits (style lock dollies back)
  camera.position.set(c[0] + ox, c[1], c[2]); camera.lookAt(c[3] + ox, c[4], c[5]);
  const z = shot.zoom ? lerp(shot.zoom[2], shot.zoom[3], smooth(shot.zoom[0], shot.zoom[1], t)) : 1;
  camera.zoom = z; camera.updateProjectionMatrix();
  camera.rotateZ((shot.rec ? 1.6 * Math.sin(t * 2.3) : -.8 * Math.sin(t * 1.1)) * D); camera.updateMatrixWorld();
  if (shot.set === 'BLACK') { scene.visible = false; stage.render(); scene.visible = true; } else stage.render();
  recG.style.display = shot.rec ? '' : 'none';
  tsEl.textContent = t < 39.1 ? '1:12 AM' : t < 44.1 ? '3:00 AM' : t < 49.2 ? '3:04 AM' : '3:06 AM';
  if (shot.set === 'BLACK') tsEl.textContent = 'VIDEO ENDED';
  caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
