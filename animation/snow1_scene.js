// ##################################################################################################
// #  SCENE   "In this town, every kid gets their own snowman" Part 1 (Dec 20 2026, Christmas Eve).   #
// #  Mister Buttons is my snowman. On Christmas Eve every snowman turns to face my house, Mom's      #
// #  snowman is standing in our hallway, and Buttons (nose gone) writes in the window frost:         #
// #  THEY ARE NOT SNOWMEN. Behind him every snowman smiles.                                          #
// #  Upgrades (person, Dec 20): every character wears a different outfit (OUTFITS kit: printed      #
// #  shirts, hats, hair, scarves, glasses, headphones, packs), a decorated Christmas town (string   #
// #  lights, wreaths, snowy roofs, a big tree, lamp garlands, presents), "In this town" said from   #
// #  frame 1 over the squats, then "huss, huss, huss".                                               #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur, LN = SPEC.lines;
const L = (i) => LN[i].start, LS = (i) => LN[i].say, LE = (i) => LN[i].end;
const WT = (w, n = 1) => { for (const x of WORDS) if (x[0].toLowerCase().replace(/[^a-z]/g, '') === w && --n === 0) return x[1]; return 0; };
const talk = (t, a, b, f = 'smile', on = 'happy') => t > a && t < b ? (Math.floor(t * 9) % 2 ? on : 'smile') : f;
FACES.cold = { eyes: 'shut', brow: -10, lift: 8, mouth: 'teeth' };
FACES.scaredL = { eyes: 'wide', brow: -24, lift: 22, mouth: 'o', look: [-30, 0] };

// ---------- captions / bursts / snow (same as freeze1 + look test)
function refCaptions(words, { y = 1090, size = 84 } = {}) {
  return words.map(([w, t0, t1]) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = w.replace(/[,.!?]+$/, '');
    el.style.fontSize = size + 'px'; el.style.fill = '#ffffff'; el.style.stroke = '#111'; el.style.strokeWidth = size * .12 + 'px'; el.style.paintOrder = 'stroke'; el.style.letterSpacing = '0'; svg.append(el);
    return (t) => { const a = t - t0, on = a >= 0 && t < t1; el.style.display = on ? '' : 'none'; const sc = a < .06 ? lerp(1.15, 1, a / .06) : 1; el.setAttribute('transform', `translate(540 ${y}) scale(${sc.toFixed(3)}) translate(0 ${(size * .35).toFixed(1)})`); };
  });
}
function snowfall(n, c, size, speed = 1.4) {
  const r = rng(21), base = [], pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) base.push([r() * size[0] - size[0] / 2, r() * size[1], r() * size[2] - size[2] / 2, r() * TAU, .6 + r() * .8]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: .13, transparent: true, opacity: .95, depthWrite: false })); pts.frustumCulled = false; scene.add(pts);
  return (t, at) => { for (let i = 0; i < n; i++) { const [x, y, z, ph, s] = base[i];
    pos[i * 3] = at[0] + x + .6 * Math.sin(t * .9 + ph); pos[i * 3 + 1] = at[1] + ((y - t * speed * s) % size[1] + size[1]) % size[1]; pos[i * 3 + 2] = at[2] + z + .4 * Math.cos(t * .7 + ph); }
    geo.attributes.position.needsUpdate = true; };
}
function overlay(color) { const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('width', 1080); r.setAttribute('height', 1920); r.style.fill = color; r.style.opacity = 0; svg.prepend(r); return (o) => { r.style.opacity = o.toFixed(3); }; }

