// ##################################################################################################
// #  SCENE   "Reference look test" (Dec 20 2026). Built to match the 2M-like Grandpa story TikTok   #
// #  the person sent: golden-hour sunset, falling snow, footprints, beanie + scarf, a new shot      #
// #  every ~1.5 s, big body actions (walk, fall, pull, hug), comic impact lines on the big beat,    #
// #  tears on the close-up, a fade into gold sparkles, and small white captions with a black edge. #
// #  Reusable bits for later episodes: SUNSET look, skyDome(), snowfall(), footprints(), scarf(),   #
// #  tears(), sparkles(), impactLines(), refCaptions(). See docs/REFERENCE-LOOK.md.                #
// ##################################################################################################
const WORDS = SPEC.words, VO = SPEC.dur;
FACES.sad = { eyes: 'dot', brow: -24, lift: 20, mouth: 'wavy' };
FACES.soft = { eyes: 'happy', brow: -10, lift: 8, mouth: 'smile' };

// ---------- golden-hour sky: a gradient dome that follows the camera, plus a low sun disc
const SUNSET = { top: '#3b2f6b', mid: '#a0609a', low: '#f08a6a', horizon: '#ffb867', below: '#ffd9a8', sun: '#fff0c0', light: '#ffb070', hemi: .55, ground: '#7a6aa0', fog: '#f2a37e' };
function skyDome(L) {
  const map = paint(4, 512, (c) => { const g = c.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, L.top); g.addColorStop(.3, L.mid); g.addColorStop(.44, L.low); g.addColorStop(.5, L.horizon); g.addColorStop(.56, L.below); g.addColorStop(1, L.below); c.fillStyle = g; c.fillRect(0, 0, 4, 512); });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 24), new THREE.MeshBasicMaterial({ map, side: THREE.BackSide, fog: false, depthWrite: false }));
  dome.material.color.setScalar(1.25); dome.renderOrder = -2; scene.add(dome);
  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(9, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(L.sun).multiplyScalar(3), fog: false, depthWrite: false }));
  sunDisc.renderOrder = -1; scene.add(sunDisc);
  return (sunDir) => { dome.position.copy(camera.position); sunDisc.position.copy(camera.position).addScaledVector(sunDir, 185); sunDisc.lookAt(camera.position); };
}
// ---------- falling snow: points in a box around `c`, everything a function of t
function snowfall(n = 1600, c = [0, 0, 0], size = [70, 26, 70], speed = 1.5) {
  const r = rng(21), base = [], pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) base.push([r() * size[0] - size[0] / 2, r() * size[1], r() * size[2] - size[2] / 2, r() * TAU, .6 + r() * .8]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: .14, transparent: true, opacity: .95, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => { for (let i = 0; i < n; i++) { const [x, y, z, ph, s] = base[i];
    pos[i * 3] = c[0] + x + .6 * Math.sin(t * .9 + ph); pos[i * 3 + 1] = c[1] + ((y - t * speed * s) % size[1] + size[1]) % size[1]; pos[i * 3 + 2] = c[2] + z + .4 * Math.cos(t * .7 + ph); }
    geo.attributes.position.needsUpdate = true; };
}
// ---------- footprints in the snow behind a walker: path(t) -> [x, z]; prints appear once the walker has passed
function footprints(parent, from, to, x, step = .95, color = '#b9c3dc') {
  const list = []; const dir = Math.sign(to - from);
  for (let z = from, i = 0; dir * (to - z) > 0; z += dir * step, i++) { const m = add(parent, ball(.28, { shade: 0 }), color, x + (i % 2 ? .32 : -.32), .02, z); m.scale.set(1, .08, 1.5); m.castShadow = false; list.push([m, z]); }
  return (wz) => list.forEach(([m, z]) => { m.visible = dir * (wz - z) >= 0; });
}
function scarf(K, color, tail = true) {
  add(K.trunk, once('scarf', () => { const g = new THREE.TorusGeometry(.66, .22, 12, 36); g.rotateX(Math.PI / 2); g.scale(1, .85, .8); return shaded(g, .2); }), plastic(color, { rough: .9 }), 0, 1.98, .02);
  if (tail) add(K.trunk, block(.42, 1.0, .16, { r: .07 }), plastic(color, { rough: .9 }), .45, 1.45, .56, 0, 0, 6);
}
function tears(K) { const a = [-1, 1].map((x) => { const m = add(K.head, ball(.07), plastic('#8fd0ff', { rough: .05 }), x * .27, 0, HEAD.r + .03); m.scale.set(.8, 1.4, .5); return m; });
  return (k, on) => a.forEach((m, i) => { m.visible = on; m.position.y = .02 - .42 * ((k + i * .45) % 1); }); }
