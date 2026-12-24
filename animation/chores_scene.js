// ##### EPISODE (Dec 21 2026): In This Town, Your Shadow Does Your Chores, ~37 s, farm at sunrise + old barn; decor kit (D_bulbs, DPROP) #####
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
  return { spec: { ...s, ...over }, print: over.print || [pick(Object.keys(PRINTS)), shirt, accent, seed], scarf: r() < .55 ? pick(PAL) : null, phones: 'phones' in over ? over.phones : r() < .15 ? pick(PAL) : null };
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
// ##################################################################################################
// #  EPISODE (Dec 21 2026): "In This Town, Your Shadow Does Your Chores" ~37 s, a farm kid narrates.  #
// #  FARM at sunrise (red barn with lights, windmill, tractor, cow pen, pig pen, sunflowers, hay,     #
// #  farmhouse with porch, cornfield), the same farm at night, and the OLD BARN inside (lanterns).    #
// ##################################################################################################
const labelTex = (txt, bg, fg, w = 256, h = 64, size = 44, font = 'sans-serif') => paint(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = `900 ${size}px ${font}`; c.textAlign = 'center'; c.fillText(txt, w / 2, h * .7); });
const BULB = ['#ffd23f', '#ff8a1f', '#ffffff', '#ff6b6b', '#ffe28a'];
const SPOTS = paint(64, 64, (c) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#1e1e24'; for (const [x, y, r] of [[14, 16, 9], [44, 12, 7], [36, 40, 11], [10, 48, 6], [56, 52, 5]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } });
function cow(parent, x, z, yaw) { const g = group(parent, x, 0, z); g.rotation.y = yaw * D; add(g, block(1.8, 1.7, 3.4, { r: .4 }), plastic('#ffffff', { map: SPOTS, rough: .8 }), 0, 2.3, 0);
  for (const [a, b] of [[-.6, -1.2], [.6, -1.2], [-.6, 1.2], [.6, 1.2]]) add(g, tube(.24, 1.6), '#f2f2f2', a, .8, b); const h = group(g, 0, 2.9, 2.0); add(h, block(1.2, 1.2, 1.3, { r: .35 }), '#ffffff', 0, 0, .3);
  add(h, block(1.0, .6, .5, { r: .2 }), '#ffb0b8', 0, -.35, 1.0); for (const s of [-.35, .35]) { add(h, ball(.1, { shade: 0 }), '#111111', s, .2, .95); add(h, block(.14, .4, .14, { r: .05 }), '#f2e8c8', s * 1.3, .75, 0, 0, 0, s * 50); }
  add(g, block(.5, .4, .7, { r: .15 }), '#ffb0b8', 0, 1.35, .4); add(g, block(.1, 1.1, .1, { r: .03 }), '#f2f2f2', 0, 2.2, -1.75, 20, 0, 0); g.head = h; return g; }
function pig(parent, x, z, yaw) { const g = group(parent, x, 0, z); g.rotation.y = yaw * D; add(g, block(1.4, 1.2, 2.2, { r: .5 }), plastic('#ffa8b8', { rough: .6 }), 0, 1.0, 0); for (const [a, b] of [[-.4, -.7], [.4, -.7], [-.4, .7], [.4, .7]]) add(g, tube(.18, .5), '#f090a0', a, .25, b);
  add(g, tube(.34, .3), '#f07890', 0, 1.0, 1.2, 90, 0, 0); for (const s of [-.12, .12]) add(g, ball(.06, { shade: 0 }), '#6a2a3a', s, 1.0, 1.36); for (const s of [-.35, .35]) { add(g, ball(.08, { shade: 0 }), '#111111', s, 1.35, 1.05); add(g, block(.3, .3, .1, { r: .05 }), '#f090a0', s * 1.3, 1.65, .8, 0, 0, s * 60); } return g; }
function hay(parent, x, z, s = 1) { const g = group(parent, x, 0, z); g.scale.setScalar(s); add(g, block(2.4, 1.4, 1.6, { r: .2 }), plastic('#e8c86a', { rough: 1 }), 0, .7, 0); for (const y of [.4, 1.0]) add(g, block(2.44, .08, 1.64, { r: .02 }), '#a8803a', 0, y, 0); return g; }
function lantern(parent, x, y, z, k = 1.4) { const g = group(parent, x, y, z); add(g, tube(.28, .5), glowing('#ffcf6a', k), 0, 0, 0); add(g, tube(.34, .08), '#2b2b35', 0, .3, 0); add(g, tube(.34, .08), '#2b2b35', 0, -.3, 0); add(g, tube(.02, 1.2), '#2b2b35', 0, .9, 0); return g; }

// ---------------- THE FARM (x = 0)
const FM = group(scene, 0, 0, 0);
add(FM, block(300, 1, 300, { r: .02, shade: 0 }), plastic('#7cc85a', { rough: .95 }), 0, -.5, 0).castShadow = false; add(FM, block(30, .1, 34, { r: .5, shade: 0 }), plastic('#c8a070', { rough: 1 }), 0, .02, -4).castShadow = false;
// the red barn with white trim and string lights
const BARN = group(FM, 0, 0, -28); add(BARN, block(16, 10, 12, { r: .2 }), plastic('#c8302a', { rough: .8 }), 0, 5, 0); add(BARN, block(16.4, .4, 12.4, { r: .1 }), '#ffffff', 0, 10.1, 0);
for (const s of [-1, 1]) add(BARN, block(9.4, .5, 13, { r: .1 }), '#6a2a24', s * 4.0, 12.4, 0, 0, 0, s * -34);
add(BARN, block(5.4, 6.4, .3, { r: .08 }), '#ffffff', 0, 3.2, 6.05); for (const s of [-1, 1]) { add(BARN, block(2.4, 6.0, .3, { r: .05 }), '#a8241e', s * 1.3, 3.0, 6.2); add(BARN, block(.2, 6.0, .32, { r: .03 }), '#ffffff', s * 1.3, 3.0, 6.25, 0, 0, s * 22); }
add(BARN, block(2.4, 2.0, .2, { r: .05 }), '#ffffff', 0, 8.0, 6.1); D_bulbs(BARN, [[-8.2, 10.4, 6.3], [0, 15.0, 6.3], [8.2, 10.4, 6.3]], 30, BULB, 2.0); D_bulbs(BARN, [[-8.2, .4, 6.3], [-8.2, 10.4, 6.3]], 12, BULB, 1.4, .09); D_bulbs(BARN, [[8.2, .4, 6.3], [8.2, 10.4, 6.3]], 12, BULB, 1.4, .09);
// windmill, silo, farmhouse with porch, tractor
const WM = group(FM, -24, 0, -30); add(WM, tube(.6, 16, { top: .3 }), '#d8d8e0', 0, 8, 0); const BLADES = group(WM, 0, 16, .8); for (let i = 0; i < 8; i++) add(BLADES, block(.6, 4.4, .08, { r: .05 }), i % 2 ? '#ffffff' : '#e0262b', 0, 2.4, 0, 0, 0, 0).parent.children.at(-1).rotation.set(0, 0, i * 45 * D);
BLADES.children.forEach((b, i) => { b.position.set(Math.sin(i * 45 * D) * 2.4, Math.cos(i * 45 * D) * 2.4, 0); b.rotation.z = -i * 45 * D; });
const SILO = group(FM, 12, 0, -30); add(SILO, tube(3, 16), plastic('#c8ccd4', { rough: .5 }), 0, 8, 0); add(SILO, ball(3), plastic('#a8acb4', { rough: .5 }), 0, 16, 0);
const FH = PROPS.house(FM, 22, -4, -90, '#f4f0e8', '#3a6aa8'); D_bulbs(FH, [[-4.9, 8.9, 4.95], [0, 13.1, 4.95], [4.9, 8.9, 4.95]], 26, BULB);
add(FH, block(11, .3, 3.4, { r: .05 }), '#a8784a', 0, .4, 6.2); for (const s of [-5.2, 5.2]) add(FH, tube(.14, 4.4), '#ffffff', s, 2.4, 7.6); add(FH, block(11.4, .3, 3.8, { r: .05 }), '#3a6aa8', 0, 4.6, 6.4);
{ const r = group(FH, 3, .55, 6.4); add(r, block(1.2, .14, 1.2, { r: .04 }), '#8a5a35', 0, .8, 0); add(r, block(1.2, 1.4, .14, { r: .04 }), '#8a5a35', 0, 1.5, -.55); }
const TRAC = group(FM, -6, 0, -12); add(TRAC, block(2.6, 1.8, 3.8, { r: .3 }), '#3fa83a', 0, 2.0, .6); add(TRAC, block(2.4, 2.2, 1.6, { r: .2 }), '#3fa83a', 0, 3.4, -1.0); add(TRAC, block(2.2, .2, .2, { r: .05 }), '#2b2b35', 0, 4.6, -1.0);
for (const s of [-1, 1]) { add(TRAC, once('tbig', () => shaded(new THREE.TorusGeometry(1.1, .45, 8, 20), 0)), '#1e1e24', s * 1.6, 1.4, -1.2, 0, 90, 0); add(TRAC, once('tsm', () => shaded(new THREE.TorusGeometry(.6, .3, 8, 16), 0)), '#1e1e24', s * 1.5, .8, 2.0, 0, 90, 0); }
add(TRAC, tube(.12, 1.4), '#2b2b35', .8, 3.6, 2.2);
// cow pen (white fence) and pig pen (mud), hay, sunflowers, pumpkin patch, scarecrow
function fence(parent, x0, z0, x1, z1) { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 1.6); for (let i = 0; i <= n; i++) add(parent, block(.24, 1.6, .24, { r: .05 }), '#ffffff', lerp(x0, x1, i / n), .8, lerp(z0, z1, i / n)); for (const y of [.7, 1.3]) { const L = Math.hypot(x1 - x0, z1 - z0); add(parent, block(.1, .16, L, { r: .03 }), '#ffffff', (x0 + x1) / 2, y, (z0 + z1) / 2, 0, Math.atan2(x1 - x0, z1 - z0) / D, 0); } }
for (const [a, b, c, d] of [[-22, -6, -8, -6], [-22, -6, -22, 10], [-22, 10, -8, 10], [-8, 10, -8, 5]]) fence(FM, a, b, c, d);
add(FM, block(10, .1, 8, { r: .6, shade: 0 }), plastic('#7a5232', { rough: .6 }), 15, .04, 13).castShadow = false; for (const [a, b, c, d] of [[10, 9, 20, 9], [20, 9, 20, 17], [20, 17, 10, 17]]) fence(FM, a, b, c, d);
for (const [x, z, s] of [[-4, -20, 1], [-1.4, -20.4, 1], [-2.7, -20.2, .9], [9, -18, 1.1], [26, 12, 1], [-26, 14, 1.2]]) hay(FM, x, z, s);
{ const r = rng(3); for (let i = 0; i < 16; i++) { const g = group(FM, -26 + i * 1.6, 0, -14 - (i % 2) * .8); add(g, tube(.08, 3.2 + r()), '#3f8a2a', 0, 1.7, 0); const hd = group(g, 0, 3.4, 0); add(hd, tube(.6, .12), '#ffd23f', 0, 0, 0, 80, 0, 0); add(hd, tube(.3, .16), '#6a3a1a', 0, 0, .06, 80, 0, 0); } }
for (let i = 0; i < 9; i++) { const g = group(FM, 24 + (i % 3) * 2.2, 0, 24 + Math.floor(i / 3) * 2.2); DPROP.pumpkins(g, rng(i), {}); g.scale.setScalar(.6); }
{ const g = group(FM, 30, 0, 30); DPROP.scarecrow(g, rng(2), {}); g.scale.setScalar(1.3); }
// the cornfield (instanced stalks) with a flattened path straight to the old barn
const CORN = []; { const r = rng(8); for (let x = -40; x <= 40; x += 2.0) for (let z = 36; z <= 96; z += 2.0) { const jx = x + (r() - .5) * .8, jz = z + (r() - .5) * .8; CORN.push([jx, jz, Math.abs(jx) < 1.8 && z < 84, r()]); } }
const stalkG = shaded(new THREE.CylinderGeometry(.14, .2, 6, 6), .1), cobG = shaded(new THREE.CylinderGeometry(.28, .2, 1.1, 8), .1), leafG = shaded(new THREE.ConeGeometry(.9, 2.4, 4), .1);
const STK = new THREE.InstancedMesh(stalkG, plastic('#5aa83a', { rough: .8 }), CORN.length), COB = new THREE.InstancedMesh(cobG, plastic('#ffd23f', { rough: .6 }), CORN.length), LEAF = new THREE.InstancedMesh(leafG, plastic('#4a9a2a', { rough: .8 }), CORN.length);
{ const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(); CORN.forEach(([x, z, flat, rr], i) => {
  if (flat) { e.set(Math.PI / 2 * .95, rr * 6, 0); q.setFromEuler(e); m.compose(p.set(x, .25, z + 2.5), q, s); STK.setMatrixAt(i, m); m.compose(p.set(x, .3, z + 4.5), q, s); COB.setMatrixAt(i, m); m.compose(p.set(x, .3, z + 1.5), q, s); LEAF.setMatrixAt(i, m); }
  else { e.set((rr - .5) * .1, rr * 6, (rr - .5) * .1); q.setFromEuler(e); m.compose(p.set(x, 3, z), q, s); STK.setMatrixAt(i, m); m.compose(p.set(x + .3, 4.2, z), q, s); COB.setMatrixAt(i, m); m.compose(p.set(x, 5.4, z), q, s); LEAF.setMatrixAt(i, m); } }); }
