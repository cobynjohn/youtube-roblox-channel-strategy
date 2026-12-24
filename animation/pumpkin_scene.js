// ##### EPISODE (Dec 21 2026): My Pumpkin Grew My Neighbor's Face, ~37 s, Halloween night street; uses the decor kit buildTown( #####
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
// #  EPISODE (Dec 21 2026): "My Pumpkin Grew My Neighbor's Face" ~37 s, a kid in a cardboard robot   #
// #  costume narrates. HALLOWEEN NIGHT STREET (decor kit halloween theme, its own layout, blue fog),  #
// #  pumpkins with living faces on every step, the bus, the tall thing, the open front door.         #
// ##################################################################################################
const PT = buildTown('halloween', 4, { houses: [[15, 10], [-15, 10], [15, -10], [-15, -10], [15, 30], [-15, 30], [15, -30], [-15, -30], [15, 50], [-15, -50]], keep: [[9, 8, 5], [-9, 13, 5], [9, -13, 5], [-9, -7, 5], [0, 8, 6], [0, -18, 8], [0, -44, 8]] });
const ST = PT.ST, T = PT.T;
const labelTex = (txt, bg, fg, w = 256, h = 64, size = 44, font = 'sans-serif') => paint(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = `900 ${size}px ${font}`; c.textAlign = 'center'; c.fillText(txt, w / 2, h * .7); });
// a living face drawn on a pumpkin (transparent texture)
function faceTex(o = {}) { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const c = cv.getContext('2d'); const ln = (w, col) => { c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; };
  if (o.hat) { c.fillStyle = '#1a1a22'; c.fillRect(78, 0, 100, 40); c.fillRect(58, 36, 140, 10); }
  ln(9, o.brow || '#3a1a08'); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(128 + s * 26, 78 + (o.glare ? -s * 0 + 10 : 0)); c.lineTo(128 + s * 70, 70 + (o.glare ? -12 : 0)); c.stroke(); }
  for (const s of [-1, 1]) { c.fillStyle = '#fffbe8'; c.beginPath(); c.ellipse(128 + s * 46, 104, 22, o.glare ? 12 : 20, 0, 0, TAU); c.fill(); c.fillStyle = '#2a1a10'; c.beginPath(); c.arc(128 + s * 46 + (o.look || 0), 106, 9, 0, TAU); c.fill(); }
  if (o.glasses) { ln(6, '#2b2b2b'); for (const s of [-1, 1]) { c.beginPath(); c.arc(128 + s * 46, 104, 28, 0, TAU); c.stroke(); } c.beginPath(); c.moveTo(110, 104); c.lineTo(146, 104); c.stroke(); }
  ln(6, '#6a2a08'); c.beginPath(); c.arc(128, 140, 10, 0, Math.PI); c.stroke();
  if (o.must) { c.fillStyle = o.must; c.beginPath(); c.ellipse(108, 166, 30, 13, .2, 0, TAU); c.ellipse(148, 166, 30, 13, -.2, 0, TAU); c.fill(); }
  if (o.teeth) { c.fillStyle = '#ffffff'; c.fillRect(92, 168, 72, 30); ln(3, '#bbbbbb'); for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(92 + i * 12, 168); c.lineTo(92 + i * 12, 198); c.stroke(); } }
  else { ln(8, '#3a1a08'); c.beginPath(); if (o.frown) c.arc(128, 206, 30, 1.15 * Math.PI, 1.85 * Math.PI); else c.arc(128, 160, 32, .15 * Math.PI, .85 * Math.PI); c.stroke(); }
  if (o.freckles) { c.fillStyle = '#a0502a'; for (const [x, y] of [[84, 136], [96, 142], [160, 136], [172, 142]]) { c.beginPath(); c.arc(x, y, 3.5, 0, TAU); c.fill(); } }
  if (o.blush) { c.fillStyle = 'rgba(255,90,120,.45)'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(128 + s * 64, 146, 16, 9, 0, 0, TAU); c.fill(); } }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx; }