// ---------- OUTFITS: a different look for every character, every video. outfit(seed) -> makeKid spec + print
const PAL = ['#e0262b', '#2f7be0', '#3fb65a', '#ffc627', '#ff6fa5', '#8d55ff', '#ff8a1f', '#16a3a3', '#f2f2f2', '#2b2b35', '#7a4a2a', '#c8102e', '#0e6b3b', '#a7d8ff'];
const SKINS = ['#f5c79f', '#e8b48a', '#c98e62', '#a8714a', '#7a4f33', '#ffd9b8'];
const HAIRS = ['short', 'swoop', 'curly', 'spiky', 'bob', 'long', 'buns', 'pony'], HAIRC = ['#3a2214', '#1e1410', '#6b3a1f', '#e8c36a', '#b5501f', '#111111', '#f2a0c8', '#9a9aa4'];
const PRINTS = {
  plaid: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; c.globalAlpha = .55; for (let i = 0; i < 128; i += 32) { c.fillRect(i, 0, 12, 128); c.fillRect(0, i, 128, 12); } c.globalAlpha = .25; c.fillStyle = '#000'; for (let i = 16; i < 128; i += 32) { c.fillRect(i, 0, 3, 128); c.fillRect(0, i, 128, 3); } c.globalAlpha = 1; },
  stripes: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; for (let y = 0; y < 128; y += 32) c.fillRect(0, y, 128, 14); },
  dots: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; for (let y = 16; y < 128; y += 32) for (let x = (y / 32 % 2) * 16 + 8; x < 128; x += 32) { c.beginPath(); c.arc(x, y, 7, 0, TAU); c.fill(); } },
  sweater: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; c.fillRect(0, 10, 128, 8); c.fillRect(0, 110, 128, 8); c.font = '900 40px sans-serif'; c.textAlign = 'center'; c.fillText('❄', 64, 78); for (let x = 4; x < 128; x += 16) { c.fillRect(x, 26, 8, 8); c.fillRect(x + 8, 92, 8, 8); } },
  zigzag: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.strokeStyle = b; c.lineWidth = 9; for (let y = 20; y < 128; y += 40) { c.beginPath(); for (let x = 0; x <= 128; x += 16) c.lineTo(x, y + (x / 16 % 2 ? 12 : -12)); c.stroke(); } },
  logo: (c, a, b, s) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; c.font = '900 46px sans-serif'; c.textAlign = 'center'; c.fillText(['★', '23', '⚡', '♥', 'GO', '7', '☺'][s % 7], 64, 82); },
  camo: (c, a, b, s) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); const r = rng(s); for (let i = 0; i < 18; i++) { c.fillStyle = [b, '#00000033', '#ffffff22'][i % 3]; c.beginPath(); c.ellipse(r() * 128, r() * 128, 10 + r() * 18, 6 + r() * 10, r() * 3, 0, TAU); c.fill(); } },
  hearts: (c, a, b) => { c.fillStyle = a; c.fillRect(0, 0, 128, 128); c.fillStyle = b; c.font = '900 30px sans-serif'; c.textAlign = 'center'; for (let y = 30; y < 140; y += 42) for (let x = 20; x < 140; x += 42) c.fillText('♥', x + (y % 84 ? 0 : 20), y); },
};
function outfit(seed, over = {}) {
  const r = rng(seed * 7 + 3), pick = (a) => a[Math.floor(r() * a.length)];
  const shirt = pick(PAL); let accent = pick(PAL); if (accent === shirt) accent = '#ffffff';
  const s = { skin: pick(SKINS), shirt, pants: pick(['#2e3f66', '#3a3f55', '#1e1e24', '#5a4632', '#6d8fbf', '#7a2a3a']), shoes: pick(['#f2f2f2', '#222', '#e0453a', '#2f7be0', '#7a4a2a']), hoodie: r() < .45, face: { brow: '#2a1a10', blush: r() < .4, freckles: r() < .25 } };
  const hair = pick(HAIRS); s.hair = [hair, pick(HAIRC)]; if (['long', 'buns', 'pony', 'bob'].includes(hair) && r() < .5) s.skirt = pick(PAL);
  if (r() < .35) { s.hat = [r() < .7 ? 'beanie' : 'cap', pick(PAL), '#ffffff']; if (s.hat[0] === 'beanie') delete s.hair; }
  if (r() < .2) s.glasses = '#2b2b2b'; if (r() < .25) s.pack = pick(PAL);
  return { spec: { ...s, ...over }, print: over.print || [pick(Object.keys(PRINTS)), shirt, accent, seed], scarf: r() < .55 ? pick(PAL) : null, phones: r() < .15 ? pick(PAL) : null };
}
function dress(K, o) {
  if (o.print && o.print[0] !== 'none') {
    const [name, a, b, sd] = o.print, map = paint(128, 128, (c) => PRINTS[name](c, a, b, sd)); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 1);
    const old = K.trunk.children.find((m) => m.isMesh).material, mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .7, vertexColors: true, map });
    const swap = (root, deep) => root.traverse((m) => { if (m.isMesh && m.material === old) m.material = mat; });
    swap(K.trunk); }
  if (o.scarf) { add(K.trunk, once('scarf', () => { const g = new THREE.TorusGeometry(.66, .22, 12, 36); g.rotateX(Math.PI / 2); g.scale(1, .85, .8); return shaded(g, .2); }), plastic(o.scarf, { rough: .9 }), 0, 1.98, .02); add(K.trunk, block(.42, 1.0, .16, { r: .07 }), plastic(o.scarf, { rough: .9 }), .45, 1.45, .56, 0, 0, 6); }
  if (o.phones) { add(K.head, once('phones', () => shaded(new THREE.TorusGeometry(.98, .08, 8, 30, Math.PI), .1)), o.phones, 0, .05, 0, 0, 90, 0); for (const s of [-1, 1]) add(K.head, tube(.3, .22), o.phones, s * .98, .05, 0, 0, 0, 90); }
  return K;
}
const person = (parent, seed, over = {}, sc = 1) => { const o = outfit(seed, over), k = dress(makeKid(o.spec), o); k.root.scale.setScalar(sc); parent.add(k.root); return k; };

