// ##################################################################################################
// #  DECOR KIT (Dec 21 2026). Person: "We're missing decoration... too many of the videos are just  #
// #  so bland. They all look the same... go back to our snowman video and the Christmas lights."    #
// #  What made Snowman look rich: EVERY house has two rows of string lights + a door ornament +     #
// #  glowing windows, lamps wear garlands/banners, big lit trees, props on every lawn, and one      #
// #  strong theme colour set. buildTown() does that for any theme, with a seed so no two towns      #
// #  match. Loaded by tools/prep.py after horror_common.js; scenes call buildTown(theme, seed).     #
// #  Street layout (same as ice1 / number25 so old camera spots still work): road along z at x=0,  #
// #  sidewalks x +-6 (kids stand at x +-6.6), fences x +-9.6, houses at x +-15 facing the road,    #
// #  lamps at x +-8.4. Keep x between -8 and 8 free for characters; props go at |x| >= 7.8.        #
// ##################################################################################################
const THEMES = {
  summer:    { ground: '#7cc95a', walk: '#d8dce4', dash: '#ffd23f', bulbs: ['#ff3b3b', '#3bff6a', '#ffd23f', '#3bb0ff', '#ff6bd6'], flags: ['#ff4f8b', '#ffd23f', '#3bb0ff', '#3fb65a', '#8d55ff'], houses: ['#f2d27a', '#a0c8e8', '#e8a0a0', '#b4e0a0', '#c8b4e8', '#f4f4f4', '#ffd9a8', '#9fd8d2'], roofs: ['#8c3b3b', '#3a4a7a', '#5a2a2a', '#2f5a3a', '#4a3a6a', '#7a4a2a', '#2a4a5a'], sky: '#8fd0ff', fog: '#cfe8ff', props: ['balloons', 'umbrella', 'lemonade', 'flowers', 'bike', 'pool'] },
  halloween: { ground: '#5f8a3a', walk: '#c9ccd4', dash: '#ff8a1f', bulbs: ['#ff8a1f', '#8d55ff', '#7dff5a', '#ff8a1f', '#ffd23f'], flags: ['#ff8a1f', '#2b2b35', '#8d55ff', '#ff8a1f', '#7dff5a'], houses: ['#6a5a7a', '#8a7a6a', '#4a5a6a', '#7a6a5a', '#5a4a6a', '#a09080', '#6a7a6a', '#8a6a6a'], roofs: ['#2b2b35', '#3a2a3a', '#2a2a2a', '#4a2a1a'], sky: '#ffb070', fog: '#d8a080', props: ['pumpkins', 'ghost', 'grave', 'web', 'scarecrow', 'flowers'] },
  winter:    { ground: '#eef3fb', walk: '#cfd4de', dash: '#ffffff', bulbs: ['#ff3b3b', '#3bff6a', '#ffd23f', '#3bb0ff', '#ff6bd6'], flags: ['#e0262b', '#ffffff', '#1f7a3a', '#ffd23f', '#e0262b'], houses: ['#f2d27a', '#a0c8e8', '#e8a0a0', '#b4e0a0', '#c8b4e8', '#f4f4f4', '#ffd9a8', '#9fd8d2'], roofs: ['#8c3b3b', '#3a4a7a', '#5a2a2a', '#2f5a3a'], sky: '#b8d8ff', fog: '#e8f0ff', snow: true, props: ['presents', 'snowman', 'xtree', 'sled', 'presents', 'candy'] },
  spring:    { ground: '#8ed46a', walk: '#e4e0d8', dash: '#ffffff', bulbs: ['#ffb3d9', '#fff28a', '#b3e5ff', '#c9b3ff', '#ffffff'], flags: ['#ffb3d9', '#fff28a', '#b3e5ff', '#c9ffb3', '#ffd9b3'], houses: ['#ffe0ec', '#e0f4ff', '#fff4d0', '#e4ffe0', '#efe0ff', '#ffffff', '#ffe8d0', '#d8f4f0'], roofs: ['#d06a8a', '#5a8ac0', '#c08a3a', '#4a9a6a', '#8a6ac0'], sky: '#a8dcff', fog: '#e0f2ff', props: ['flowers', 'eggs', 'bike', 'flowers', 'balloons', 'umbrella'] },
  party:     { ground: '#6ac25a', walk: '#dcd8e8', dash: '#ff4f8b', bulbs: ['#ff3b3b', '#ffd23f', '#3bb0ff', '#ff6bd6', '#3bff6a'], flags: ['#ff4f8b', '#ffd23f', '#3bb0ff', '#3fb65a', '#8d55ff'], houses: ['#ff9ec4', '#9ed8ff', '#ffe27a', '#b9f28c', '#d4a8ff', '#ffb37a', '#8cf2e0', '#ffffff'], roofs: ['#c8102e', '#2f3fa0', '#7a2a8a', '#1f7a3a', '#c86a1f'], sky: '#8fd0ff', fog: '#dceeff', props: ['balloons', 'balloons', 'gifts', 'lemonade', 'umbrella', 'bouncy'] },
};

