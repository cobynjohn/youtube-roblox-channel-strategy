// ##################################################################################################
// #  STORY KIT (Dec 21 2026): what every new 3D story starts with. A scene whose first line contains #
// #  "KIT: story" gets this file loaded before it (tools/prep.py). Holds: word lookups, captions,    #
// #  outfits and person(), string lights, sky domes, trees and grass helpers, and runScene(), which  #
// #  does the camera, looks, shakes, captions and the slow, colour-draining end before a film clip.   #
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
  return { spec: { ...s, ...over }, print: over.print || [pick(Object.keys(PRINTS)), shirt, accent, seed], scarf: 'scarf' in over ? over.scarf : r() < .55 ? pick(PAL) : null, phones: null };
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

FACES.stare = { eyes: 'wide', brow: 0, lift: 6, mouth: 'grin' }; FACES.creep = { eyes: 'dot', brow: 24, lift: -12, mouth: 'grin' }; FACES.cold = { eyes: 'shut', brow: -10, lift: 8, mouth: 'teeth' }; FACES.sad = { eyes: 'dot', brow: -20, lift: 10, mouth: 'wavy' };
const NOHAT = { hat: undefined, glasses: undefined, pack: undefined, scarf: null, hoodie: false, skirt: undefined };
const wave = (t, f = 1, a = 1, p = 0) => a * Math.sin(t * f + p);
function lights(parent, pts, n, k = 1.6, cols = ['#ff5a5a', '#5aff8a', '#ffd23f', '#5ac0ff', '#ff8be0'], sag = 1.1) { for (let i = 0; i < n; i++) { const u = i / (n - 1) * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(u)), f = u - j, p = pts[j].map((v, q) => lerp(v, pts[j + 1][q], f));
  add(parent, ball(.15, { shade: 0 }), glowing(cols[i % cols.length], k), p[0], p[1] - sag * Math.sin(f * Math.PI), p[2]).castShadow = false; } }
function dome(stops) { const m = add(scene, new THREE.SphereGeometry(200, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); stops.forEach(([a, b]) => g.addColorStop(a, b)); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) })); m.castShadow = false; m.renderOrder = -2; m.visible = false; return m; }
const cone = (r, h, seg = 8) => once(`cone${r},${h},${seg}`, () => shaded(new THREE.ConeGeometry(r, h, seg), .3));
function pine(parent, x, z, s = 1, c = '#2f7a4a', snow = null) { const g = group(parent, x, 0, z); g.scale.setScalar(s); add(g, tube(.35, 2), '#6b4a2e', 0, 1, 0); for (let i = 0; i < 4; i++) { add(g, cone(2.3 - i * .45, 2.4, 9), c, 0, 2.6 + i * 1.35, 0); if (snow) add(g, cone(1.75 - i * .36, 1.3, 9), snow, 0, 3.2 + i * 1.35, 0); } return g; }
function tufts(parent, n, box, c, seed = 3, flowers = null) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = lerp(box[0], box[1], r()), z = lerp(box[2], box[3], r()), g = group(parent, x, 0, z); for (let j = 0; j < 3; j++) add(g, cone(.09, .55, 4), c, (j - 1) * .14, .25, 0, 0, 0, (1 - j) * 16); if (flowers && i % 2) add(g, ball(.17), flowers[i % flowers.length], 0, .62, 0); } }
// drops or flakes that fall around the camera's subject. F(t, on, [x, y, z] centre, speed)
function falling(n, geo, mat, w = 26, h = 18) { const r = rng(8), g = group(scene), a = []; for (let i = 0; i < n; i++) { const m = add(g, geo, mat); m.castShadow = m.receiveShadow = false; a.push([m, (r() - .5) * w, r() * h, (r() - .5) * w, r() * 6]); } return (t, on, c = [0, 0, 0], sp = 3, sway = .6) => { g.visible = on; if (on) a.forEach(([m, x, y, z, p]) => { m.position.set(c[0] + x + sway * Math.sin(t * 1.3 + p), c[1] + (((y - t * sp) % h) + h) % h, c[2] + z); }); }; }
// a hand-held thing: put it in kid.elbowR / elbowL at about (0, -1.1, .3)

// runScene({ SHOTS, update(t, shot), looks: { name: {...setLook, fog, dome} }, hits: [[t, strength]], freeze: t, bars, capY })
//   freeze: when the last word ends. From there story time runs at `slow` speed (a fifth; 1 keeps it normal), colour drains (`drain`, 0 to 1), the picture darkens and black bars close to the film's window.
//   release: story goes on after the slow end: the bars burst open just before it. color: the colour comes back here (earlier than release). post(T, shot): runs once the camera is placed (things stuck to the lens, zoom punches)
function runScene({ SHOTS, update, looks, hits = [], freeze = VO, slow = .2, drain = .85, bars = 656, capY = 1240, push = 0, release = 1e9, color = 1e9, post = null }) {
  const black = overlay('#000000'), bar = [0, 1].map(() => { const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('width', 1080); r.style.fill = '#000'; svg.append(r); return r; });
  const caps = refCaptions(WORDS, { y: capY, size: 96 }), cv = document.getElementById('c'), domes = Object.values(looks).map((l) => l.dome).filter(Boolean);
  const renderAt = (T) => {
    const t = T < freeze ? T : freeze + (T - freeze) * slow, open = 1 - smooth(release - .28, release, T), k = smooth(freeze, freeze + 1.2, T) * open, kc = k * (1 - smooth(color, color + .3, T)), shot = shotAt(SHOTS, t), look = looks[shot.look || 'day'];
    setLook(look); domes.forEach((d) => { d.visible = d === look.dome; }); scene.fog = look.fog ? new THREE.Fog(...look.fog) : null;
    update(t, shot);
    const c = camFrom(shot.cam, t); let sh = shot.opener ? openerShake(t) : [0, 0, 0, 1];
    for (const [h, q] of hits) if (t > h && t < h + .4) { const a = 1 - (t - h) / .4; sh = [q * a * Math.sin(t * 61), q * a * Math.sin(t * 47), 0, 1]; }
    camera.userData.close = !!shot.close; camera.userData.low = !!shot.low;
    camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
    camera.zoom = 1 + (T < release ? push * smooth(freeze, VO, T) : 0); camera.updateMatrixWorld(); if (post) post(T, shot); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    stage.render(); cv.style.filter = k ? `saturate(${(1 - drain * kc).toFixed(3)}) brightness(${(1 - .3 * kc).toFixed(3)})` : '';
    caps.forEach((f) => f(T)); const h = bars * smooth(freeze - .6, freeze + 1.4, T) * open; bar[0].setAttribute('height', h); bar[1].setAttribute('y', 1920 - h); bar[1].setAttribute('height', h); black(smooth(VO - .3, VO - .03, T));
  };
  window.addEventListener('hf-seek', (e) => renderAt(e.detail.time)); renderAt(window.__hfThreeTime || 0);
}
