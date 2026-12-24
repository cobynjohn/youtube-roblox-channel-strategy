// ##### EPISODE (Dec 21 2026): I Wrote My Grandpa, 40 s, interiors #####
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
// #  EPISODE (Dec 21 2026): "I Wrote My Grandpa. He Wrote Back." 40 s, girl narrator.              #
// #  Winter evening INTERIORS (not the Snowman street): a post office wall of brass mail slots,    #
// #  then Grandpa's cosy living room (fireplace, rug, quilts, photos, clocks, green armchair).     #
// #  Clue in view: the girl's too-big striped socks; the real Grandpa always notices them.         #
// ##################################################################################################
const SNOWWIN = paint(256, 320, (c) => { const g = c.createLinearGradient(0, 0, 0, 320); g.addColorStop(0, '#1a2350'); g.addColorStop(1, '#4a5a8a'); c.fillStyle = g; c.fillRect(0, 0, 256, 320);
  c.fillStyle = '#e8eef8'; c.fillRect(0, 250, 256, 70); const r = rng(9); for (let i = 0; i < 90; i++) { c.globalAlpha = .5 + r() * .5; c.beginPath(); c.arc(r() * 256, r() * 250, 1 + r() * 2.5, 0, TAU); c.fill(); } c.globalAlpha = 1;
  c.fillStyle = '#2a3560'; for (const [x, w, h] of [[10, 60, 60], [100, 70, 80], [190, 60, 50]]) { c.fillRect(x, 250 - h, w, h); c.fillStyle = '#ffcf86'; c.fillRect(x + 12, 250 - h + 14, 12, 12); c.fillRect(x + w - 24, 250 - h + 14, 12, 12); c.fillStyle = '#2a3560'; } });
const SNOWDAY = paint(256, 320, (c) => { const g = c.createLinearGradient(0, 0, 0, 320); g.addColorStop(0, '#9fc8ff'); g.addColorStop(1, '#e8f2ff'); c.fillStyle = g; c.fillRect(0, 0, 256, 320); c.fillStyle = '#ffffff'; c.fillRect(0, 240, 256, 80); });
function winPane(parent, x, y, z, yaw, w = 3.6, h = 4.4) { const g = group(parent, x, y, z); g.rotation.y = yaw * D; const m = new THREE.MeshBasicMaterial({ map: SNOWWIN }); add(g, new THREE.PlaneGeometry(w, h), m).castShadow = false;
  for (const [ww, hh, a, b] of [[w + .5, .32, 0, h / 2], [w + .7, .4, 0, -h / 2], [.32, h + .4, -w / 2, 0], [.32, h + .4, w / 2, 0], [.14, h, 0, 0], [w, .14, 0, .3]]) add(g, block(ww, hh, .3, { r: .05 }), '#f4ecd8', a, b, .1); g.pane = m; return g; }
function paperTex(lines, { ink = '#2a2a6a', size = 64, smile = false } = {}) { return paint(512, 640, (c) => { c.fillStyle = '#fbf6e8'; c.fillRect(0, 0, 512, 640); c.strokeStyle = '#c8d8f0'; c.lineWidth = 3; for (let y = 120; y < 640; y += 70) { c.beginPath(); c.moveTo(30, y); c.lineTo(482, y); c.stroke(); }
  c.fillStyle = ink; c.font = `italic 900 ${size}px serif`; c.textAlign = 'center'; lines.forEach((l, i) => c.fillText(l, 256, 180 + i * (size + 22)));
  if (smile) { c.strokeStyle = ink; c.lineWidth = 12; c.beginPath(); c.arc(256, 320, 160, 0, TAU); c.stroke(); c.fillStyle = ink; c.beginPath(); c.arc(200, 270, 20, 0, TAU); c.arc(312, 270, 20, 0, TAU); c.fill(); c.beginPath(); c.arc(256, 330, 95, .2 * Math.PI, .8 * Math.PI); c.stroke(); } }); }
function socks(K) { const tex = paint(64, 64, (c) => { for (let y = 0; y < 64; y += 16) { c.fillStyle = '#e0262b'; c.fillRect(0, y, 64, 8); c.fillStyle = '#ffffff'; c.fillRect(0, y + 8, 64, 8); } });
  for (const s of ['L', 'R']) { add(K['knee' + s], block(1.06, .72, 1.1, { r: .14 }), plastic('#ffffff', { map: tex, rough: .9 }), 0, -.38, .04); add(K['knee' + s], tube(.62, .22, { seg: 18 }), plastic('#ffffff', { map: tex, rough: .9 }), 0, .02, .04).scale.set(1, 1, 1.02); } }