function D_bulbs(parent, pts, n, cols, k = 1.6, r = .11) { for (let i = 0; i < n; i++) { const u = i / (n - 1) * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(u)), f = u - j, p = pts[j].map((v, q) => lerp(v, pts[j + 1][q], f));
  add(parent, ball(r, { shade: 0 }), glowing(cols[i % cols.length], k), p[0], p[1] - .12 * Math.sin(f * Math.PI), p[2]).castShadow = false; } }

// small props (all built around their own origin; y = 0 is the ground)
const DPROP = {
  balloons: (g, r, T) => { for (let i = 0; i < 5; i++) { const x = (r() - .5) * 1.4, z = (r() - .5) * 1.4, h = 3.4 + r() * 1.6; add(g, tube(.02, h), '#ffffff', x * .3, h / 2, z * .3); add(g, ball(.42), plastic(T.flags[i % 5], { rough: .25 }), x, h + .3, z); } },
  umbrella: (g, r, T) => { add(g, tube(.07, 3.6), '#ffffff', 0, 1.8, 0); const c = T.flags[Math.floor(r() * 5)]; for (let i = 0; i < 8; i++) add(g, once('umb', () => shaded(new THREE.ConeGeometry(1.8, .9, 8, 1, true, 0, TAU / 8), .1)), i % 2 ? '#ffffff' : c, 0, 3.8, 0, 0, i * 45, 0); add(g, block(1.6, .1, 1.6, { r: .3 }), '#8a5a35', 0, 1.4, 0); add(g, tube(.08, 1.4), '#8a5a35', 0, .7, 0); },
  lemonade: (g, r, T) => { add(g, block(2.6, 1.4, 1.2, { r: .1 }), '#ffe27a', 0, .7, 0); add(g, block(2.8, .12, 1.4, { r: .05 }), '#ffffff', 0, 1.46, 0); for (const s of [-1.2, 1.2]) add(g, tube(.06, 2.2), '#8a5a35', s, 2.5, -.4);
    for (let i = 0; i < 6; i++) add(g, block(.48, .08, 1.2, { r: .02 }), i % 2 ? '#ffffff' : '#ff4f8b', -1.2 + i * .48, 3.5, -.1, 18); add(g, tube(.25, .6), glowing('#ffd23f', .3), -.6, 1.8, 0); add(g, tube(.1, .3), '#ffffff', .4, 1.66, .2); },
  flowers: (g, r, T) => { add(g, block(2.4, .4, .9, { r: .15 }), '#8a5a35', 0, .2, 0); for (let i = 0; i < 9; i++) add(g, ball(.2), T.flags[i % 5], -1 + i * .25, .5 + r() * .15, (r() - .5) * .5); },
  bike: (g, r, T) => { const c = T.flags[Math.floor(r() * 5)]; for (const z of [-.9, .9]) add(g, once('btire', () => shaded(new THREE.TorusGeometry(.55, .08, 8, 24), 0)), '#222228', 0, .6, z, 0, 90, 0); add(g, block(.1, .1, 1.8, { r: .03 }), c, 0, 1.0, 0); add(g, block(.1, .8, .1, { r: .03 }), c, 0, .9, -.4, 0, 0, 0); add(g, block(.5, .1, .1, { r: .03 }), '#222228', 0, 1.4, .8); add(g, block(.25, .1, .5, { r: .05 }), '#222228', 0, 1.35, -.5); },
  pool: (g, r, T) => { add(g, tube(1.8, .7, { seg: 28 }), '#3bb0ff', 0, .35, 0); add(g, tube(1.6, .72, { seg: 28 }), glowing('#7ad7f0', .25), 0, .37, 0); add(g, once('ring', () => shaded(new THREE.TorusGeometry(.5, .16, 10, 24), .1)), '#ff4f8b', .4, .78, .2, 90, 0, 0); },
  pumpkins: (g, r) => { for (let i = 0; i < 3; i++) { const s = .5 + r() * .35, x = (i - 1) * 1.1; add(g, ball(s), plastic('#ff8a1f', { rough: .5 }), x, s * .85, 0, 0, 0, 0).scale.set(1.2, .85, 1.2); add(g, tube(.06, .3), '#3a5a1a', x, s * 1.6, 0);
    add(g, new THREE.PlaneGeometry(s * 1.2, s * .8), new THREE.MeshBasicMaterial({ transparent: true, map: paint(64, 48, (c) => { c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(12, 14); c.lineTo(24, 14); c.lineTo(18, 4); c.fill(); c.beginPath(); c.moveTo(40, 14); c.lineTo(52, 14); c.lineTo(46, 4); c.fill(); c.fillRect(14, 28, 36, 8); }) }), x, s * .85, s * 1.05).castShadow = false; } },
  ghost: (g, r) => { add(g, tube(.04, 3.6), '#2b2f3d', 0, 1.8, 0); const h = group(g, 0, 3.2, 0); add(h, ball(.55), plastic('#ffffff', { rough: .9 }), 0, .2, 0); add(h, once('gcone', () => shaded(new THREE.ConeGeometry(.6, 1.2, 12, 1, true), .1)), plastic('#ffffff', { rough: .9 }), 0, -.5, 0); for (const s of [-.18, .18]) add(h, ball(.08), '#111', s, .28, .48); },
  grave: (g, r) => { add(g, block(1.0, 1.4, .3, { r: .4 }), '#8a8f9a', 0, .7, 0); add(g, block(.6, .1, .05, { r: .02 }), '#4a4f5a', 0, 1.0, .16); },
  web: (g, r) => { add(g, new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, map: paint(128, 128, (c) => { c.strokeStyle = '#ffffff'; c.lineWidth = 2; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 180, Math.sin(a) * 180); c.stroke(); } for (let q = 20; q < 128; q += 22) { c.beginPath(); c.arc(0, 0, q, 0, Math.PI / 2); c.stroke(); } }) }), 0, 2, 0).castShadow = false; },
  scarecrow: (g, r) => { add(g, tube(.08, 3.6), '#7a4a2a', 0, 1.8, 0); add(g, block(2.6, .12, .12, { r: .03 }), '#7a4a2a', 0, 2.8, 0); add(g, block(1.2, 1.2, .5, { r: .1 }), '#b5501f', 0, 2.6, 0); add(g, ball(.45), '#e8c36a', 0, 3.6, 0); add(g, tube(.7, .1), '#5a3a22', 0, 3.95, 0); add(g, tube(.35, .5, { top: .2 }), '#5a3a22', 0, 4.2, 0); },
  presents: (g, r, T) => { for (let i = 0; i < 3; i++) { const c = T.flags[i % 5], b = T.flags[(i + 2) % 5], s = .6 + r() * .4, x = (i - 1) * 1.0; add(g, block(s, s * .9, s, { r: .05 }), c, x, s * .45, (r() - .5) * .4); add(g, block(s + .04, s * .92, .14, { r: .02 }), b, x, s * .46, 0); add(g, ball(.14), b, x, s * .95, 0); } },
  snowman: (g, r, T) => { add(g, ball(1.0), plastic('#fbfdff', { rough: .9 }), 0, 1.0, 0); add(g, ball(.72), plastic('#fbfdff', { rough: .9 }), 0, 2.45, 0); add(g, ball(.5), plastic('#fbfdff', { rough: .9 }), 0, 3.5, 0); add(g, once('nose', () => shaded(new THREE.ConeGeometry(.09, .5, 8).rotateX(Math.PI / 2), 0)), '#ff8a1f', 0, 3.5, .65); add(g, tube(.4, .5), '#1e1e24', 0, 4.1, 0); add(g, once('sscarf', () => shaded(new THREE.TorusGeometry(.5, .14, 8, 20).rotateX(Math.PI / 2), .1)), T.flags[Math.floor(r() * 5)], 0, 3.05, 0); },
  xtree: (g, r, T) => { add(g, tube(.3, 1.2), '#6b4228', 0, .6, 0); for (const [y, rr, h] of [[1.8, 1.6, 1.8], [2.9, 1.2, 1.6], [3.9, .8, 1.3]]) add(g, once('xc' + rr, () => shaded(new THREE.ConeGeometry(rr, h, 14), .2)), '#1f7a3a', 0, y, 0); for (let i = 0; i < 14; i++) { const y = 1.2 + r() * 3.2, rad = 1.6 * (1 - (y - 1) / 4) + .1, a = r() * TAU; add(g, ball(.1, { shade: 0 }), glowing(T.bulbs[i % 5], 1.8), Math.cos(a) * rad, y, Math.sin(a) * rad).castShadow = false; } add(g, ball(.24, { shade: 0 }), glowing('#ffe27a', 2.4), 0, 4.7, 0); },
  sled: (g, r) => { add(g, block(.9, .2, 2.2, { r: .1 }), '#e0262b', 0, .4, 0); for (const s of [-.4, .4]) add(g, block(.08, .08, 2.4, { r: .03 }), '#cfd4de', s, .15, 0); },
  candy: (g, r) => { for (const s of [-.5, .5]) { add(g, tube(.1, 2.4), '#ffffff', s, 1.2, 0); for (let i = 0; i < 6; i++) add(g, tube(.105, .14), '#e0262b', s, .3 + i * .36, 0, 0, 0, 0); add(g, once('cane', () => shaded(new THREE.TorusGeometry(.25, .1, 8, 16, Math.PI), 0)), '#e0262b', s + .25, 2.4, 0); } },
  eggs: (g, r, T) => { for (let i = 0; i < 5; i++) add(g, ball(.22), T.flags[i % 5], (i - 2) * .5, .22, (r() - .5) * .6).scale.set(1, 1.3, 1); },
  gifts: (g, r, T) => DPROP.presents(g, r, T),
  bouncy: (g, r, T) => { add(g, block(3, .8, 3, { r: .3 }), plastic(T.flags[0], { rough: .4 }), 0, .4, 0); for (const [x, z] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) add(g, tube(.3, 2.4), plastic(T.flags[1], { rough: .4 }), x, 1.6, z); add(g, block(3, .5, 3, { r: .25 }), plastic(T.flags[2], { rough: .4 }), 0, 3, 0); },
};
function D_car(parent, x, z, yaw, color) {
  const g = group(parent, x, 0, z); g.rotation.y = yaw * D; const body = plastic(color, { rough: .35 });
  add(g, block(2.6, 1.0, 5.2, { r: .3 }), body, 0, 1.0, 0); add(g, block(2.3, .9, 2.8, { r: .3 }), body, 0, 1.9, -.2);
  add(g, block(2.32, .62, 2.5, { r: .2 }), plastic('#2b3a55', { rough: .15 }), 0, 1.95, -.2);
  for (const [sx, sz] of [[-1.25, 1.7], [1.25, 1.7], [-1.25, -1.7], [1.25, -1.7]]) { add(g, tube(.5, .4, { seg: 18 }), '#222228', sx, .5, sz, 0, 0, 90); add(g, tube(.24, .42, { seg: 12 }), '#cfd4de', sx, .5, sz, 0, 0, 90); }
  for (const s of [-.8, .8]) { add(g, ball(.16, { shade: 0 }), glowing('#fff4c8', 1.2), s, 1.1, 2.6).castShadow = false; add(g, ball(.14, { shade: 0 }), glowing('#ff3030', 1.0), s, 1.1, -2.6).castShadow = false; }
  return g;
}
function D_bench(parent, x, z, yaw) { const g = group(parent, x, 0, z); g.rotation.y = yaw * D; add(g, block(2.6, .16, .7, { r: .05 }), '#8a5a35', 0, 1.0, 0); add(g, block(2.6, .7, .14, { r: .05 }), '#8a5a35', 0, 1.5, -.32); for (const s of [-1.1, 1.1]) add(g, block(.14, 1.0, .6, { r: .03 }), '#2b2f3d', s, .5, 0); return g; }
function D_hydrant(parent, x, z) { const g = group(parent, x, 0, z); add(g, tube(.28, 1.0), '#e0262b', 0, .5, 0); add(g, ball(.3), '#e0262b', 0, 1.05, 0); add(g, tube(.12, .7), '#e0262b', 0, .7, 0, 0, 0, 90); return g; }
function D_can(parent, x, z, c) { const g = group(parent, x, 0, z); add(g, tube(.42, 1.3, { top: .46 }), c, 0, .65, 0); add(g, tube(.5, .12), '#2b2f3d', 0, 1.35, 0); return g; }
function D_tree(parent, x, z, s, T, lit) {
  const g = group(parent, x, 0, z); g.scale.setScalar(s); add(g, tube(.4, 3.4, { top: .3 }), '#7a4a2a', 0, 1.7, 0);
  const leaf = T.snow ? plastic('#eef6ff', { rough: .9 }) : plastic(T.ground === '#5f8a3a' ? '#b5501f' : '#3fb65a', { rough: .8 });
  for (const [dx, dy, dz, r] of [[0, 4.6, 0, 2.0], [1.0, 3.9, .4, 1.5], [-1.0, 4.0, -.3, 1.5], [.2, 5.6, -.2, 1.3]]) add(g, ball(r), leaf, dx, dy, dz);
  if (lit) { const rr = rng(Math.floor(x * 7 + z)); for (let i = 0; i < 18; i++) { const a = rr() * TAU, y = 3 + rr() * 3, rad = 1.9 - Math.abs(y - 4.6) * .4; add(g, ball(.09, { shade: 0 }), glowing(T.bulbs[i % T.bulbs.length], 1.6), Math.cos(a) * rad, y, Math.sin(a) * rad).castShadow = false; } }
  return g;
}

