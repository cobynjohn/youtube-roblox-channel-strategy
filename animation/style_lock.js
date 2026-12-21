// ##################################################################################################
// #  STYLE LOCK  (tuned Dec 19 2026; made CRISP Dec 21 2026 at the person's request: no blur/glow,  #
// #  sharp Roblox-like part edges, crisp shadows, light sharpen, camera never closer than minDist).   #
// #  Every episode uses these values. Do not change them per episode: change the story instead.      #
// #  What it adds on top of the kit: a longer lens, depth-of-field blur, a back/rim light, a filmic  #
// #  colour grade, light film grain and surface texture on big flat-coloured blocks.                 #
// ##################################################################################################
const STYLE = {
  fov: 65,                 // Dec 21: player-camera lens (Roblox uses 70; hits 55-70). Was 50.
  dof: { aperture: 0, start: .3, full: .9, front: 0 },   // background blur, focused on whatever the camera looks at
  rim: { color: '#ffe2c0', intensity: 1.4 },       // light from behind the subject, separates kids from the set
  exposure: 1.12, contrast: 1.18, saturation: 1.25, // filmic tone curve, then these
  shadowTint: [.93, .97, 1.08], highTint: [1.06, 1.0, .92], // cool shadows, warm highlights
  vignette: .06, grain: 0, glow: 0, sharpen: .45, minDist: 11, minElev: 14, elev: 18, idle: 1, bevel: .15,
  detail: .28,             // strength of the surface texture on big untextured blocks (ground, walls, roofs)
};
// Daytime look for normal (non-scary) scenes; pass to setLook(). Night scenes keep the horror presets.
const DAY_LOOK = { sky: '#6fbcff', sun: 1.5, hemi: .7, sunColor: '#ffe9c8', ground: '#b89a70' };

