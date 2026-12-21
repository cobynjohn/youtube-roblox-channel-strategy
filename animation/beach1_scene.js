// ##################################################################################################
// #  SCENE   "In this town, the beach closes at sunset" Part 1 (Dec 20 2026). Beach town.            #
// #  Built from the Snowman template (quality/styling): a packed, decorated beach by day (umbrellas, #
// #  towels, palms, shacks with lights, lifeguard tower, snow cone stand, surfers), a sunset         #
// #  whistle, and at night the ocean is gone: a giant eye in the seabed. The lifeguard grabs my arm: #
// #  "It only sees you when you move." Then my phone, inside my sandcastle, starts ringing.         #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur, LN = SPEC.lines;
const L = (i) => LN[i].start, LS = (i) => LN[i].say, LE = (i) => LN[i].end;
const WT = (w, n = 1) => { for (const x of WORDS) if (x[0].toLowerCase().replace(/[^a-z]/g, '') === w && --n === 0) return x[1]; return 0; };
const talk = (t, a, b, f = 'smile', on = 'happy') => t > a && t < b ? (Math.floor(t * 9) % 2 ? on : 'smile') : f;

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

FACES.stare = { eyes: 'wide', brow: 0, lift: 6, mouth: 'grin' };
FACES.creep = { eyes: 'dot', brow: 24, lift: -12, mouth: 'grin' };
FACES.cold = { eyes: 'shut', brow: -10, lift: 8, mouth: 'teeth' };
function lights(parent, pts, n, k = 1.6) { const cols = ['#ff3b3b', '#3bff6a', '#ffd23f', '#3bb0ff', '#ff6bd6']; for (let i = 0; i < n; i++) { const u = i / (n - 1) * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(u)), f = u - j, p = pts[j].map((v, q) => lerp(v, pts[j + 1][q], f));
  add(parent, ball(.11, { shade: 0 }), glowing(cols[i % 5], k), p[0], p[1] - .12 * Math.sin(f * Math.PI), p[2]).castShadow = false; } }


// ---------- beach props
const stripeTex = (a, b, n = 8, vert = true) => { const t = paint(128, 128, (c) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; if (vert) c.fillRect(i * 128 / n, 0, 128 / n + 1, 128); else c.fillRect(0, i * 128 / n, 128, 128 / n + 1); } }); return t; };
function umbrella(parent, x, z, a, b, tilt = 0) { const g = group(parent, x, 0, z); g.rotation.z = tilt * D; add(g, tube(.08, 6), '#f2f2f2', 0, 3, 0);
  add(g, new THREE.ConeGeometry(3.2, 1.3, 16, 1, true), new THREE.MeshStandardMaterial({ map: stripeTex(a, b, 16), side: THREE.DoubleSide, roughness: .6 }), 0, 6.3, 0); add(g, ball(.18), b, 0, 7, 0); return g; }
function towel(parent, x, z, a, b, yaw = 0) { const m = add(parent, block(2.2, .06, 4, { r: .02, shade: 0 }), new THREE.MeshStandardMaterial({ map: stripeTex(a, b, 6, false), roughness: .9 }), x, .04, z, 0, yaw, 0); m.castShadow = false; return m; }
function palm(parent, x, z, s = 1, lean = 8) { const g = group(parent, x, 0, z); g.scale.setScalar(s); g.rotation.z = lean * D; let y = 0;
  for (let i = 0; i < 7; i++) { add(g, tube(.42 - i * .03, 1.5, { top: .4 - i * .03 }), i % 2 ? '#a4784a' : '#8a5f38', i * i * .03, y + .75, 0); y += 1.45; }
  const top = group(g, 1.5, y, 0); for (let i = 0; i < 8; i++) { const lf = group(top); lf.rotation.y = i * 45 * D; add(lf, block(3.6, .1, 1.0, { r: .3 }), i % 2 ? '#3fae4a' : '#2f9a3e', 1.7, -.3, 0, 0, 0, -22); }
  for (let i = 0; i < 3; i++) add(top, ball(.35), '#7a5a2a', Math.cos(i * 2.1) * .4, -.5, Math.sin(i * 2.1) * .4); return g; }