const PFACE = { grubbs: faceTex({ glare: true, must: '#c8c8d0', brow: '#d8d8e0', frown: true }), bea: faceTex({ blush: true, freckles: true, brow: '#6b3a1f' }), dentist: faceTex({ glasses: true, teeth: true }), mayor: faceTex({ hat: true, must: '#3a2214', glare: true, frown: true }),
  a: faceTex({ look: 6 }), b: faceTex({ glasses: true, frown: true }), c: faceTex({ must: '#6b3a1f' }), d: faceTex({ freckles: true, glare: true }), e: faceTex({ blush: true, look: -6 }), f: faceTex({ hat: true }) };
function pumpkin(parent, x, z, yaw, face, s = 1) { const g = group(parent, x, 0, z); g.rotation.y = yaw * D; g.scale.setScalar(s); const b = add(g, ball(1.0), plastic('#ff8a1f', { rough: .5 }), 0, .85, 0); b.scale.set(1.25, .9, 1.25);
  add(g, tube(.1, .45), '#3a5a1a', 0, 1.85, 0, 0, 0, 12); const fm = new THREE.MeshBasicMaterial({ map: PFACE[face], transparent: true }); const f = add(g, new THREE.PlaneGeometry(1.6, 1.6), fm, 0, .86, 1.26); f.castShadow = false;
  const glow = new THREE.PointLight('#ffa040', 4, 6, 1.6); glow.position.set(0, 1, 1.6); g.add(glow); g.face = f; return g; }
