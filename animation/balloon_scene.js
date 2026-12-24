// ##### EPISODE (Dec 21 2026): My Balloon Pulled Me Out The Window, ~37 s, party street; uses the decor kit buildTown( #####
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
// #  EPISODE (Dec 21 2026): "My Balloon Pulled Me Out The Window" ~37 s, a small boy narrates.      #
// #  PARTY STREET at golden hour (decor kit, party theme, its own house layout), the boy's room and  #
// #  kitchen at night, the street from above at night, and the house with ten birthday banners.     #
// ##################################################################################################
const PT = buildTown('party', 9, { houses: [[-15, 0], [15, 6], [-15, 18], [15, 24], [-15, -18], [15, -12], [-15, 36], [15, -30], [-15, -36], [15, 42]], keep: [[0, 4, 8]] });
const STR = PT.ST, T = PT.T, BULB = ['#ff3b3b', '#ffd23f', '#3bb0ff', '#ff6bd6', '#3bff6a', '#ffffff'];
const labelTex = (txt, bg, fg, w = 256, h = 64, size = 44, font = 'sans-serif') => paint(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = `900 ${size}px ${font}`; c.textAlign = 'center'; c.fillText(txt, w / 2, h * .7); });
function lantern(parent, x, y, z, c) { const g = group(parent, x, y, z); add(g, ball(.55, { shade: 0 }), glowing(c, 1.3), 0, 0, 0).scale.set(1, 1.2, 1); add(g, tube(.3, .12), '#2b2b35', 0, .68, 0); add(g, tube(.3, .12), '#2b2b35', 0, -.68, 0); return g; }
// paper lanterns between the houses, the long cake table, confetti on the road
for (let z = -36; z <= 42; z += 9) { const pts = [[-11, 8.4, z], [0, 7.2, z + 2], [11, 8.4, z + 4]]; for (let i = 1; i < 6; i++) { const u = i / 6, a = u < .5 ? 0 : 1, f = u < .5 ? u * 2 : u * 2 - 1, p = pts[a].map((v, q) => lerp(v, pts[a + 1][q], f)); lantern(STR, p[0], p[1] + 1.2 - .5 * Math.sin(f * Math.PI), p[2], T.flags[(i + z) % 5 < 0 ? 0 : (i + z) % 5]); } }
const TABLE = group(STR, 0, 0, 4); add(TABLE, block(3, .3, 14, { r: .08 }), plastic('#ffffff', { map: paint(16, 64, (c) => { for (let y = 0; y < 64; y += 8) { c.fillStyle = (y / 8) % 2 ? '#ff6fa5' : '#ffffff'; c.fillRect(0, y, 16, 8); } }) }), 0, 2.6, 0);
for (const s of [-1, 1]) for (const z of [-6.4, 6.4]) add(TABLE, tube(.14, 2.6), '#ffffff', s * 1.2, 1.3, z);
for (let i = 0; i < 7; i++) { const z = -5.6 + i * 1.9; add(TABLE, tube(.22, .1), '#ffffff', -.6, 2.8, z); add(TABLE, tube(.12, .4), ['#ff4f8b', '#3bb0ff', '#ffd23f'][i % 3], .6, 2.95, z); add(TABLE, block(.5, .4, .5, { r: .08 }), T.flags[i % 5], -.6, 3.0, z); }
const CAKE = group(STR, 0, 0, 0); add(CAKE, tube(1.0, .8), '#fff0f6', 0, .4, 0); add(CAKE, tube(.75, .6), '#ff6fa5', 0, 1.1, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; add(CAKE, tube(.05, .4), '#ffffff', Math.cos(a) * .45, 1.6, Math.sin(a) * .45); add(CAKE, ball(.07, { shade: 0 }), glowing('#ffcf4a', 2), Math.cos(a) * .45, 1.85, Math.sin(a) * .45); }
{ const r = rng(44); for (let i = 0; i < 160; i++) add(STR, block(.2, .02, .2, { r: .01, shade: 0 }), T.flags[i % 5], (r() - .5) * 8.4, .1, -10 + r() * 30, 0, r() * 90, 0).castShadow = false; }
add(STR, block(7, 1.6, .1, { r: .05 }), new THREE.MeshBasicMaterial({ map: labelTex('HAPPY BIRTHDAY', '#ffd23f', '#e0262b', 512, 96, 64) }), 0, 9.6, 24).castShadow = false;
for (const s of [-1, 1]) add(STR, tube(.12, 10), '#ffffff', s * 3.6, 5, 24);