for (const im of [STK, COB, LEAF]) { im.castShadow = true; FM.add(im); }
const OLDB = group(FM, 0, 0, 104); add(OLDB, block(14, 9, 10, { r: .2 }), plastic('#6a6a72', { rough: 1 }), 0, 4.5, 0); for (const s of [-1, 1]) add(OLDB, block(8.4, .5, 11, { r: .1 }), '#3a3a40', s * 3.6, 11.0, 0, 0, 0, s * -36);
add(OLDB, block(4.6, 6, .3, { r: .05 }), '#1a1a20', 0, 3, -5.1); add(OLDB, new THREE.PlaneGeometry(.5, 5.6), glowing('#ffcf6a', 1.2), .6, 3, -5.3, 0, 180, 0).castShadow = false;
for (const [x, z, r, h, c] of [[-90, -120, 50, 50, '#6a9a5a'], [40, -140, 60, 60, '#5a8a4a'], [120, -100, 46, 40, '#7aa86a'], [-140, 60, 50, 46, '#6a9a5a'], [140, 80, 56, 50, '#5a8a4a']]) add(FM, once('hill' + r, () => shaded(new THREE.SphereGeometry(r, 16, 10), .1)), plastic(c, { rough: 1 }), x, -r + h * .5, z).castShadow = false;
const MOON = add(FM, ball(5, { shade: 0 }), glowing('#fff4d0', 1.4), -40, 60, -120); MOON.castShadow = false;
// cows and pigs
const COWS = [[-16, 0, 90], [-12, 6, 200], [-18, 6, 30]].map(([x, z, y]) => cow(FM, x, z, y));
const PIGS = [[13, 12, 40], [17, 14.6, 200], [14.6, 15.8, 110]].map(([x, z, y]) => pig(FM, x, z, y));
const BUCKET = group(scene); add(BUCKET, tube(.4, .7, { top: .5 }), '#c8ccd4', 0, 0, 0); add(BUCKET, once('bh', () => shaded(new THREE.TorusGeometry(.45, .04, 6, 16, Math.PI), 0)), '#8a8f9a', 0, .3, 0);