function sparkles(n, color = '#ffd27a') {
  const r = rng(5), base = [], pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) base.push([r() * 2 - 1, r() * 5.5, r() * 2 - 1, .5 + r(), r() * TAU]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: new THREE.Color(color).multiplyScalar(2.4), size: .16, transparent: true, depthWrite: false }); const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  return (a, at) => { pts.visible = a > 0; mat.opacity = clamp(1.4 - a * .5); for (let i = 0; i < n; i++) { const [x, y, z, s, ph] = base[i], k = clamp(a * 1.2 - y / 8);
    pos[i * 3] = at[0] + x * (1 + k) + .3 * Math.sin(a * 3 + ph); pos[i * 3 + 1] = at[1] + y + k * 4 * s; pos[i * 3 + 2] = at[2] + z * (1 + k); } geo.attributes.position.needsUpdate = true; };
}
// ---------- comic impact lines burst (svg), like the reference's "fell through the ice" beat
function impactLines(t0, cx = 540, cy = 920, n = 20) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.append(g); const r = rng(9);
  const L = Array.from({ length: n }, (_, i) => { const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); l.style.stroke = '#ffffff'; l.style.strokeLinecap = 'round'; g.append(l); return [l, (i + r() * .5) / n * TAU, .7 + r() * .6]; });
  return (t) => { const a = t - t0, on = a >= 0 && a < .5; g.style.display = on ? '' : 'none'; if (!on) return;
    for (const [l, ang, s] of L) { const r0 = (240 + 900 * a) * s, r1 = r0 + 260 * s; l.setAttribute('x1', cx + Math.cos(ang) * r0); l.setAttribute('y1', cy + Math.sin(ang) * r0); l.setAttribute('x2', cx + Math.cos(ang) * r1); l.setAttribute('y2', cy + Math.sin(ang) * r1); l.style.strokeWidth = (14 * (1 - a / .5)).toFixed(1) + 'px'; } };
}
// ---------- reference-style captions: one word at a time, white with a thin black edge, mid-screen, small pop
function refCaptions(words, { y = 1090, size = 84 } = {}) {
  return words.map(([w, t0, t1]) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'text'); el.textContent = w.replace(/[,.!?]+$/, '');
    el.style.fontSize = size + 'px'; el.style.fill = '#ffffff'; el.style.stroke = '#111'; el.style.strokeWidth = size * .12 + 'px'; el.style.paintOrder = 'stroke'; el.style.letterSpacing = '0'; svg.append(el);
    return (t) => { const a = t - t0, on = a >= 0 && t < t1; el.style.display = on ? '' : 'none'; const sc = a < .06 ? lerp(1.15, 1, a / .06) : 1; el.setAttribute('transform', `translate(540 ${y}) scale(${sc.toFixed(3)}) translate(0 ${(size * .35).toFixed(1)})`); };
  });
}
const walk = (ph, a = 1) => { const s = Math.sin(ph), c = Math.cos(ph); return { legL: [26 * s * a, 2, 8 + 26 * Math.max(0, c) * a], legR: [-26 * s * a, 2, 8 + 26 * Math.max(0, -c) * a], armL: [-22 * s * a, 8, 14], armR: [22 * s * a, 8, 14], lean: 3, head: [0, 3 * Math.sin(ph * .5), 0], bob: Math.abs(c) }; };

