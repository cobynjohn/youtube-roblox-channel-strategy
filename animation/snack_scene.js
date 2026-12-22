// ##### EPISODE (Dec 21 2026): This Machine Gives You What You Need, 40 s, boardwalk; uses the decor kit #####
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
// ##################################################################################################
// #  EPISODE (Dec 21 2026): "This Machine Gives You What You Need" 40 s, Mr. Pell narrates.         #
// #  SUMMER BOARDWALK fairground at sunset (decor kit: bulbs, bunting, balloons, umbrellas) plus     #
// #  the beach under it. Clue in view: the machine is always right a few seconds later.            #
// ##################################################################################################
const TS = THEMES.summer, BULB = ['#ff3b3b', '#ffd23f', '#3bb0ff', '#ff6bd6', '#3bff6a', '#ffffff'];
const SKYTEX = paint(16, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#6a8ad8'); g.addColorStop(.38, '#ffa0a0'); g.addColorStop(.6, '#ffa070'); g.addColorStop(.72, '#ffc870'); g.addColorStop(1, '#ffe2a0'); c.fillStyle = g; c.fillRect(0, 0, 16, 256); });
function skyDome(parent) { const m = new THREE.MeshBasicMaterial({ map: SKYTEX, side: THREE.BackSide, fog: false }); const s = add(parent, new THREE.SphereGeometry(230, 24, 16), m, 0, -30, 0); s.castShadow = false; s.receiveShadow = false;
  add(parent, ball(14, { shade: 0 }), glowing('#ffd27a', 1.4), 40, 14, -205).castShadow = false; return s; }
function sea(parent, z0, y = 0) { const tex = paint(128, 128, (c) => { c.fillStyle = '#2f7fc8'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#ffb88a'; c.globalAlpha = .45; c.lineWidth = 2; for (let i = 0; i < 18; i++) { const y = (i * 37) % 128, x = (i * 53) % 128; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 24, y); c.stroke(); } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(30, 20); const s = add(parent, new THREE.PlaneGeometry(440, 400), new THREE.MeshBasicMaterial({ map: tex }), 0, y, z0 - 200, -90, 0, 0); s.castShadow = false;
  add(parent, block(440, .2, 2.4, { r: .1, shade: 0 }), glowing('#fff4e8', .9), 0, y + .05, z0 - 1).castShadow = false; return s; }
const PLANKS = paint(64, 64, (c) => { c.fillStyle = '#b07a4a'; c.fillRect(0, 0, 64, 64); for (let y = 0; y < 64; y += 8) { c.fillStyle = y % 16 ? '#a06a3c' : '#bb8655'; c.fillRect(0, y, 64, 7); c.fillStyle = '#6a4224'; c.fillRect(0, y + 7, 64, 1); c.fillRect((y * 13) % 64, y, 1, 7); } });
PLANKS.wrapS = PLANKS.wrapT = THREE.RepeatWrapping; PLANKS.repeat.set(10, 8);
const SAND = paint(64, 64, (c) => { c.fillStyle = '#f0d49a'; c.fillRect(0, 0, 64, 64); const r = rng(4); for (let i = 0; i < 160; i++) { c.fillStyle = r() < .5 ? '#e2c286' : '#f8e2b0'; c.fillRect(r() * 64, r() * 64, 1.5, 1.5); } }); SAND.wrapS = SAND.wrapT = THREE.RepeatWrapping; SAND.repeat.set(30, 30);
const stripeTex = (a, b, n = 8) => paint(64, 16, (c) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(i * 64 / n, 0, 64 / n, 16); } });
const labelTex = (txt, bg, fg, w = 256, h = 64, size = 44) => paint(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = `900 ${size}px sans-serif`; c.textAlign = 'center'; c.fillText(txt, w / 2, h * .7); });
function pole(parent, x, z, h, c = '#f2f2f2') { add(parent, tube(.14, h), c, x, h / 2, z); }
function ferris(parent, x, y, z, R, yaw = 0) { const g = group(parent, x, y, z); g.rotation.y = yaw * D;
  for (const s of [-1, 1]) for (const k of [-1, 1]) add(g, block(.5, R * 1.25, .5, { r: .1 }), '#f2f2f2', k * R * .3, R * .6, s * 1.2, s * 6, 0, k * -16);
  const wheel = group(g, 0, R * 1.15, 0); add(g, block(.6, .6, 3.4, { r: .1 }), '#d8d8e0', 0, R * 1.15, 0);
  for (const s of [-1.1, 1.1]) add(wheel, new THREE.TorusGeometry(R, .14, 8, 48), '#ff4f8b', 0, 0, s);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; for (const s of [-1.1, 1.1]) add(wheel, block(.12, R, .12, { r: .02 }), '#ffffff', Math.cos(a) * R / 2, Math.sin(a) * R / 2, s, 0, 0, a / D - 90); }
  const pts = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU; pts.push([Math.cos(a) * R, Math.sin(a) * R, 1.25]); } D_bulbs(wheel, pts, 48, BULB, 1.8, .16);
  const cabs = []; for (let i = 0; i < 12; i++) { const c = group(g, 0, 0, 0); add(c, block(1.4, 1.2, 1.6, { r: .25 }), TS.flags[i % 5], 0, -.9, 0); add(c, block(1.6, .2, 1.8, { r: .08 }), '#ffffff', 0, -.2, 0); cabs.push(c); }
  return (t) => { const a0 = t * .25; wheel.rotation.z = a0; cabs.forEach((c, i) => { const a = a0 + i / 12 * TAU; c.position.set(Math.cos(a) * R, R * 1.15 + Math.sin(a) * R, 0); }); }; }
function stall(parent, x, z, yaw, a, b, label, seed) { const g = group(parent, x, 0, z); g.rotation.y = yaw * D; const r = rng(seed);
  add(g, block(5.6, 2.2, 1.4, { r: .1 }), plastic('#ffffff', { map: stripeTex(a, '#ffffff', 10) }), 0, 1.1, .9);
  add(g, block(5.6, 6.4, .3, { r: .05 }), '#f8ecd8', 0, 3.2, -1.6); for (const s of [-2.7, 2.7]) for (const q of [-1.5, 1.4]) pole(g, s, q, 6.6, '#ffffff');
  add(g, block(6.4, .3, 3.8, { r: .1 }), plastic('#ffffff', { map: stripeTex(b, '#ffffff', 10) }), 0, 6.7, -.1, -8);
  for (let i = 0; i < 6; i++) add(g, once('pen', () => shaded(new THREE.ConeGeometry(.55, .7, 3), .05)), i % 2 ? b : '#ffffff', -2.65 + i * 1.06, 6.15, 1.75, 180, 0, 0);
  add(g, block(3.4, .9, .12, { r: .04 }), new THREE.MeshBasicMaterial({ map: labelTex(label, a, '#ffffff') }), 0, 7.4, 1.6);
  D_bulbs(g, [[-3.1, 6.55, 1.9], [3.1, 6.55, 1.9]], 14, BULB, 1.8); D_bulbs(g, [[-3.1, 7.0, -1.8], [-3.1, 6.6, 1.9]], 6, BULB, 1.8); D_bulbs(g, [[3.1, 7.0, -1.8], [3.1, 6.6, 1.9]], 6, BULB, 1.8);
  for (let row = 0; row < 2; row++) { add(g, block(5.0, .14, .7, { r: .03 }), '#8a5a35', 0, 3.4 + row * 1.5, -1.2);
    for (let i = 0; i < 5; i++) { const c = TS.flags[Math.floor(r() * 5)], px = -2 + i, py = 3.95 + row * 1.5; add(g, ball(.42), plastic(c, { rough: .9 }), px, py, -1.1); add(g, ball(.3), plastic(c, { rough: .9 }), px, py + .55, -1.05);
      for (const s of [-.2, .2]) add(g, ball(.12), plastic(c, { rough: .9 }), px + s, py + .85, -1.05); add(g, ball(.05), '#111', px + .1, py + .6, -.76); add(g, ball(.05), '#111', px - .1, py + .6, -.76); } }
  const bl = group(g, 2.9, 0, 1.9); DPROP.balloons(bl, r, TS); return g; }