// ---------------- THE OLD BARN, inside (x = 300)
const OB = group(scene, 300, 0, 0);
add(OB, block(40, .4, 40, { r: .02, shade: 0 }), plastic('#8a6a42', { rough: 1 }), 0, -.2, 0).castShadow = false; { const r = rng(5); for (let i = 0; i < 90; i++) add(OB, block(.6, .03, .1, { r: .01, shade: 0 }), '#e8c86a', (r() - .5) * 30, .02, (r() - .5) * 30, 0, r() * 180, 0).castShadow = false; }
const PLANK = paint(64, 256, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#7a5a36' : '#6a4a2c'; c.fillRect(i * 8, 0, 8, 256); } c.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 8; i++) c.fillRect(i * 8, 0, 1, 256); }); PLANK.wrapS = PLANK.wrapT = THREE.RepeatWrapping; PLANK.repeat.set(4, 1);
for (const [w, h, d, x, z] of [[30, 16, .5, 0, -14], [.5, 16, 30, -14, 0], [.5, 16, 30, 14, 0], [30, 16, .5, 0, 18]]) add(OB, block(w, h, d, { r: .05 }), plastic('#ffffff', { map: PLANK, rough: 1 }), x, 8, z);
for (const z of [-8, 0, 8]) add(OB, block(28, .8, .8, { r: .1 }), '#4a3220', 0, 11, z); for (const [x, z] of [[-8, -8], [8, -8], [-8, 8], [8, 8]]) add(OB, block(.8, 11, .8, { r: .1 }), '#4a3220', x, 5.5, z);
for (const [x, z, s] of [[-11, -11, 1.2], [-11, -8.6, 1.2], [-11, -10, 1.2], [11, -11, 1.1], [11.4, 6, 1.2], [9, -12, 1]]) hay(OB, x, z, s); hay(OB, -11, -10, 1.2).position.y = 1.7;
const OBL = [[0, 8, 0], [-6, 8, -4], [6, 8, -4], [0, 8, 6]].map(([x, y, z]) => { lantern(OB, x, y, z, 1.8); const l = new THREE.PointLight('#ffb050', 18, 22, 1.5); l.position.set(x, y - .6, z); OB.add(l); return l; });
for (const [x, z] of [[4, -13.7], [-4, -13.7]]) { const b = add(OB, new THREE.PlaneGeometry(1.6, 12), new THREE.MeshBasicMaterial({ color: '#fff0c0', transparent: true, opacity: .12, depthWrite: false }), x, 7, z + 4, -30, 0, 0); b.castShadow = false; }
const cornerL = new THREE.PointLight('#a8b8ff', 6, 10, 1.6); cornerL.position.set(-8.6, 5, 13); OB.add(cornerL);
const FORK = group(scene); add(FORK, tube(.08, 5.2), '#8a5a35', 0, 0, 0); for (const s of [-.3, 0, .3]) add(FORK, tube(.04, .9), '#c8ccd4', s, 3.0, 0); add(FORK, block(.7, .08, .08, { r: .02 }), '#c8ccd4', 0, 2.6, 0);

// ---------------- cast
const KIDO = { phones: undefined, hat: undefined, shirt: '#ffe28a', pants: '#3a6aa8', hair: ['swoop', '#b5501f'], glasses: undefined, pack: false, hoodie: false, skin: '#f5c79f', face: { brow: '#7a3a10', freckles: true }, print: ['plaid', '#ffe28a', '#e0262b', 3] };
const kid = person(FM, 911, KIDO);
const strap = (k) => { for (const s of [-.5, .5]) add(k.trunk, block(.24, 2.1, .1, { r: .04 }), '#3a6aa8', s, 1.0, .7); add(k.trunk, block(1.4, .9, .1, { r: .06 }), '#3a6aa8', 0, .5, .72); }; strap(kid);
const dbl = person(OB, 911, { ...KIDO, skin: '#e8e4f0', face: { brow: '#7a3a10' } }); strap(dbl);
const grandma = person(FM, 912, { phones: undefined, hat: undefined, shirt: '#8d55ff', skirt: '#5a4a7a', hair: ['buns', '#d8d8e0'], glasses: '#2b2b2b', pack: false, hoodie: true, skin: '#e8b48a', print: ['dots', '#8d55ff', '#ffffff', 5] }, 1.0);
const dad = person(FM, 913, { phones: undefined, hat: undefined, shirt: '#e0262b', pants: '#3a6aa8', hair: ['short', '#6b3a1f'], glasses: undefined, pack: false, hoodie: false, print: ['plaid', '#e0262b', '#2b2b35', 4] }, 1.1);
const SHADOW = (seed, sc = 1) => { const k = person(FM, seed, { phones: undefined, hat: undefined, shirt: '#0c0c14', pants: '#0c0c14', skirt: undefined, hair: ['short', '#0c0c14'], skin: '#0c0c14', glasses: undefined, pack: false, hoodie: false, print: ['none'], face: { brow: '#0c0c14' } }, sc);
  k.root.traverse((m) => { if (m.isMesh && m.material && m.material.color) { m.material = plastic('#0c0c14', { rough: 1 }); } }); for (const s of [-.32, .32]) add(k.head, ball(.13, { shade: 0 }), glowing('#ffffff', 2), s, .15, .98); k.shadowy = true; return k; };
const myShadow = SHADOW(921), dadShadow = SHADOW(922, 1.1), shads = [923, 924, 925, 926, 927, 928, 929].map((s) => SHADOW(s, .95 + (s % 3) * .05));
const ALL = [kid, dbl, grandma, dad, myShadow, dadShadow, ...shads];
const noShadow = (k, off) => k.root.traverse((m) => { if (m.isMesh) m.castShadow = !off; });
const _h = new THREE.Vector3();
const hand = (k, x = 0, y = -1.25, z = .25) => { k.root.updateMatrixWorld(true); return k.elbowR.localToWorld(_h.set(x, y, z)).clone(); };

// ---------------- overlays
function tag(txt, col) { const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = txt; Object.assign(el.style, { fontSize: '140px', fontWeight: 900, fill: col, stroke: '#111', strokeWidth: '22px', paintOrder: 'stroke', strokeLinejoin: 'round', fontFamily: 'sans-serif' }); el.setAttribute('text-anchor', 'middle'); svg.append(el); el.style.display = 'none';
  return (a) => { el.style.display = a > 0 && a < .7 ? '' : 'none'; const s = a < .2 ? lerp(.3, 1.2, a / .2) : a < .32 ? lerp(1.2, 1, (a - .2) / .12) : 1; el.setAttribute('transform', `translate(540 520) scale(${s.toFixed(3)}) rotate(-4)`); }; }
const tChores = tag('CHORES', '#ffd23f'), tRoof = tag('ROOF?!', '#ffa8b8'), tNone = tag('NO SHADOW', '#c8c8d8'), tBarn = tag('THE OLD BARN', '#ff8a4a'), tMe = tag('ME?', '#7ad7f0');
const caps = refCaptions(WORDS, { y: 1400 });
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const HUSS = LE(0), MILK = LS(1), TRAC_T = WT('dads') - .1, WAVE = LS(2), YELL = LS(3), DONE = LS(4), LOOSE = LS(5), ROOF = WT('pigs', 2) - .1, SUN = LS(6), NOSH = WT('no') - .1, GRAN = LS(7), PATH = WT('path') - .2,
  INSIDE = LS(8), STOOD = LS(9), POINTT = LS(10), CORNER = LS(11), EITHER = WT('didnt') - .1, SMILE = LS(12);
const SHOTS = [
  { t0: 0, set: 'FM', opener: true, cam: [[0, 0, 4.4, 15.4, 0, 3.0, 6], [HUSS, 0, 4.4, 14.8, 0, 3.0, 6]] },                         // squats in the farmyard; shadows doing chores behind
  { t0: HUSS, set: 'FM', cam: [[HUSS, 20, 22, 36, 0, 2, -8], [MILK, 18, 20, 32, 0, 2, -8]] },                                     // huss: the whole farm at sunrise
  { t0: MILK, set: 'FM', cam: [[MILK, -6.4, 4.6, 2.4, -15, 2.2, 2.2], [TRAC_T, -6.8, 4.6, 3.0, -15, 2.2, 2.2]] },                  // a shadow milking a cow
  { t0: TRAC_T, set: 'FM', cam: [[TRAC_T, 6, 5.4, -1, -4, 3, -12], [WAVE, 5.4, 5.2, -2, -4, 3, -12]] },                              // Dad's shadow drives the tractor
  { t0: WAVE, set: 'FM', cam: [[WAVE, 5.6, 4.6, 15.4, 1, 3.6, 6], [YELL, 5.0, 4.6, 14.6, 1, 3.6, 6]] },                               // it waves at me every morning
  { t0: YELL, set: 'FM', night: true, cam: [[YELL, -4.4, 4.6, 14.6, 1, 3.6, 6], [DONE, -4.0, 4.6, 14.0, 1, 3.6, 6]] },               // last night I yelled at it
  { t0: DONE, set: 'FM', cam: [[DONE, -16, 9, 20, 0, 2, 0], [LOOSE, -14, 8.4, 18, 0, 2, 0]] },                                        // every chore done, except mine
  { t0: LOOSE, set: 'FM', cam: [[LOOSE, 7, 5.4, 17, 0, 3, 4], [ROOF, 6.4, 5.2, 16, 0, 3, 4]] },                                       // cows loose
  { t0: ROOF, set: 'FM', low: true, cam: [[ROOF, 3, 6, 9, 21, 11, -4], [SUN, 3.6, 6, 8, 21, 11, -4]] },                           // pigs on the roof
  { t0: SUN, set: 'FM', cam: [[SUN, 4, 12, 13, 1, 0, 3], [GRAN, 3.6, 11.4, 12.4, 1, 0, 3]] },                                            // in the sun: no shadow
  { t0: GRAN, set: 'FM', cam: [[GRAN, 9.6, 5, 9, 15.6, 3.4, 2.6], [PATH, 9.0, 5, 8.4, 15.6, 3.4, 2.6]] },                            // Grandma points at the cornfield
  { t0: PATH, set: 'FM', cam: [[PATH, 0, 16, 26, 0, 2, 70], [INSIDE, 0, 13, 40, 0, 3, 90]] },                                        // a flat path to the old barn
  { t0: INSIDE, set: 'OB', cam: [[INSIDE, 9, 8, 13, 0, 1.6, 0], [STOOD, 8, 7.4, 11.6, 0, 1.6, 0]] },                                // every shadow in a circle
  { t0: STOOD, set: 'OB', cam: [[STOOD, 5.6, 4.4, 9.4, 0, 3.6, 6], [POINTT, 5.0, 4.4, 9.0, 0, 3.6, 6]] },                             // mine stands up with a pitchfork
  { t0: POINTT, set: 'OB', cam: [[POINTT, 1.8, 4.6, -1.4, 0, 3.6, 10], [CORNER, 1.4, 4.6, -.6, 0, 3.6, 10]] },                        // it points behind me
  { t0: CORNER, set: 'OB', cam: [[CORNER, 2, 4.6, 6.4, -8.6, 3.4, 13.4], [EITHER, 1.2, 4.4, 7.4, -8.6, 3.4, 13.4]] },                  // a kid in the corner who looks like me
  { t0: SMILE, set: 'OB', close: true, cam: [[SMILE, -3.6, 4.0, 8.4, -8.6, 3.8, 13.4], [VO, -4.6, 4.0, 9.4, -8.6, 3.8, 13.4]] },       // he smiles
];
const SETX = { FM: 0, OB: 300 }, SETS = { FM, OB };
const P = (k, set, x, z, yaw, o = {}) => { if (k.root.parent !== set) set.add(k.root); k.root.visible = true; pose(k, { ...POSES.stand(0), ...o, x, z, yaw }); };
function update(t, shot) {
  ALL.forEach((k) => { k.root.visible = false; k.noCollide = false; noShadow(k, false); }); FORK.visible = false; BUCKET.visible = false;
  const st = (ph) => POSES.stand(t, ph);
  if (shot.set === 'FM') {
    const loose = t > LOOSE && t < SUN, chores = t < YELL;
    // cows: milked by shadows early, loose and running later
    COWS.forEach((c, i) => { if (loose) { const a = t * 1.4 + i * 2.1; c.position.set(2 + Math.cos(a) * (7 + i), 0, 6 + Math.sin(a) * (5 + i)); c.rotation.y = -a; } else { c.position.set(...[[-16, 0, 0], [-12, 0, 6], [-18, 0, 6]][i]); c.rotation.y = [90, 200, 30][i] * D; } c.head.rotation.x = .1 * Math.sin(t * 3 + i); });
    PIGS.forEach((p, i) => { if (t > ROOF - .6 && t < SUN + 3) { p.position.set(22 - 1.6 + i * .8, 11.6 - Math.abs(i - 1) * 1.3, -4 + (i - 1) * 3.4); p.rotation.set(0, 90 * D, (i - 1) * 30 * D); } else { p.position.set(...[[13, 0, 12], [17, 0, 14.6], [14.6, 0, 15.8]][i]); p.rotation.set(0, [40, 200, 110][i] * D, 0); } });
    // the kid
    if (t < HUSS) P(kid, FM, 0, 6, 0, { ...OPENERS.franticSquats(t) });
    else if (t < DONE) P(kid, FM, 3.4, 6, t < YELL ? -90 : -70, t < YELL ? { ...st(1), face: 'happy', armL: t > WAVE ? [150, 20, 20] : [10, 6, 10] } : { ...POSES.yell(t), face: 'angry' });
    else if (t < SUN) P(kid, FM, 2.4, 4.4, loose ? 20 : 0, loose ? { ...POSES.panic(t), face: 'scared' } : { ...st(1), face: 'shock' });
    else if (t < PATH) { P(kid, FM, 2, 4, t < GRAN ? 20 : 60, { ...st(1), face: t > NOSH ? 'scared' : 'worry', head: t < GRAN ? [26, 0, 0] : [0, 40, 0] }); noShadow(kid, true); }
    // his own shadow: a black figure doing his chores, waving, then frozen after he yells
    if (t < DONE) { P(myShadow, FM, t < WAVE ? -6 : -1.0, t < WAVE ? 8.6 : 6, t < WAVE ? 0 : 90, t < WAVE ? { ...st(2), armR: [60, -6, 30] } : t < YELL ? { ...st(2), armR: [160 + 14 * Math.sin(t * 10), 10, 10], face: 'happy' } : { ...st(2), lean: 20, head: [30, 0, 0], armL: [0, 4, 4], armR: [0, 4, 4], still: true });
      if (t < WAVE) { BUCKET.visible = true; BUCKET.position.copy(hand(myShadow, 0, -1.4, 0)); } }
    // shadows doing chores everywhere (before he yells); walking away when it's done
    if (chores || (t > DONE && t < LOOSE)) { const SP = [[-14.6, 2.6, 90], [-12, 9.4, 160], [-20, 9, 120], [14, 6.4, 0], [4.4, -20, 0], [6, -15, -40], [8, 1, -30]];
      shads.forEach((k, i) => { if (i === 5 && t > DONE) return; const [x, z, y] = SP[i]; const away = t > DONE ? smooth(DONE, LOOSE, t) * 14 : 0; P(k, FM, x + (i < 3 ? -away : i === 6 ? 0 : away), z - (i === 6 ? away : 0), t > DONE ? (i < 3 ? -90 : i === 6 ? 180 : 90) : y, t > DONE ? { ...POSES.run(t * 7 + i) } : i === 0 ? { ...POSES.sit(t), y: -1.0, armL: [70, 0, 40], armR: [70, 0, 40] } : { ...st(i), armR: [50, -6, 40] }); }); }
    if (t > TRAC_T - .5 && t < YELL) { const k = smooth(TRAC_T - .5, YELL, t); TRAC.position.set(lerp(-6, -2, k), 0, -12); P(dadShadow, FM, TRAC.position.x, -13.0, 0, { ...POSES.sit(t), y: 1.2, armL: [70, 0, 30], armR: [70, 0, 30] }); dadShadow.noCollide = true; } else TRAC.position.set(-6, 0, -12);
    // Grandma on the porch; Dad and Grandma cast shadows in the sun, he doesn't
    if (t > SUN && t < PATH) { P(grandma, FM, 15.6, 1.4, t > GRAN ? -20 : -110, t > GRAN ? { ...POSES.point(t), face: 'worry' } : { ...st(3), face: 'shock' }); P(dad, FM, -2.6, 2.4, 60, { ...st(4), face: 'shock' }); }
    if (t < SUN && t > DONE) P(dad, FM, 6.4, 10.4, 140, { ...POSES.panic(t, 1), face: 'scared' });
  }
  if (shot.set === 'OB') {
    // the circle of shadows on hay bales, his shadow stands with a pitchfork, the double in the corner
    shads.forEach((k, i) => { if (i === 6) return; const a = (i + 1) / 8 * TAU; P(k, OB, Math.sin(a) * 6.4, Math.cos(a) * 6.4 - 1, a / D + 180, { ...POSES.sit(t, i), y: -.6, head: [t > POINTT ? -6 : 10, t > POINTT ? 40 : 0, 0] }); });
    dadShadow.root.visible = false;
    const up = smooth(STOOD, STOOD + .6, t); P(myShadow, OB, 0, 5.4, 0, t < STOOD ? { ...POSES.sit(t), y: -.6 } : t < POINTT ? { ...st(2), armR: [40, -6, 20] } : { ...st(2), armR: [92, 0, 0], armL: [60, -10, 40], lean: 8 });
    myShadow.root.position.z = lerp(6.0, 4.6, up);
    if (t > STOOD + .5) { FORK.visible = true; const p = hand(myShadow, 0, -1.1, .2); FORK.position.copy(p); FORK.rotation.set(t > POINTT ? 90 * D : 20 * D, 0, 0); }
    P(kid, OB, 0, 10.8, t < POINTT + .4 ? 180 : 180 - 140 * smooth(POINTT + .4, POINTT + 1.2, t), { ...st(1), face: t > CORNER ? 'scared' : t > STOOD ? 'shock' : 'worry' });
    P(dbl, OB, -8.6, 13.6, 140, { ...st(3, 1), face: t > SMILE ? talk(t, SMILE, VO - .6, 'creep', 'grin') : 'stare', still: true }); noShadow(dbl, true); dbl.root.visible = t > POINTT + .6;
  }
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t), ox = SETX[shot.set];
  FM.visible = shot.set === 'FM'; OB.visible = shot.set === 'OB'; MOON.visible = !!shot.night;
  if (shot.set === 'FM') { if (shot.night) { setLook({ sky: '#10143a', sun: .4, hemi: .55, sunColor: '#9fb4ff', ground: '#2a3a4a', at: [0, 0, 0], shadow: [-30, 30, 30, -40] }); scene.fog = new THREE.Fog('#1a1f4a', 60, 220); }
    else { setLook({ ...DAY_LOOK, sky: t < DONE ? '#ffcf9a' : '#9fd8ff', sun: 1.6, hemi: .8, sunColor: t < DONE ? '#ffc890' : '#fff0d8', ground: '#7cc85a', at: [0, 0, 0], shadow: [-30, 30, 30, -40] }); scene.fog = new THREE.Fog(t < DONE ? '#ffd8b0' : '#d8f0ff', 90, 260); } }
  else { setLook({ sky: '#120a06', sun: .25, hemi: .45, sunColor: '#ffc080', ground: '#3a2a1a', at: [ox, 0, 0], shadow: [-16, 16, 16, -16] }); scene.fog = new THREE.Fog('#1a1008', 30, 70); }
  BLADES.rotation.z = t * 1.2;
  update(t, shot);
  const c = camFrom(shot.cam, t); { const K = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let q = 0; q < 3; q++) c[q] = c[q + 3] + (c[q] - c[q + 3]) / K; }
  const sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  camera.userData.close = true; camera.userData.low = !!shot.low;
  camera.position.set(c[0] + ox + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3] + ox, c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.5 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  tChores(t - WT('chores')); tRoof(t - WT('roof')); tNone(t - WT('no')); tBarn(t - WT('barn')); tMe(t - WT('exactly'));
  stage.render(); caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