// house doors: open-able door + warm doorway light on the kid's house
function door(h) { const d = group(h, -3.35, 0, 4.3); add(d, block(1.9, 4, .16, { r: .05 }), '#4a2a3a', .95, 2.2, 0); const lit = add(h, new THREE.PlaneGeometry(1.8, 3.9), glowing('#ffd08a', 1.6), -2.4, 2.15, 4.22); lit.castShadow = false; return d; }
PT.lamps.forEach((l) => { const p = l.position; if ((p.x === 8.4 && p.z === 4) || (p.x === -8.4 && p.z === -6) || (p.x === -8.4 && p.z === 14)) l.visible = false; });
const kidHouse = PT.houses[0], grubHouse = PT.houses[1]; const kidDoor = door(kidHouse);
// pumpkins with faces on every step
const PUMPS = [[9.8, 8.4, -90, 'grubbs'], [-9.8, 15.0, 90, 'a'], [9.8, -11.6, -90, 'dentist'], [-9.8, -6.6, 90, 'mayor'], [9.8, 31.6, -90, 'b'], [-9.8, 28.4, 90, 'c'], [9.8, -28.4, -90, 'd'], [-9.8, -31.6, 90, 'e'], [9.8, 51.6, -90, 'f'], [-9.8, -48.4, 90, 'a']].map(([x, z, y, f]) => pumpkin(ST, x, z, y, f, .9));
const KP = PUMPS[0]; const CRACKS = group(KP, 0, .9, 1.2); for (let i = 0; i < 5; i++) add(CRACKS, block(.07, .42, .05, { r: .02, shade: 0 }), glowing('#ffe28a', 2.4), (i % 2 ? .12 : -.12) + (i - 2) * .05, .7 - i * .3, 0, 0, 0, i % 2 ? 32 : -32).castShadow = false;
const PIGS = group(KP, 0, 0, 0); for (const s of [-1, 1]) { add(PIGS, ball(.32), '#6b3a1f', s * 1.25, 1.35, .3); add(PIGS, ball(.16), '#ff6fa5', s * 1.05, 1.5, .4); }
// paper bats, cobwebs, leaf piles, orange/purple string lights over the street
const BATS = group(ST); { const r = rng(17); for (let i = 0; i < 30; i++) { const g = group(BATS, (r() - .5) * 30, 9 + r() * 7, -40 + r() * 90); for (const s of [-1, 1]) add(g, block(.9, .05, .45, { r: .02, shade: 0 }), '#14141c', s * .5, 0, 0, 0, 0, s * 18); add(g, ball(.2, { shade: 0 }), '#14141c'); } }
{ const r = rng(23); for (let i = 0; i < 14; i++) { const x = (r() < .5 ? -1 : 1) * (7.6 + r() * 2), z = -50 + r() * 100; if (Math.abs(z - 8) < 6 || Math.abs(z + 13) < 5 || Math.abs(z - 13) < 6) continue; for (let k = 0; k < 10; k++) add(ST, block(.5, .08, .4, { r: .03, shade: 0 }), ['#ff8a1f', '#b5501f', '#ffd23f', '#8a3a1a'][k % 4], x + (r() - .5) * 1.6, .1 + r() * .5, z + (r() - .5) * 1.6, r() * 40, r() * 180, 0).castShadow = false; } }
for (let z = -48; z <= 52; z += 10) D_bulbs(ST, [[-8.4, 7.8, z], [0, 6.6, z + 2], [8.4, 7.8, z + 4]], 24, ['#ff8a1f', '#8d55ff', '#ff8a1f', '#7dff5a'], 2.0);
const BUS = group(ST, -2.4, 0, -22); add(BUS, block(4.2, 4.0, 14, { r: .5 }), '#ffc627', 0, 2.6, 0); add(BUS, block(4.26, 1.2, 12, { r: .2 }), glowing('#ffe2a0', .8), 0, 3.4, -.6);
for (const z of [-4.6, 4.6]) for (const s of [-1, 1]) add(BUS, once('bwh', () => shaded(new THREE.TorusGeometry(.7, .3, 8, 20), 0)), '#1a1a22', s * 2.0, .8, z, 0, 90, 0);
add(BUS, block(.06, 1.0, 5, { r: .02 }), new THREE.MeshBasicMaterial({ map: labelTex('BUS 9', '#ffc627', '#111111', 256, 52, 40) }), 2.14, 1.7, 1.5, 0, 90, 0); add(BUS, block(.1, 3.2, 1.6, { r: .05 }), '#2b2b35', 2.12, 2.0, -5.2);
for (const s of [-1, 1]) add(BUS, ball(.3, { shade: 0 }), glowing('#fff4d0', 2), s * 1.4, 1.6, -7.05);
// the tall thing: thin dark legs, a thin body, long arms, a small head with two white eyes
const TALLT = group(ST, 26, 0, 14); TALLT.scale.setScalar(.62); const TLEG = [group(TALLT, -1.2, 26, 0), group(TALLT, 1.2, 26, 0)]; TLEG.forEach((g) => add(g, tube(.45, 26, { top: .28 }), '#2a2a3a', 0, -13, 0));
add(TALLT, block(2.6, 12, 1.8, { r: .8 }), '#2a2a3a', 0, 32, 0); const TARM = [-1, 1].map((s) => { const g = group(TALLT, s * 1.7, 37, 0, 0, 0, s * 8); add(g, tube(.3, 22, { top: .18 }), '#14141c', 0, -11, 0); return g; });
const THEAD = group(TALLT, 0, 40.4, 0); add(THEAD, ball(1.7), '#14141c', 0, 0, 0).scale.set(.8, 1.2, .8); const TEYES = [-1, 1].map((s) => add(THEAD, ball(.32, { shade: 0 }), glowing('#ffffff', 3), s * .55, .2, 1.25)); TALLT.visible = false;
// the flashlight: body, lens, spot light, a soft beam cone
const FLASH = group(scene); add(FLASH, tube(.22, 1.1), '#2b2b35', 0, 0, 0, 90, 0, 0); add(FLASH, tube(.32, .3), glowing('#fff4c0', 3), 0, 0, .65, 90, 0, 0);
const BEAM = add(FLASH, new THREE.ConeGeometry(2.6, 16, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff4c0', transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide }), 0, 0, 8.6, -90, 0, 0); BEAM.castShadow = false;
const FSPOT = new THREE.SpotLight('#fff4c0', 120, 60, .4, .5, 1.2); FLASH.add(FSPOT); FSPOT.position.set(0, 0, .7); const FTGT = new THREE.Object3D(); FLASH.add(FTGT); FTGT.position.set(0, 0, 10); FSPOT.target = FTGT;

// ---------------- cast (hair, no caps, no headphones; costumes on the crowd)
const kid = person(ST, 811, { phones: undefined, hat: undefined, shirt: '#c8a070', pants: '#5a5d68', hair: ['curly', '#1e1410'], glasses: undefined, pack: false, hoodie: false, skin: '#8a5a3a', print: ['none'] });
add(kid.trunk, block(2.3, 2.0, 1.6, { r: .06 }), plastic('#c8a070', { rough: .95 }), 0, 1.0, 0); for (const [x, c] of [[-.5, '#e0262b'], [0, '#ffd23f'], [.5, '#3fb65a']]) add(kid.trunk, tube(.16, .1), glowing(c, 1.4), x, 1.3, .82, 90, 0, 0); add(kid.trunk, block(1.2, .3, .05, { r: .02 }), '#5a5d68', 0, .7, .82);
const grubbs = person(ST, 812, { phones: undefined, hat: undefined, shirt: '#5a6a4a', pants: '#3a3a48', hair: ['short', '#d8d8e0'], glasses: undefined, pack: false, hoodie: false, skin: '#e8b48a', face: { brow: '#d8d8e0' }, print: ['plaid', '#5a6a4a', '#3a4a2a', 3] }, 1.1);
add(grubbs.head, block(1.3, .3, .3, { r: .12 }), '#d8d8e0', 0, -.38, .95);
const teacher = person(ST, 813, { phones: undefined, hat: undefined, shirt: '#ff6fa5', skirt: '#3a3a6a', hair: ['bob', '#b5501f'], glasses: '#2b2b2b', pack: false, hoodie: false, print: ['dots', '#ff6fa5', '#ffffff', 5] }, 1.05);
const mayorA = person(ST, 814, { phones: undefined, hat: undefined, shirt: '#2b2b35', pants: '#2b2b35', hair: ['swoop', '#6b3a1f'], glasses: undefined, pack: false, hoodie: false, print: ['none'] }, 1.08);
const mayorB = person(ST, 815, { phones: undefined, hat: undefined, shirt: '#3a3a5a', pants: '#3a3a5a', hair: ['short', '#3a2214'], glasses: '#2b2b2b', pack: false, hoodie: false, print: ['none'] }, 1.08);
for (const m of [mayorA, mayorB]) add(m.trunk, block(.3, 2.4, .1, { r: .04 }), '#e0262b', 0, 1.0, .72, 0, 0, 38);
const bea = person(ST, 816, { phones: undefined, hat: undefined, shirt: '#ff6fa5', skirt: '#ffd23f', hair: ['buns', '#6b3a1f'], glasses: undefined, pack: false, hoodie: false, face: { brow: '#6b3a1f', freckles: true, blush: true }, print: ['hearts', '#ff6fa5', '#ffffff', 6] }, .62);
const crowd = [820, 821, 822, 823, 824, 825].map((sd, i) => { const k = person(ST, sd, { phones: undefined, hat: undefined, pack: false }); if (i % 2 === 0) { add(k.head, once('what', () => shaded(new THREE.ConeGeometry(.9, 1.8, 14), .1)), '#1a1a22', 0, 1.9, 0); add(k.head, tube(1.4, .1), '#1a1a22', 0, 1.0, 0); } return k; });
const ALL = [kid, grubbs, teacher, mayorA, mayorB, bea, ...crowd];
const _h = new THREE.Vector3();
const hand = (k, x = 0, y = -1.25, z = .25) => { k.root.updateMatrixWorld(true); return k.elbowR.localToWorld(_h.set(x, y, z)).clone(); };
const flashAt = (k, aim) => { FLASH.visible = true; FLASH.position.copy(hand(k)); FLASH.lookAt(aim[0], aim[1], aim[2]); };

// ---------------- overlays
function tag(txt, col) { const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = txt; Object.assign(el.style, { fontSize: '140px', fontWeight: 900, fill: col, stroke: '#111', strokeWidth: '22px', paintOrder: 'stroke', strokeLinejoin: 'round', fontFamily: 'sans-serif' }); el.setAttribute('text-anchor', 'middle'); svg.append(el); el.style.display = 'none';
  return (a) => { el.style.display = a > 0 && a < .7 ? '' : 'none'; const s = a < .2 ? lerp(.3, 1.2, a / .2) : a < .32 ? lerp(1.2, 1, (a - .2) / .12) : 1; el.setAttribute('transform', `translate(540 520) scale(${s.toFixed(3)}) rotate(-4)`); }; }
const tDent = tag('DENTIST', '#7ad7f0'), tGrub = tag('MR. GRUBBS', '#ff8a1f'), tIn = tag('GET INSIDE!', '#ffd23f'), tTall = tag('TALL', '#c8b4ff'), tFour = tag("SHE'S 4", '#ff6fa5');
const caps = refCaptions(WORDS, { y: 1400 });
const endB = endBadge('FOLLOW FOR PART 2', VO - .9);

// ---------------- time line
const HUSS = LE(0), TEACH = LS(1), MAYOR = WT('mayors') - .1, MINE = LS(2), PORCH = LS(3), YELL = WT('yells') - .1, SHOW = LS(4), BUSY = WT('by') - .1, ARGUE = LS(5), GAVE = WT('gave') - .1, QUIET = LS(6),
  TALL = LS(7), POINT = LS(8), BACK = WT('backed') - .1, REAL = LS(9), CRACK = LS(10), BEAF = WT('new') - .1, BEA = LS(11), DOOR = LS(12), VOICE = LS(13);
const SHOTS = [
  { t0: 0, opener: true, cam: [[0, -1.2, 4.2, 6.8, 7.2, 3.0, 8.0], [HUSS, -.8, 4.2, 7.0, 7.2, 3.0, 8.0]] },                                  // squats by his steps; pumpkins with faces on every porch
  { t0: HUSS, cam: [[HUSS, -6, 20, -30, 0, 2, 6], [TEACH, -5, 18, -26, 0, 2, 6]] },                                                       // huss: the whole street, glowing faces
  { t0: TEACH, cam: [[TEACH, .4, 4.4, -16.4, 8.8, 2.6, -12.4], [MAYOR, .8, 4.4, -15.8, 8.8, 2.6, -12.4]] },                                // the teacher and her dentist pumpkin
  { t0: MAYOR, cam: [[MAYOR, 3.6, 5.4, -6.0, -8.2, 3.0, -6.6], [MINE, 3.2, 5.2, -6.2, -8.2, 3.0, -6.6]] },                                 // two mayors arguing over a pumpkin
  { t0: MINE, cam: [[MINE, 4.2, 3.2, 4.8, 9.4, 1.6, 8.4], [PORCH, 4.8, 3.0, 5.6, 9.4, 1.6, 8.4]] },                                        // mine: Mr. Grubbs, glaring
  { t0: PORCH, cam: [[PORCH, -.6, 4.6, 16.4, -8.6, 4.0, 13.4], [SHOW, -1.4, 4.6, 15.6, -8.6, 4.0, 13.4]] },                                 // Grubbs on his porch with a flashlight
  { t0: SHOW, cam: [[SHOW, 1.4, 7.6, -6.4, 1.4, 3.6, 6.4], [BUSY, 1.4, 7.4, -5.6, 1.4, 3.6, 6.4]] },                                       // I showed everybody
  { t0: BUSY, cam: [[BUSY, 9.4, 5.2, -25, 1.4, 3.4, -15], [ARGUE, 9.0, 5.0, -24, 1.4, 3.4, -15]] },                                       // onto the bus
  { t0: ARGUE, cam: [[ARGUE, 11.4, 4.6, -14.6, 3.0, 3.6, -15.1], [QUIET, 10.6, 4.6, -14.6, 3.0, 3.6, -15.1]] },                            // he hands over the flashlight
  { t0: QUIET, cam: [[QUIET, 1, 3.4, -4, 0, 3.4, 30], [TALL, 1, 3.4, -2, 0, 3.4, 30]] },                                                    // nobody yelled
  { t0: TALL, low: true, cam: [[TALL, -4, 2.6, -10, 14, 12, 10], [POINT, -3.4, 2.6, -9, 14, 13, 10]] },                                      // something tall steps over my house
  { t0: POINT, low: true, cam: [[POINT, -1.6, 3.4, -3, 14, 12, 10], [REAL, -2.0, 3.4, -2.4, 16, 13, 10]] },                                      // the flashlight: it backs up
  { t0: REAL, cam: [[REAL, 3.0, 3.6, 7.2, 9.6, 1.6, 8.4], [CRACK, 4.0, 3.2, 7.6, 9.6, 1.6, 8.4]] },                                         // they show who keeps it away
  { t0: CRACK, close: true, cam: [[CRACK, 5.0, 2.6, 7.8, 9.6, 1.4, 8.4], [BEA, 5.6, 2.4, 8.0, 9.6, 1.4, 8.4]] },                           // it cracks; a new face with pigtails
  { t0: BEA, cam: [[BEA, 1.6, 4.2, 10.6, 6.4, 3.6, 11.6], [DOOR, 2.0, 4.2, 10.8, 6.4, 3.6, 11.6]] },                                           // it's my sister, Bea
  { t0: DOOR, cam: [[DOOR, 3.0, 4.4, 1.6, 10.6, 2.8, 7.6], [VOICE, 3.6, 4.4, 2.2, 10.6, 2.8, 7.6]] },                                      // the front door, wide open
  { t0: VOICE, cam: [[VOICE, 2.4, 4.4, -24, 0, 6, -46], [VO, 2.0, 4.2, -27, 0, 7, -46]] },                                                // way out in the dark: Bea, and the tall thing
];
const P = (k, x, z, yaw, o = {}) => { k.root.visible = true; pose(k, { ...POSES.stand(0), ...o, x, z, yaw }); };
function update(t, shot) {
  ALL.forEach((k) => { k.root.visible = false; k.noCollide = false; }); FLASH.visible = false; TALLT.visible = false; BUS.visible = t > SHOW && t < QUIET;
  const st = (ph) => POSES.stand(t, ph);
  kidDoor.rotation.y = -1.5 * smooth(DOOR - .2, DOOR + .3, t); CRACKS.visible = t > CRACK; CRACKS.scale.setScalar(t > CRACK ? smooth(CRACK, CRACK + .4, t) : .01);
  KP.face.material.map = t > BEAF ? PFACE.bea : PFACE.grubbs; PIGS.visible = t > BEAF; PIGS.scale.setScalar(t > BEAF ? smooth(BEAF, BEAF + .5, t) : .01);
  KP.face.position.y = .86 + (t > CRACK && t < BEAF ? .03 * Math.sin(t * 50) : 0);
  // the kid
  if (t < HUSS) P(kid, 7.2, 8.0, -90, { ...OPENERS.franticSquats(t) });
  else if (t < SHOW) P(kid, 6.2, 4.2, -60, { ...st(1), face: t > MINE ? 'sideeye' : 'smile' });
  else if (t < BUSY) { P(kid, 1.4, 4.4, 180, { ...st(1), face: 'yell', armL: [170, 10, 10], armR: [170, -10, 10] }); }
  else if (t < QUIET) P(kid, 3.0, -12.6, 180, { ...st(1), face: t > GAVE ? 'awkward' : 'sideeye', armR: t > GAVE ? [70, -6, 20] : [10, 6, 10] });
  else if (t < TALL) P(kid, 4.6, 2.0, 0, { ...st(1), face: 'worry' });
  else if (t < REAL) P(kid, 4.6, 2.0, 40, t < POINT ? { ...POSES.panic(t), head: [-30, 0, 0] } : { ...st(1), armR: [150, 0, 0], face: 'focus', head: [-26, 0, 0] });
  else if (t < BEA) P(kid, 6.4, 11.6, -100,
    { ...st(1), face: t > CRACK ? 'shock' : 'worry', armR: t < CRACK ? [70, -6, 20] : [10, 6, 10] });
  else if (t < DOOR) P(kid, 6.4, 11.6, -100, { ...st(1), face: 'shock' });
  else if (t < VOICE) P(kid, 6.0, 12.4, 132, { ...st(1), face: t > BEA ? 'scared' : t > CRACK ? 'shock' : 'worry', armR: t < CRACK ? [70, -6, 20] : [10, 6, 10] });
  if (t > SHOW && t < BUSY) { const p = hand(kid, 0, -1.3, .2); KP.position.set(p.x + .4, p.y + .4, p.z); } else KP.position.set(9.8, 0, 8.4);
  // Mr. Grubbs: porch with his flashlight, then the bus
  if (t > HUSS && t < SHOW) { P(grubbs, -7.4, 11.4, 90, t > YELL && t < SHOW ? { ...POSES.yell(t), armR: [80, 0, 10], face: 'angry' } : { ...st(2), armR: [80, 0, 10], face: 'cold' }); flashAt(grubbs, [0, 0, 8]); }
  if (t > BUSY && t < QUIET) { const k = smooth(BUSY, BUSY + 1.0, t); P(grubbs, 3.0, lerp(-14, -17.6, k), t < ARGUE ? 180 : 0, t < ARGUE ? { ...st(2), face: 'cold' } : { ...st(2), face: 'cold', armR: t < GAVE + .3 ? [80, -6, 10] : [10, 6, 10] });
    if (t > ARGUE && t < GAVE + .3) flashAt(grubbs, [3, 1, -10]); else if (t >= GAVE + .3) flashAt(kid, [3, 0, -30]); }
  if (t > QUIET && t < TALL) { FLASH.visible = false; }
  if (t > POINT && t < REAL) flashAt(kid, [lerp(17, 26, smooth(BACK, BACK + 1.2, t)), 24, 10]);
  if (t >= REAL && t < CRACK) flashAt(kid, [9.8, 1.2, 8.4]);
  // the teacher, the two mayors, the crowd
  if (t > TEACH && t < MINE) { P(teacher, 7.0, -15.6, -70, { ...st(3), face: 'awkward', armL: [40, 10, 40] }); P(mayorA, -7.6, -9.0, 0, { ...POSES.point(t), face: 'angry' }); P(mayorB, -7.6, -4.2, 180, { ...POSES.yell(t, 2), face: 'angry' }); }
  if (t > SHOW && t < QUIET) { const CP = t < BUSY ? [[-4.8, 10], [1.6, 10.8], [7.4, 10], [-1.4, 15.4], [4.0, 15.8], [-6.8, 15]] : [[-1.8, -7.4], [7.6, -9.4], [5.4, -5.2], [1.6, -3.4], [7.0, -15.6], [-5.6, -10.4]];
    crowd.forEach((k, i) => (t < BUSY ? (i === 3 || i === 5) : (i === 0 || i === 5)) || P(k, ...CP[i], t < BUSY ? 180 : i % 2 ? -100 : 100, { ...(t < BUSY ? POSES.cheer(t, i) : i === 2 ? POSES.point(t, i) : st(i)), face: t < BUSY ? 'shock' : 'angry' })); }
  // the tall thing steps over the kid's house, then backs off from the beam
  if (t > TALL && t < REAL) { TALLT.visible = true; const step = smooth(TALL + .2, TALL + 1.6, t), back = smooth(BACK, BACK + 1.4, t);
    TALLT.position.set(lerp(30, 17, step) + 9 * back, 0, 10); TLEG[0].rotation.z = -.6 * Math.sin(step * Math.PI); TLEG[1].rotation.z = .2 * Math.sin(step * Math.PI); TARM.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * (.14 + .1 * Math.sin(t * 2)));
    THEAD.rotation.x = .5; TEYES.forEach((e) => e.scale.set(1, t > POINT ? .25 : 1, 1)); }
  // the end: Bea way out in the fog, yelling at the tall thing
  if (t >= VOICE) { P(bea, 0, -42, 180, { ...POSES.yell(t), face: 'yell' }); TALLT.visible = true; TALLT.position.set(0, 0, -58); TLEG.forEach((l) => l.rotation.z = 0); THEAD.rotation.x = .7; TEYES.forEach((e) => e.scale.set(1, .5, 1)); }
}
function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  PT.setTime('night', [0, 0, t > VOICE ? -40 : 0]); scene.fog = new THREE.Fog(t > VOICE ? '#20264a' : '#2a3060', t > VOICE ? 14 : 40, t > VOICE ? 70 : 150);
  BATS.children.forEach((b, i) => { b.children[0].rotation.z = .3 + .5 * Math.sin(t * 9 + i); b.children[1].rotation.z = -.3 - .5 * Math.sin(t * 9 + i); });
  update(t, shot);
  const c = camFrom(shot.cam, t); { const K = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let q = 0; q < 3; q++) c[q] = c[q + 3] + (c[q] - c[q + 3]) / K; }
  const sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
  camera.userData.close = true; camera.userData.low = !!shot.low;
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix(); camera.rotateZ(-.5 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  tDent(t - WT('dentist')); tGrub(t - WT('grubbs')); tIn(t - WT('inside')); tTall(t - WT('tall')); tFour(t - WT('four'));
  stage.render(); caps.forEach((f) => f(t)); endB(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
