// ##################################################################################################
// #  HORROR TOWN KIT  (shared by "In this town" episodes): night looks, church bell, home set,      #
// #  word captions from narration timings, a simple scene/shot system. Everything is a function of t.#
// ##################################################################################################
const stage = makeStage({ sky: '#141d38', sun: .7, hemi: .6, ground: '#2a3560', sunFrom: [6, 20, 14], shadow: [-14, 14, 16, -20], glow: .75 });
const { scene, camera } = stage;
lockStyle(stage);   // frozen look from style_lock.js (Dec 19 2026 tuning pass)
const YELLOW = '#ffd23f', BLOOD = '#ff3b3b';
// ---------- captions driven by narration word times. chunks of 1-2 words, yellow; "Bong." in red, big, tilted
function wordCaptions(words, { y = 1460, size = 112, special = {} } = {}) {
  const chunks = []; let i = 0;
  while (i < words.length) {
    const [w, a] = words[i], clean = w.replace(/[^A-Za-z']/g, '');
    const next = words[i + 1];
    const sp = special[clean.toLowerCase()];
    if (!sp && next && !special[next[0].replace(/[^A-Za-z']/g, '').toLowerCase()] && (clean.length <= 3 || next[0].replace(/[^A-Za-z']/g, '').length <= 2) && !/[.,!?]$/.test(w)) {
      chunks.push({ text: (w + ' ' + next[0]).replace(/[.,!?]+$/, ''), t0: a, sp: null }); i += 2;
    } else { chunks.push({ text: w.replace(/[,.!?]+$/, ''), t0: a, sp }); i++; }
  }
  chunks.forEach((c, k) => { c.t1 = k + 1 < chunks.length ? chunks[k + 1].t0 : c.t0 + 1.2; if (c.t1 - c.t0 > 1.4) c.t1 = c.t0 + 1.4; });
  return chunks.map((c) => {
    const s = c.sp || {}, sz = s.size || size;
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'), sh = el.cloneNode();
    for (const e of [sh, el]) { e.textContent = s.text || c.text; e.style.fontSize = sz + 'px'; e.style.strokeWidth = sz * .19 + 'px'; e.style.letterSpacing = '.025em'; svg.append(e); }
    el.style.fill = s.color || YELLOW; sh.style.fill = sh.style.stroke = 'rgba(10,6,10,.45)';
    const tilt = s.tilt || 0, yy = s.y || y;
    return (t) => { const a = t - c.t0, on = a >= 0 && t < c.t1, sc = a < .07 ? lerp(1.35, .93, a / .07) : 1 + .07 * wobble(a - .07, 30, 9);
      for (const [e, o] of [[sh, sz * .075], [el, 0]]) { e.style.display = on ? '' : 'none'; e.setAttribute('transform', `translate(540 ${(yy + o).toFixed(1)}) rotate(${(tilt + 1.2 * wobble(a, 26, 7)).toFixed(2)}) scale(${sc.toFixed(3)}) translate(0 ${(sz * .35).toFixed(1)})`); } };
  });
}
// ---------- end badge (drawn in the svg): "FOLLOW FOR PART 2" or "THE END"
function endBadge(text, t0) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'), tx = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  r.setAttribute('x', -440); r.setAttribute('y', -95); r.setAttribute('width', 880); r.setAttribute('height', 190); r.setAttribute('rx', 46); r.style.fill = '#e0262b'; r.style.stroke = '#fff'; r.style.strokeWidth = '10px';
  tx.textContent = text; tx.style.fontSize = '76px'; tx.style.strokeWidth = '0px'; tx.style.fill = '#fff'; tx.setAttribute('y', 33);
  g.append(r, tx); svg.append(g);
  return (t) => { const a = t - t0; g.style.display = a >= 0 ? '' : 'none'; const s = a < .25 ? back(a / .25) : 1 + .03 * Math.sin(a * 6); g.setAttribute('transform', `translate(540 960) scale(${Math.max(.01, s).toFixed(3)})`); };
}
// ---------- props for the town
function nightWindow(parent, x, y, z, yaw = 0, { moon = true } = {}) {
  const g = group(parent, x, y, z); g.rotation.y = yaw * D;
  const map = once('nightview' + moon, () => paint(256, 320, (c) => { const s = c.createLinearGradient(0, 0, 0, 320); s.addColorStop(0, '#0b1430'); s.addColorStop(1, '#27386b'); c.fillStyle = s; c.fillRect(0, 0, 256, 320); const r = rng(4); c.fillStyle = '#fff'; for (let i = 0; i < 30; i++) c.fillRect(r() * 256, r() * 200, 2, 2); if (moon) { c.fillStyle = '#f4f1d6'; c.beginPath(); c.arc(180, 80, 30, 0, TAU); c.fill(); } c.fillStyle = '#111830'; for (let i = 0; i < 6; i++) c.fillRect(i * 46, 240 - (i % 2) * 30, 40, 100); }));
  const v = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 4.6), new THREE.MeshBasicMaterial({ map })); g.add(v);
  for (const [w, h, a, b] of [[4.3, .36, 0, 2.4], [4.6, .4, 0, -2.4], [.36, 4.9, -1.95, 0], [.36, 4.9, 1.95, 0], [.16, 4.6, 0, 0], [3.8, .16, 0, .3]]) add(g, block(w, h, .3, { r: .05 }), '#d8dcea', a, b, .08);
  return g;
}
function church(parent, x, z, s = 1) {
  const g = group(parent, x, 0, z); g.scale.setScalar(s); const stone = '#6f7389', dark = '#4b4e63';
  add(g, block(9, 12, 9, { r: .1 }), stone, 0, 6, 0); add(g, block(9.6, .6, 9.6, { r: .08 }), dark, 0, 12.3, 0);
  for (const a of [-1, 1]) for (const b of [-1, 1]) add(g, block(1.2, 6, 1.2, { r: .08 }), stone, a * 3.9, 15.6, b * 3.9);
  add(g, block(9.6, .8, 9.6, { r: .08 }), dark, 0, 19, 0);
  add(g, once('spire', () => shaded(new THREE.ConeGeometry(6.4, 8, 4), .25)), '#3a2c47', 0, 23.4, 0, 0, 45, 0);
  add(g, block(3, 5, .3, { r: .1 }), '#3b2416', 0, 2.5, 4.55);
  for (const [a, b] of [[-2.6, 8], [2.6, 8]]) add(g, block(1.4, 2.4, .2, { r: .2 }), glowing('#ffb54d', 1.3), a, b, 4.56);
  const piv = group(g, 0, 18.6, 0);
  add(piv, lathe('bell', [[0, -.1], [.45, -.12], [.85, -.7], [1.05, -1.8], [1.55, -2.55], [1.5, -2.8], [0, -2.7]], 44, .3), plastic('#d6a23a', { rough: .35 }));
  add(piv, ball(.32), '#5a4320', 0, -2.75, 0);
  const red = new THREE.PointLight(BLOOD, 0, 40, 1.5); red.position.set(0, 16, 6); g.add(red);
  return { g, bell: piv, red };
}
function streetLamp(parent, x, z, on = 1) {
  const g = group(parent, x, 0, z); add(g, tube(.16, 9), '#2b2f3d', 0, 4.5, 0); add(g, block(1.2, .4, 1.2, { r: .1 }), '#2b2f3d', 0, 9.1, 0);
  add(g, ball(.45), glowing('#ffd08a', 2.2 * on), 0, 8.6, 0); const l = new THREE.PointLight('#ffc070', 26 * on, 18, 1.6); l.position.set(0, 8.2, 0); g.add(l); return g;
}
function couch(parent, x, z, yaw = 0, color = '#6a4a8c') {
  const g = group(parent, x, 0, z); g.rotation.y = yaw * D;
  add(g, block(7, 1.6, 3, { r: .3 }), color, 0, .8, 0); add(g, block(7, 2.6, .9, { r: .35 }), color, 0, 2.2, -1.2);
  for (const s of [-1, 1]) add(g, block(.9, 2.3, 3, { r: .35 }), color, s * 3.5, 1.4, 0);
  for (const s of [-1, 1]) add(g, block(2.9, .6, 2.4, { r: .25 }), '#7d5ca0', s * 1.55, 1.85, .2);
  return g;
}
function tv(parent, x, z, yaw = 0) {
  const g = group(parent, x, 0, z); g.rotation.y = yaw * D;
  add(g, block(4, 2.2, 1.6, { r: .1 }), '#5a3d2a', 0, 1.1, 0); add(g, block(4.6, 2.8, .3, { r: .08 }), '#1b1c22', 0, 3.8, 0);
  const scr = new THREE.MeshBasicMaterial({ color: new THREE.Color('#7fc4ff').multiplyScalar(1.4) });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 2.3), scr); m.position.set(0, 3.8, .17); g.add(m);
  const l = new THREE.PointLight('#7fc4ff', 0, 16, 1.5); l.position.set(0, 3.8, 1.6); g.add(l);
  return { g, scr, l };
}
// ---------- a shot list. shots: [{ t0, set: 'name', cam: [[t, cx, cy, cz, lx, ly, lz], ...] }]; returns the active shot at t
function shotAt(shots, t) { let s = shots[0]; for (const q of shots) if (t >= q.t0) s = q; return s; }
function camFrom(keys, t) { if (keys.length === 1) return keys[0].slice(1); let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1], k = smooth(a[0], b[0], t); return a.slice(1).map((v, j) => lerp(v, b[j + 1], k)); }
// bell impacts: list of times -> swing angle, flash 0..1, shake
const bongSwing = (B, t) => B.reduce((s, b) => s + (t > b - .25 ? 24 * Math.exp(-(t - b + .25) * 1.2) * Math.sin((t - b + .25) * 5.2) : 0), 0);
const bongFlash = (B, t) => Math.max(0, ...B.map((b) => t > b ? Math.exp(-(t - b) * 2.4) : 0));
const bongShake = (B, t) => B.reduce((s, b) => s + Math.max(0, wobble(t - b, 34, 6)), 0);
// lighting presets per set
function setLook({ sky = '#141d38', sun = .7, hemi = .6, sunColor = '#cfe0ff', ground = '#2a3560', at = [0, 0, 0], shadow = [-14, 14, 16, -20] }) {
  scene.background.set(sky); stage.sun.intensity = sun; stage.sun.color.set(sunColor); stage.hemi.intensity = hemi; stage.hemi.groundColor.set(ground);
  stage.sun.position.set(at[0] + 8.4, 28, at[2] + 19.6); stage.sun.target.position.set(at[0], 0, at[2]); stage.sun.target.updateMatrixWorld();
  const c = stage.sun.shadow.camera; if (c.left !== shadow[0] || c.top !== shadow[2]) { Object.assign(c, { left: shadow[0], right: shadow[1], top: shadow[2], bottom: shadow[3] }); c.updateProjectionMatrix(); }
}