// ---------------- SET: snowy field, frozen pond toward the sunset (-z), dead trees, far hills
const P = group(scene);
add(P, block(420, 1, 420, { shade: 0, r: .05 }), plastic('#eef2fa', { rough: .95 }), 0, -.5, 0).castShadow = false;
const ice = add(P, tube(15, .12, { seg: 64, shade: 0 }), plastic('#a9c2da', { rough: .12 }), 0, .02, -14); ice.castShadow = false;
for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, rr = 15.4 + (i % 3) * .5; const m = add(P, ball(1.1, { shade: .1 }), '#f6f8fc', Math.cos(a) * rr, -.3, -14 + Math.sin(a) * rr); m.scale.set(1.6, .55, 1.2); }   // snow bank around the pond
function deadTree(x, z, s = 1) { const g = group(P, x, 0, z); g.scale.setScalar(s); add(g, tube(.22, 8, { top: .1 }), '#3a2a2a', 0, 4, 0);
  for (const [y, a, l] of [[3, 40, 2.4], [4.6, -50, 2], [5.8, 30, 1.6], [6.6, -35, 1.2]]) add(g, tube(.07, l, { top: .03 }), '#3a2a2a', Math.sin(a * D) * l / 2, y + .4, 0, 0, 0, -a); return g; }
[[-18, -26, 1.3], [-24, -12, 1], [19, -30, 1.4], [26, -16, 1.1], [-30, -40, 1.6], [12, -44, 1.2], [-8, -48, 1.5], [32, -50, 1.7], [-14, 10, 1.1], [16, 6, 1]].forEach(([x, z, s]) => deadTree(x, z, s));
for (const [x, z, s] of [[-60, -120, 30], [10, -140, 40], [80, -110, 28], [-110, -90, 26]]) { const h = add(P, ball(1, { shade: .25 }), '#e9e4f2', x, -s * .55, z); h.scale.set(s * 1.8, s, s); h.castShadow = false; }
const sign = group(P, 7, 0, 2); add(sign, tube(.12, 2.4), '#6b4a30', 0, 1.2, 0); add(sign, block(2.6, 1, .16, { r: .05 }), '#8a5a35', 0, 2.5, 0);
add(sign, new THREE.PlaneGeometry(2.4, .8), new THREE.MeshStandardMaterial({ map: paint(300, 100, (c) => { c.fillStyle = '#8a5a35'; c.fillRect(0, 0, 300, 100); c.fillStyle = '#fff4dc'; c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.fillText('PINE POND', 150, 66); }) }), 0, 2.5, .09);
const hole = add(P, new THREE.CircleGeometry(1.7, 40), new THREE.MeshBasicMaterial({ color: '#0b1622' }), 0, .1, -9, -90); hole.castShadow = false;
const cracks = group(P, 0, .1, -9); { const r = rng(3); for (let i = 0; i < 14; i++) { const a = r() * TAU, l = 1.5 + r() * 2.6; const m = add(cracks, block(.06, .02, l, { r: .01, shade: 0 }), glowing('#ffffff', 1.1), Math.cos(a) * (1.4 + l / 2), 0, Math.sin(a) * (1.4 + l / 2), 0, -a / D + 90, 0); m.castShadow = false; } }
const splash = Array.from({ length: 36 }, (_, i) => { const m = add(P, ball(.12 + (i % 3) * .05, { shade: 0 }), '#ffffff', 0, 0, -9); m.castShadow = false; const r = rng(40 + i); return [m, r() * TAU, 2 + r() * 3, 4 + r() * 4]; });

// ---------------- people
const ME = { shirt: '#ff6a2a', hoodie: true, string: '#ffffff', pants: '#2e3f66', hat: ['beanie', '#e8304a', '#ffffff'], shoes: '#3a2a20', sole: '#e8e0d0', face: { brow: '#3a2414' } };
const GRAN = { shirt: '#b8324a', pants: '#3a3f5c', hair: ['bob', '#eceaf2'], glasses: '#3a2a20', shoes: '#5a3a28', face: { brow: '#c8c8d0', blush: true } };
const me = makeKid(ME), gran = makeKid(GRAN); P.add(me.root, gran.root); gran.root.scale.setScalar(1.15);
scarf(me, '#ffffff'); scarf(gran, '#6a4a9a');
const myTears = tears(me);
gran.root.traverse((o) => { if (o.isMesh) { o.userData.tr0 = o.material.transparent; o.material = o.material.clone(); } });
const granGlow = sparkles(260);
const sky = skyDome(SUNSET), snow = snowfall(), hit = impactLines(5.6);
const caps = refCaptions(WORDS);
const WALK0 = 16, WALK1 = 3.2, wz = (t) => lerp(WALK0, WALK1, clamp(t / 4.6));
const prMe = footprints(P, WALK0, WALK1, 0), prGran = footprints(P, WALK0, WALK1, -2.4);
const CRACK = 5.6;