function lampPost(parent, x, z) { const g = group(parent, x, 0, z); add(g, tube(.16, 7.4), '#2b2f3d', 0, 3.7, 0); add(g, ball(.5, { shade: 0 }), glowing('#fff0c8', 1.6), 0, 7.6, 0); add(g, tube(.55, .2), '#2b2f3d', 0, 8.1, 0);
  add(g, block(1.0, 1.6, .06, { r: .03 }), TS.flags[Math.abs(Math.round(x + z)) % 5], .55, 5.6, 0); return g; }
function shovel(K) { const g = group(K.elbowR, 0, -1.25, .25); add(g, tube(.08, 3.6), '#8a5a35', 0, -.3, 0); add(g, block(.9, 1.0, .1, { r: .1 }), plastic('#9aa4b4', { rough: .3 }), 0, -2.4, .05); add(g, block(.6, .12, .12, { r: .04 }), '#2b2b35', 0, 1.5, 0); g.visible = false; return g; }
function duck(parent) { const g = group(parent); add(g, ball(.5), plastic('#ffd23f', { rough: .5 }), 0, .45, 0).scale.set(1, .8, 1.3); add(g, ball(.32), plastic('#ffd23f', { rough: .5 }), 0, 1.0, .45); add(g, block(.3, .1, .3, { r: .04 }), '#ff8a1f', 0, .95, .8);
  for (const s of [-.14, .14]) add(g, ball(.05), '#111', s, 1.1, .7); return g; }
function noteSprite(parent) { return add(parent, new THREE.PlaneGeometry(.9, .9), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: once('notetex', () => paint(64, 64, (c) => { c.fillStyle = '#ffffff'; c.strokeStyle = '#2b2b35'; c.lineWidth = 5; c.font = '900 56px serif'; c.textAlign = 'center'; c.strokeText('♪', 32, 52); c.fillText('♪', 32, 52); })) })); }

// ---------------- BOARDWALK (x = 0): planks, rail over the sand and sea, glowing machine, stalls, Ferris wheel, criss-cross bulbs
const BW = group(scene, 0, 0, 0); skyDome(BW);
add(BW, block(66, .4, 40, { r: .02, shade: 0 }), plastic('#ffffff', { map: PLANKS }), 0, -.2, 2).castShadow = false;
add(BW, block(400, .2, 60, { r: .02, shade: 0 }), plastic('#ffffff', { map: SAND }), 0, -4.2, -48).castShadow = false; sea(BW, -70, -4);
for (let x = -32; x <= 32; x += 3) { add(BW, block(.3, 2.6, .3, { r: .05 }), '#f2f2f2', x, 1.3, -17.6); }
add(BW, block(66, .3, .4, { r: .1 }), '#f2f2f2', 0, 2.7, -17.6); D_bulbs(BW, [[-32, 2.95, -17.6], [32, 2.95, -17.6]], 70, BULB, 1.8);
const wheelBW = ferris(BW, -23, 0, -12, 9, 20);
// the machine: as tall as a house front, glowing glass, marquee, buttons, a bulb border
const MACH = group(BW, 0, 0, -6);
add(MACH, block(6.2, 10, 3, { r: .25 }), plastic('#d8102e', { rough: .3 }), 0, 5, 0);
const MGLASS = paint(256, 384, (c) => { c.fillStyle = '#132538'; c.fillRect(0, 0, 256, 384); for (let row = 0; row < 5; row++) { c.fillStyle = '#8aa0b8'; c.fillRect(8, 70 + row * 64, 240, 4);
  for (let i = 0; i < 5; i++) { const x = 16 + i * 46, y = 22 + row * 64; c.fillStyle = ['#ff4f8b', '#ffd23f', '#3bb0ff', '#3fb65a', '#ff8a1f', '#8d55ff'][(row + i) % 6]; c.fillRect(x, y, 34, 46); c.fillStyle = '#ffffff55'; c.fillRect(x + 4, y + 4, 8, 38); c.fillStyle = '#ffffff'; c.fillRect(x + 8, y + 18, 18, 8); } }
  const g = c.createLinearGradient(0, 0, 256, 384); g.addColorStop(0, '#ffffff22'); g.addColorStop(.5, '#ffffff00'); g.addColorStop(1, '#ffffff18'); c.fillStyle = g; c.fillRect(0, 0, 256, 384); });