// buildTown(theme, seed, opts) -> { ST, houses, lamps, winMeshes, sky, T, setNight(on), clearZones }
// opts.keep: list of [x, z, r] circles kept free of props (where characters act). opts.houses: override list.
function buildTown(theme = 'summer', seed = 1, opts = {}) {
  const T = THEMES[theme] || THEMES.summer, r = rng(seed * 13 + 5), pick = (a) => a[Math.floor(r() * a.length)];
  const keep = opts.keep || [], free = (x, z, rad = 2.6) => keep.every(([kx, kz, kr]) => Math.hypot(x - kx, z - kz) > kr + rad);
  const ST = group(scene, 0, 0, 0), winMeshes = [], lamps = [];
  add(ST, block(240, 1, 200, { r: .02, shade: 0 }), plastic(T.ground, { rough: .95 }), 0, -.5, 0).castShadow = false;
  add(ST, block(9, 1, 200, { r: .02, shade: 0 }), '#5a5d68', 0, -.44, 0).castShadow = false;
  for (const sd of [-1, 1]) add(ST, block(3, 1, 200, { r: .1, shade: 0 }), T.walk, sd * 6, -.3, 0).castShadow = false;
  for (let z = -90; z < 90; z += 5) add(ST, block(.3, .04, 2.4, { r: .01, shade: 0 }), T.dash, 0, .08, z).castShadow = false;
  // houses: shuffled colours, roof lights x2, door ornament, flower boxes, porch lantern, mailbox, bushes
  const zs = opts.houses || [[-15, 6], [-15, -12], [-15, 24], [15, -4], [15, 14], [15, -22], [-15, -30], [15, 32], [-15, 42], [15, -40]];
  const houses = zs.map(([x, z], i) => {
    const h = PROPS.house(ST, x, z, x < 0 ? 90 : -90, T.houses[(i * 3 + seed) % T.houses.length], T.roofs[(i + seed) % T.roofs.length]);
    h.traverse((m) => { if (m.isMesh && m.material.color && m.material.color.getHexString() === 'a9dcf7') winMeshes.push(m); });
    if (T.snow) for (const s of [-1, 1]) add(h, block(6.8, .32, 9.7, { r: .14, shade: 0 }), plastic('#f7fbff', { rough: .95 }), s * 2.55, 11.22, 0, 0, 0, s * -41);
    D_bulbs(h, [[-4.9, 8.9, 4.95], [0, 13.1, 4.95], [4.9, 8.9, 4.95]], 26, T.bulbs); D_bulbs(h, [[-4.5, 9.0, 4.3], [4.5, 9.0, 4.3]], 14, T.bulbs);
    D_bulbs(h, [[-4.6, .3, 4.6], [-4.6, 8.6, 4.6]], 10, T.bulbs, 1.4, .09); D_bulbs(h, [[4.6, .3, 4.6], [4.6, 8.6, 4.6]], 10, T.bulbs, 1.4, .09);
    const orn = group(h, -2.4, 3.9, 4.35);
    if (theme === 'halloween') { add(orn, ball(.5), plastic('#ff8a1f', { rough: .5 })); add(orn, ball(.12), '#3a5a1a', 0, .5, 0); }
    else { add(orn, once('wreath', () => shaded(new THREE.TorusGeometry(.5, .17, 10, 24), .2)), T.snow ? '#1f7a3a' : T.flags[i % 5]); add(orn, ball(.12), T.flags[(i + 2) % 5], 0, -.5, .1); }
    for (const s of [-2.4, 2.4]) { const fb = group(h, s, 2.2, 4.5); add(fb, block(1.8, .4, .5, { r: .08 }), '#8a5a35'); for (let k = 0; k < 5; k++) add(fb, ball(.18), T.flags[(k + i) % 5], -.7 + k * .35, .3, 0); }
    add(h, ball(.22, { shade: 0 }), glowing('#ffe2a0', 1.6), 1.4, 3.6, 4.6).castShadow = false;
    const mb = group(h, 3.6, 0, 7.4); add(mb, tube(.08, 2.2), '#5a3a22', 0, 1.1, 0); add(mb, block(.7, .55, 1.1, { r: .2 }), T.flags[(i + 1) % 5], 0, 2.4, 0);
    for (const s of [-3.8, 3.8]) add(h, ball(.9), plastic(T.snow ? '#eef6ff' : '#2f8a3a', { rough: .85 }), s, .7, 5.6);
    // a theme prop on the lawn, alternating sides of the walk
    const p = group(h, (i % 2 ? -1 : 1) * 3.0, 0, 6.2); DPROP[pick(T.props)](p, r, T);
    return h;
  });
  // back row of houses + hills for depth (no clutter, just lit roofs)
  for (let z = -60; z <= 60; z += 15) for (const sd of [-1, 1]) { const h = PROPS.house(ST, sd * 34, z + sd * 4, sd < 0 ? 90 : -90, T.houses[Math.floor(r() * 8)], T.roofs[Math.floor(r() * T.roofs.length)]); h.scale.setScalar(1.1); D_bulbs(h, [[-4.9, 8.9, 4.95], [0, 13.1, 4.95], [4.9, 8.9, 4.95]], 18, T.bulbs); h.traverse((m) => { if (m.isMesh && m.material.color && m.material.color.getHexString() === 'a9dcf7') winMeshes.push(m); }); }
  for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) add(ST, ball(16 + r() * 8), plastic(T.snow ? '#e4ecf8' : '#5fae4a', { rough: 1 }), sd * (70 + r() * 20), -6, -80 + i * 32).castShadow = false;
  // lamps with a banner + hanging flower basket (or garland)
  for (const [x, z] of [[-8.4, 14], [8.4, 4], [-8.4, -6], [8.4, -16], [-8.4, -26], [8.4, 24], [-8.4, 34], [8.4, -36]]) {
    const g = group(ST, x, 0, z); add(g, tube(.14, 8), '#2b2f3d', 0, 4, 0); add(g, ball(.42), glowing('#ffd08a', 2), 0, 8.2, 0);
    add(g, block(.1, 1.2, .7, { r: .04 }), T.flags[Math.floor(r() * 5)], .3 * Math.sign(-x), 7.1, 0);
    add(g, once('garl', () => shaded(new THREE.TorusGeometry(.32, .12, 8, 20), .2)), T.snow ? '#1f7a3a' : '#3fb65a', 0, 6.6, 0, 90, 0, 0);
    add(g, ball(.36), T.flags[Math.floor(r() * 5)], 0, 6.2, 0);
    const l = new THREE.PointLight('#ffc070', 0, 18, 1.6); l.position.set(0, 7.8, 0); g.add(l); g.l = l; lamps.push(g); }
  // string lights criss-crossing over the road + bunting
  for (let z = -42; z <= 42; z += 12) { D_bulbs(ST, [[-8.4, 7.4, z], [0, 6.4, z + 1.5], [8.4, 7.4, z + 3]], 22, T.bulbs, 1.8);
    if ((z / 12) % 2 === 0) for (let i = 0; i < 14; i++) { const x = -8.2 + i * 16.4 / 13, y = 7.0 - 1.0 * Math.sin(Math.PI * i / 13); add(ST, once('flag', () => shaded(new THREE.ConeGeometry(.28, .55, 3).rotateX(Math.PI), 0)), T.flags[i % 5], x, y - .3, z + 6).castShadow = false; } }
  // fences with lights along the top
  for (let z = -40; z <= 40; z += 20) for (const sd of [-1, 1]) { const f = group(ST, sd * 9.6, 0, z); for (let i = 0; i < 6; i++) add(f, block(.25, 1.6, .25, { r: .05 }), '#ffffff', 0, .8, i * 1.4 - 3.5); add(f, block(.12, .2, 8, { r: .03 }), '#ffffff', 0, 1.2, 0); D_bulbs(f, [[0, 1.7, -3.5], [0, 1.7, 3.5]], 8, T.bulbs, 1.3, .08); }
  // trees (lit), parked cars, benches, hydrants, trash cans at the outer sidewalk edge
  for (const [x, z, s] of [[-24, 40, 1.6], [26, -40, 1.5], [-22, -4, 1.3], [24, 6, 1.4], [-26, 16, 1.2], [25, 24, 1.3], [-23, -20, 1.3], [24, -12, 1.2]]) D_tree(ST, x, z, s, T, true);
  const carC = ['#e0262b', '#2f7be0', '#ffc627', '#3fb65a', '#f2f2f2', '#2b2b35', '#ff8a1f'];
  for (const [x, z] of [[-3.2, -30], [3.2, 36], [-3.2, 40], [3.2, -44]]) if (free(x, z, 4)) D_car(ST, x, z, x < 0 ? 180 : 0, pick(carC));
  for (const [x, z] of [[-8.2, 2], [8.2, 10], [-8.2, -18], [8.2, -28], [8.2, 30]]) if (free(x, z)) D_bench(ST, x, z, x < 0 ? 90 : -90);
  for (const [x, z] of [[8.0, -2.6], [-8.0, 20], [8.0, 18.6]]) if (free(x, z, 1)) D_hydrant(ST, x, z);
  for (const [x, z] of [[-8.0, 9], [8.0, -9.5], [-8.0, -32]]) if (free(x, z, 1)) D_can(ST, x, z, pick(['#3fb65a', '#2f7be0', '#2b2f3d']));
  // sky dome (used at night/dusk)
  const sky = add(scene, new THREE.SphereGeometry(230, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#10143a'); g.addColorStop(.45, '#2a2f6a'); g.addColorStop(.52, '#5a3a70'); g.addColorStop(1, '#5a3a70'); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }) }));
  sky.castShadow = false; sky.renderOrder = -2; sky.visible = false;
  const winDay = plastic('#a9dcf7'), winNight = glowing('#ffcf86', 1.1);
  // look: 'day' | 'dusk' | 'night' ; at = set centre
  function setTime(mode = 'day', at = [0, 0, 0]) {
    sky.visible = mode !== 'day';
    if (mode === 'night') setLook({ sky: '#10143a', sun: .3, hemi: .55, sunColor: '#9fb4ff', ground: '#2a3a4a', at, shadow: [-30, 30, 30, -40] });
    else if (mode === 'dusk') setLook({ ...DAY_LOOK, sky: '#ff9a6a', sun: 1.0, hemi: .65, sunColor: '#ffb070', ground: T.ground, at, shadow: [-30, 30, 30, -40] });
    else setLook({ ...DAY_LOOK, sky: T.sky, sun: 1.6, hemi: .8, sunColor: '#ffe4c0', ground: T.ground, at, shadow: [-30, 30, 30, -40] });
    lamps.forEach((l) => { l.l.intensity = mode === 'night' ? 26 : mode === 'dusk' ? 10 : 0; });
    winMeshes.forEach((m) => { m.material = mode === 'day' ? winDay : winNight; });
    scene.fog = new THREE.Fog(mode === 'night' ? '#1a1f4a' : mode === 'dusk' ? '#e8a080' : T.fog, 60, 190);
  }
  return { ST, houses, lamps, winMeshes, sky, T, setTime };
}