// ---------------- THE BOY'S ROOM + KITCHEN (x = 1200), night
const IN = group(scene, 1200, 0, 0);
const WALLP = paint(64, 64, (c) => { c.fillStyle = '#9fd0f0'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#ffffff'; c.font = '20px sans-serif'; c.fillText('★', 6, 24); c.fillText('★', 38, 56); }); WALLP.wrapS = WALLP.wrapT = THREE.RepeatWrapping; WALLP.repeat.set(5, 3);
add(IN, block(26, .4, 20, { r: .02, shade: 0 }), '#c8a070', 0, -.2, 0).castShadow = false; add(IN, block(26, 14, .4, { r: .02 }), plastic('#ffffff', { map: WALLP }), 0, 7, -8); add(IN, block(.4, 14, 20, { r: .02 }), plastic('#ffffff', { map: WALLP }), -12, 7, 2);
const NIGHTWIN = paint(256, 320, (c) => { const g = c.createLinearGradient(0, 0, 0, 320); g.addColorStop(0, '#0e1440'); g.addColorStop(1, '#3a3a7a'); c.fillStyle = g; c.fillRect(0, 0, 256, 320); const r = rng(5); c.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) c.fillRect(r() * 256, r() * 200, 2, 2);
  for (let i = 0; i < 5; i++) { c.fillStyle = '#1a1f3a'; c.fillRect(i * 56, 230 - (i % 2) * 30, 50, 120); c.fillStyle = '#ffcf86'; c.fillRect(i * 56 + 10, 250 - (i % 2) * 30, 10, 12); } c.fillStyle = '#ffd23f'; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(10 + i * 22, 214 + 8 * Math.sin(i), 4, 0, TAU); c.fill(); } });