const glassMat = new THREE.MeshBasicMaterial({ map: MGLASS }); add(MACH, new THREE.PlaneGeometry(3.9, 6.0), glassMat, -.6, 5.6, 1.52).castShadow = false;
const BTNS = paint(64, 256, (c) => { c.fillStyle = '#2b2b35'; c.fillRect(0, 0, 64, 256); c.font = '900 11px sans-serif'; c.textAlign = 'center'; ['CHIPS', 'COFFEE', 'CANDY', 'SODA', 'GUM', 'NUTS'].forEach((s, i) => { c.fillStyle = ['#ffd23f', '#ff8a1f', '#ff4f8b', '#3bb0ff', '#3fb65a', '#ffffff'][i]; c.beginPath(); c.arc(32, 22 + i * 36, 11, 0, TAU); c.fill(); c.fillStyle = '#ffffff'; c.fillText(s, 32, 46 + i * 36); }); c.fillStyle = '#111'; c.fillRect(14, 228, 36, 8); });
const btnMat = new THREE.MeshBasicMaterial({ map: BTNS }); add(MACH, new THREE.PlaneGeometry(1.2, 4.8), btnMat, 2.25, 5.6, 1.52).castShadow = false;
const marqMat = new THREE.MeshBasicMaterial({ map: labelTex('SNACKS', '#ffd23f', '#d8102e', 256, 64, 50) }); add(MACH, block(6.0, 1.6, .3, { r: .1 }), marqMat, 0, 9.6, 1.4);
add(MACH, block(4.6, 1.3, .5, { r: .1 }), '#1a1a22', -.4, 1.4, 1.35); const trayL = new THREE.PointLight('#ffe8b0', 0, 8, 1.6); trayL.position.set(0, 2, 3); MACH.add(trayL);
const mBulbs = group(MACH, 0, 0, 0); D_bulbs(mBulbs, [[-3.2, .4, 1.6], [-3.2, 10.6, 1.6], [3.2, 10.6, 1.6], [3.2, .4, 1.6]], 46, BULB, 2.0, .15);
const machL = new THREE.PointLight('#ffb8c8', 26, 18, 1.4); machL.position.set(0, 6, 4); MACH.add(machL);
// stalls down both sides, criss-cross bulbs, lamps, bunting, benches, cans, umbrellas, balloons
stall(BW, -15, -6, 90, '#e0262b', '#ffd23f', 'PRIZES', 3); stall(BW, -15, 6, 90, '#2f7be0', '#ff6fa5', 'RING TOSS', 4);
stall(BW, 15, -6, -90, '#3fb65a', '#ffffff', 'DUCK POND', 5); stall(BW, 15, 6, -90, '#8d55ff', '#ffd23f', 'POPCORN', 6);
for (const z of [-14, -2, 10, 20]) for (const s of [-1, 1]) lampPost(BW, s * 10.4, z);
for (const [a, b] of [[-14, -2], [-2, 10], [10, 20]]) { D_bulbs(BW, [[-10.4, 8.4, a], [0, 7.2, (a + b) / 2], [10.4, 8.4, b]], 28, BULB, 1.8); D_bulbs(BW, [[10.4, 8.4, a], [0, 7.2, (a + b) / 2], [-10.4, 8.4, b]], 28, BULB, 1.8); }
for (const s of [-1, 1]) { const pts = [[s * 10.4, 8.0, -14], [s * 10.4, 8.0, 20]]; for (let i = 0; i < 22; i++) { const u = i / 21, p = [pts[0][0], 8.0 - .5 * Math.sin(u * Math.PI * 3), lerp(-14, 20, u)]; add(BW, once('flag', () => shaded(new THREE.ConeGeometry(.35, .7, 3), .05)), TS.flags[i % 5], p[0], p[1] - .4, p[2], 180, 90, 0); } }
for (const [x, z, y] of [[-9, 3, 90], [9, 3, -90], [-9, 15, 90], [9, 15, -90]]) D_bench(BW, x, z, y);
for (const [x, z, c] of [[-9, -10, '#3fb65a'], [9, -10, '#2f7be0'], [9, 18, '#e0262b']]) D_can(BW, x, z, c);
for (const [x, z] of [[-6, 17], [7, -13]]) { const g = group(BW, x, 0, z); DPROP.umbrella(g, rng(x * 3 + z), TS); }
for (const [x, z] of [[-4.2, -9], [4.6, -9.4]]) { const g = group(BW, x, 0, z); DPROP.balloons(g, rng(x * 7), TS); }
{ const g = group(BW, 21, 0, -14); add(g, block(4, 4.4, 4, { r: .2 }), plastic('#ffffff', { map: stripeTex('#ff6fa5', '#ffffff', 6) }), 0, 2.2, 0); add(g, once('cone4', () => shaded(new THREE.ConeGeometry(3.4, 2.4, 8), .1)), '#ffd23f', 0, 5.6, 0); D_bulbs(g, [[-2.1, 4.5, 2.1], [2.1, 4.5, 2.1]], 8, BULB, 1.8); }
const gulls = []; for (let i = 0; i < 6; i++) { const g = group(scene); add(g, ball(.3), '#ffffff', 0, 0, 0).scale.set(1, .8, 1.6); for (const s of [-1, 1]) { const w = group(g, s * .2, 0, 0); add(w, block(1.3, .06, .5, { r: .02 }), '#f2f2f2', s * .65, 0, 0); g['w' + s] = w; } gulls.push(g); }
const ducks = [0, 1, 2].map(() => duck(BW));
const notes = []; for (let i = 0; i < 10; i++) notes.push(noteSprite(BW));
// things the machine drops
const umb = group(BW); add(umb, tube(.06, 3.6), '#2b2b35', 0, 1.8, 0); for (let i = 0; i < 8; i++) add(umb, once('umb', () => shaded(new THREE.ConeGeometry(1.8, .9, 8, 1, true, 0, TAU / 8), .1)), i % 2 ? '#ffffff' : '#2f7be0', 0, 3.8, 0, 0, i * 45, 0);
const candle = group(BW); add(candle, tube(.1, .7), '#ffffff', 0, .35, 0); for (let i = 0; i < 4; i++) add(candle, tube(.102, .06), '#ff4f8b', 0, .1 + i * .17, 0, 0, 0, 0); const flame = add(candle, once('cflame', () => shaded(new THREE.ConeGeometry(.12, .34, 8), 0)), glowing('#ffcf4a', 2.2), 0, .9, 0);
const candleL = new THREE.PointLight('#ffb050', 4, 5, 1.5); candle.add(candleL); candleL.position.set(0, 1, 0);
const blanket = group(scene); add(blanket, block(2.4, .14, 1.7, { r: .07 }), plastic('#ffffff', { map: paint(32, 32, (c) => { c.fillStyle = '#a7d8ff'; c.fillRect(0, 0, 32, 32); c.fillStyle = '#ffffff'; for (let i = 0; i < 32; i += 8) for (let j = 0; j < 32; j += 8) if ((i + j) % 16 === 0) c.fillRect(i, j, 8, 8); }), rough: .95 }), 0, 0, 0);
const shoes = []; { const r = rng(77); for (let i = 0; i < 48; i++) { const g = group(BW); const c = PAL[Math.floor(r() * PAL.length)]; add(g, block(.55, .34, 1.05, { r: .12 }), c, 0, .2, 0); add(g, block(.58, .1, 1.1, { r: .04 }), '#ffffff', 0, .03, 0); add(g, block(.3, .06, .4, { r: .02 }), '#ffffff', 0, .38, .15);
  shoes.push([g, r() * 4.4 - 2.2, -2.2 + r() * 3.6, r() * 360, r() * .5]); } }
// rain streaks
const RAIN = (() => { const n = 360, pos = new Float32Array(n * 6), base = [], r = rng(31); for (let i = 0; i < n; i++) base.push([r() * 16 - 8, r() * 14, r() * 14 - 7, .8 + r() * .4]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const ln = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: '#cfe4ff', transparent: true, opacity: .75 })); ln.frustumCulled = false; scene.add(ln);
  return (t, on, at) => { ln.visible = on; if (!on) return; for (let i = 0; i < n; i++) { const [x, y, z, s] = base[i], yy = ((y - t * 22 * s) % 14 + 14) % 14; pos.set([at[0] + x, yy, at[2] + z, at[0] + x + .05, yy + .9, at[2] + z], i * 6); } geo.attributes.position.needsUpdate = true; }; })();