function tower(parent, x, z) { const g = group(parent, x, 0, z); for (const [a, b] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) add(g, block(.3, 5, .3, { r: .05 }), '#f2f2f2', a, 2.5, b);
  add(g, block(3.6, .3, 3.6, { r: .06 }), '#e0262b', 0, 5.1, 0); add(g, block(3.6, 2, .2, { r: .05 }), '#f2f2f2', 0, 6.2, -1.7); for (const s of [-1, 1]) add(g, block(.2, 1, 3.6, { r: .05 }), '#f2f2f2', s * 1.7, 5.8, 0);
  add(g, block(4.4, .25, 4.4, { r: .1 }), '#e0262b', 0, 9.4, 0); for (const [a, b] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) add(g, tube(.08, 4), '#f2f2f2', a, 7.4, b);
  const sign = add(g, block(1.6, 1.6, .1, { r: .1 }), '#ffffff', 0, 6.2, -1.55); add(g, block(1.0, .3, .12), '#e0262b', 0, 6.2, -1.5); add(g, block(.3, 1.0, .12), '#e0262b', 0, 6.2, -1.5);
  for (let i = 0; i < 6; i++) add(g, block(2.4, .14, .3, { r: .04 }), '#f2f2f2', 0, .6 + i * .8, 2.2, -30, 0, 0); return g; }
function castle(parent, x, z) { const g = group(parent, x, 0, z), sand = plastic('#e9c98a', { rough: 1 });
  add(g, block(3, 1.2, 3, { r: .15 }), sand, 0, .6, 0); for (const [a, b] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) { add(g, tube(.55, 2.0, { top: .45 }), sand, a, 1.0, b); add(g, once('ccone', () => shaded(new THREE.ConeGeometry(.6, .8, 10), .2)), sand, a, 2.4, b); }
  add(g, tube(.75, 2.6, { top: .6 }), sand, 0, 1.6, 0); add(g, tube(.03, 1.2), '#5a3a22', 0, 3.4, 0); add(g, block(.6, .35, .04), '#ff4f8b', .3, 3.8, 0);
  add(g, block(.8, 1.0, .1, { r: .3 }), '#8a6a3a', 0, .55, 1.52); for (let i = 0; i < 5; i++) add(g, ball(.12), ['#ffffff', '#ff8fb5', '#ffd23f'][i % 3], -1 + i * .5, .1, 2.1); return g; }