// ---------------- shots   cam: [t, cx, cy, cz, lx, ly, lz] (real lens position)
const SHOTS = [
  { t0: 0, cam: [[0, 2.6, 6.2, 32, -1, 3, 6], [1.6, 2.6, 5.8, 30.4, -1, 3, 5]] },                            // wide from behind: walking toward the sunset, footprints
  { t0: 1.6, track: true, cam: [[1.6, 6.4, 1.5, -8.6, -1.2, 3.2, 0], [3.2, 6.0, 1.5, -7.8, -1.2, 3.4, 0]] },          // low tracking shot from the front side (z offset from the walkers)
  { t0: 3.2, track: true, cam: [[3.2, 1.4, 5.8, -8.4, -1.2, 4.2, 0], [4.6, 1.2, 5.6, -7.6, -1.2, 4.3, 0]] },   // front: Grandma smiles down, holding my hand
  { t0: 4.6, cam: [[4.6, 6.2, 4.8, -1, 0, 2.2, -9], [CRACK, 5.6, 4.4, -2, 0, 2, -9], [6.0, 6, 5.4, -1.6, 0, 1.2, -9]] },   // alone on the ice: CRACK
  { t0: 6.0, cam: [[6.0, 6.8, 4.4, -14.4, 0, 2, -6.6], [7.4, 6.2, 4.2, -13.4, 0, 2.6, -6.6]] },                // she pulls me out
  { t0: 7.4, cam: [[7.4, 4.2, 5, 13, 0, 3.8, 1.4], [9.0, 3.6, 5, 11.6, 0, 3.9, 1.4]] },                         // hug on the shore, backlit by the sun
  { t0: 9.0, cam: [[9.0, .5, 4.9, 7.2, 0, 4.6, 2], [10.6, .4, 4.8, 6.0, 0, 4.6, 2]] },                           // close-up: me crying, push in
  { t0: 10.6, cam: [[10.6, 1.2, 4.2, 14, -1.2, 3.6, 1], [12.4, 1.2, 4.4, 15.6, -1.2, 4, 0]] },                  // back view: she turns into gold sparkles
];
const sunDir = new THREE.Vector3(0, .07, -1).normalize();