// ---------------- BENEATH THE BOARDWALK (x = 1200): sand, pilings, the deck overhead with bulbs, the pit, the sea that stands up
const UB = group(scene, 1200, 0, 0); skyDome(UB);
add(UB, block(400, .4, 400, { r: .02, shade: 0 }), plastic('#ffffff', { map: SAND }), 0, -.2, -40).castShadow = false; sea(UB, -46, .02);
add(UB, block(80, .6, 12, { r: .05 }), plastic('#ffffff', { map: PLANKS }), 0, 9.3, 6);
for (let x = -36; x <= 36; x += 6) for (const z of [.6, 11.4]) { if (Math.abs(x) < 4 && z < 1) continue; add(UB, tube(.45, 9.4), '#6a4a2e', x, 4.7, z); if ((x / 6) % 2 === 0 && z < 1) { add(UB, new THREE.TorusGeometry(.8, .2, 8, 20), '#ffffff', x, 4.6, z - .6); for (let i = 0; i < 4; i++) add(UB, block(.42, .42, .42, { r: .1 }), '#e0262b', x + Math.cos(i * TAU / 4 + .78) * .8, 4.6 + Math.sin(i * TAU / 4 + .78) * .8, z - .6); } }
for (let x = -36; x <= 36; x += 3) add(UB, block(.3, 2.2, .3, { r: .05 }), '#f2f2f2', x, 10.7, .3); add(UB, block(80, .3, .4, { r: .1 }), '#f2f2f2', 0, 11.8, .3); D_bulbs(UB, [[-36, 12.05, .3], [36, 12.05, .3]], 80, BULB, 1.8);
D_bulbs(UB, [[-36, 8.6, .2], [36, 8.6, .2]], 70, BULB, 1.6); for (let x = -30; x <= 30; x += 12) { const g = group(UB, x, 0, 4); add(g, tube(.03, 1.6), '#2b2b35', 0, 8.2, 0); add(g, ball(.42, { shade: 0 }), glowing('#ffd27a', 1.5), 0, 7.2, 0); }
const wheelUB = ferris(UB, 16, 9.6, 8, 7, 0);
stall(UB, -14, 7, 0, '#e0262b', '#ffd23f', 'PRIZES', 8); stall(UB, -3, 7, 0, '#2f7be0', '#ff6fa5', 'TACOS', 9); stall(UB, 26, 7, 0, '#3fb65a', '#ffffff', 'ARCADE', 10);
UB.children.filter((c) => c.isGroup && c.position.z === 7).forEach((g) => g.position.y = 9.6);
for (const [x, z] of [[-16, -12], [17, -22], [-24, -26]]) { const g = group(UB, x, 0, z); DPROP.umbrella(g, rng(x + z), TS); }
for (const [x, z, a, b] of [[-14, -16, '#ff4f8b', '#ffffff'], [15, -19, '#3bb0ff', '#ffd23f'], [-22, -22, '#3fb65a', '#ffffff']]) add(UB, block(2.4, .08, 4, { r: .03, shade: 0 }), plastic('#ffffff', { map: stripeTex(a, b, 6) }), x + 1.6, .05, z, 0, 15, 0);
for (const [x, z] of [[12, -8], [-12, -6]]) { const g = group(UB, x, 0, z); add(g, block(2.2, 1.2, 2.2, { r: .2 }), '#e8c88a', 0, .6, 0); for (const [a, b] of [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]]) { add(g, tube(.35, 1.2), '#e8c88a', a, 1.6, b); add(g, once('scone', () => shaded(new THREE.ConeGeometry(.42, .6, 8), .1)), '#e8c88a', a, 2.5, b); } add(g, tube(.02, 1.4), '#2b2b35', 0, 1.9, 0); add(g, block(.6, .4, .03), '#e0262b', .3, 2.4, 0); }
for (const [x, z, c] of [[9, -5, '#e0262b'], [-9, -9, '#3bb0ff'], [20, -12, '#ffd23f']]) { const g = group(UB, x, 0, z); add(g, tube(.45, .9, { top: .55 }), c, 0, .45, 0); add(g, block(.1, .7, .1), '#2b2b35', .5, 1.0, 0, 0, 0, 30); }
// the pit and the fuzzy giant baby
const PITZ = -16;
add(UB, new THREE.CircleGeometry(5.2, 32), new THREE.MeshStandardMaterial({ color: '#7a5a30', roughness: 1 }), 0, .04, PITZ, -90, 0, 0).castShadow = false;
const mounds = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; mounds.push(add(UB, ball(1.4), plastic('#e2c286', { rough: 1 }), Math.cos(a) * 6.6, 0, PITZ + Math.sin(a) * 6.6)); }
const BABY = group(UB, 0, 0, PITZ); const fur = plastic('#d9b8ee', { rough: 1 }), fur2 = plastic('#c8a0e0', { rough: 1 });
add(BABY, ball(1), fur, 0, 3.4, -1).scale.set(5, 3.8, 6.2);
const bHead = group(BABY, 0, 6.2, 4.2); add(bHead, ball(1), fur, 0, 0, 0).scale.set(4.0, 3.6, 3.4);
{ const r = rng(55); for (let i = 0; i < 160; i++) { const u = r() * TAU, v = r() * Math.PI * .9; const p = [Math.cos(u) * Math.sin(v), Math.cos(v), Math.sin(u) * Math.sin(v)];
  if (i < 110) add(BABY, ball(.55), r() < .5 ? fur : fur2, p[0] * 5, 3.4 + p[1] * 3.8, -1 + p[2] * 6.2); else add(bHead, ball(.45), r() < .5 ? fur : fur2, p[0] * 4, p[1] * 3.6, p[2] * 3.4); } }