function lockStyle(stage) {
  const { renderer, scene, camera } = stage, W = 1080, H = 1920;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // ---- lens: narrower field of view, camera pulled back along its view line to keep framing
  const k = Math.tan(29 * D) / Math.tan(STYLE.fov / 2 * D), focusAt = new THREE.Vector3();
  camera.fov = STYLE.fov; camera.updateProjectionMatrix();
  const look = camera.lookAt.bind(camera);
  camera.lookAt = (x, y, z) => { focusAt.set(x, y, z); camera.position.sub(focusAt).multiplyScalar(k); const dd = camera.position.length(); if (dd < STYLE.minDist && !camera.userData.close) camera.position.multiplyScalar(STYLE.minDist / Math.max(dd, .01)); if (!camera.userData.low) { const o = camera.position, d = o.length(), el = Math.asin(Math.max(-1, Math.min(1, o.y / Math.max(d, .01)))) / D; if (el < STYLE.minElev) { const h = Math.hypot(o.x, o.z) || 1, e = STYLE.elev * D; o.set(o.x / h * Math.cos(e) * d, Math.sin(e) * d, o.z / h * Math.cos(e) * d); } } camera.position.add(focusAt); look(x, y, z); };   // never closer than minDist (person: shots felt too zoomed in); set camera.userData.close = true for a deliberate close-up; player camera stays a little above heads looking down (camera.userData.low for a deliberate low angle)
  // ---- rim light, placed behind the subject every frame
  const rim = new THREE.DirectionalLight(STYLE.rim.color, STYLE.rim.intensity); scene.add(rim, rim.target);
  // ---- surface texture: soft noise + faint speckles, multiplied over big plain blocks
  const noise = paint(256, 256, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 256); const r = rng(11);
    for (let i = 0; i < 900; i++) { const s = 4 + r() * 22, a = r() * STYLE.detail * .5; c.fillStyle = `rgba(70,60,50,${a.toFixed(3)})`; c.beginPath(); c.arc(r() * 256, r() * 256, s, 0, TAU); c.fill(); }
    for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(40,30,20,${(r() * STYLE.detail).toFixed(3)})`; c.fillRect(r() * 256, r() * 256, 1.5, 1.5); } });
  noise.wrapS = noise.wrapT = THREE.RepeatWrapping;
  const textured = new Map(), box = new THREE.Box3(), size = new THREE.Vector3();
  const addDetail = () => scene.traverse((m) => {
    if (!m.isMesh || m.userData.detail || !m.material || m.material.map || !m.material.isMeshStandardMaterial || m.material.emissiveIntensity > .5) return;
    m.userData.detail = true; box.setFromObject(m); box.getSize(size);
    const big = [size.x, size.y, size.z].sort((a, b) => b - a); if (big[1] < 6) return;
    const key = m.material.uuid + '|' + Math.round(big[0] / 4); let mat = textured.get(key);
    if (!mat) { mat = m.material.clone(); mat.map = noise.clone(); mat.map.repeat.set(Math.max(1, big[0] / 6), Math.max(1, big[1] / 6)); mat.map.needsUpdate = true; textured.set(key, mat); }
    m.material = mat;
  });
  // ---- post: depth of field, glow, filmic grade, grain
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
  rt.depthTexture = new THREE.DepthTexture(W, H); rt.depthTexture.type = THREE.FloatType;
  const mk = (s) => new THREE.WebGLRenderTarget(W / s, H / s, { type: THREE.HalfFloatType, depthBuffer: false });
  const g = [mk(4), mk(4), mk(10), mk(10)], h2 = [mk(2), mk(2)], h4 = [mk(4), mk(4)];
  const vs = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
  const U = () => ({ a: { value: null }, b: { value: null }, c: { value: null }, e: { value: null }, f: { value: null }, dp: { value: null }, d: { value: new THREE.Vector2() }, foc: { value: 10 }, tm: { value: 0 } });
  const pass = (fs) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v; uniform sampler2D a, b, c, e, f, dp; uniform vec2 d; uniform float foc, tm;' + fs, uniforms: U(), depthTest: false, depthWrite: false });
  const copy = pass('void main(){ gl_FragColor = vec4(min(texture2D(a, v).rgb, vec3(3.)), 1.); }');
  const bright = pass('void main(){ vec3 x = texture2D(a, v).rgb; float m = max(x.r, max(x.g, x.b)); gl_FragColor = vec4(min(x, vec3(4.)) * smoothstep(1.25, 2.2, m), 1.); }');
  const blur = pass('void main(){ vec3 s = vec3(0.); float w = 0.; for (int i = -6; i <= 6; i++) { float g = exp(-float(i * i) / 14.); s += texture2D(a, v + d * float(i)).rgb * g; w += g; } gl_FragColor = vec4(s / w, 1.); }');
  const N = camera.near.toFixed(3), F = camera.far.toFixed(1), V = (x) => `vec3(${x.map((n) => n.toFixed(3))})`;
  const final = pass(`
    float lin(float z){ z = z * 2. - 1.; return 2. * ${N} * ${F} / (${F} + ${N} - z * (${F} - ${N})); }
    vec3 aces(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    vec3 enc(vec3 x){ return mix(x * 12.92, 1.055 * pow(x, vec3(1. / 2.4)) - .055, step(.0031308, x)); }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      float z = lin(texture2D(dp, v).r), coc = clamp(${STYLE.dof.aperture.toFixed(2)} * (z > foc ? 1. - foc / z : (foc / z - 1.) * ${STYLE.dof.front.toFixed(2)}), 0., 1.);
      vec3 x = texture2D(a, v).rgb;
      x = mix(x, texture2D(e, v).rgb, smoothstep(${STYLE.dof.start.toFixed(2)}, ${STYLE.dof.full.toFixed(2)}, coc));
      x = mix(x, texture2D(f, v).rgb, smoothstep(${STYLE.dof.full.toFixed(2)}, 1., coc));
      x += (x - texture2D(e, v).rgb) * ${STYLE.sharpen.toFixed(2)};
      x += (texture2D(b, v).rgb * .5 + texture2D(c, v).rgb * .75) * ${STYLE.glow.toFixed(2)};
      x = aces(x * ${STYLE.exposure.toFixed(2)});
      float l = dot(x, vec3(.2126, .7152, .0722));
      x = mix(vec3(l), x, ${STYLE.saturation.toFixed(2)}) * mix(${V(STYLE.shadowTint)}, ${V(STYLE.highTint)}, smoothstep(.05, .6, l));
      vec3 y = enc(clamp(x, 0., 1.)); y = (y - .5) * ${STYLE.contrast.toFixed(2)} + .5;
      vec2 q = v - .5; y *= 1. - ${STYLE.vignette.toFixed(2)} * dot(q, q) * 1.6;
      y += (hash(v * vec2(1080., 1920.) + tm) - .5) * ${STYLE.grain.toFixed(3)};
      gl_FragColor = vec4(clamp(y, 0., 1.), 1.); }`);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), final); quad.frustumCulled = false;
  const ps = new THREE.Scene(); ps.add(quad); const pc = new THREE.Camera();
  const run = (m, to, a, dx = 0, dy = 0) => { quad.material = m; m.uniforms.a.value = a; m.uniforms.d.value.set(dx, dy); renderer.setRenderTarget(to); renderer.render(ps, pc); };
  const dir = new THREE.Vector3(); let frame = 0;
  stage.render = () => {
    if (frame++ % 30 === 0) addDetail();
    dir.copy(focusAt).sub(camera.position).setY(0).normalize();
    rim.position.copy(focusAt).addScaledVector(dir, 20).add(new THREE.Vector3(0, 14, 0)); rim.target.position.copy(focusAt); rim.target.updateMatrixWorld();
    renderer.setRenderTarget(rt); renderer.render(scene, camera);
    run(bright, g[0], rt.texture);
    run(blur, g[1], g[0].texture, 4 / W, 0); run(blur, g[0], g[1].texture, 0, 4 / H);
    run(blur, g[3], g[0].texture, 10 / W, 0); run(blur, g[2], g[3].texture, 0, 10 / H);
    run(blur, g[3], g[2].texture, 16 / W, 0); run(blur, g[2], g[3].texture, 0, 16 / H);
    run(copy, h2[0], rt.texture); run(blur, h2[1], h2[0].texture, 2 / W, 0); run(blur, h2[0], h2[1].texture, 0, 2 / H);
    run(blur, h4[1], h2[0].texture, 5 / W, 0); run(blur, h4[0], h4[1].texture, 0, 5 / H);
    const u = final.uniforms; u.b.value = g[0].texture; u.c.value = g[2].texture; u.e.value = h2[0].texture; u.f.value = h4[0].texture; u.dp.value = rt.depthTexture;
    u.foc.value = Math.max(1, camera.position.distanceTo(focusAt)); u.tm.value = (frame % 97) * 1.37;
    run(final, null, rt.texture);
  };
}

// CRISP: sharp part edges like real Roblox
const __block = block; block = function (w, h, d, o = {}) { return __block(w, h, d, { ...o, r: (o.r ?? .13) * STYLE.bevel }); };

// MOVING HOLD (Dec 21 2026): nobody freezes dead. Every pose gets a tiny breathing/sway layer with its own phase per character
// (research: "a moving hold, tiny drift, never a dead freeze"; extras never in sync). Pass { still: true } to switch it off for a pose.
let __T = 0; window.addEventListener('hf-seek', (e) => { __T = e.detail.time; });
const __pose = pose; let __kidN = 0;
pose = function (K, p = {}) {
  if (p.still || !STYLE.idle) return __pose(K, p);
  if (K.__ph === undefined) K.__ph = (++__kidN) * 2.399;
  const t = __T + K.__ph, a = STYLE.idle, q = { ...REST, ...p }, s1 = Math.sin(t * 1.3), s2 = Math.sin(t * .7 + 1), s3 = Math.sin(t * 1.9 + 2);
  q.head = [q.head[0] + 2.5 * a * s1, q.head[1] + 6 * a * s2, q.head[2] + 2 * a * s3];
  q.armL = [q.armL[0] + 4 * a * Math.sin(t * 1.1), q.armL[1], q.armL[2] + 2 * a * s3];
  q.armR = [q.armR[0] + 4 * a * Math.sin(t * 1.1 + 1.7), q.armR[1], q.armR[2] + 2 * a * s1];
  q.sq = q.sq * (1 + .012 * a * Math.sin(t * 2.4)); q.lean = q.lean + 1.2 * a * s2;
  return __pose(K, q);
};