// ---------- snowmen
function snowman(parent, x, z, yaw = 0, { s = 1, hat = 'top', scarf = '#e0262b', seed = 1 } = {}) {
  const g = group(parent, x, 0, z); g.rotation.y = yaw * D; const body = group(g); body.scale.setScalar(s); const snow = plastic('#f4f8ff', { rough: .9 }), coal = '#1b1b22';
  add(body, ball(1.5, { shade: .18 }), snow, 0, 1.3, 0); add(body, ball(1.1, { shade: .15 }), snow, 0, 3.4, 0);
  const head = group(body, 0, 4.85, 0); add(head, ball(.82, { shade: .12 }), snow);
  for (const xx of [-1, 1]) add(head, ball(.1), coal, xx * .28, .18, .72);
  const nose = add(head, once('carrot', () => shaded(new THREE.ConeGeometry(.12, .7, 12).rotateX(Math.PI / 2), .1)), '#ff7a1a', 0, 0, 1.08);
  const mouth = group(head), grin = group(head);
  for (let i = 0; i < 5; i++) { const a = (i - 2) * .32; add(mouth, ball(.06), coal, Math.sin(a) * .42, -.3 + (1 - Math.cos(a)) * .3, .7); }
  for (let i = 0; i < 11; i++) { const a = (i - 5) * .2; add(grin, ball(.07), coal, Math.sin(a) * .6, -.38 + (1 - Math.cos(a)) * .55, .58 + .1 * Math.cos(a)); }
  { const red = new THREE.MeshBasicMaterial({ color: '#ff2a2a' }); for (const xx of [-1, 1]) { add(grin, ball(.13), red, xx * .28, .18, .74); add(grin, block(.36, .07, .07, { r: .02 }), coal, xx * .3, .4, .74, 0, 0, -xx * 24); } }
  grin.visible = false;
  for (let i = 0; i < 3; i++) add(body, ball(.1), coal, 0, 2.9 + i * .4, 1.05 - Math.abs(i - 1) * .05);
  if (scarf) { add(body, once('smscarf', () => { const q = new THREE.TorusGeometry(.78, .2, 10, 30); q.rotateX(Math.PI / 2); return shaded(q, .2); }), plastic(scarf, { rough: .9 }), 0, 4.15, 0); add(body, block(.4, 1.2, .14, { r: .06 }), plastic(scarf, { rough: .9 }), .5, 3.6, .78, 0, 0, 8); }
  if (hat === 'top') { add(head, tube(.85, .08, { seg: 24 }), '#18181f', 0, .62, 0); add(head, tube(.52, .9, { seg: 24 }), '#18181f', 0, 1.1, 0); add(head, tube(.53, .16, { seg: 24 }), '#c8102e', 0, .74, 0); }
  if (hat === 'beanie') { add(head, ball(.78), plastic(scarf || '#2f7be0', { rough: .8 }), 0, .32, 0).scale.set(1, .7, 1); add(head, ball(.22), '#ffffff', 0, .9, 0); }
  const arms = [-1, 1].map((sd) => { const a = group(body, sd * 1.0, 3.6, 0); add(a, tube(.06, 1.8, { top: .03 }), '#5a3a22', 0, .9, 0); add(a, tube(.04, .5), '#5a3a22', 0, 1.5, 0, 0, 0, sd * 40); a.rotation.z = sd * -1.1; return a; });
  return { g, body, head, nose, mouth, grin, arms };
}

// ---------- the Christmas street (x = 0): snowy, string lights, wreaths, a big tree
function lights(parent, pts, n, k = 1.6) { const cols = ['#ff3b3b', '#3bff6a', '#ffd23f', '#3bb0ff', '#ff6bd6']; for (let i = 0; i < n; i++) { const u = i / (n - 1) * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(u)), f = u - j, p = pts[j].map((v, q) => lerp(v, pts[j + 1][q], f));
  add(parent, ball(.11, { shade: 0 }), glowing(cols[i % 5], k), p[0], p[1] - .12 * Math.sin(f * Math.PI), p[2]).castShadow = false; } }
function xmasHouse(parent, x, z, yaw, color, roof) {
  const h = PROPS.house(parent, x, z, yaw, color, roof);
  for (const s of [-1, 1]) add(h, block(6.8, .32, 9.7, { r: .14, shade: 0 }), plastic('#f7fbff', { rough: .95 }), s * 2.55, 11.22, 0, 0, 0, s * -41);
  lights(h, [[-4.9, 8.9, 4.95], [0, 13.1, 4.95], [4.9, 8.9, 4.95]], 26); lights(h, [[-4.5, 9.0, 4.3], [4.5, 9.0, 4.3]], 14);
  const wr = group(h, -2.4, 3.9, 4.35); add(wr, once('wreath', () => shaded(new THREE.TorusGeometry(.5, .17, 10, 24), .2)), '#1f7a3a'); add(wr, ball(.12), '#e0262b', 0, -.5, .1);
  h.traverse((m) => { if (m.isMesh && m.material.color && m.material.color.getHexString() === 'a9dcf7') m.material = glowing('#ffcf86', 1.1); });
  return h;
}
function lamp(parent, x, z) { const g = group(parent, x, 0, z); add(g, tube(.14, 8), '#2b2f3d', 0, 4, 0); add(g, ball(.42), glowing('#ffd08a', 2), 0, 8.2, 0); add(g, once('garl', () => shaded(new THREE.TorusGeometry(.32, .12, 8, 20), .2)), '#1f7a3a', 0, 6.6, 0, 90, 0, 0);
  add(g, block(.1, 1.2, .7, { r: .04 }), '#e0262b', .3, 7.1, 0); const l = new THREE.PointLight('#ffc070', 0, 18, 1.6); l.position.set(0, 7.8, 0); g.add(l); g.l = l; return g; }
function xmasTree(parent, x, z, s = 1) { const g = group(parent, x, 0, z); g.scale.setScalar(s); add(g, tube(.5, 2, { top: .4 }), '#6b4228', 0, 1, 0);
  for (const [y, r, h] of [[3.2, 3.6, 3.4], [5.4, 2.8, 3], [7.4, 2, 2.6], [9.1, 1.2, 2]]) add(g, once('cone' + r, () => shaded(new THREE.ConeGeometry(r, h, 18), .25)), '#1f7a3a', 0, y, 0);
  const cols = ['#ff3b3b', '#ffd23f', '#3bb0ff', '#ff6bd6', '#ffffff'], rr = rng(4); for (let i = 0; i < 46; i++) { const y = 2 + rr() * 8, rad = 3.4 * (1 - (y - 1.6) / 9.6) + .1, a = rr() * TAU; add(g, ball(.16, { shade: 0 }), glowing(cols[i % 5], 1.7), Math.cos(a) * rad, y, Math.sin(a) * rad).castShadow = false; }
  add(g, ball(.5, { shade: 0 }), glowing('#ffe27a', 2.6), 0, 10.4, 0); return g; }