// ---------- 3-second "what is going on?" openers (person's rule, Dec 19 2026): a random, weird action unrelated to the story.
// Use as a pose: pose(k, { ...OPENERS.franticSquats(t), x, z, yaw }). Pair with openerShake() for the punch-in + shake. Sound: a hand clap on every squat bottom (person, Dec 19), one every 1/rate s.
const OPENERS = {
  franticSquats: (t, { rate = 3.6, s = 0 } = {}) => {
    const ph = t * rate * 2 * Math.PI + s, k = (1 - Math.cos(ph)) / 2;              // 0 = standing, 1 = deep squat
    const leg = [100 * k, 10 + 8 * k, 120 * k], arm = [15 + 75 * k, 12, 12 + 18 * k];
    return { legL: leg, legR: leg, armL: arm, armR: arm, lean: 16 * k, head: [-12 * k, 8 * Math.sin(ph * .5), 0], sq: 1 - .08 * k + .05 * (1 - k), face: k > .5 ? 'focus' : 'go' };
  },
};
// camera helper for openers: quick punch-in on each squat bottom plus small shake. Returns [dx, dy, dz, zoomMul].
function openerShake(t, rate = 3.6) { const k = (1 - Math.cos(t * rate * 2 * Math.PI)) / 2; return [.06 * Math.sin(t * 47), .06 * Math.sin(t * 53) - .12 * k, 0, 1 - .05 * k]; }