function stand(parent, x, z, yaw) { const g = group(parent, x, 0, z); g.rotation.y = yaw * D; add(g, block(4, 3, 2.4, { r: .2 }), '#7ad7f0', 0, 1.5, 0); add(g, block(4.2, .2, 2.8, { r: .05 }), '#ffffff', 0, 3.1, .2);
  for (let i = 0; i < 7; i++) add(g, block(.62, .1, 1.6, { r: .02 }), i % 2 ? '#ffffff' : '#ff4f8b', -1.9 + i * .63, 4.3, 1.4, -18, 0, 0); for (const s of [-1, 1]) add(g, tube(.07, 2.6), '#f2f2f2', s * 1.9, 3.9, 2.1);
  PROPS.poster(g, 0, 1.8, 1.22, 0, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff4f8b'; c.font = '900 52px sans-serif'; c.textAlign = 'center'; c.fillText('SNOW CONES', w / 2, h * .42); c.font = '80px sans-serif'; c.fillText('🍧🍧🍧', w / 2, h * .85); });
  lights(g, [[-2, 4.6, 2.1], [2, 4.6, 2.1]], 12, 1.8); return g; }
function snowCone(parent, col = '#3bb0ff') { const g = group(parent); add(g, once('scone', () => shaded(new THREE.ConeGeometry(.32, .9, 14).rotateX(Math.PI), .1)), '#ffffff', 0, -.4, 0); add(g, ball(.4), plastic(col, { rough: .7 }), 0, .1, 0).scale.set(1, .8, 1); add(g, ball(.25), '#ff4f8b', .12, .35, .05); return g; }

// ---------------- THE BEACH (x = 0). Land z > -10, ocean z < -10 (gone at night: seabed + the eye)
const B = group(scene, 0, 0, 0);
add(B, block(300, 1, 70, { r: .02, shade: 0 }), plastic('#f0d49a', { rough: 1 }), 0, -.5, 25).castShadow = false;
add(B, block(300, 1, 8, { r: .02, shade: 0 }), plastic('#d9b878', { rough: .8 }), 0, -.52, -8.2).castShadow = false;            // wet sand strip
const sea = add(B, block(400, .2, 220, { r: .02, shade: 0 }), new THREE.MeshStandardMaterial({ color: '#2fa7d8', roughness: .15, metalness: .1 }), 0, -.1, -122); sea.castShadow = false;
const foam = add(B, block(400, .22, 1.2, { r: .1, shade: 0 }), plastic('#f4fbff', { rough: .6 }), 0, -.05, -12.2); foam.castShadow = false;
const bed = group(B, 0, 0, 0); add(bed, block(400, 1, 220, { r: .02, shade: 0 }), plastic('#6a5a44', { rough: .7 }), 0, -3, -122).castShadow = false;
add(bed, block(400, 3, 6, { r: .2, shade: 0 }), plastic('#8a7656', { rough: .8 }), 0, -1.8, -12.4, -28, 0, 0).castShadow = false;
{ const r = rng(5); for (let i = 0; i < 40; i++) add(bed, ball(.6 + r() * 1.4, { shade: .2 }), ['#4a4038', '#5a4a3a', '#3a3530'][i % 3], r() * 120 - 60, -2.6, -20 - r() * 90).scale.set(1, .5, 1);
  for (let i = 0; i < 26; i++) add(bed, once('shell', () => shaded(new THREE.ConeGeometry(.3, .5, 6), .1)), ['#ffd9c8', '#ffffff', '#ffb0a0'][i % 3], r() * 40 - 20, -2.4, -16 - r() * 30, 90, r() * 180, 0); }
// the eye in the seabed: sclera cap, glowing iris + pupil that turn to look at me
const EYE = group(bed, 0, -3.2, -48); add(EYE, ball(7, { shade: .15 }), plastic('#f6f2ea', { rough: .3 }));
for (let i = 0; i < 10; i++) { const a = i * .63; add(EYE, block(.08, .08, 5, { r: .02 }), '#c0202a', Math.cos(a) * 4.4, 5.2, Math.sin(a) * 4.4, 0, -a * 57, 0); }
const look = group(EYE); const iris = add(look, ball(3.3, { shade: 0 }), glowing('#ffcf3a', .9), 0, 0, 4.4); add(iris, ball(3.1, { shade: 0 }), glowing('#ff8a1f', 1.0), 0, 0, .35);
const pupil = add(look, ball(1.7, { shade: 0 }), '#050505', 0, 0, 7.45); pupil.scale.set(.55, 1.25, .5);
const eyeL = new THREE.PointLight('#ffcf3a', 0, 40, 1.4); eyeL.position.set(0, 9, 0); EYE.add(eyeL);
// the land: umbrellas, towels, palms, shacks with lights, boardwalk, tower, stand, castle, surfboards, buoys
const UMB = [[-14, 2, '#ff4f8b', '#ffffff'], [-6, 8, '#3bb0ff', '#ffffff'], [9, 6, '#ffd23f', '#ff8a1f'], [15, -1, '#3fb65a', '#ffffff'], [-17, 12, '#8d55ff', '#ffd23f'], [12, 14, '#e0262b', '#ffffff']];
UMB.forEach(([x, z, a, b], i) => { umbrella(B, x, z, a, b, (i % 3 - 1) * 6); towel(B, x + 1.8, z + .4, a, '#ffffff', (i % 2) * 20); });
for (const [x, z, s, l] of [[-24, 18, 1.2, 10], [-20, -4, 1.0, -8], [22, 16, 1.25, -9], [26, -2, 1.05, 12], [-30, 6, 1.3, 6], [30, 8, 1.1, -6], [-8, 24, 1.1, 5], [10, 24, 1.15, -7]]) palm(B, x, z, s, l);
const shacks = [[-36, 4, '#ff8fb5', '#ffffff'], [-36, 18, '#7ad7f0', '#ffffff'], [36, 2, '#ffd23f', '#e0262b'], [36, 16, '#b4e0a0', '#2f5a3a']].map(([x, z, c, r]) => { const h = PROPS.house(B, x, z, x < 0 ? 90 : -90, c, r); lights(h, [[-4.9, 8.9, 4.95], [0, 13.1, 4.95], [4.9, 8.9, 4.95]], 18, 1.6); return h; });
for (let x = -40; x <= 40; x += 2) add(B, block(1.8, .2, 6, { r: .04, shade: 0 }), x % 4 ? '#b48a5a' : '#a47a4a', x, .1, 32).castShadow = false;
for (let x = -40; x <= 40; x += 8) { add(B, tube(.12, 5), '#f2f2f2', x, 2.5, 29); } lights(B, [[-40, 5, 29], [-24, 4.4, 29], [-8, 5, 29], [8, 4.4, 29], [24, 5, 29], [40, 4.4, 29]], 60, 1.8);
const T = tower(B, -10, 2);
stand(B, 18, 8, -60);
const CASTLE = castle(B, 5, -2);
for (const [x, z, c, yaw] of [[-22, 10, '#ff8a1f', 70], [-21, 11.2, '#3bb0ff', 70], [21, 4, '#ff4f8b', -60]]) { const sb = group(B, x, 0, z); sb.rotation.set(-75 * D, yaw * D, 0); add(sb, block(1.2, 5, .2, { r: .5 }), c, 0, 2.5, 0); add(sb, block(.2, 5.02, .22, { r: .05 }), '#ffffff', 0, 2.5, 0); }
const buoys = [-30, -15, 0, 15, 30].map((x, i) => add(B, ball(.6), i % 2 ? '#ff8a1f' : '#ffffff', x, .2, -40));
const sun = add(scene, new THREE.SphereGeometry(16, 24, 16), new THREE.MeshBasicMaterial({ color: '#ffb050', fog: false }), 0, 10, -200); sun.castShadow = false;
const sky = add(scene, new THREE.SphereGeometry(230, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#0a0e2e'); g.addColorStop(.45, '#1c2250'); g.addColorStop(.52, '#2a2a50'); g.addColorStop(1, '#2a2a50'); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) }));
sky.castShadow = false; sky.renderOrder = -2;
const sunsetSky = add(scene, new THREE.SphereGeometry(229, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#4a3a8a'); g.addColorStop(.3, '#c05a8a'); g.addColorStop(.47, '#ff8a4a'); g.addColorStop(.52, '#ffc070'); g.addColorStop(1, '#ffc070'); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) }));
sunsetSky.castShadow = false; sunsetSky.renderOrder = -2;

// people: me, the lifeguard (girl voice), beach kids (each in their own outfit), a surfer, a castle builder, a snow cone kid
const ME_O = { shirt: '#3fb65a', pants: '#2f7be0', hair: ['spiky', '#3a2214'], hat: undefined, skin: '#c98e62', shoes: '#ffd23f', face: { brow: '#1e1410' }, pack: false, print: ['zigzag', '#3fb65a', '#ffd23f', 4] };
const me = person(B, 0, ME_O);
const phone = group(B, 0, 0, 0); add(phone, block(.5, .9, .08, { r: .06 }), '#1e1e24'); const screen = add(phone, new THREE.PlaneGeometry(.42, .78), new THREE.MeshBasicMaterial({ color: '#7ad7ff' }), 0, 0, .05); screen.castShadow = false;
const phoneL = new THREE.PointLight('#7ad7ff', 0, 6, 1.6); phone.add(phoneL);
const GUARD = person(B, 60, { shirt: '#e0262b', pants: '#e0262b', hair: ['long', '#3a2214'], hat: undefined, glasses: undefined, skin: '#e8b48a', face: { brow: '#3a2214', blush: true }, pack: false, print: ['logo', '#e0262b', '#ffffff', 2] }, 1.1);
const whistle = add(GUARD.head, ball(.16), '#ffd23f', .2, -.3, .95);
const beach = [61, 62, 63, 64, 65, 66, 67, 68].map((sd) => person(B, sd));
const BEACH_AT = [[-12, 4, 'sit', 30], [-4.4, 9, 'stand', 200], [10.6, 7, 'sit', -30], [14, 2, 'cheer', 160], [-15, 14, 'stand', 150], [3, 10, 'stand', 190], [7, -.4, 'crouch', 0], [17, 9.6, 'stand', 120]];
const surfer = person(B, 69, { pack: false }); const board = add(B, block(1.2, .18, 5, { r: .5 }), '#ff8a1f', 0, 0, 0);
const coneKid = beach[7]; const sc = snowCone(coneKid.elbowR); sc.position.set(0, -1.2, .35);

const caps = refCaptions(WORDS);
const flash = overlay('#ffffff');
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const SUNSET = L(3), NIGHT = L(6);
const CASTLES = WT('sandcastles') - .1, SURF = WT('surfing') - .1, SNOW = WT('snow') - .1, OUT = WT('out') - .1, SNUCK = WT('snuck') - .1, GONE = WT('completely') - .2, LOOKING = WT('looking') - .1, RING = WT('ringing') + .15;
const isNight = (t) => t >= NIGHT, isSunset = (t) => t >= SUNSET && t < NIGHT;

// ---------------- shots   cam: [t, cx, cy, cz, lx, ly, lz] (style_lock dollies back ~1.19x)
const SHOTS = [
  { t0: 0, set: 'B', opener: true, cam: [[0, 1, 11, 30, 2, 2, -2], [L(1), 1.2, 10.6, 28.6, 2, 2, -2]] },                         // the whole beach, me squatting
  { t0: L(1), set: 'B', opener: true, cam: [[L(1), 6.4, 4.6, 9.6, 3, 3.8, 4], [L(2), 6.1, 4.5, 9.0, 3, 3.8, 4]] },              // huss huss huss
  { t0: L(2), set: 'B', cam: [[L(2), 2, 7, 21, 0, 2.4, -2], [CASTLES, 1.6, 6.6, 19.6, 0, 2.4, -2]] },                         // best beach ever
  { t0: CASTLES, set: 'B', cam: [[CASTLES, 1.8, 3.2, 2.2, 5, 1.4, -2], [SURF, 2.1, 3.0, 1.8, 5, 1.4, -2]] },                  // sandcastles
  { t0: SURF, set: 'B', cam: [[SURF, -1, 3.4, -12, -6, 2.6, -22], [SNOW, -1.6, 3.4, -12.6, -6, 2.6, -22]] },                 // surfing
  { t0: SNOW, set: 'B', cam: [[SNOW, 20.2, 4.8, 13.4, 17, 4.2, 9.6], [L(3), 19.8, 4.8, 13, 17, 4.2, 9.6]] },                   // snow cones
  { t0: L(3), set: 'B', cam: [[L(3), -6.6, 8.2, 10.6, -10, 8.8, 2], [L(4), -7, 8.4, 9.6, -10, 8.8, 2]] },                     // sunset, the whistle
  { t0: L(4), set: 'B', cam: [[L(4), -8.6, 9.6, 6.6, -10, 9.6, 2], [OUT, -8.8, 9.6, 6.2, -10, 9.6, 2]] },                    // Beach is closed!
  { t0: OUT, set: 'B', cam: [[OUT, 2, 4, 20, 0, 3, 2], [L(5), 1.6, 4, 21, 0, 3, 2]] },                                       // everybody runs
  { t0: L(5), set: 'B', cam: [[L(5), 0, 4.6, 18, 0, 4, -40], [L(6), 0, 4.4, 16.6, 0, 4, -40]] },                             // nobody asks why
  { t0: L(6), set: 'B', cam: [[L(6), -1, 4, 15, 4, 2.2, 9], [SNUCK, -.6, 4, 14.4, 4, 2.2, 9]] },                         // left my phone in my sandcastle
  { t0: SNUCK, set: 'B', cam: [[SNUCK, 4, 4.6, 16, 4.5, 2.4, 0], [L(7), 4.2, 4.4, 14.6, 4.5, 2.4, 0]] },                       // snuck back
  { t0: L(7), set: 'B', cam: [[L(7), 4.8, 6.4, -2, 2, 0, -40], [GONE, 4.4, 6.2, -3.4, 2, 0, -40]] },                          // the ocean was gone
  { t0: GONE, set: 'B', cam: [[GONE, 2.6, 4.5, -13.2, 3, 4.3, -8.6], [L(8), 2.6, 4.5, -12.8, 3, 4.3, -8.6]] },               // completely gone (my face)
  { t0: L(8), set: 'B', cam: [[L(8), 2.6, 6.6, -9.6, 0, 0, -48], [L(9), 1.6, 5.4, -16, 0, 0, -48]] },                        // out where the water used to be
  { t0: L(9), set: 'B', cam: [[L(9), 0, 5, -27, 0, 1, -48], [LOOKING, 0, 4.6, -29, 0, 1, -48]] },                            // a giant eye
  { t0: LOOKING, set: 'B', cam: [[LOOKING, .4, 4, -35, 0, 2.6, -48], [L(10), .3, 3.9, -36, 0, 2.6, -48]] },                 // looking at me
  { t0: L(10), set: 'B', cam: [[L(10), 6.8, 4.8, -5.4, 2.4, 4.0, -8.4], [L(11), 6.4, 4.7, -5.8, 2.4, 4.0, -8.4]] },          // the lifeguard grabs my arm
  { t0: L(11), set: 'B', cam: [[L(11), 4.6, 4.9, -4.6, 1.4, 4.8, -7.4], [L(12), 4.4, 4.9, -4.9, 1.4, 4.8, -7.4]] },         // don't move
  { t0: L(12), set: 'B', cam: [[L(12), 6.6, 2.0, 1.8, 5, 1.0, -.6], [RING, 6.4, 1.9, 1.4, 5, 1.0, -.6]] },                   // my phone starts ringing (in the castle)
  { t0: RING, set: 'B', cam: [[RING, 0, 6, -24, 0, 1, -48], [VO + 1, 0, 5, -30, 0, 1.4, -48]] },                             // the eye snaps toward the sound
];
const SETX = { B: 0 }, SETS = { B };

function update(t, shot) {
  const night = isNight(t), sunset = isSunset(t), day = !night;
  sea.visible = foam.visible = day; bed.visible = night; buoys.forEach((b, i) => { b.visible = day; b.position.y = .2 + .15 * Math.sin(t * 2 + i); });
  sea.position.y = -.1 + .05 * Math.sin(t * 1.3); foam.position.z = -12.2 + .5 * Math.sin(t * 1.3);
  // me
  if (t < 3) pose(me, { ...OPENERS.franticSquats(t), x: 3, z: 4, yaw: 20 });
  else if (day) pose(me, { ...POSES.stand(t), x: 3, z: 4, yaw: 20, face: 'happy' });
  else if (t < SNUCK) pose(me, { ...POSES.crouch(t), x: 4, z: 10, yaw: 220, face: 'worry' });
  else if (t < L(7)) { const k = clamp((t - SNUCK) / (L(7) - SNUCK)); pose(me, { ...POSES.crouch(t), x: lerp(4.4, 3.4, k), z: lerp(8, 1.2, k), yaw: 185, face: 'worry' }); }
  else pose(me, { ...POSES.stand(t), x: 3, z: -8.6, yaw: t > L(10) && t < L(12) ? 140 : 180, face: t > L(10) ? 'scared' : 'shock', armL: t > L(10) ? [30, 30, 10] : [4, 6, 8] });
  me.root.visible = !(t >= L(3) && t < L(6)) && !(t >= RING) && !(t >= L(8) && t < L(10));
  // the lifeguard: on the tower blowing the whistle at sunset; at night beside me
  if (!night) pose(GUARD, { ...POSES.stand(t), x: -10, y: 5.25, z: 2, yaw: 0, face: t > L(4) && t < L(5) ? (Math.floor(t * 9) % 2 ? 'yell2' : 'yell') : 'focus', armR: t > L(3) && t < L(4) ? [150, -30, 110] : [20, 6, 30], armL: t > L(4) && t < L(5) ? [150 + 20 * Math.sin(t * 12), 10, 20] : [4, 6, 8] });
  else pose(GUARD, { ...POSES.stand(t), x: 1.4, z: -7.4, yaw: 110, face: t > LS(11) && t < LE(11) ? (Math.floor(t * 9) % 2 ? 'yell' : 'worry') : 'worry', armR: [60, -30, 20], lean: 6 });
  GUARD.root.visible = (t >= L(3) && t < L(6)) || t >= L(10); whistle.visible = !night;
  // beach kids by day; at OUT they run toward the camera
  beach.forEach((k, i) => { const [x, z, p, yaw] = BEACH_AT[i];
    if (t >= OUT && t < L(5)) { const a = t - OUT; pose(k, { ...POSES.run(t * 9 + i), x: x * .7, z: z + a * 7, yaw: 0, face: 'scared' }); }
    else pose(k, { ...(POSES[p] ? POSES[p](t, i) : POSES.stand(t, i)), x, z, yaw, y: p === 'sit' ? -.32 : 0, face: ['happy', 'smile', 'grin'][i % 3], ...(i === 7 ? { armR: [70, 0, 50] } : {}) });
    k.root.visible = day && !(t >= L(5)); });
  // surfer bobbing on the waves
  { const y = .2 + .25 * Math.sin(t * 2.2), x = -6 + (t - SURF) * 1.2; board.position.set(x, y, -22); board.rotation.set(0, 20 * D, .1 * Math.sin(t * 2.2)); pose(surfer, { ...POSES.stand(t), x, y: y + .1, z: -22, yaw: 110, face: 'happy', armL: [80, -30, 10], armR: [80, 30, 10], lean: 8, legL: [20, 0, 30], legR: [-10, 0, 20] }); surfer.root.visible = board.visible = day && t < L(5); }
  // phone: in the castle door at night, ringing at the end
  phone.position.set(5 + (t > RING - .15 ? .03 * Math.sin(t * 80) : 0), .7, -.46); phone.rotation.set(-.3, 0, t > RING - .15 ? .06 * Math.sin(t * 60) : 0);
  phone.visible = night; const ring = t > RING - .15 ? (Math.floor(t * 6) % 2 ? 1 : .35) : .4; screen.material.color.setRGB(.48 * ring + .2, .84 * ring, ring); phoneL.intensity = night ? 6 * ring : 0;
  // the eye: looks at me; snaps toward the ringing castle; pupil narrows
  { const tgt = t > RING ? new THREE.Vector3(5, 30, -1) : new THREE.Vector3(3, 30, -8.6); const ep = new THREE.Vector3(); EYE.getWorldPosition(ep);
    const d = tgt.clone().sub(ep).normalize(), k = t > RING ? smooth(RING, RING + .25, t) : 1;
    const base = new THREE.Vector3(0, 1, 0), dir = base.lerp(d, t > RING ? 1 : smooth(L(9) - .4, L(9) + .6, t)).normalize();
    look.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir); pupil.scale.set(t > RING ? lerp(.55, .22, k) : .55, 1.25, .5); eyeL.intensity = night ? 40 : 0; }
  flash(t > RING && t < RING + .1 ? .4 : 0);
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t), ox = SETX[shot.set];
  const night = isNight(t), sunset = isSunset(t);
  sky.visible = night; sunsetSky.visible = sunset; sun.visible = sunset;
  if (night) setLook({ sky: '#0a0e2e', sun: .35, hemi: .55, sunColor: '#9fb4ff', ground: '#2a3a4a', at: [ox, 0, -8], shadow: [-30, 30, 30, -40] });
  else if (sunset) setLook({ sky: '#ff9a5a', sun: 1.3, hemi: .6, sunColor: '#ff9050', ground: '#e8b07a', at: [ox, 0, 0], shadow: [-30, 30, 30, -40] });
  else setLook({ ...DAY_LOOK, sky: '#8fd0ff', sun: 1.6, hemi: .85, sunColor: '#fff0d0', ground: '#f0d49a', at: [ox, 0, 0], shadow: [-30, 30, 30, -40] });
  scene.fog = new THREE.Fog(night ? '#0c1030' : sunset ? '#ffb070' : '#cfe8ff', 60, 220);
  update(t, shot);
  const c = camFrom(shot.cam, t);
  let sh = [0, 0, 0, 1];
  if (shot.opener) sh = openerShake(t);
  if (t > RING && t < RING + .6) { const a = 1 - (t - RING) / .6; sh = [.12 * a * Math.sin(t * 70), .08 * a * Math.sin(t * 53), 0, 1]; }
  camera.position.set(c[0] + ox + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3] + ox, c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix();
  camera.rotateZ(-.6 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  sky.position.copy(camera.position); sunsetSky.position.copy(camera.position);
  stage.render();
  caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