function update(t, shot) {
  const z = wz(t);
  prMe(t < 4.6 ? z : WALK1); prGran(t < 4.6 ? z : WALK1);
  // ----- walking together, hand in hand (0 - 4.6)
  if (t < 4.6) {
    const w = walk(t * 7.2);
    pose(me, { ...w, x: 0, z, yaw: 180, face: t > 3.2 ? 'soft' : 'smile', armL: [26, -8, 10] , y: .06 * w.bob });
    pose(gran, { ...walk(t * 6.4 + 1), x: -2.4, z, yaw: 180, face: 'soft', head: t > 3.2 ? [16, -24, 0] : [0, 0, 0], armR: [24, -14, 12] });
  } else if (t < 6.0) {   // I run onto the ice, it cracks, I drop in
    const k = smooth(4.6, 5.4, t), y = t < CRACK ? 0 : -2.6 * smooth(CRACK, CRACK + .3, t);
    pose(me, { ...(t < CRACK ? walk(t * 9, 1.3) : POSES.flail(t)), x: 0, y, z: lerp(-6.4, -9, k), yaw: 180 + (t > CRACK ? 140 : 0), face: t < CRACK ? 'happy' : 'scared', air: t > CRACK });
    pose(gran, { ...POSES.stand(t), x: -1.6, z: WALK1, yaw: 180, face: t < CRACK ? 'smile' : 'shock' });
  } else if (t < 7.4) {   // she pulls me out by the arms
    const k = smooth(6.3, 7.2, t);
    pose(gran, { ...POSES.crouch(), x: 0, z: -4.9, yaw: 180, face: 'go', armL: [lerp(70, 40, k), 10, 20], armR: [lerp(70, 40, k), 10, 20], lean: lerp(34, 14, k) });
    pose(me, { ...POSES.panic(t), x: 0, y: lerp(-2.6, 0, k), z: lerp(-9, -7.6, k), yaw: 0, face: k < .6 ? 'scared' : 'worry', armL: [150, 10, 10], armR: [150, 10, 10], air: true });
  } else if (t < 9.0) {   // hug on the shore
    const k = smooth(7.4, 7.8, t);
    pose(me, { ...POSES.stand(t), x: 0, z: 2.2, yaw: 180, face: 'sad', armL: [lerp(10, 84, k), -36, 40], armR: [lerp(10, 84, k), -36, 40], lean: 8 });
    pose(gran, { ...POSES.stand(t), x: 0, z: .6, yaw: 0, face: 'soft', armL: [lerp(10, 80, k), -40, 56], armR: [lerp(10, 80, k), -40, 56], lean: 14, head: [24, 0, 6] });
  } else {   // close-up crying, then side by side facing the pond while she fades
    pose(me, { ...POSES.stand(t), x: 0, z: 2, yaw: t < 10.6 ? 0 : 180, face: 'sad', head: t < 10.6 ? [6, 0, -4] : [0, -16, 0] });
    pose(gran, { ...POSES.stand(t), x: -2.4, z: 2, yaw: t < 10.6 ? 0 : 160, face: 'soft' });
  }
  myTears(t * 1.4, t >= 9.0 && t < 10.6);
  gran.root.visible = !(t >= 9.0 && t < 10.6);
  const fade = smooth(10.9, 12.0, t); gran.root.traverse((o) => { if (o.isMesh) { const tr = fade > 0 || o.userData.tr0; if (o.material.transparent !== tr) { o.material.transparent = tr; o.material.needsUpdate = true; } o.material.opacity = 1 - fade; } });
  granGlow(t - 10.9, [-2.4, 0, 2]);
  hole.visible = cracks.visible = t >= CRACK && t < 7.4;
  splash.forEach(([m, a, s, up]) => { const q = t - CRACK; m.visible = q > 0 && q < 1.1; if (!m.visible) return; m.position.set(Math.cos(a) * s * q, .3 + up * q - 9 * q * q, -9 + Math.sin(a) * s * q); });
  snow(t);
}

function renderAt(t) {
  const shot = shotAt(SHOTS, t);
  setLook({ sky: SUNSET.horizon, sun: 1.6, hemi: SUNSET.hemi, sunColor: SUNSET.light, ground: SUNSET.ground, at: [0, 0, 0], shadow: [-24, 24, 24, -30] });
  stage.sun.position.set(0, 9, -60); stage.sun.target.position.set(0, 0, 4); stage.sun.target.updateMatrixWorld();   // low sun behind the pond: long shadows toward the camera
  scene.fog = new THREE.Fog(SUNSET.fog, 60, 190);
  update(t, shot);
  const c = camFrom(shot.cam, t);
  if (shot.track) { const z = wz(t); c[2] += z; c[5] += z; }
  { const k = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D); for (let j = 0; j < 3; j++) c[j] = c[j + 3] + (c[j] - c[j + 3]) / k; }
  let sh = [0, 0];
  if (t > CRACK && t < CRACK + .6) { const a = 1 - (t - CRACK) / .6; sh = [.25 * a * Math.sin(t * 61), .25 * a * Math.sin(t * 47)]; }
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[2]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.zoom = 1; camera.updateProjectionMatrix();
  camera.rotateZ(-.6 * Math.sin(t * 1.1) * D); camera.updateMatrixWorld();
  sky(sunDir);
  stage.render();
  caps.forEach((f) => f(t)); hit(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