// ---------------- POST OFFICE (x = 0): wall of brass slots, counter, writing table, garland, snowy windows
const PO = group(scene, 0, 0, 0);
add(PO, block(26, .4, 22, { r: .02, shade: 0 }), plastic('#9a6a42', { map: paint(64, 64, (c) => { c.fillStyle = '#9a6a42'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#7a4e2e'; for (let y = 0; y < 64; y += 8) c.fillRect(0, y, 64, 1.5); }) }), 0, -.2, 0).castShadow = false;
const SLOTS = paint(512, 512, (c) => { c.fillStyle = '#5a3a1e'; c.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 32) for (let x = 0; x < 512; x += 32) { const g = c.createLinearGradient(x, y, x + 32, y + 32); g.addColorStop(0, '#f0c860'); g.addColorStop(1, '#a8782a');
  c.fillStyle = g; c.fillRect(x + 2, y + 2, 28, 28); c.fillStyle = '#5a3a1e'; c.fillRect(x + 7, y + 8, 18, 3); c.fillStyle = '#3a2210'; c.beginPath(); c.arc(x + 24, y + 20, 2, 0, TAU); c.fill(); c.fillStyle = '#fff4c8'; c.fillRect(x + 4, y + 4, 6, 1.5); } });
SLOTS.wrapS = SLOTS.wrapT = THREE.RepeatWrapping; SLOTS.repeat.set(3, 2.2);
add(PO, block(26, 18, .4, { r: .02 }), plastic('#ffffff', { map: SLOTS, rough: .35, metal: .3 }), 0, 9, -7);
for (const sx of [-13, 13]) add(PO, block(.4, 18, 22, { r: .02 }), plastic('#c9a878', { map: paint(16, 64, (c) => { c.fillStyle = '#c9a878'; c.fillRect(0, 0, 16, 64); c.fillStyle = '#b08858'; c.fillRect(0, 0, 2, 64); }) }), sx, 9, 4);
lights(PO, [[-12.6, 17, -6.7], [12.6, 17, -6.7]], 40, 2.0); lights(PO, [[-12.6, 13.6, -6.7], [12.6, 13.6, -6.7]], 40, 2.0);
for (const x of [-9, 9]) { const g = group(PO, x, 14.8, -6.6); add(g, once('wreath', () => shaded(new THREE.TorusGeometry(1.0, .34, 10, 24), .2)), '#1f7a3a'); add(g, ball(.26), '#e0262b', 0, -1.0, .2); }
const counter = PROPS.bigDesk(PO, 4.6, -2.6); add(PO, tube(.3, .3), '#d8b050', 4.6 + 1.8, 3.2, -2.6); add(PO, ball(.22), '#d8b050', 4.6 + 1.8, 3.45, -2.6);   // bell
for (let i = 0; i < 6; i++) add(PO, block(.9, .06, .6, { r: .02 }), ['#fbf6e8', '#e8f0ff', '#ffe8e8'][i % 3], 3.2 + (i % 3) * .4, 2.95 + i * .06, -2.4 + (i % 2) * .2, 0, i * 17, 0);
const table = PROPS.desk(PO, -3.4, 1.2, 0, { paper: false, pencil: false });
const notePO = add(PO, new THREE.PlaneGeometry(1.0, 1.25), new THREE.MeshBasicMaterial({ map: paperTex(['STOP WEARING', 'MY GOOD', 'SOCKS']) }), -3.6, 2.39, 1.3, -90, 0, 0); notePO.castShadow = false;
const cart = group(PO, 9.4, 0, 3); add(cart, block(2.4, 1.6, 3.4, { r: .1 }), '#2f6fb0', 0, 1.4, 0); for (const [a, b] of [[-1, -1.3], [1, -1.3], [-1, 1.3], [1, 1.3]]) add(cart, tube(.3, .2), '#222', a, .3, b, 0, 0, 90); for (let i = 0; i < 14; i++) add(cart, block(.9, .05, .6, { r: .02 }), ['#fbf6e8', '#ffe0e0', '#e0f0ff'][i % 3], (i % 3 - 1) * .6, 2.25 + (i % 4) * .08, (i % 5 - 2) * .5, 0, i * 23, 6);
winPane(PO, -12.7, 7, 4, 90); winPane(PO, 12.7, 7, 4, -90);
PROPS.poster(PO, -12.7, 7, -2.6, 90, (c, w, h) => { c.fillStyle = '#c8102e'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '900 54px sans-serif'; c.textAlign = 'center'; c.fillText('LETTERS', w / 2, h * .38); c.fillText('HOME', w / 2, h * .58); c.font = '80px sans-serif'; c.fillText('✉', w / 2, h * .86); });
xmasTreeSmall(PO, 10.4, -4.6);
function xmasTreeSmall(parent, x, z) { const g = group(parent, x, 0, z); add(g, tube(.3, 1.2), '#6b4228', 0, .6, 0); for (const [y, rr, h] of [[2.0, 1.8, 2.2], [3.4, 1.4, 1.9], [4.6, .9, 1.6]]) add(g, once('xc' + rr, () => shaded(new THREE.ConeGeometry(rr, h, 14), .2)), '#1f7a3a', 0, y, 0);
  const cols = ['#ff3b3b', '#ffd23f', '#3bb0ff', '#ff6bd6', '#ffffff'], r = rng(5); for (let i = 0; i < 26; i++) { const y = 1.2 + r() * 4, rad = 1.8 * (1 - (y - 1) / 4.8) + .1, a = r() * TAU; add(g, ball(.12, { shade: 0 }), glowing(cols[i % 5], 1.8), Math.cos(a) * rad, y, Math.sin(a) * rad).castShadow = false; } add(g, ball(.3, { shade: 0 }), glowing('#ffe27a', 2.4), 0, 5.6, 0); return g; }
const flyLetter = group(PO, 2.0, 8.2, -6.7); add(flyLetter, block(1.0, .65, .05, { r: .02 }), glowing('#fff4c8', .9)); add(flyLetter, block(.3, .3, .06, { r: .02 }), '#e0262b', .3, .1, .02);
const poL1 = new THREE.PointLight('#ffc070', 10, 30, 1.4); poL1.position.set(0, 12, 2); PO.add(poL1);

// ---------------- GRANDPA'S LIVING ROOM (x = 1200): fireplace, rug, quilts, photos, clocks, green armchair, front door
const HM = group(scene, 1200, 0, 0);
add(HM, block(24, .4, 22, { r: .02, shade: 0 }), plastic('#8a5a38', { map: paint(64, 64, (c) => { c.fillStyle = '#8a5a38'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#6a4024'; for (let x = 0; x < 64; x += 10) c.fillRect(x, 0, 1.5, 64); }) }), 0, -.2, 0).castShadow = false;
const WALLP = paint(64, 64, (c) => { c.fillStyle = '#d8b48a'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#c89a6a'; for (let x = 0; x < 64; x += 16) c.fillRect(x, 0, 6, 64); c.fillStyle = '#b5501f'; c.fillRect(0, 0, 64, 2); }); WALLP.wrapS = WALLP.wrapT = THREE.RepeatWrapping; WALLP.repeat.set(4, 2);
add(HM, block(24, 14, .4, { r: .02 }), plastic('#ffffff', { map: WALLP }), 0, 7, -8.2);
add(HM, block(.4, 14, 22, { r: .02 }), plastic('#ffffff', { map: WALLP }), -12, 7, 3);
for (const [z, w] of [[-5.4, 5.6], [8.2, 9.6]]) add(HM, block(.4, 14, w, { r: .02 }), plastic('#ffffff', { map: WALLP }), 12, 7, z);  // right wall with the front door gap at z ~0.5..3.4
add(HM, block(.4, 6.2, 3.0, { r: .02 }), plastic('#ffffff', { map: WALLP }), 12, 10.9, 1.95);
add(HM, block(12, .1, 9, { r: .5, shade: 0 }), plastic('#ffffff', { map: paint(128, 96, (c) => { c.fillStyle = '#8c2a2a'; c.fillRect(0, 0, 128, 96); c.strokeStyle = '#e8c36a'; c.lineWidth = 4; c.strokeRect(8, 8, 112, 80); c.fillStyle = '#1f5a7a'; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(20 + i * 18, 18 + j * 20, 5, 0, TAU); c.fill(); } }) }), 0, .06, -.5).castShadow = false;
// fireplace + mantle (clocks, frames, stockings) + fire
const FP = group(HM, 0, 0, -7.6); add(FP, block(7.0, 6.4, 1.4, { r: .08 }), plastic('#a84a32', { map: paint(64, 32, (c) => { c.fillStyle = '#a84a32'; c.fillRect(0, 0, 64, 32); c.fillStyle = '#d8c8b8'; for (let y = 0; y < 32; y += 8) { c.fillRect(0, y, 64, 1); for (let x = (y / 8 % 2) * 8; x < 64; x += 16) c.fillRect(x, y, 1, 8); } }) }), 0, 3.2, 0);
add(FP, block(3.4, 2.8, .4, { r: .05 }), '#1e1410', 0, 1.6, .6); add(FP, block(8.0, .45, 1.9, { r: .08 }), '#5a3a22', 0, 6.6, .1);
const fire = []; for (let i = 0; i < 5; i++) fire.push(add(FP, once('flame', () => shaded(new THREE.ConeGeometry(.45, 1.6, 8), 0)), glowing(['#ff8a1f', '#ffd23f', '#ff4a1a'][i % 3], 2.4), -1 + i * .5, 1.1, .5));
const fireL = new THREE.PointLight('#ff9a40', 60, 28, 1.3); fireL.position.set(0, 2.4, 2.4); FP.add(fireL);
PROPS.clock(FP, -2.6, 7.7, .4, 9, 0); for (const [x, c] of [[-.6, '#e8c36a'], [1.0, '#c0c0c8'], [2.6, '#e8c36a']]) { const fr = group(FP, x, 7.6, .5); add(fr, block(1.0, 1.3, .14, { r: .04 }), c); add(fr, block(.75, 1.0, .05, { r: .02 }), '#6a8aaa', 0, 0, .06); }
for (const [x, c] of [[-2.2, '#e0262b'], [0, '#1f7a3a'], [2.2, '#e0262b']]) { const st = group(FP, x, 5.6, 1.1); add(st, block(.7, 1.2, .3, { r: .1 }), c); add(st, block(.8, .3, .32, { r: .08 }), '#ffffff', 0, .55, 0); }
lights(HM, [[-3.8, 6.9, -6.6], [3.8, 6.9, -6.6]], 18, 1.8);
// the green armchair
const CHAIR = group(HM, -4.2, 0, -2.8); CHAIR.rotation.y = 30 * D; const grn = plastic('#2f7a4a', { rough: .85 });
add(CHAIR, block(3.4, 1.2, 3.0, { r: .3 }), grn, 0, 1.2, 0); add(CHAIR, block(3.4, 3.4, .9, { r: .35 }), grn, 0, 3.0, -1.2); for (const s of [-1, 1]) add(CHAIR, block(.8, 1.9, 3.0, { r: .3 }), grn, s * 1.5, 2.0, 0);
add(CHAIR, block(2.0, .3, 1.6, { r: .1 }), plastic('#ffffff', { map: paint(32, 32, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = ['#e8c36a', '#c8102e', '#2f6fb0', '#ffffff'][(i + j) % 4]; c.fillRect(i * 8, j * 8, 8, 8); } }) }), 0, 1.9, .2, -10);
// sofa with quilts, side table + lamp, bookshelf, photos, wall clock, stove with the soup
const SOFA = group(HM, 5.4, 0, -5.4); SOFA.rotation.y = -30 * D; add(SOFA, block(5, 1.2, 2.4, { r: .3 }), '#8a5a7a', 0, 1.1, 0); add(SOFA, block(5, 2.4, .8, { r: .3 }), '#8a5a7a', 0, 2.4, -1.0); add(SOFA, block(2.4, .3, 2.0, { r: .1 }), plastic('#ffffff', { map: paint(32, 32, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = ['#ffd23f', '#3fb65a', '#ff6fa5', '#a7d8ff'][(i * 3 + j) % 4]; c.fillRect(i * 8, j * 8, 8, 8); } }) }), -1, 1.85, .1, -6);
const ST2 = group(HM, -7.4, 0, -4.8); add(ST2, block(1.6, 2.4, 1.6, { r: .1 }), '#6a4024', 0, 1.2, 0); add(ST2, tube(.2, 1.2), '#e8c36a', 0, 3.0, 0); add(ST2, tube(.7, .9, { top: .45 }), glowing('#ffe2a0', .8), 0, 4.0, 0);
const lampL = new THREE.PointLight('#ffd090', 22, 16, 1.5); lampL.position.set(-7.4, 4.5, -4.6); HM.add(lampL);
PROPS.shelf(HM, -11.6, 3, 90, 7);
for (const [z, y, c] of [[-1, 9.5, '#e8c36a'], [1.8, 10.2, '#c0c0c8'], [4.4, 9.4, '#e8c36a'], [-3.6, 10.4, '#7a4a2a']]) { const fr = group(HM, -11.7, y, z); fr.rotation.y = 90 * D; add(fr, block(1.6, 2.0, .14, { r: .05 }), c); add(fr, block(1.2, 1.6, .05, { r: .02 }), ['#6a8aaa', '#aa8a6a', '#8aaa6a'][Math.floor(z + 5) % 3], 0, 0, .06); }
PROPS.clock(HM, 6.2, 10.4, -7.9, 3, 0);
const STOVE = group(HM, 9.4, 0, -6.8); add(STOVE, block(3.0, 3.2, 2.2, { r: .1 }), '#f2f2f2', 0, 1.6, 0); add(STOVE, tube(.8, 1.0), '#2b2b35', -.5, 3.7, 0);
const smoke = []; for (let i = 0; i < 6; i++) smoke.push(add(STOVE, ball(.45), plastic('#7a7a80', { rough: 1 }), -.5, 4.5, 0));
winPane(HM, 4.6, 7.2, -7.95, 0, 3.4, 3.6); const doorWin = winPane(HM, -11.75, 7, 7.6, 90, 3, 3.6);
const DOOR = group(HM, 12, 0, .4); const doorLeaf = group(DOOR, 0, 0, 0); add(doorLeaf, block(.3, 7.0, 3.0, { r: .05 }), '#7a3a22', 0, 3.5, 1.5); add(doorLeaf, ball(.16), '#e8c36a', -.25, 3.4, 2.6);
const outside = add(HM, new THREE.PlaneGeometry(10, 9), new THREE.MeshBasicMaterial({ map: SNOWWIN }), 15.5, 4.4, 1.95, 0, -90, 0); outside.castShadow = false;
const snowIn = []; { const r = rng(12); for (let i = 0; i < 40; i++) snowIn.push([add(HM, ball(.06, { shade: 0 }), glowing('#ffffff', .6), 0, 0, 0), r() * 3, r() * 7, r() * 3, r()]); }
const mat2 = add(HM, block(2.4, .06, 1.6, { r: .05, shade: 0 }), '#6a4a2a', 10.4, .04, 1.9); mat2.castShadow = false;
const letterMat = add(HM, block(1.0, .05, .65, { r: .02 }), '#fbf6e8', 10.2, .1, 1.7, 0, 20, 0);

// ---------------- cast: the girl (narrator, striped socks), Grandpa, Grandma, post office clerk + customers
const GIRL_O = { shirt: '#ffc627', skirt: '#2e3f66', hair: ['pony', '#6b3a1f'], hat: undefined, glasses: undefined, skin: '#e8b48a', shoes: '#7a4a2a', hoodie: true, pack: false, face: { brow: '#3a2214', freckles: true }, print: ['sweater', '#ffc627', '#c8102e', 2] };
const girl = person(PO, 0, GIRL_O); socks(girl);
const gpa = person(HM, 301, { shirt: '#5a4632', pants: '#3a3f55', hair: ['short', '#d8d8de'], hat: ['cap', '#7a4a2a', '#5a3a22'], glasses: '#2b2b2b', skin: '#f5c79f', pack: false, hoodie: false, face: { brow: '#d8d8de' }, print: ['plaid', '#5a4632', '#2b2b35', 7] }, 1.1);
add(gpa.trunk, block(2.3, 2.6, 1.3, { r: .2 }), plastic('#3a3f55', { rough: .9 }), 0, .9, 0);   // long coat
const gma = person(HM, 302, { shirt: '#8d55ff', skirt: '#5a4632', hair: ['buns', '#d8d8de'], hat: undefined, glasses: '#2b2b2b', skin: '#f5c79f', pack: false, face: { brow: '#d8d8de' }, print: ['dots', '#8d55ff', '#ffffff', 4] }, 1.05);
const clerk = person(PO, 303, { shirt: '#2f6fb0', hat: ['cap', '#2f6fb0', '#ffffff'], pack: false, glasses: undefined, face: { brow: '#1e1410' }, print: ['stripes', '#2f6fb0', '#ffffff', 3] });
const cust = [304, 305].map((sd) => person(PO, sd));
const myNote = add(HM, new THREE.PlaneGeometry(1.0, 1.25), new THREE.MeshBasicMaterial({ map: paperTex(['kiddo,', "I can't", 'come home']) }), 0, 0, 0); myNote.castShadow = false;
const myNote2 = add(PO, new THREE.PlaneGeometry(1.0, 1.25), new THREE.MeshBasicMaterial({ map: paperTex(['COME', 'HOME'], { size: 96 }) }), -3.2, 2.39, 1.2, -90, 0, 0); myNote2.castShadow = false;
const smileNote = add(PO, new THREE.PlaneGeometry(1.0, 1.25), new THREE.MeshBasicMaterial({ map: paperTex([], { smile: true }) }), 3.8, 3.03, -2.0, -90, 0, 0); smileNote.castShadow = false;
const PSTEX = paperTex(['P.S.', 'Who is', 'sitting in', 'my chair?'], { ink: '#6a1a1a', size: 74 });

const caps = refCaptions(WORDS, { y: 1400 });
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);
// full-screen paper close-ups (2D overlays): smiley, STOP WEARING..., COME HOME, P.S.
const paperCard = (() => { const im = document.createElementNS('http://www.w3.org/2000/svg', 'image'); im.setAttribute('width', 860); im.setAttribute('height', 1075); im.setAttribute('x', 110); im.setAttribute('y', 330); im.style.display = 'none'; svg.prepend(im); return im; })();
const cardURL = (tex) => tex.image.toDataURL('image/jpeg', .9);
const CARDS = { ps: cardURL(PSTEX), smile: cardURL(paperTex([], { smile: true })), stop: cardURL(paperTex(['Stop wearing', 'my good', 'socks.'], { size: 70 })), come: cardURL(paperTex(['Grandpa,', 'COME', 'HOME.'], { size: 96 })) };

// ---------------- time line
const HUSS = L(1), SMILE = LS(1) + .2, SOCKS = L(3), WRITE = L(4), WRITE2 = WT('come') - 1.2, KNOCK = WT('knocked'), OPEN = KNOCK + .6, HUG = L(6), CHAIRT = L(7), SOCK2 = WT('never', 2) - .2, BEST = L(8), MORN = L(9), READ = WT('kiddo') - .2, PS = L(10), TURN = L(11), BEHIND = L(12);
const SHOTS = [
  { t0: 0, set: 'PO', opener: true, cam: [[0, 0, 5.4, 10.4, 0, 4.6, 0], [HUSS, 0, 5.3, 9.6, 0, 4.6, 0]] },                         // squats in front of the wall of slots
  { t0: HUSS, set: 'PO', cam: [[HUSS, 2.6, 8.0, -1.2, 2.0, 8.2, -6.6], [SMILE, 2.4, 8.1, -2.0, 2.0, 8.2, -6.6]] },                     // huss: one letter slides out, glowing
  { t0: SMILE, set: 'PO', card: 'smile', cam: [[SMILE, 3.8, 6.4, .4, 3.8, 3.0, -2.0], [L(2), 3.8, 6.0, .2, 3.8, 3.0, -2.0]] },                       // the smiley face
  { t0: L(2), set: 'PO', cam: [[L(2), -3.4, 5.2, -3.8, -3.4, 4.2, 3.4], [L(2) + 2, -3.2, 5.1, -3.4, -3.4, 4.2, 3.4]] },                  // she reads Grandpa's letter
  { t0: L(2) + 2, set: 'PO', card: 'stop', cam: [[L(2) + 2, -3.6, 4.8, 1.3, -3.6, 2.4, 1.3001], [SOCKS, -3.6, 4.4, 1.3, -3.6, 2.4, 1.3001]] },          // "stop wearing my good socks"
  { t0: SOCKS, set: 'PO', cam: [[SOCKS, .2, 1.3, 4.0, -3.4, .6, 3.4], [WRITE, -.2, 1.3, 3.9, -3.4, .6, 3.4]] },                     // the too-big striped socks
  { t0: WRITE, set: 'PO', cam: [[WRITE, -3.4, 5.2, -3.8, -3.4, 4.2, 3.4], [WRITE2, -3.6, 5.0, -3.4, -3.4, 4.2, 3.4]] },                  // she writes...
  { t0: WRITE2, set: 'PO', card: 'come', cam: [[WRITE2, -3.2, 4.6, 1.2, -3.2, 2.4, 1.2001], [KNOCK - .1, -3.2, 4.2, 1.2, -3.2, 2.4, 1.2001]] },       // COME HOME
  { t0: L(5), set: 'HM', night: true, cam: [[L(5), -1.0, 5.4, 7.4, 12, 4.6, 1.9], [HUG, .2, 5.2, 6.8, 12, 4.6, 1.9]] },      // the knock, snow in the doorway
  { t0: HUG, set: 'HM', night: true, cam: [[HUG, 3.6, 5.2, 9.0, 6.0, 4.8, 1.2], [CHAIRT, 3.2, 5.0, 8.4, 6.0, 4.8, 1.2]] },                // Grandma's hug, the burned soup
  { t0: CHAIRT, set: 'HM', night: true, cam: [[CHAIRT, 2.6, 5.0, 4.6, -3.4, 3.4, -2.8], [SOCK2, 2.2, 4.9, 4.2, -3.4, 3.4, -2.8]] },        // chair by the fire, hand on hand
  { t0: SOCK2, set: 'HM', night: true, cam: [[SOCK2, 1.4, 1.3, .2, -1.0, .6, -3.2], [BEST, 1.2, 1.3, 0, -1.0, .6, -3.2]] },           // he never says anything about the socks
  { t0: BEST, set: 'HM', night: true, cam: [[BEST, 4.0, 7.6, 10.4, -1.6, 3.4, -3.0], [MORN, 3.4, 7.2, 9.6, -1.6, 3.4, -3.0]] },          // best night of my life
  { t0: MORN, set: 'HM', day: true, cam: [[MORN, 8.0, 4.4, 5.6, 10.2, .2, 1.7], [READ, 8.2, 3.8, 4.8, 10.2, .2, 1.7]] },                 // morning: a letter on the mat
  { t0: READ, set: 'HM', day: true, cam: [[READ, 2.0, 5.2, 8.6, 2.0, 4.4, 2.4], [PS, 2.0, 5.1, 8.0, 2.0, 4.4, 2.4]] },                     // she reads it
  { t0: PS, set: 'HM', day: true, card: 'ps', cam: [[PS, 2.0, 5.1, 8.0, 2.0, 4.4, 2.4], [TURN, 2.0, 5.1, 7.8, 2.0, 4.4, 2.4]] },           // P.S. Who is sitting in my chair?
  { t0: TURN, set: 'HM', day: true, cam: [[TURN, 3.8, 5.0, 1.2, 1.0, 4.4, -1.0], [BEHIND, 3.6, 4.8, 1.0, -4.2, 3.0, -2.8]] },             // slow turn: the chair is empty
  { t0: BEHIND, set: 'HM', day: true, cam: [[BEHIND, 2.9, 5.8, 9.6, 2.9, 5.8, 1.2], [VO, 2.9, 5.7, 7.6, 2.9, 5.9, 1.2]] },                // he's behind her, reading it
];
const SETX = { PO: 0, HM: 1200 }, SETS = { PO, HM };
function update(t, shot) {
  const inHM = shot.set === 'HM';
  // the girl moves between sets: re-parent once per frame
  const home = inHM ? HM : PO; if (girl.root.parent !== home) home.add(girl.root);
  girl.noCollide = false; gpa.noCollide = false; gma.noCollide = false;
  if (!inHM) {
    if (t < HUSS) pose(girl, { ...OPENERS.franticSquats(t), x: 0, z: 2.6, yaw: 0 });
    else if (t < L(2)) pose(girl, { ...POSES.stand(t), x: -1.6, z: 3.0, yaw: -20, face: 'happy' });
    else pose(girl, { ...POSES.stand(t), x: -3.4, z: 3.4, yaw: 180, face: t > SOCKS - .3 && t < WRITE ? 'awkward' : t > WRITE ? 'sad' : 'smile', armR: t > WRITE ? [60 + 6 * Math.sin(t * 14), -10, 50] : [40, 0, 50], armL: [40, 0, 50], head: [t < SOCKS || t > WRITE ? 22 : 0, 0, 0] });
  } else if (t < CHAIRT) { pose(girl, { ...POSES.stand(t), x: 8.6, z: 6.4, yaw: 143, face: t > HUG ? 'happy' : 'shock' }); }
  else if (t < MORN) { pose(girl, { ...POSES.stand(t), x: -1.0, z: -3.2, yaw: -90, face: t > BEST ? 'happy' : 'smile', armR: [60, -6, 10] }); }
  else if (t < BEHIND) { pose(girl, { ...POSES.stand(t), x: 2.0, z: 2.4, yaw: t > TURN ? lerp(0, -60, smooth(TURN, TURN + 1, t)) : 0, face: t > PS ? 'worry' : 'smile', armL: [70, 10, 60], armR: [70, -10, 60], head: [t < TURN ? 22 : 0, 0, 0] }); }
  else pose(girl, { ...POSES.stand(t), x: 2.0, z: 2.4, yaw: 0, face: t > BEHIND + 1 ? 'scared' : 'worry', armL: [70, 10, 60], armR: [70, -10, 60], head: [12, 0, 0] });
  // the letter she holds at home (morning)
  myNote.visible = inHM && t >= READ; if (myNote.visible) { const w = girl.root.position; myNote.position.set(w.x, 3.6, w.z + 1.5); myNote.rotation.set(-35 * D, 0, 0); }
  letterMat.visible = inHM && t < READ;
  notePO.visible = !inHM && t < WRITE; myNote2.visible = !inHM && t >= WRITE;
  // the glowing letter slides out of its slot
  flyLetter.position.z = -6.7 + 1.3 * smooth(HUSS + .2, HUSS + 1.2, t); flyLetter.rotation.x = -.3 * smooth(HUSS + .8, HUSS + 1.4, t);
  pose(clerk, { ...POSES.stand(t), x: 4.6, z: -5.0, yaw: 0, face: 'smile' });
  cust.forEach((k, i) => pose(k, { ...POSES.stand(t, i + 1), x: i ? 9.6 : 8.6, z: i ? -1.2 : 5.6, yaw: i ? -60 : -40, face: ['smile', 'happy'][i] }));
  // Grandpa: in the doorway, hug, the chair, gone in the morning, then behind her
  gpa.root.visible = inHM && ((t > OPEN + .15 && t < MORN) || t >= BEHIND);
  const dk = smooth(OPEN - .2, OPEN + .1, t); doorLeaf.rotation.y = (t < MORN ? -80 * dk : 0) * D;
  if (t < HUG) pose(gpa, { ...POSES.stand(t), x: lerp(14.2, 13.0, smooth(OPEN, HUG, t)), z: 1.9, yaw: -90, face: 'smile', armR: [20, 6, 30] });
  else if (t < CHAIRT) { pose(gpa, { ...POSES.stand(t), x: 7.6, z: 1.4, yaw: -90, face: 'smile', armL: [80, -25, 55], armR: [80, -25, 55] }); gpa.noCollide = true; gma.noCollide = true; }
  else if (t < MORN) { pose(gpa, { ...POSES.sit(t), x: -4.2, y: .3, z: -2.6, yaw: 30, face: t > SOCK2 ? 'smile' : 'happy', armL: [40, 2, 30], armR: [60, -20, 20], head: [0, t > SOCK2 ? 35 : 0, 0] }); gpa.noCollide = true; girl.noCollide = true; }
  else { pose(gpa, { ...POSES.stand(t), x: 3.8, z: .6, yaw: -20, lean: 10 * smooth(BEHIND + .3, BEHIND + 1.4, t), face: 'creep', head: [18, -22, 0], armL: [4, 6, 8], armR: [4, 6, 8] }); gpa.noCollide = true; girl.noCollide = true; }
  // Grandma: hugs him, then on the sofa
  gma.root.visible = inHM && t >= HUG && t < MORN;
  if (t < CHAIRT) pose(gma, { ...POSES.stand(t), x: 5.4, z: 1.4, yaw: 90, face: 'cry', armL: [80, -25, 55], armR: [80, -25, 55], lean: 6 });
  else pose(gma, { ...POSES.sit(t, 2), x: 4.6, y: .3, z: -4.6, yaw: -30, face: 'happy' }), gma.noCollide = true;
  // fire flicker, smoke from the burned soup, snow blowing in the open door
  fire.forEach((f, i) => { f.scale.y = .8 + .35 * Math.abs(Math.sin(t * 9 + i * 1.7)); f.visible = t < MORN; }); fireL.intensity = t < MORN ? 30 + 8 * Math.sin(t * 13) : 0;
  smoke.forEach((s, i) => { const a = ((t * .5 + i / 6) % 1); s.position.set(-.5 + .4 * Math.sin(i + t), 4.4 + a * 5, .3 * Math.cos(i)); s.scale.setScalar(.25 + a * .7); s.visible = t > HUG - .3 && t < MORN; });
  snowIn.forEach(([m, a, b, c, d]) => { const k = ((t * .6 + d) % 1); m.position.set(13.6 - k * 4 - a * .4, 7 - b * .9 - k * 2, .8 + c); m.visible = t > OPEN && t < CHAIRT; });
  outside.material.map = t < MORN ? SNOWWIN : SNOWDAY; doorWin.pane.map = outside.material.map;
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t), ox = SETX[shot.set];
  for (const k in SETS) SETS[k].visible = k === shot.set;
  if (shot.day) setLook({ sky: '#dfe8f4', sun: .9, hemi: .95, sunColor: '#fff4e8', ground: '#8a5a38', at: [ox, 0, 0], shadow: [-14, 14, 14, -12] });
  else if (shot.night) setLook({ sky: '#141826', sun: .25, hemi: .45, sunColor: '#ffc890', ground: '#3a2a2a', at: [ox, 0, 0], shadow: [-14, 14, 14, -12] });
  else setLook({ sky: '#2a2030', sun: .35, hemi: .55, sunColor: '#ffd8a8', ground: '#5a3a22', at: [ox, 0, 0], shadow: [-14, 14, 14, -12] });
  lampL.intensity = shot.day ? 0 : 22; scene.fog = null;
  update(t, shot);
  const c = camFrom(shot.cam, t); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  if (t > BEHIND && t < BEHIND + .5) { const a = 1 - (t - BEHIND) / .5; sh = [.06 * a * Math.sin(t * 70), .05 * a * Math.sin(t * 53), 0, 1]; }
  camera.userData.close = true; camera.userData.low = true;
  camera.position.set(c[0] + ox + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3] + ox, c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.5 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  stage.render(); caps.forEach((f) => f(t)); endB(t);
  paperCard.style.display = shot.card ? '' : 'none'; if (shot.card) { paperCard.setAttribute('href', CARDS[shot.card]); const k = smooth(shot.t0, shot.t0 + .25, t); paperCard.setAttribute('transform', `translate(540 870) scale(${(.85 + .15 * k).toFixed(3)}) rotate(-3) translate(-540 -870)`); }
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