for (const s of [-1, 1]) { add(bHead, ball(1.0), fur2, s * 3.0, 3.0, -.4); add(bHead, ball(.6), plastic('#ffb0c8', { rough: .9 }), s * 3.0, 3.1, .2); }
const eyes = []; for (const s of [-1, 1]) { const e = group(bHead, s * 1.55, .7, 2.75); add(e, ball(1.05), plastic('#ffffff', { rough: .2 }), 0, 0, 0); add(e, ball(.68), '#1a1424', 0, 0, .55); add(e, ball(.2, { shade: 0 }), glowing('#ffffff', 1.4), .25, .28, 1.1); add(e, ball(.12, { shade: 0 }), glowing('#ffffff', 1.4), -.2, -.2, 1.15); eyes.push(e); }
const tears = []; for (let i = 0; i < 8; i++) tears.push(add(bHead, ball(.24, { shade: 0 }), glowing('#8fd8ff', 1.2), 0, 0, 0));
const bNose = add(bHead, ball(.62), plastic('#ff8ab0', { rough: .4 }), 0, -.5, 3.4);
const mouthCry = add(bHead, ball(.8), '#4a1a2a', 0, -1.8, 2.9); mouthCry.scale.set(1.2, .9, .5);
const mouthHappy = add(bHead, new THREE.TorusGeometry(.8, .16, 8, 16, Math.PI), '#4a1a2a', 0, -1.6, 3.15, 180, 0, 0);
for (const s of [-1, 1]) add(BABY, ball(1.4), fur, s * 3.6, 1.2, 4.4).scale.set(1, .8, 1.3);
// the ocean that stands up (with two eyes)
const WAVE = group(UB, 0, -60, -76); { const tex = paint(64, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#7fd8ff'); g.addColorStop(.3, '#2f8fd0'); g.addColorStop(1, '#123a6a'); c.fillStyle = g; c.fillRect(0, 0, 64, 256); c.strokeStyle = '#ffffff55'; c.lineWidth = 2; for (let y = 20; y < 256; y += 26) { c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(32, y - 8, 64, y); c.stroke(); } });
  add(WAVE, block(170, 56, 10, { r: 2 }), new THREE.MeshBasicMaterial({ map: tex }), 0, 0, 0); for (let i = 0; i < 60; i++) add(WAVE, ball(2.2, { shade: 0 }), glowing('#ffffff', .95), -85 + i * 2.9, 28 + Math.sin(i * 1.3) * .8, 3);
  for (const s of [-1, 1]) { add(WAVE, ball(3.6, { shade: 0 }), glowing('#eaffff', 1.6), s * 10, 14, 5.4); add(WAVE, ball(1.8, { shade: 0 }), glowing('#0a1a2a', 1), s * 10, 14, 8.4); } }

// ---------------- cast: Mr. Pell (narrator), the chips kid, the shovel girl, the mayor, the town
const pell = person(BW, 411, { shirt: '#8a6a4a', pants: '#3a3f55', hair: ['short', '#c8c8d0'], hat: undefined, glasses: '#2b2b2b', skin: '#f5c79f', pack: false, hoodie: false, skirt: undefined, face: { brow: '#c8c8d0' }, print: ['plaid', '#8a6a4a', '#5a3a22', 9] }, 1.1);
for (let i = 0; i < 3; i++) add(pell.trunk, ball(.09), '#e8c36a', 0, 1.5 - i * .45, .62);
const kid = person(BW, 412, { shirt: '#ff8a1f', hat: ['cap', '#2f7be0', '#ffffff'], pack: '#3fb65a', print: ['logo', '#ff8a1f', '#ffffff', 5] });
const sgirl = person(BW, 413, { shirt: '#ff6fa5', skirt: '#2e3f66', hair: ['pony', '#b5501f'], hat: undefined, glasses: undefined, pack: false, face: { brow: '#5a2a10', freckles: true, blush: true }, print: ['hearts', '#ff6fa5', '#ffffff', 2] });
const mayor = person(BW, 414, { shirt: '#2b2b35', pants: '#2b2b35', hair: ['short', '#3a2214'], hat: undefined, glasses: undefined, pack: false, hoodie: false, print: ['stripes', '#2b2b35', '#3a3a48', 1] }, 1.05);
add(mayor.head, tube(.62, 1.3), '#1e1e24', 0, 1.55, 0); add(mayor.head, tube(.95, .1), '#1e1e24', 0, .95, 0); add(mayor.head, tube(.63, .22), '#c8102e', 0, 1.05, 0);
add(mayor.trunk, block(.34, 2.4, .12, { r: .04 }), '#c8102e', 0, 1.1, .6, 0, 0, 38);
const crowd = [420, 421, 422, 423, 424, 425, 426, 427, 428].map((sd) => person(BW, sd));
const ALL = [pell, kid, sgirl, mayor, ...crowd];
const shovels = new Map(ALL.map((k) => [k, shovel(k)]));

const caps = refCaptions(WORDS, { y: 1400 });
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const HUSS = LE(0), CHIPS = LS(1), UMB = WT('umbrella'), MAD = WT('mad') - .1, RAINT = WT('seconds'), PELL = L(2), DUCKS = WT('yell') - .1, COFFEE = L(3), CANDLE = WT('candle'), BDAY = L(4),
  SING = L(5), STOP = WT('stop'), VERSE = WT('they', 1) - .1, GIRL = L(6), MAYOR = WT('mayor') - .1, LUNCH = WT('lunch') - .2, BLANK = L(7), CRY = L(8), DIG = L(9), FAST = WT('fastest') - .5,
  FUZZY = WT('fuzzy') - .3, NOSE = WT('nose') - .4, AWW = L(11), MACH2 = L(12), SHOE0 = WT('shoes') - .2, OCEAN = L(13);
const SHOTS = [
  { t0: 0, set: 'BW', opener: true, cam: [[0, 0, 6.2, 15, 0, 5.4, -5], [HUSS, 0, 6.0, 14, 0, 5.4, -5]] },                          // Mr. Pell squats in front of the glowing machine
  { t0: HUSS, set: 'BW', cam: [[HUSS, -9, 4.6, 9, 0, 6.4, -5], [CHIPS, -7, 4.8, 8, 0, 6.6, -5]] },                                 // huss: the machine, the Ferris wheel, the stalls
  { t0: CHIPS, set: 'BW', cam: [[CHIPS, 8.4, 5.0, 3.4, 0.4, 3.8, -3.6], [MAD, 7.8, 5.0, 2.8, 0.4, 3.8, -3.6]] },                     // the kid presses CHIPS, an umbrella pops out
  { t0: MAD, set: 'BW', cam: [[MAD, 1.4, 5.0, 10.4, 1.4, 4.2, 1.0], [PELL, 1.4, 5.4, 9.2, 1.4, 4.4, 1.0]] },                          // mad... then it rains
  { t0: PELL, set: 'BW', cam: [[PELL, 0, 5.2, 13.6, 0, 4.4, 4], [DUCKS, 0, 5.0, 12.4, 0, 4.4, 4]] },                                // I'm Mr. Pell
  { t0: DUCKS, set: 'BW', cam: [[DUCKS, 9.6, 4.4, 12.6, 2.6, 2.8, 5], [COFFEE, 9.0, 4.2, 11.8, 2.6, 2.8, 5]] },                          // he yells at ducks
  { t0: COFFEE, set: 'BW', cam: [[COFFEE, -6.8, 5.0, 4.6, -.6, 4.0, -3.4], [CANDLE, -6.2, 5.0, 4.0, -.6, 4.0, -3.4]] },                 // he presses COFFEE
  { t0: CANDLE, set: 'BW', close: true, cam: [[CANDLE, 4.4, 2.4, -2.2, -.4, 2.0, -4.2], [BDAY, 4.0, 2.3, -2.5, -.4, 2.0, -4.2]] },              // one birthday candle
  { t0: BDAY, set: 'BW', cam: [[BDAY, 0, 5.2, 14.4, 0, 4.6, 2], [SING, 0, 5.0, 12.6, 0, 4.6, 2]] },                                 // alone with the candle
  { t0: SING, set: 'BW', cam: [[SING, 0, 7.6, 22, 0, 4.2, 4], [STOP, 0, 7.0, 20, 0, 4.2, 4]] },                                     // the whole boardwalk sings
  { t0: STOP, set: 'BW', cam: [[STOP, 0, 5.2, 15.6, 0, 4.6, 5], [VERSE, 0, 5.1, 15.0, 0, 4.6, 5]] },                                // "stop"
  { t0: VERSE, set: 'BW', cam: [[VERSE, 9, 9.6, 21, 0, 4, 3], [GIRL, 6, 9.0, 21, 0, 4, 3]] },                                       // a second verse
  { t0: GIRL, set: 'BW', cam: [[GIRL, 6.6, 4.8, 5.4, .4, 3.8, -3.0], [MAYOR, 6.0, 4.8, 4.8, .4, 3.8, -3.0]] },                       // the girl gets a shovel
  { t0: MAYOR, set: 'BW', cam: [[MAYOR, -6.6, 5.0, 5.6, -.4, 4.0, -2.8], [LUNCH, -6.0, 5.0, 5.0, -.4, 4.0, -2.8]] },                  // the mayor gets a shovel
  { t0: LUNCH, set: 'BW', cam: [[LUNCH, 0, 25, 30, 0, 1, 0], [BLANK, 0, 23, 27, 0, 1, 0]] },                                         // high wide: four hundred shovels
  { t0: BLANK, set: 'BW', cam: [[BLANK, 0, 5.0, 8.6, 0, 4.4, -1.6], [CRY, 0, 4.9, 8.0, 0, 4.4, -1.6]] },                             // a baby blanket
  { t0: CRY, set: 'BW', shake: true, cam: [[CRY, 4, 1.6, 14, 0, 2.6, 2], [DIG, 4, 1.8, 12.8, 0, 2.6, 2]] },                             // the planks shake: crying underneath
  { t0: DIG, set: 'UB', cam: [[DIG, 10, 15, -33, 0, 0, PITZ], [FAST, 7, 14, -32, 0, 0, PITZ]] },                                    // everyone digs
  { t0: FAST, set: 'UB', cam: [[FAST, 1, 6, PITZ - 1, 8.2, 2.4, PITZ + 2.5], [FUZZY, 1.6, 5.6, PITZ - .6, 8.2, 2.4, PITZ + 2.5]] },  // he digs the fastest
  { t0: FUZZY, set: 'UB', cam: [[FUZZY, -8, 7.5, -1, 0, 6, PITZ], [NOSE, -6, 7.6, -2, 0, 6.4, PITZ]] },                                   // fuzzy, big as a bus
  { t0: NOSE, set: 'UB', cam: [[NOSE, 3, 5, PITZ + 19, 1.6, 4.2, PITZ + 8], [AWW, 3, 5, PITZ + 18, 1.6, 4.2, PITZ + 8]] },            // blanket on its nose
  { t0: AWW, set: 'UB', cam: [[AWW, -14, 5.0, PITZ + 15, -6.4, 4.2, PITZ + 8.4], [MACH2, -13.4, 5.0, PITZ + 14.4, -6.4, 4.2, PITZ + 8.4]] },      // Aww. He likes you!
  { t0: MACH2, set: 'BW', empty: true, cam: [[MACH2, 0, 5.0, 12, 0, 5.4, -5], [SHOE0, 0, 4.4, 9, 0, 4.0, -5], [OCEAN, 0, 3.6, 7.4, 0, 2.6, -4]] },   // the machine turns on alone: shoes
  { t0: OCEAN, set: 'UB', cam: [[OCEAN, 0, 4.4, 3.4, 0, 8, -40], [VO, 0, 4.0, 2.4, 0, 9.4, -40]] },                                   // the ocean stands up behind them
];
const SETX = { BW: 0, UB: 1200 }, SETS = { BW, UB };
const P = (k, set, x, z, yaw, o = {}) => { if (k.root.parent !== set) set.add(k.root); k.root.visible = true; pose(k, { ...POSES.stand(o.ph || 0), ...o, x, z, yaw }); };
const hold = (obj, k, set, d = 1.2, y = 3.4) => { if (obj.parent !== set) set.add(obj); const p = k.root.position, a = k.root.rotation.y; obj.position.set(p.x + Math.sin(a) * d, y, p.z + Math.cos(a) * d); obj.rotation.y = a; };
// crowd spots: two rows around Pell (singing) and a grid (shovels) and the dig ring
const ARC = (i) => { if (i === 8) return [-12.4, 13]; const row = i < 4 ? 0 : 1, j = row ? i - 4 : i, a = (row ? [-60, -26, 26, 60] : [-70, -35, 35, 70])[j] * D, R = row ? 11.6 : 7.4; return [Math.sin(a) * R, 7 - Math.cos(a) * R * .9]; };
const GRID = (i) => [(-2 + (i % 5)) * 6.0, -1 + Math.floor(i / 5) * 6.0 + (i % 2) * .8];
const RING = (i, n) => { const a = (i / n) * TAU + .3; return [Math.cos(a) * 9.8, PITZ + Math.sin(a) * 9.8]; };
function update(t, shot) {
  const S = SETS[shot.set], inUB = shot.set === 'UB';
  ALL.forEach((k) => { k.root.visible = false; k.noCollide = false; shovels.get(k).visible = false; });
  umb.visible = false; candle.visible = false; blanket.visible = false; notes.forEach((n) => n.visible = false); ducks.forEach((d) => d.visible = false); shoes.forEach(([g]) => g.visible = false);
  const st = (k, ph) => POSES.stand(t, ph);
  if (!inUB && !shot.empty) {
    if (t < HUSS) { P(pell, BW, 0, -.6, 0, { ...OPENERS.franticSquats(t) }); P(kid, BW, 6.4, 3.4, -30, { ...st(kid, 2), face: 'shock' }); P(sgirl, BW, -6.6, 4.4, 35, { ...st(sgirl, 3), face: 'sideeye' }); }
    else if (t < PELL) {   // the chips kid, the umbrella, the rain
      const front = t > MAD; P(kid, BW, front ? 1.4 : .8, front ? 1.0 : -2.6, front ? 0 : 100, { ...st(kid, 1), face: t < UMB ? 'smile' : t < RAINT + .3 ? 'angry' : 'happy', armR: t > UMB ? [150, 10, 20] : t > CHIPS + .5 && t < UMB ? [80, -10, 10] : [4, 6, 8] });
      if (t < MAD) { P(pell, BW, -8, 6, 60, { ...st(pell, 2), face: 'angry' }); P(crowd[0], BW, 7.4, -1.4, -70, { ...st(crowd[0], 4) }); }
      else { P(crowd[1], BW, -4.6, -1.6, t > RAINT ? 90 : 20, { ...(t > RAINT ? POSES.panic(t) : st(crowd[1], 5)), face: t > RAINT ? 'scared' : 'smile' }); P(crowd[2], BW, 6.2, -2.4, t > RAINT ? -100 : -20, { ...(t > RAINT ? POSES.panic(t + .5) : st(crowd[2], 6)), face: t > RAINT ? 'scared' : 'smile' }); }
      if (t > UMB) { kid.noCollide = true; const p = kid.root.position, k = smooth(UMB, UMB + .25, t); if (umb.parent !== BW) BW.add(umb); umb.visible = true; umb.position.set(p.x + .9, 2.2 * k, p.z + .2); umb.scale.setScalar(.2 + .8 * k); }
    } else if (t < COFFEE) {   // Mr. Pell, then the ducks
      P(pell, BW, 0, 4, t < DUCKS ? 0 : 70, t < DUCKS ? { ...st(pell, 1), face: talk(t, PELL, DUCKS, 'angry', 'yell'), armL: [80, -30, 120], armR: [80, -30, 120] } : { ...POSES.yell(t), face: 'yell' });
      ducks.forEach((d, i) => { d.visible = t > DUCKS; const run = smooth(DUCKS + .5, DUCKS + 1.6, t); d.position.set(4.2 + i * 1.5 + run * 4, Math.abs(Math.sin(t * 9 + i)) * .4 * run, 3.2 + i * 1.3); d.rotation.y = (run > .1 ? 90 : -90) * D; });
      P(crowd[3], BW, -7.4, 9, 40, { ...st(crowd[3], 2), face: 'sideeye' });
    } else if (t < SING) {   // coffee -> one birthday candle -> alone with it
      if (t < BDAY) { P(pell, BW, -.6, -2.6, 180, { ...st(pell, 1), face: 'angry', armR: t < CANDLE ? [85, -10, 10] : [4, 6, 8] }); candle.visible = t > CANDLE; if (candle.parent !== BW) BW.add(candle); candle.position.set(-.4, 2.08 + .6 * (1 - smooth(CANDLE, CANDLE + .3, t)), -4.2); candle.rotation.set(0, 0, 0); }
      else { P(pell, BW, 0, 2, 0, { ...st(pell, 1), face: 'cry', armL: [70, -10, 60], armR: [70, -10, 60], head: [16, 0, 0] }); candle.visible = true; hold(candle, pell, BW, 1.2, 3.0);
        P(crowd[4], BW, -9.4, -8, 20, { ...st(crowd[4], 2) }); P(crowd[5], BW, 8.6, -9, -30, { ...st(crowd[5], 3) }); }
    } else if (t < GIRL) {   // the boardwalk sings; he says stop; they do a second verse
      const mad = t > STOP && t < VERSE + .6; P(pell, BW, 0, 7, 0, { ...(mad ? POSES.yell(t) : st(pell, 1)), face: mad ? 'yell' : 'angry', ...(mad ? {} : { armL: [80, -30, 120], armR: [80, -30, 120] }) });
      candle.visible = true; hold(candle, pell, BW, 1.4, 3.2); candle.visible = !mad && false;
      const singers = [sgirl, mayor, kid, ...crowd]; singers.forEach((k, i) => { const [x, z] = ARC(i); P(k, BW, x, z, Math.atan2(-x, 4 - z) / D * .0 + (x > 0 ? -15 : 15), { ...(t > VERSE ? POSES.cheer(t + i * .2) : st(k, i)), face: t > VERSE ? 'happy' : (Math.floor(t * 4 + i) % 2 ? 'happy' : 'smile') }); });
      notes.forEach((n, i) => { const [x, z] = ARC(i % 9), a = ((t * .7 + i * .37) % 1); n.visible = true; n.position.set(x + Math.sin(i + t * 2) * .6, 6.2 + a * 4, z); n.material.opacity = 1 - a; });
    } else if (t < BLANK) {   // shovels: the girl, the mayor, then everybody
      if (t < LUNCH) { const who = t < MAYOR ? sgirl : mayor; P(who, BW, t < MAYOR ? .8 : -.6, -2.4, t < (t < MAYOR ? GIRL : MAYOR) + .7 ? (t < MAYOR ? 200 : 160) : (t < MAYOR ? 50 : -50), { ...st(who, 1), face: 'shock', armR: t < (t < MAYOR ? GIRL : MAYOR) + .7 ? [40, 0, 10] : [150, 0, 10] }); shovels.get(who).visible = true;
        P(t < MAYOR ? crowd[6] : crowd[7], BW, t < MAYOR ? 6.6 : -6.8, -3.2, t < MAYOR ? -60 : 60, { ...st(crowd[6], 2), face: 'sideeye' }); }
      else ALL.forEach((k, i) => { if (k === pell) return; const [x, z] = GRID(i); P(k, BW, x, z, (i % 3 - 1) * 20, { ...POSES.cheer(t + i * .13), face: 'happy' }); shovels.get(k).visible = true; });
    } else {   // a baby blanket; then the planks shake
      if (t < CRY) { P(pell, BW, 0, -1.6, 0, { ...st(pell, 1), face: 'sideeye', armL: [70, -10, 60], armR: [70, -10, 60], head: [14, 0, 0] }); blanket.visible = true; hold(blanket, pell, BW, 1.3, 3.0); }
      else { const shk = (k) => .15 * Math.sin(t * 40 + k); [pell, sgirl, mayor, crowd[0], crowd[1]].forEach((k, i) => { P(k, BW, [-0, 5, -5, 10, -10][i], [2, 0, -.6, -3, -2.6][i], [0, -20, 20, -30, 30][i], { ...POSES.panic(t + i * .3), face: 'scared', y: shk(i) }); });
        [pell, sgirl, mayor, crowd[0], crowd[1]].forEach((k) => shovels.get(k).visible = k !== pell); blanket.visible = true; hold(blanket, pell, BW, 1.3, 3.2); }
    }
  }
  if (shot.empty) {   // the machine turns on by itself; shoes pour out
    shoes.forEach(([g, x, z, ry, d], i) => { const t0 = SHOE0 + i * .05; g.visible = t > t0; if (!g.visible) return; const k = clamp((t - t0) / .45); g.position.set(-.4 + x * k, lerp(1.2, .02 + (i % 4) * .3 * (1 - d), k) + 2.2 * Math.sin(k * Math.PI) * .5, -4.3 + (z + 4.3) * k); g.rotation.set(0, (ry + 400 * k) * D, (1 - k) * 40 * D); });
  }
  if (inUB) {
    const dig = t < FUZZY + .6, rise = smooth(FUZZY - .8, FUZZY + .5, t);
    BABY.visible = t > FUZZY - 1; BABY.position.y = lerp(-11, 0, rise);
    const happy = t > NOSE + .5; mouthCry.visible = !happy; mouthHappy.visible = happy;
    bHead.position.y = lerp(6.2, 3.6, smooth(NOSE - 1, NOSE, t)) + (happy ? .3 * Math.sin(t * 3) : 0); bHead.rotation.z = happy ? .1 * Math.sin(t * 2) : .04 * Math.sin(t * 20);
    tears.forEach((m, i) => { const s = i % 2 ? 1 : -1, a = ((t * 1.3 + i * .27) % 1); m.visible = !happy; m.position.set(s * (1.6 + a * .3), -.2 - a * 4, 3.0 + a * .6); });
    mounds.forEach((m, i) => { m.scale.set(1.2, .55 + .4 * smooth(DIG, FUZZY, t), 1.2); });
    if (t < OCEAN) {
      const diggers = [pell, sgirl, mayor, kid, crowd[0], crowd[1], crowd[2], crowd[3]];
      diggers.forEach((k, i) => { let [x, z] = RING(i, diggers.length); if (!dig) [x, z] = [[4, 9.4], [-7, 8.4], [0, 30], [-11.4, 3.4], [-13.4, 9.4], [12.4, 6], [13.4, 11.4], [-4.4, 12.8]][i].map((v, q) => q ? PITZ + v : v);
        const yaw = Math.atan2(-x, PITZ - z) / D, sp = k === pell ? 3.2 : 1.4, ph = Math.sin(t * sp * TAU + i);
        if (dig) P(k, UB, x, z, yaw, { ...st(k, i), lean: 30 + 18 * ph, armL: [60 + 40 * ph, -10, 40], armR: [60 + 40 * ph, 10, 40], face: k === pell ? 'angry' : 'focus' });
        else P(k, UB, x, z, yaw, { ...(t > NOSE + .6 ? st(k, i) : POSES.panic(t + i * .2)), face: t > NOSE + .6 ? 'happy' : 'scared' });
        shovels.get(k).visible = dig && k !== pell; });
      if (!dig && t < AWW) { sgirl.root.visible = false; mayor.root.visible = false; }
      if (t > FUZZY - .3 && t < NOSE) crowd[2].root.visible = false;
      if (!dig) { P(pell, UB, 4.0, PITZ + 9.4, -60, { ...st(pell, 1), face: t > NOSE + .5 ? 'smile' : 'scared', armL: [t > NOSE - .8 ? 150 : 70, -10, 20], armR: [t > NOSE - .8 ? 150 : 70, -10, 20] }); pell.noCollide = true; }
      if (t > AWW) { P(sgirl, UB, -7, PITZ + 8.4, -45, { ...st(sgirl, 2), face: talk(t, AWW, MACH2, 'happy', 'grin'), armL: [100, -20, 80], armR: [100, -20, 80] }); }
      blanket.visible = t > BLANK; if (blanket.visible) { if (blanket.parent !== UB) UB.add(blanket);
        if (t < NOSE) { const p = pell.root.position; blanket.position.set(p.x - 1.1, 3.2, p.z + .5); blanket.rotation.set(0, 0, 0); }
        else { const k = smooth(NOSE, NOSE + .5, t), h = bHead.position, w = new THREE.Vector3(0, -.2, 3.7); blanket.position.set(lerp(2.9, w.x, k), lerp(3.2, BABY.position.y + h.y + .45, k), lerp(PITZ + 9.9, PITZ + h.z + 3.6, k)); blanket.rotation.set(-.3 * k, 0, 0); } }
    } else {   // final: everyone faces us, the giant behind them, the sea rising with eyes
      const line = [sgirl, mayor, kid, crowd[0], crowd[1], crowd[2], crowd[3]], xs = [-12.6, -8.4, 8.4, 12.6, -4.3, 4.3, -16.8];
      line.forEach((k, i) => P(k, UB, xs[i], i > 3 ? -5.4 : -3.6, 0, { ...st(k, i), face: t > OCEAN + .9 ? 'scared' : 'smile', head: [t > OCEAN + 1.2 && i % 2 ? -10 : 0, t > OCEAN + 1.2 ? (i % 2 ? 150 : 0) : 0, 0] }));
      P(pell, UB, 0, -1.4, 0, { ...st(pell, 1), face: t > OCEAN + .7 ? 'scared' : 'smile', armL: [70, -10, 60], armR: [70, -10, 60] });
      blanket.visible = true; if (blanket.parent !== UB) UB.add(blanket); { const h = bHead.position; blanket.position.set(0, BABY.position.y + h.y + .45, PITZ + h.z + 3.6); blanket.rotation.set(-.3, 0, 0); }
    }
    WAVE.position.y = lerp(-50, 4, smooth(OCEAN + .1, VO - 1.8, t)); WAVE.visible = t > OCEAN;
  } else { BABY.visible = false; WAVE.visible = false; }
  // machine glow: steady; at MACH2 it flickers on by itself
  const on = !shot.empty || t > MACH2 + .9 || Math.floor(t * 12) % 3 === 0; glassMat.color.setScalar(on ? 1 : .25); marqMat.color.setScalar(on ? 1 : .2); btnMat.color.setScalar(on ? 1 : .3); mBulbs.visible = on; machL.intensity = on ? 26 : 2;
  trayL.intensity = (t > UMB && t < UMB + .8) || (t > CANDLE && t < CANDLE + .8) || (t > GIRL + .6 && t < GIRL + 1.4) || (t > MAYOR + .4 && t < MAYOR + 1.2) || (t > SHOE0 && t < OCEAN) ? 14 : 0;
  flame.scale.y = .8 + .3 * Math.sin(t * 23); candleL.intensity = candle.visible ? 4 : 0;
  RAIN(t, shot.set === 'BW' && t > RAINT && t < PELL, [0, 0, 1]);
  wheelBW(t); wheelUB(t);
  gulls.forEach((g, i) => { const ox = SETX[shot.set], a = t * .4 + i * 1.1; g.position.set(ox + Math.cos(a) * (14 + i * 2), 15 + i * .8 + Math.sin(t * 2 + i), -14 + Math.sin(a) * 8); g.rotation.y = -a; g['w-1'].rotation.z = .5 * Math.sin(t * 8 + i); g['w1'].rotation.z = -.5 * Math.sin(t * 8 + i); });
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t), ox = SETX[shot.set];
  for (const k in SETS) SETS[k].visible = k === shot.set;
  setLook({ sky: '#ff9e7a', sun: .95, hemi: .85, sunColor: '#ffe2c0', ground: '#9a8aa0', at: [ox, 0, shot.set === 'UB' ? -10 : 0], shadow: [-30, 30, 30, -30] }); scene.fog = null;
  update(t, shot);
  const c = camFrom(shot.cam, t); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  if (shot.shake) sh = [.12 * Math.sin(t * 61), .1 * Math.sin(t * 47), 0, 1];
  if (t > OCEAN + .4) { const a = smooth(OCEAN + .4, OCEAN + 1.4, t); sh = [.05 * a * Math.sin(t * 37), .05 * a * Math.sin(t * 29), 0, 1]; }
  camera.userData.close = !!shot.close || shot.set === 'UB' || shot.t0 === BLANK || shot.t0 === CRY; camera.userData.low = true;
  camera.position.set(c[0] + ox + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3] + ox, c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.5 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  stage.render(); caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
