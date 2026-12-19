// ---------------- shared by "Where Shadows Go" parts
const KID = { shirt: '#3d6fe0', hoodie: true, pants: '#2e3f66', hair: ['short', '#4a2a17'], shoes: '#f2f2f2', face: { brow: '#4a2a17' } };
const MOM = { shirt: '#c0504d', pants: '#3a3f55', hair: ['long', '#6b3a1f'], shoes: '#ffffff', face: { brow: '#6b3a1f', blush: true } };
const ROSE = { shirt: '#9b7fd1', skirt: '#5a4a8a', hair: ['buns', '#d8d8de'], glasses: '#888', shoes: '#5a4a8a', face: { brow: '#bbbbbb' } };
const GARY = { shirt: '#f4f6f8', pants: '#3a4a6a', hair: ['short', '#9a9aa4'], glasses: '#2b2b2b', collar: '#cfe6ff', shoes: '#222', face: { brow: '#7a7a84' } };
const INKY = '#06060b';
const SHADOW = (base) => ({ ...base, skin: INKY, shirt: INKY, pants: INKY, shoes: INKY, sole: INKY, skirt: base.skirt ? INKY : undefined, hair: base.hair ? [base.hair[0], INKY] : undefined, glasses: undefined, collar: INKY, string: INKY, face: { brow: INKY } });
const kid = (s, parent) => { const k = makeKid(s); parent.add(k.root); return k; };
const noShadow = (k) => k.root.traverse((o) => { if (o.isMesh) o.castShadow = false; });
// a shadow cut-out: a flat black copy of someone. pivot at the feet: lie(k) 0 = flat on the ground behind them, 1 = standing
function makeShade(base, parent) {
  const piv = group(parent); const k = makeKid(SHADOW(base)); piv.add(k.root); k.root.scale.z = .14;
  k.root.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  k.faceMat.opacity = 0; return { piv, k };
}
function placeShade(S, { x, z, yaw = 0, up = 1, p = {} }) { S.piv.position.set(x, .03, z); S.piv.rotation.set(-90 * D * (1 - up), yaw * D, 0, 'YXZ'); pose(S.k, { ...POSES.stand(0), ...p, x: 0, z: 0, yaw: 0 }); }
function makeDog(parent, color = '#b07a3a') {
  const g = group(parent); add(g, block(1.4, 1.3, 3, { r: .35 }), color, 0, 1.6, 0); const h = group(g, 0, 2.4, 1.6); add(h, block(1.3, 1.2, 1.3, { r: .35 }), color); add(h, block(.8, .6, .7, { r: .2 }), '#e8c89a', 0, -.25, .7);
  add(h, ball(.12), INK, -.3, .2, .66); add(h, ball(.12), INK, .3, .2, .66); add(h, ball(.14), INK, 0, -.1, 1.06);
  for (const s of [-1, 1]) add(h, block(.3, .8, .5, { r: .12 }), '#6a4520', s * .66, .2, -.1, 0, 0, s * 14);
  const legs = []; for (const a of [-1, 1]) for (const b of [-1, 1]) legs.push(add(g, block(.4, 1.1, .4, { r: .15 }), color, a * .45, .55, b * 1.05));
  const tail = add(g, block(.25, .25, 1.1, { r: .1 }), color, 0, 2.1, -1.8, 30); return { g, head: h, tail, legs };
}
function mailbox(parent, x, z, yaw = 0) { const g = group(parent, x, 0, z); g.rotation.y = yaw * D; add(g, tube(.15, 3.2), '#6a4630', 0, 1.6, 0); add(g, block(1, 1, 1.8, { r: .4 }), '#3a6ac0', 0, 3.6, 0); add(g, block(.1, .8, .3, { r: .04 }), '#e33', .55, 4, -.3); return g; }
function forest(parent, n, x0, x1, z0, z1, seed = 3, avoid = null) {
  const r = rng(seed); for (let i = 0; i < n; i++) { const x = lerp(x0, x1, r()), z = lerp(z0, z1, r()); if (avoid && Math.hypot(x - avoid[0], z - avoid[1]) < avoid[2]) continue; PROPS.tree(parent, x, z, .9 + r() * .9, ['#1f3a2a', '#24402e', '#1a3326'][Math.floor(r() * 3)]); }
}