const winOut = add(IN, new THREE.PlaneGeometry(4.4, 5.2), new THREE.MeshBasicMaterial({ map: NIGHTWIN }), 2, 7.2, -7.75); winOut.castShadow = false;
for (const [w, h, x, y] of [[5.0, .4, 2, 9.9], [5.0, .5, 2, 4.5], [.4, 5.6, -.5, 7.2], [.4, 5.6, 4.5, 7.2]]) add(IN, block(w, h, .5, { r: .06 }), '#ffffff', x, y, -7.6);
const sash = add(IN, block(4.4, .2, .3, { r: .04 }), '#ffffff', 2, 9.6, -7.4);
const BED = group(IN, -7, 0, -4); add(BED, block(5, 1.4, 7, { r: .2 }), '#6a4024', 0, .9, 0); add(BED, block(4.6, .8, 6.6, { r: .3 }), plastic('#ffffff', { map: paint(32, 32, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#3bb0ff' : '#ffd23f'; c.fillRect(i * 8, j * 8, 8, 8); } }) }), 0, 1.9, .4); add(BED, block(3.4, .8, 1.4, { r: .35 }), '#ffffff', 0, 2.4, -2.6); add(BED, block(5, 3.4, .5, { r: .1 }), '#6a4024', 0, 2.2, -3.5);
PROPS.shelf(IN, -11.6, 4, 90, 6); PROPS.clock(IN, -4, 10.6, -7.7, 9, 0);
for (const [x, y, c, txt] of [[-8.4, 8.6, '#ff6fa5', '7'], [-4.6, 8.0, '#3fb65a', '★'], [7.4, 8.2, '#ffd23f', 'GO!']]) PROPS.poster(IN, x, y, -7.75, 0, (cc, w, h) => { cc.fillStyle = c; cc.fillRect(0, 0, w, h); cc.fillStyle = '#ffffff'; cc.font = '900 120px sans-serif'; cc.textAlign = 'center'; cc.fillText(txt, w / 2, h * .62); }, 2.4, 3.0);
lights(IN, [[-11.6, 12.6, -7.6], [11.6, 12.6, -7.6]], 40, 1.8); { const g = group(IN, 6.8, 0, -5); add(g, block(2.2, 2.4, 1.6, { r: .1 }), '#e8b47a', 0, 1.2, 0); add(g, tube(.16, 1), '#e8c36a', 0, 2.9, 0); add(g, tube(.6, .7, { top: .4 }), glowing('#ffe2a0', .9), 0, 3.6, 0); }
const lampIN = new THREE.PointLight('#ffd090', 26, 22, 1.4); lampIN.position.set(6.8, 4.4, -4); IN.add(lampIN);
for (let i = 0; i < 5; i++) { const g = group(IN, -2 + i * 1.6, 0, 4.5); DPROP.presents(g, rng(i + 40), T); g.scale.setScalar(.7); }
// kitchen (x = 1200 + 40): counter, fridge, table, a window onto the night
const KI = group(IN, 40, 0, 0); add(KI, block(26, .4, 20, { r: .02, shade: 0 }), plastic('#ffffff', { map: paint(32, 32, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#ffffff' : '#e0262b'; c.fillRect(i * 8, j * 8, 8, 8); } }) }), 0, -.2, 0).castShadow = false;
add(KI, block(26, 14, .4, { r: .02 }), '#fff0c8', 0, 7, -8); add(KI, block(18, 3.2, 2.4, { r: .1 }), '#5a8ab0', -3, 1.6, -6.6); add(KI, block(18.2, .3, 2.6, { r: .06 }), '#f2f2f2', -3, 3.3, -6.6); add(KI, block(3.4, 8, 2.6, { r: .2 }), '#f2f2f2', 8.6, 4, -6.4);
const kwin = add(KI, new THREE.PlaneGeometry(5, 4.4), new THREE.MeshBasicMaterial({ map: NIGHTWIN }), -3, 7.2, -7.75); kwin.castShadow = false; for (const [w, h, x, y] of [[5.6, .4, -3, 9.6], [5.6, .4, -3, 5.0], [.4, 4.8, -5.8, 7.2], [.4, 4.8, -.2, 7.2]]) add(KI, block(w, h, .5, { r: .06 }), '#ffffff', x, y, -7.6);
for (let i = 0; i < 4; i++) add(KI, tube(.35, .6), ['#e0262b', '#ffd23f', '#3fb65a', '#2f7be0'][i], -9 + i * 1.2, 3.8, -6.8); lights(KI, [[-11.6, 12.6, -7.6], [11.6, 12.6, -7.6]], 40, 1.8);
const kitL = new THREE.PointLight('#fff0c8', 26, 24, 1.3); kitL.position.set(0, 9, 2); KI.add(kitL);
const cakeK = group(KI, 2.4, 3.45, -6.4); add(cakeK, tube(1.0, .8), '#fff0f6', 0, .4, 0); add(cakeK, tube(.75, .6), '#ff6fa5', 0, 1.1, 0);

// ---------------- THE HOUSE WITH TEN BANNERS (x = 2400), night
const BH = group(scene, 2400, 0, 0);
add(BH, block(120, 1, 120, { r: .02, shade: 0 }), '#3a5a3a', 0, -.5, 0).castShadow = false; add(BH, block(3.4, .1, 14, { r: .05, shade: 0 }), '#9a9aa4', -2.4, .02, 6).castShadow = false;
const bhouse = PROPS.house(BH, 0, -6, 0, '#c8c0d8', '#4a4a6a'); bhouse.traverse((m) => { if (m.isMesh && m.material.color && m.material.color.getHexString() === 'a9dcf7') m.material = glowing('#ffcf86', 1.0); });
for (const [x, y] of [[-2.5, 6.8], [2.5, 6.8], [2.5, 2.9]]) for (const s of [-.5, 0, .5]) { add(bhouse, tube(.08, .4), '#ffffff', x + s, y - .9, 4.35); add(bhouse, ball(.07, { shade: 0 }), glowing('#ffcf4a', 2.4), x + s, y - .62, 4.35); }
const FADE = ['#e8c8d0', '#d0d8e8', '#e8e0c0', '#d8e8d0', '#e0d0e8'];
for (let i = 0; i < 10; i++) { const row = Math.floor(i / 5), j = i % 5; const b = add(bhouse, new THREE.PlaneGeometry(1.7, .55), new THREE.MeshBasicMaterial({ map: labelTex('HAPPY ' + (i + 1) + ' MAX', FADE[(i + row) % 5], '#8a7a8a', 256, 80, 40) }), -4.0 + j * 2.0, 9.4 - row * .8 - (j % 2) * .12, 4.6 + i * .002, 0, 0, (j - 2) * 3); b.castShadow = false; }
for (const s of [-1, 1]) lantern(bhouse, s * 4.2, 4.6, 5.0, '#ffd27a');
const bhL = new THREE.PointLight('#ffc070', 22, 20, 1.4); bhL.position.set(-1, 5, 2); BH.add(bhL);
const bDoor = group(bhouse, -3.35, 0, 4.25); add(bDoor, block(1.9, 4, .16, { r: .05 }), '#4a4a6a', .95, 2.2, 0);
for (const [x, z, s] of [[-14, -10, 1.3], [12, -14, 1.4], [16, 4, 1.1], [-16, 6, 1.2]]) D_tree(BH, x, z, s, T, false);
const moon = add(BH, ball(6, { shade: 0 }), glowing('#fff4d0', 1.2), 30, 50, -100); moon.castShadow = false;

// ---------------- cast: the boy (narrator), Mom, Dad, Lottie, Dex, the woman with his nose, the party
const NOSE = (k) => add(k.head, block(.32, .3, .3, { r: .12 }), '#d89070', 0, -.05, .9);
const boy = person(STR, 611, { phones: undefined, shirt: '#2b2b35', pants: '#2b2b35', hair: ['swoop', '#b5501f'], hat: undefined, glasses: undefined, pack: false, hoodie: false, skin: '#f5c79f', face: { brow: '#7a3a10', freckles: true }, print: ['stripes', '#2b2b35', '#34343f', 1] }, .82);
add(boy.trunk, block(.36, 1.3, .1, { r: .04 }), '#e0262b', 0, 1.0, .62); add(boy.trunk, block(2.5, .5, 1.5, { r: .15 }), '#2b2b35', 0, -.25, 0); NOSE(boy);   // red tie, jacket hanging too long
const mom = person(STR, 612, { phones: undefined, shirt: '#3fb65a', skirt: '#2e3f66', hair: ['long', '#3a2214'], hat: undefined, glasses: undefined, pack: false, hoodie: false, skin: '#e8b48a', face: { brow: '#3a2214' }, print: ['dots', '#3fb65a', '#ffffff', 5] }, 1.05);
const dad = person(STR, 613, { phones: undefined, shirt: '#2f7be0', pants: '#5a4632', hair: ['short', '#3a2214'], hat: undefined, glasses: '#2b2b2b', pack: false, hoodie: false, print: ['plaid', '#2f7be0', '#1e3a6a', 4] }, 1.08);
const lottie = person(STR, 614, { phones: undefined, shirt: '#ff6fa5', skirt: '#8d55ff', hair: ['pony', '#e8c36a'], hat: undefined, glasses: undefined, pack: false, hoodie: false, face: { brow: '#b0902a', blush: true }, print: ['hearts', '#ff6fa5', '#ffffff', 6] });
const dex = person(STR, 615, { phones: undefined, shirt: '#ff8a1f', pants: '#1e1e24', hair: ['spiky', '#1e1410'], hat: undefined, glasses: undefined, pack: false, hoodie: true, print: ['logo', '#ff8a1f', '#111111', 3] });
const woman = person(BH, 616, { phones: undefined, shirt: '#c8b4e8', skirt: '#4a3a6a', hair: ['bob', '#b5501f'], hat: undefined, glasses: undefined, pack: false, hoodie: false, skin: '#f5c79f', face: { brow: '#7a3a10', freckles: true }, print: ['zigzag', '#c8b4e8', '#8a7ab0', 2] }, 1.05); NOSE(woman);
const party = [620, 621, 622, 623, 624, 625].map((sd) => person(STR, sd, { phones: undefined }));
const ALL = [boy, mom, dad, lottie, dex, woman, ...party];
// a balloon on every wrist (string drawn hand -> balloon every frame)
const BCOL = new Map([[boy, '#e0262b'], [mom, '#3bb0ff'], [dad, '#3fb65a'], [lottie, '#ff6fa5'], [dex, '#ff8a1f'], [woman, '#ffd23f']]); party.forEach((k, i) => BCOL.set(k, T.flags[i % 5]));
const TIRE = paint(64, 64, (c) => { c.fillStyle = '#e0262b'; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(20,20,20,.7)'; for (let i = 0; i < 6; i++) c.fillRect(8 + i * 9, 10, 5, 44); });
const balloons = new Map(ALL.map((k) => { const g = group(scene); const m = add(g, ball(.62), plastic(k === boy ? '#ffffff' : BCOL.get(k), { rough: .25, map: k === boy ? TIRE : null }), 0, 0, 0); m.scale.set(1, 1.18, 1); add(g, once('knot', () => shaded(new THREE.ConeGeometry(.12, .2, 8), 0)), BCOL.get(k), 0, -.78, 0);
  const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), ln = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: '#f8f8f8' })); ln.frustumCulled = false; scene.add(ln);
  const bell = k === boy ? add(g, once('bellg', () => shaded(new THREE.ConeGeometry(.22, .34, 12), .1)), plastic('#d8d8e0', { rough: .2 }), 0, 0, 0) : null; return [k, { g, ln, geo, bell }]; }));
const _h = new THREE.Vector3();
function string(k, mode, t, i = 0) {   // mode: up | drag | pull | off
  const B = balloons.get(k); const on = k.root.visible && mode !== 'off'; B.g.visible = on; B.ln.visible = on; if (!on) { if (B.bell) B.bell.visible = false; return; }
  k.root.updateMatrixWorld(true); k.elbowR.localToWorld(_h.set(0, -1.15, .1)); const sc = k.root.scale.x;
  let p; if (mode === 'drag') p = [_h.x + 1.6 * sc * Math.sin(k.root.rotation.y + 2.4), .66, _h.z + 1.6 * sc * Math.cos(k.root.rotation.y + 2.4)];
  else if (mode === 'pull') p = [_h.x + .3 * Math.sin(t * 2), _h.y + 3.4, _h.z + .2];
  else p = [_h.x + .5 * Math.sin(t * 1.3 + i), _h.y + 3.0 + .15 * Math.sin(t * 2 + i), _h.z + .3 * Math.cos(t + i)];
  B.g.position.set(...p); B.geo.setFromPoints([_h.clone(), new THREE.Vector3(p[0], p[1] - .8, p[2])]);
  if (B.bell) { B.bell.visible = mode !== 'off' && !belloff; const u = mode === 'drag' ? .35 : .5; B.bell.position.set((_h.x - p[0]) * u, (_h.y - p[1]) * u - .4, (_h.z - p[2]) * u); } }
let belloff = false;
const sepia = (() => { const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('width', 1080); r.setAttribute('height', 1920); r.style.fill = '#141a50'; r.style.opacity = 0; svg.prepend(r); return (o) => r.style.opacity = o; })();
function tag(txt, col) { const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = txt; Object.assign(el.style, { fontSize: '150px', fontWeight: 900, fill: col, stroke: '#111', strokeWidth: '22px', paintOrder: 'stroke', strokeLinejoin: 'round', fontFamily: 'sans-serif' }); el.setAttribute('text-anchor', 'middle'); svg.append(el); el.style.display = 'none';
  return (a) => { el.style.display = a > 0 && a < .7 ? '' : 'none'; const s = a < .2 ? lerp(.3, 1.2, a / .2) : a < .32 ? lerp(1.2, 1, (a - .2) / .12) : 1; el.setAttribute('transform', `translate(540 520) scale(${s.toFixed(3)}) rotate(-4)`); }; }
const tTip = tag('TIPTOES', '#ff6fa5'), tNobody = tag('NOBODY!', '#ffb03a'), tHeavy = tag('HEAVY', '#c8c8d8'), tTen = tag('10', '#ffd23f'), tNose = tag('MY NOSE', '#ff8a6a');
const caps = refCaptions(WORDS, { y: 1400 });
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const HUSS = LE(0), UP = LS(1), LOT = LS(2), MINE = LS(3), DEX = LS(4), ASK = LS(5), DROP = WT('dropped') - .1, BABY = LS(6), BELL = LS(7), PULL = LS(8), FLY = LS(9), KITCH = LS(10), WHO = WT('so', 3) - .1,
  HOUSE = LS(11), DOOR = LS(12), NOSET = WT('nose') - .2, POP = LS(13), SCIS = LS(14);
const SHOTS = [
  { t0: 0, set: 'STR', opener: true, cam: [[0, 3.6, 4.4, 13, 3.6, 2.8, 6], [HUSS, 3.6, 4.4, 12.4, 3.6, 2.8, 6]] },                            // squats at the party, the HAPPY BIRTHDAY arch
  { t0: HUSS, set: 'STR', cam: [[HUSS, 0, 34, 30, 0, 2, 6], [UP, 0, 30, 26, 0, 2, 6]] },                                             // huss: the whole street party, every balloon up but one
  { t0: UP, set: 'STR', cam: [[UP, 4.4, 7.8, -5, -3.6, 5.6, 4], [LOT, 4.0, 7.6, -4.6, -3.6, 6, 4]] },                                        // balloons pulling up
  { t0: LOT, set: 'STR', cam: [[LOT, .4, 4.4, 19, -3.6, 4, 13.4], [MINE, .2, 4.4, 18.4, -3.6, 4, 13.4]] },                                 // Lottie on her tiptoes
  { t0: MINE, set: 'STR', low: true, cam: [[MINE, -.4, 3.4, 14, 3.6, 2.6, 6], [DEX, -.2, 3.4, 13.4, 3.6, 2.6, 6]] },                   // mine drags on the road, a tire mark
  { t0: DEX, set: 'STR', cam: [[DEX, 1.2, 4.6, 13, -3.4, 4, 8.8], [ASK, 1.0, 4.6, 12.4, -3.4, 4, 8.8]] },                          // Dex: nobody misses you!
  { t0: ASK, set: 'STR', cam: [[ASK, .6, 4.8, 8.6, 4.2, 3.8, 3.6], [DROP, .8, 4.8, 8.2, 4.2, 3.8, 3.6]] },                                    // he asks Mom
  { t0: DROP, set: 'STR', cam: [[DROP, 7.4, 5.2, 10, 4.8, 2.4, 2.2], [BABY, 7.2, 5.2, 9.6, 4.8, 2.4, 2.2]] },                      // she drops the cake
  { t0: BABY, set: 'STR', cam: [[BABY, 1.4, 5.0, 6.0, 4.6, 4.6, 1.4], [BELL, 1.6, 5.0, 5.6, 4.6, 4.6, 1.4]] },                    // "we're right here, baby"
  { t0: BELL, set: 'IN', night: true, cam: [[BELL, -1, 5.6, 6.0, -6, 3.2, -2.2], [PULL, -1.6, 5.4, 5.4, -6, 3.2, -2.2]] },            // the silver bell, tied every night
  { t0: PULL, set: 'IN', night: true, cam: [[PULL, 2.4, 5.6, 8.4, -1, 4.4, -1.6], [FLY, 2.0, 5.6, 7.8, -1, 4.4, -1.6]] },                 // he pulls it off: heavy
  { t0: FLY, set: 'IN', night: true, cam: [[FLY, 1, 5.2, 8, 2, 6.6, -7], [KITCH, 1, 5.6, 7, 2, 8.4, -7]] },                            // up, and out the window
  { t0: KITCH, set: 'KI', night: true, cam: [[KITCH, 3, 5.4, 6, -2, 5.0, -6.5], [WHO, 2.6, 5.4, 5.4, -2, 5.0, -6.5]] },               // Mom and Dad in the kitchen; he floats past the window
  { t0: WHO, set: 'STR', top: true, cam: [[WHO, -24, 34, 30, -10, 14, -6], [HOUSE, -24, 36, 10, -12, 14, -30]] },                     // over the lanterns at night
  { t0: HOUSE, set: 'BH', cam: [[HOUSE, 6, 7, 22, 0, 8, -2], [DOOR, 4, 6.4, 17, -1, 7.4, -2]] },                                       // the house with ten banners
  { t0: DOOR, set: 'BH', cam: [[DOOR, 2.6, 5.0, 8.6, -2.4, 4.0, 0], [NOSET, 2.2, 5.0, 8.0, -2.4, 4.0, 0]] },                          // a woman opens the door
  { t0: NOSET, set: 'BH', close: true, cam: [[NOSET, 2.6, 4.4, 7.2, -2.4, 4.0, 7.0], [POP, 2.3, 4.4, 7.2, -2.4, 4.0, 7.0]] },          // she has my nose
  { t0: POP, set: 'BH', cam: [[POP, -6.4, 5.0, 7.0, -2.4, 4.2, .6], [SCIS, -6.0, 5.0, 6.4, -2.4, 4.2, .6]] },                         // "they told me your balloon popped"
  { t0: SCIS, set: 'BH', cam: [[SCIS, -13.6, 5.8, 11, -2.4, 4.4, 11], [VO, -13, 5.8, 11.4, -2.4, 4.4, 11]] },                       // slow turn: Mom behind him with scissors
];
const SETX = { STR: 0, IN: 1200, KI: 1240, BH: 2400 }, SETS = { STR, IN, BH };
const P = (k, set, x, z, yaw, o = {}) => { if (k.root.parent !== set) set.add(k.root); k.root.visible = true; pose(k, { ...POSES.stand(0), ...o, x, z, yaw }); };
const scissors = group(scene); for (const s of [-1, 1]) { add(scissors, block(.12, 1.1, .05, { r: .03 }), plastic('#d8d8e0', { rough: .2 }), s * .12, .4, 0, 0, 0, s * 12); add(scissors, once('sring', () => shaded(new THREE.TorusGeometry(.18, .06, 6, 14), .1)), '#e0262b', s * .2, -.25, 0); }
function update(t, shot) {
  ALL.forEach((k) => { k.root.visible = false; k.noCollide = false; }); CAKE.visible = false; scissors.visible = false; belloff = t > PULL + .6;
  const st = (ph) => POSES.stand(t, ph), set = shot.set === 'KI' ? IN : SETS[shot.set];
  const modes = new Map();
  if (shot.set === 'STR' && !shot.top) {
    // the party: everyone in a different outfit, everyone's balloon up but his
    const spots = [[-3.6, 0], [-3.6, 4.4], [8.6, 12.4], [7.4, 16.6], [-6.4, 21], [-5.4, -6]]; party.forEach((k, i) => { if (i === 5 && t > HUSS && t < UP) return; P(k, STR, ...spots[i], i % 2 ? -110 : 110, { ...st(i), face: i % 3 ? 'happy' : 'smile' }); modes.set(k, 'up'); });
    P(boy, STR, 3.6, 6, t < HUSS ? 0 : t > ASK && t < BELL ? 160 : -40, t < HUSS ? { ...OPENERS.franticSquats(t) } : { ...st(1), face: t > DEX + 1.2 && t < BELL ? 'cry' : t > MINE ? 'sideeye' : 'smile' }); modes.set(boy, 'drag');
    if (t > HUSS) { P(lottie, STR, -3.6, 13.4, 30, { ...st(2), y: .45, legL: [-12, 0, -24], legR: [-12, 0, -24], face: 'happy', armR: [150, 10, 10] }); modes.set(lottie, 'pull');
      P(dex, STR, -3.4, 8.8, 50, { ...(t > DEX && t < ASK ? POSES.point(t) : st(3)), face: t > DEX && t < ASK ? 'yell' : 'grin' }); modes.set(dex, 'up');
      P(mom, STR, 4.6, 1.4, 20, { ...st(4), face: t > DROP && t < BABY ? 'shock' : t > BABY ? 'smile' : 'happy', armL: t < DROP ? [70, -10, 60] : [10, 6, 10], armR: t < DROP ? [70, -10, 60] : [10, 6, 10] }); mom.noCollide = t < DROP + .4; modes.set(mom, 'up');
      
      CAKE.visible = true; if (t < DROP) CAKE.position.set(5.0, 3.0, 2.6); else { const k = smooth(DROP, DROP + .35, t); CAKE.position.set(5.0, lerp(3.0, .05, k * k), 2.8); CAKE.rotation.z = k * 1.4; } }
  }
  if (shot.set === 'IN') {   // the bell, tied every night; he pulls it off; up and out the window
    if (t < PULL) { P(boy, IN, -6, -3.6, 0, { ...POSES.sit(t), y: 1.6, face: 'sideeye' }); boy.noCollide = true; P(mom, IN, -1.8, -1.8, -100, { ...st(1), face: 'smile', armL: [80, -10, 30], armR: [80, -10, 30], lean: 14 }); modes.set(boy, 'drag'); }
    else if (t < FLY) { P(boy, IN, -1.0, -1.4, 20, { ...st(1), face: 'angry', armL: t > PULL + .6 ? [100, -20, 30] : [70, -10, 40], armR: [60, -10, 20] }); modes.set(boy, t > PULL + .6 ? 'pull' : 'drag'); }
    else { const k = smooth(FLY + .2, KITCH, t); P(boy, IN, lerp(-.4, 2, k), lerp(-1.4, -8.6, k * k), 0, { ...POSES.flail(t), y: lerp(0, 7, k), face: 'scared', armR: [175, 0, 0] }); boy.noCollide = true; modes.set(boy, 'pull'); }
    sash.position.y = 9.6;
  }
  if (shot.set === 'KI') { P(mom, IN, 37, -4, 20, { ...st(2), face: 'smile', armL: [60, -10, 40] }); P(dad, IN, 41.6, -3.6, -20, { ...st(3), face: 'happy' }); modes.set(mom, 'off'); modes.set(dad, 'off');
    const k = smooth(KITCH, WHO, t); P(boy, IN, 37, -9.4, 0, { ...POSES.flail(t), y: lerp(2, 9, k), face: 'scared', armR: [175, 0, 0] }); boy.noCollide = true; modes.set(boy, 'pull'); }
  if (shot.top) { const k = smooth(WHO, HOUSE, t); P(boy, STR, lerp(-10, -12, k), lerp(4, -30, k), 180, { ...POSES.flail(t), y: 14, face: 'scared', armR: [175, 0, 0] }); boy.noCollide = true; modes.set(boy, 'pull'); }
  if (shot.set === 'BH') {
    const land = smooth(HOUSE, DOOR - .3, t); P(boy, BH, -2.4, lerp(14, 9.4, land), 180, { ...st(1), y: lerp(6, 0, land), face: t > SCIS + .8 ? 'scared' : t > NOSET ? 'shock' : 'sideeye', head: [0, t > SCIS + .6 ? 160 * smooth(SCIS + .6, SCIS + 1.6, t) : 0, 0] }); modes.set(boy, 'pull'); boy.noCollide = t < DOOR;
    bDoor.rotation.y = -1.4 * smooth(DOOR, DOOR + .6, t); woman.root.visible = false;
    if (t > DOOR + .3) { P(woman, BH, -2.4, 4.6, 0, { ...st(2), face: t > POP ? 'cry' : 'shock', armL: t > POP ? [70, -10, 50] : [10, 6, 10], armR: t > POP ? [70, -10, 50] : [10, 6, 10] }); modes.set(woman, 'up'); }
    if (t > SCIS) { P(mom, BH, -2.4, 12.6, 180, { ...st(3), face: 'creep', armR: [70, -6, 10] }); modes.set(mom, 'off'); scissors.visible = true; mom.root.updateMatrixWorld(true); mom.elbowR.localToWorld(_h.set(0, -1.3, .3)); scissors.position.copy(_h); scissors.rotation.set(1.2, 0, 0); }
    // pulled toward the woman: his balloon leans to her
  }
  ALL.forEach((k, i) => string(k, modes.get(k) || 'off', t, i));
  // the pull toward the woman: lean the balloon to the door
  if (shot.set === 'BH' && t < DOOR) { const B = balloons.get(boy); B.g.position.z -= 1.4; }
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t), ox = SETX[shot.set];
  STR.visible = shot.set === 'STR'; IN.visible = shot.set === 'IN' || shot.set === 'KI'; BH.visible = shot.set === 'BH'; PT.sky.visible = false;
  if (shot.set === 'STR') { PT.setTime(shot.top ? 'night' : 'dusk', [ox, 0, 0]); PT.sky.visible = !!shot.top; }
  else { setLook({ sky: '#10143a', sun: shot.set === 'BH' ? .45 : .5, hemi: .7, sunColor: '#c8d0ff', ground: '#3a3a5a', at: [ox, 0, 0], shadow: [-20, 20, 20, -20] }); scene.fog = null; }
  update(t, shot);
  const c = camFrom(shot.cam, t); { const K = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let q = 0; q < 3; q++) c[q] = c[q + 3] + (c[q] - c[q + 3]) / K; }
  const sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  camera.userData.close = true; camera.userData.low = !!shot.low;
  camera.position.set(c[0] + ox + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3] + ox, c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.5 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  tTip(t - WT('tiptoes')); tNobody(t - WT('nobody')); tHeavy(t - WT('heavy')); tTen(t - WT('ten')); tNose(t - WT('nose'));
  stage.render(); caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