function present(parent, x, z, c, b) { const g = group(parent, x, 0, z); add(g, block(1, .9, 1, { r: .06 }), c, 0, .45, 0); add(g, block(1.04, .92, .2, { r: .03 }), b, 0, .46, 0); add(g, block(.2, .92, 1.04, { r: .03 }), b, 0, .46, 0); add(g, ball(.18), b, 0, .95, 0); return g; }

const ST = group(scene, 0, 0, 0);
add(ST, block(240, 1, 200, { r: .02, shade: 0 }), plastic('#eef3fb', { rough: .95 }), 0, -.5, 0).castShadow = false;
add(ST, block(9, 1, 200, { r: .02, shade: 0 }), '#5a5d68', 0, -.44, 0).castShadow = false;
for (const sd of [-1, 1]) add(ST, block(3, 1, 200, { r: .1, shade: 0 }), '#cfd4de', sd * 6, -.3, 0).castShadow = false;
for (let z = -90; z < 90; z += 5) add(ST, block(.3, .04, 2.4, { r: .01, shade: 0 }), '#ffffff', 0, .08, z).castShadow = false;
const HOUSES = [[-15, 6, '#f2d27a', '#8c3b3b'], [-15, -12, '#a0c8e8', '#3a4a7a'], [-15, 24, '#e8a0a0', '#5a2a2a'], [15, -4, '#b4e0a0', '#2f5a3a'], [15, 14, '#c8b4e8', '#4a3a6a'], [15, -22, '#f4f4f4', '#8c3b3b'], [-15, -30, '#ffd9a8', '#7a4a2a'], [15, 32, '#9fd8d2', '#2a4a5a']];
const houses = HOUSES.map(([x, z, c, r]) => xmasHouse(ST, x, z, x < 0 ? 90 : -90, c, r));
const MYHOUSE = houses[3];                                                     // mine: the green one at x 15, z -4 (front faces -x)
const lamps = [[-8.4, 14], [8.4, 4], [-8.4, -6], [8.4, -16], [-8.4, -26], [8.4, 24]].map(([x, z]) => lamp(ST, x, z));
xmasTree(ST, -24, 40, 1.4); xmasTree(ST, 26, -40, 1.2);
[[-11.5, 3, '#e0262b', '#ffd23f'], [-11, 4.6, '#2f7be0', '#ffffff'], [12, -6.4, '#3fb65a', '#e0262b'], [11.6, -1.6, '#8d55ff', '#ffd23f']].forEach(([x, z, c, b]) => present(ST, x, z, c, b));
for (const z of [-40, -20, 0, 20, 40]) for (const sd of [-1, 1]) { const f = group(ST, sd * 9.6, 0, z); for (let i = 0; i < 6; i++) add(f, block(.25, 1.6, .25, { r: .05 }), '#ffffff', 0, .8, i * 1.4 - 3.5); add(f, block(.12, .2, 8, { r: .03 }), '#ffffff', 0, 1.2, 0); }
const sky = add(scene, new THREE.SphereGeometry(230, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#1a1f4a'); g.addColorStop(.45, '#3a3f7a'); g.addColorStop(.52, '#8a6aa0'); g.addColorStop(1, '#8a6aa0'); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) }));
sky.castShadow = false; sky.renderOrder = -2;

// people + snowmen on the street (each with its own outfit)
const ME_O = { shirt: '#e0262b', hoodie: true, pants: '#2e3f66', hat: ['beanie', '#2f7be0', '#ffffff'], shoes: '#f2f2f2', skin: '#f5c79f', face: { brow: '#3a2214' }, print: ['sweater', '#e0262b', '#ffffff', 5] };
const me = person(ST, 0, ME_O);
const buttons = snowman(ST, 0, 0, 0, { hat: 'top', scarf: '#2f7be0' });
const kids = [11, 12, 13, 14, 15, 16].map((sd) => person(ST, sd));
const kidMen = kids.map((k, i) => snowman(ST, 0, 0, 0, { hat: ['beanie', 'top', 'beanie', 'none', 'top', 'beanie'][i], scarf: PAL[(i * 3 + 1) % PAL.length], s: .85 + (i % 3) * .08 }));
const goal = group(ST, -3, 0, -34); for (const sd of [-1, 1]) add(goal, tube(.12, 4), '#ffffff', sd * 3.6, 2, 0); add(goal, tube(.12, 7.2), '#ffffff', 0, 4, 0, 0, 0, 90);
const ball1 = add(ST, ball(.4, { shade: .1 }), '#ffffff', 0, 0, 0); add(ball1, ball(.41), plastic('#111', { rough: .5 })).scale.set(.3, 1.02, 1.02);
// the street of watching snowmen (night), in front of my house
const watchers = []; for (let i = 0; i < 14; i++) { const z = -34 + i * 5.2, x = i % 2 ? -10.6 : 10.8 + (i % 3) * .4; if (Math.abs(z + 4) < 4 && x > 0) continue; watchers.push(snowman(ST, x, z, 0, { hat: ['top', 'beanie', 'none'][i % 3], scarf: PAL[i % PAL.length], s: .9 + (i % 4) * .06 })); }

// ---------------- MY ROOM (x = 1200): night, string lights, frosty window, door open to the hallway
const ROOM = group(scene, 1200, 0, 0);
{ const tex = paint(64, 64, (c) => { c.fillStyle = '#5a78b8'; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(255,255,255,.1)'; for (let x = 0; x < 64; x += 16) c.fillRect(x, 0, 6, 64); });
  add(ROOM, block(14, .4, 16, { r: .02, shade: 0 }), '#a8784a', 0, -.2, 0).castShadow = false;
  add(ROOM, block(14, 9, .4, { r: .02 }), plastic('#ffffff', { map: tex }), 0, 4.5, -8);
  add(ROOM, block(.4, 9, 16, { r: .02 }), plastic('#ffffff', { map: tex }), -7, 4.5, 0);
  for (const [z, w] of [[-5.6, 4.8], [5.6, 4.8]]) add(ROOM, block(.4, 9, w, { r: .02 }), plastic('#ffffff', { map: tex }), 7, 4.5, z);   // right wall with a door gap at z 0
  add(ROOM, block(.4, 2.6, 6.4, { r: .02 }), plastic('#ffffff', { map: tex }), 7, 7.7, 0);
  add(ROOM, block(5, .1, 4, { r: .05, shade: 0 }), '#c84a5a', 0, .05, 1).castShadow = false;
  const b = group(ROOM, -3.6, 0, -4.4); add(b, block(3.4, .9, 6, { r: .1 }), '#8a5a35', 0, .6, 0); add(b, block(3.2, .6, 5.6, { r: .2 }), '#ffffff', 0, 1.3, 0); add(b, block(3.3, .32, 4, { r: .14 }), '#2f7be0', 0, 1.66, .8); add(b, block(2.2, .4, 1, { r: .2 }), '#ffffff', 0, 1.8, -2.3);
  lights(ROOM, [[-6.7, 8.4, -7.7], [6.7, 8.4, -7.7]], 24, 2); lights(ROOM, [[-6.7, 8.4, -7.6], [-6.7, 8.4, 7.6]], 22, 2);
  PROPS.poster(ROOM, 3.6, 5.6, -7.75, 0, (c, w, h) => { c.fillStyle = '#16324f'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23f'; c.font = '900 64px sans-serif'; c.textAlign = 'center'; c.fillText('⚽', w / 2, h * .45); c.font = '900 34px sans-serif'; c.fillText('GOALIE', w / 2, h * .75); });
  xmasTree(ROOM, 4.4, -5.6, .32); }
const roomWin = group(ROOM, -6.78, 5.2, 2); roomWin.rotation.y = 90 * D;
for (const [w, h, x, y] of [[4.2, .3, 0, 2.0], [4.2, .3, 0, -2.0], [.3, 4.2, -2, 0], [.3, 4.2, 2, 0], [.16, 4, 0, 0]]) add(roomWin, block(w, h, .3, { r: .05 }), '#ffffff', x, y, 0);
const winGlass = add(roomWin, new THREE.PlaneGeometry(3.9, 3.9), new THREE.MeshBasicMaterial({ map: paint(256, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#0d1640'); g.addColorStop(1, '#2a3a7a'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); c.fillStyle = 'rgba(230,240,255,.35)'; for (let i = 0; i < 300; i++) c.fillRect(Math.random() * 256, 200 + Math.random() * 56, 2, 2); }) }), 0, 0, -.02);
const hall = group(ROOM, 11, 0, 0); add(hall, block(8, .4, 6.4, { r: .02, shade: 0 }), '#8a6040', 0, -.2, 0); add(hall, block(.4, 9, 6.4, { r: .02 }), '#c9b48a', 4, 4.5, 0); add(hall, block(8, 9, .4), '#c9b48a', 0, 4.5, -3.2); add(hall, block(8, 9, .4), '#c9b48a', 0, 4.5, 3.2);
const hallLight = new THREE.PointLight('#ffd9a0', 30, 14, 1.6); hallLight.position.set(1, 7.5, 0); hall.add(hallLight);
const momMan = snowman(hall, 1.6, 0, -90, { hat: 'none', scarf: '#ff6fa5', s: .95 });
const MOM = person(ROOM, 40, { shirt: '#3fb6a8', skirt: '#2e3f66', hair: ['long', '#6b3a1f'], face: { brow: '#6b3a1f', blush: true }, pack: false, print: ['dots', '#3fb6a8', '#ffffff', 2] }, 1.15);
const meR = person(ROOM, 0, { ...ME_O, hat: undefined, hair: ['swoop', '#3a2214'], print: ['plaid', '#2f7be0', '#1b2b5a', 3] });

// ---------------- AT THE WINDOW (x = 2400): inside looking out; Buttons outside; the frost words; the street of snowmen behind him
const WIN = group(scene, 2400, 0, 0);
for (const [w, h, x, y] of [[60, 40, 0, -17], [60, 40, 0, 31.7], [26, 12, -15, 5.5], [26, 12, 15, 5.5]]) add(WIN, block(w, h, .6, { r: .05 }), '#5a78b8', x, y, 0);
for (const [w, h, x, y] of [[4.6, .4, 0, 11.5], [4.6, .4, 0, 3.0], [.4, 8.8, -2.1, 7.25], [.4, 8.8, 2.1, 7.25]]) add(WIN, block(w, h, .5, { r: .05 }), '#ffffff', x, y, .2);
add(WIN, block(5.2, .4, 1.4, { r: .08 }), '#ffffff', 0, 2.9, .7);
const frostTex = (txt) => paint(512, 900, (c) => { c.fillStyle = 'rgba(232,242,255,.3)'; c.fillRect(0, 0, 512, 900); const r = rng(8); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${(r() * .25).toFixed(2)})`; c.beginPath(); c.arc(r() * 512, r() * 900, 2 + r() * 8, 0, TAU); c.fill(); }
  c.lineCap = c.lineJoin = 'round'; txt.forEach((s, i) => { const y = 120 + i * 195, z = Math.min(130, 470 / (s.length * .92)); chalk(c, s, 256, y, z * 1.06, 'rgba(255,255,255,.9)', 3 + i); chalk(c, s, 256, y, z, '#101a3e', 3 + i); }); });
const FROST = [[], ['THEY'], ['THEY', 'ARE'], ['THEY', 'ARE', 'NOT'], ['THEY', 'ARE', 'NOT', 'SNOWMEN']].map(frostTex);
const frost = add(WIN, new THREE.PlaneGeometry(4, 8.3), new THREE.MeshBasicMaterial({ map: FROST[0], transparent: true, depthWrite: false }), 0, 7.25, .1); frost.castShadow = false; frost.renderOrder = 2;
const outside = group(WIN, 0, 0, -1);
add(outside, block(200, 1, 160, { r: .02, shade: 0 }), plastic('#dfe7f5', { rough: .95 }), 0, -.5, -80).castShadow = false;
const bWin = snowman(outside, 0, -2.6, 0, { hat: 'top', scarf: '#2f7be0' }); bWin.g.position.y = 1.6; add(outside, ball(2.4, { shade: .1 }), '#eef3fb', 0, -.4, -2.6).scale.set(1.6, .9, 1.4);
const crowd = []; for (let i = 0; i < 16; i++) { const z = -14 - Math.floor(i / 4) * 7 - (i % 2) * 2, x = ((i % 4) - 1.5) * 6 + (Math.floor(i / 4) % 2) * 2.5; crowd.push(snowman(outside, x, z, 0, { hat: ['top', 'beanie', 'none', 'top'][i % 4], scarf: PAL[(i * 5) % PAL.length], s: .95 + (i % 3) * .07 })); }
[[-22, -40, '#e8a0a0', '#5a2a2a'], [16, -46, '#a0c8e8', '#3a4a7a']].forEach(([x, z, c, r]) => xmasHouse(outside, x, z, 0, c, r));
const meW = person(WIN, 0, { ...ME_O, hat: undefined, hair: ['swoop', '#3a2214'], print: ['plaid', '#2f7be0', '#1b2b5a', 3] });

const snow = snowfall(1500, [0, 0, 0], [60, 24, 60]);
const caps = refCaptions(WORDS);
const coldTint = overlay('#bfe6ff');
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const NIGHT = L(5);                                       // Christmas Eve
const TURN = WT('turned') - .1;
const TAP = WT('tapped') + .1;
const SMILE = WT('smiled') - .05;

// ---------------- shots   cam: [t, cx, cy, cz, lx, ly, lz] (real lens position, set-local x)
const SHOTS = [
  { t0: 0, set: 'ST', opener: true, cam: [[0, 5.4, 5.6, 12, .8, 3.4, -1], [2.06, 4.8, 5.2, 10.6, .8, 3.4, -1]] },          // squats next to Mister Buttons, "In this town"
  { t0: 2.06, set: 'ST', opener: true, cam: [[2.06, -6, 7, 16, 4, 3.4, -10], [L(2), -5, 6.6, 14, 4, 3.4, -10]] },     // huss huss huss
  { t0: L(2), set: 'ST', cam: [[L(2), 7, 4.4, -4, 1, 3, 10], [WT('carry'), 6.4, 4.2, -3, 1, 3, 8]] },                     // walk us to school
  { t0: WT('carry'), set: 'ST', cam: [[WT('carry'), 13, 4, 8, 1, 3, 6], [WT('goalie') - .1, 13, 4, 4, 1, 3, 2]] },   // carry our backpacks
  { t0: WT('goalie') - .1, set: 'ST', cam: [[WT('goalie') - .1, 2, 3, -24, -3, 3, -34], [L(3), 1.4, 3, -25, -3, 3, -34]] },       // play goalie
  { t0: L(3), set: 'ST', cam: [[L(3), 1.6, 5.6, 5.6, 0, 4.9, 0], [WT('hes'), 1.2, 5.5, 4.6, 0, 4.9, 0]] },              // Mister Buttons
  { t0: WT('hes'), set: 'ST', cam: [[WT('hes'), 5, 4.2, 7.6, 1, 3.4, 0], [L(4), 4.4, 4.2, 6.8, 1, 3.4, 0]] },          // best snowman in town
  { t0: L(4), set: 'ST', cam: [[L(4), 5.4, 5, 8, .8, 3.8, .4], [L(5), 4.6, 4.9, 7, .8, 3.8, .4]] },              // the best hugs, freezing
  { t0: L(5), set: 'ST', night: true, cam: [[L(5), -4, 9, 26, 6, 3, -6], [TURN + .6, -3.4, 8.6, 23, 6, 3, -6]] },          // Christmas Eve, the snowmen turn
  { t0: TURN + .6, set: 'ST', night: true, cam: [[TURN + .6, -1, 3.2, 2, -10.6, 4.4, -12], [L(6), -1.6, 3.2, 2.6, -10.6, 4.4, -12]] },   // they face my house
  { t0: L(6), set: 'ST', night: true, cam: [[L(6), -2, 2.4, 15, 15, 4.4, -4], [L(7), -1, 2.6, 14, 15, 4.8, -4]] },          // all of them, my house
  { t0: L(7), set: 'ROOM', night: true, cam: [[L(7), -6.2, 5.4, .6, -1.6, 4.4, -3.6], [L(8), -5.9, 5.3, .1, -1.6, 4.4, -3.6]] },  // Mom: it's nothing, sweetie
  { t0: L(8), set: 'ROOM', night: true, cam: [[L(8), -2.6, 4, -1.6, 12, 3.6, 0], [L(9), -.6, 4, -1, 12, 3.8, 0]] },      // her snowman in our hallway
  { t0: L(9), set: 'ROOM', night: true, cam: [[L(9), 3, 5.2, 7, -5.4, 4.4, -1], [L(10), 2.2, 5, 6, -5.4, 4.4, -1]] },  // something tapped on my window
  { t0: L(10), set: 'WIN', night: true, cam: [[L(10), .4, 6.6, 6.4, 0, 6.4, -2.6], [L(11), .3, 6.6, 5.2, 0, 6.4, -2.6]] },   // Mister Buttons, nose gone
  { t0: L(11), set: 'WIN', night: true, cam: [[L(11), 3.6, 6.4, 6, 0, 7, -1], [L(12), 3.2, 6.6, 5.4, 0, 7, -1]] },       // he wrote in the frost
  { t0: L(12), set: 'WIN', night: true, cam: [[L(12), 0, 7.25, 9.6, 0, 7.25, 0], [L(13), 0, 7.25, 8.8, 0, 7.25, 0]] },       // THEY ARE NOT SNOWMEN
  { t0: L(13), set: 'WIN', night: true, cam: [[L(13), .2, 7, 7.4, 0, 6.6, -6], [SMILE, .1, 6.8, 5.4, 0, 6, -14]] },
  { t0: SMILE, set: 'WIN', night: true, cam: [[SMILE, 1.8, 7.4, -4, 0, 7.8, -16], [VO + 1, 1.4, 7.2, -5.4, 0, 7.6, -16]] },   // the grins, from outside   // behind him, every snowman smiled
];
const SETX = { ST: 0, ROOM: 1200, WIN: 2400 }, SETS = { ST, ROOM, WIN };

function update(t, shot) {
  const night = !!shot.night;
  // ----- me + Mister Buttons on the street (day)
  if (t < 3) pose(me, { ...OPENERS.franticSquats(t), x: 2.2, z: 1.2, yaw: 30 });
  else if (t < L(3)) pose(me, { ...POSES.run(t * 7), x: -1.2, z: lerp(14, 2, clamp((t - L(2)) / 3)), yaw: 180, face: 'happy' });
  else if (t < L(4)) pose(me, { ...POSES.stand(t), x: 2.2, z: 1.2, yaw: -40, face: t > WT('hes') ? 'happy' : 'smile', armR: t > WT('hes') ? [150, 20, 20] : [10, 6, 8] });
  else pose(me, { ...POSES.stand(t), x: 1.5, z: .9, yaw: -60, face: 'cold', armL: [84, -30, 50], armR: [84, -30, 50], lean: 8 });
  me.root.visible = !night;
  buttons.g.position.set(0, .4 * Math.abs(Math.sin(t * 5)) * (t < 3 ? 1 : 0), 0); buttons.g.rotation.y = (t < L(4) ? 20 : 50) * D;
  buttons.arms[1].rotation.z = t > WT('hes') && t < L(4) ? -2.4 + .3 * Math.sin(t * 12) : (t > L(4) ? -1.9 : -1.1 + .25 * Math.sin(t * 6));
  buttons.arms[0].rotation.z = t > L(4) ? 1.9 : 1.1; buttons.g.visible = !night;
  // ----- kids + their snowmen: walking to school, carrying backpacks, goalie
  kids.forEach((k, i) => { const lane = i % 2 ? -2.6 : 1.4, z0 = 20 - i * 3.4; const z = z0 - (t - L(2)) * 2.2;
    pose(k, { ...POSES.run(t * 7 + i), x: lane + 3.6, z, yaw: 180, face: ['happy', 'smile', 'grin'][i % 3] }); k.root.visible = !night && t > L(2) && t < WT('goalie') - .1;
    const m = kidMen[i]; m.g.position.set(lane + 1.2, .35 * Math.abs(Math.sin(t * 6 + i)), z + .4); m.g.rotation.y = Math.PI; m.g.visible = k.root.visible; });
  { const shooter = kids[0], keeper = kidMen[1]; if (t >= WT('goalie') - .1 && t < L(3)) { const a = t - (WT('goalie') - .1);
      pose(shooter, { ...(a < .35 ? POSES.run(t * 9) : POSES.stand(t)), x: -2, z: -24, yaw: 180, face: 'go', legR: a > .3 && a < .6 ? [-70, 4, 10] : [0, 0, 0] }); shooter.root.visible = true;
      keeper.g.visible = true; keeper.g.position.set(-3 + lerp(0, 2.2, smooth(.5, .8, a)), .5 * Math.sin(Math.PI * clamp((a - .5) / .5)), -33); keeper.g.rotation.set(0, 0, -.5 * smooth(.5, .8, a));
      ball1.visible = true; const k = clamp((a - .45) / .4); ball1.position.set(lerp(-2, -1, k), .4 + 2.6 * Math.sin(Math.PI * k * .8), lerp(-23, -32.4, k)); } else { ball1.visible = false; keeper.g.rotation.set(0, 0, 0); } }
  // ----- backpacks carried by snowmen (the 'carry' beat): snowman arms up
  kidMen.forEach((m) => { m.arms[0].rotation.z = 1.1; m.arms[1].rotation.z = -1.1; });
  // ----- night: every snowman turns to face my house (x 15, z -4)
  watchers.forEach((w, i) => { const tx = 15 - w.g.position.x, tz = -4 - w.g.position.z, face = Math.atan2(tx, tz), away = face + Math.PI;
    const k = smooth(TURN + i * .02, TURN + .5 + i * .02, t); w.g.rotation.y = lerp(away, face, k); w.g.visible = night; w.grin.visible = false; w.mouth.visible = true; });
  // ----- my room: Mom tucks me in; her snowman in the hallway
  pose(meR, { ...POSES.sit(t), x: -3.6, y: .2, z: -5.6, yaw: 0, face: t > L(8) ? 'scared' : 'worry', head: t > L(8) && t < L(9) ? [0, 70, 0] : t > L(9) ? [0, -70, 0] : [0, 0, 0] });
  pose(MOM, { ...POSES.stand(t), x: -1, z: -2.6, yaw: -110, face: talk(t, LS(7), LE(7), 'smile', 'happy'), armR: [40, 10, 30] });
  MOM.root.visible = t < L(8);
  momMan.g.visible = true; momMan.head.rotation.y = t > L(8) + 1.2 ? -.5 * smooth(L(8) + 1.2, L(8) + 1.8, t) : 0;
  // ----- the window: Buttons taps, no nose, writes in the frost; the snowmen behind him smile
  bWin.nose.visible = false; bWin.g.position.set(0, 1.6, -2.6);
  bWin.arms[1].rotation.z = t >= L(11) && t < L(12) + .4 ? -2.5 + .25 * Math.sin(t * 14) : (t > L(10) - .3 && t < L(10) + .4 ? -2.6 + .4 * Math.sin(t * 30) : -1.1);
  const fi = t < L(11) ? 0 : t < L(12) ? 1 + Math.min(2, Math.floor((t - L(11)) / ((L(12) - L(11)) / 3))) : 4; frost.material.map = FROST[fi]; frost.material.opacity = 1 - .7 * smooth(SMILE - .3, SMILE + .2, t);
  crowd.forEach((c, i) => { c.grin.visible = t > SMILE + i * .03; c.mouth.visible = !c.grin.visible; c.g.rotation.y = 0; });
  bWin.grin.visible = false; bWin.mouth.visible = true;
  pose(meW, { ...POSES.stand(t), x: 1.6, z: 3.4, yaw: 200, face: t > SMILE ? 'scared' : 'shock' }); meW.root.visible = false;
  coldTint(t > L(4) && t < L(5) ? .16 : 0);
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t), ox = SETX[shot.set];
  for (const k in SETS) SETS[k].visible = k === shot.set;
  sky.visible = !!shot.night && shot.set !== 'ROOM';
  if (!shot.night) setLook({ ...DAY_LOOK, sky: '#bfe0ff', sun: 1.4, hemi: .8, sunColor: '#ffe4c0', ground: '#c8d4e8', at: [ox, 0, 0], shadow: [-30, 30, 30, -40] });
  else if (shot.set === 'ROOM') setLook({ sky: '#141826', sun: .2, hemi: .55, sunColor: '#9fb4ff', ground: '#3a2a3a', at: [ox, 0, 0], shadow: [-10, 10, 10, -10] });
  else setLook({ sky: '#1a1f4a', sun: .35, hemi: .62, sunColor: '#9fb4ff', ground: '#3a3a6a', at: [ox, 0, -6], shadow: [-30, 30, 30, -40] });
  lamps.forEach((l) => { l.l.intensity = shot.night ? 26 : 0; });
  scene.fog = shot.set === 'ROOM' ? null : new THREE.Fog(shot.night ? '#2a2f5a' : '#dfe9f7', 40, 160);
  sky.material.color.setScalar(shot.night ? 1.1 : 0); if (!shot.night) scene.background.set('#bfe0ff');
  update(t, shot);
  const c = camFrom(shot.cam, t);
  let sh = [0, 0, 0, 1];
  if (shot.opener) sh = openerShake(t);
  if (t > TAP && t < TAP + .9) { const a = 1 - (t - TAP) / .9; sh = [.12 * a * Math.sin(t * 70), .08 * a * Math.sin(t * 53), 0, 1]; }
  camera.position.set(c[0] + ox + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3] + ox, c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix();
  camera.rotateZ(-.6 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  sky.position.copy(camera.position);
  snow(t, [camera.position.x, 0, camera.position.z - 10]);
  stage.render();
  caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
