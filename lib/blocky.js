// Shared toolkit for blocky story videos: helpers, characters with drawn faces,
// renderer + bloom, word captions and the shot runner.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
export { THREE };

export const W = 1080, H = 1920;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const backOut = (x) => { x = clamp(x); const c = 2.2; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const mats = {};
export const std = (hex, o = {}) => (mats[hex + JSON.stringify(o)] ??= new THREE.MeshStandardMaterial({ color: hex, roughness: 0.85, ...o }));
export function box(parent, w, h, d, m, x = 0, y = 0, z = 0) {
  const b = new THREE.Mesh(boxGeo, typeof m === 'number' ? std(m) : m);
  b.scale.set(w, h, d); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; parent.add(b); return b;
}
export function canvasTex(w, h, draw, rep = [1, 1]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4;
  t.userData.canvas = c; return t;
}
export const glowTex = canvasTex(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, 128, 128);
});
export const plankTex = (base, line, rep = [1, 1], step = 8) => canvasTex(64, 64, (c) => { c.fillStyle = base; c.fillRect(0, 0, 64, 64); c.fillStyle = line; for (let y = 0; y < 64; y += step) c.fillRect(0, y, 64, 2); }, rep);

// ---------- faces ----------
// e: open (eye openness, 0..1.4), pupil (size), brow (-1 angry .. 1 worried), mouth (open 0..1),
//    smile (0..1.6, wide creepy above 1), lookX, lookY, creepy (red glowing eyes, dark face)
export function drawFace(ch, e) {
  const g = ch.face.ctx, skin = ch.skin;
  const E = { open: 1, pupil: 1, brow: 0, mouth: 0, smile: 0, lookX: 0, lookY: 0, creepy: 0, ...e };
  g.fillStyle = skin; g.fillRect(0, 0, 256, 256);
  if (E.creepy) { g.fillStyle = `rgba(0,0,0,${0.75 * E.creepy})`; g.fillRect(0, 0, 256, 256); }
  for (const s of [-1, 1]) {
    const cx = 128 + s * 52, cy = 118, ew = 40, eh = 44 * E.open;
    if (E.creepy > 0.5) {
      g.fillStyle = '#000'; g.beginPath(); g.ellipse(cx, cy, 26, Math.max(3, eh / 2 + 4), 0, 0, 6.29); g.fill();
      g.fillStyle = '#ff2020'; g.beginPath(); g.ellipse(cx, cy, 12, Math.max(2, Math.min(14, eh / 2)), 0, 0, 6.29); g.fill();
    } else {
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx, cy, ew / 2 + 4, Math.max(2, eh / 2 + 4), 0, 0, 6.29); g.fill();
      g.fillStyle = '#111'; const pr = 13 * E.pupil;
      g.beginPath(); g.ellipse(cx + E.lookX * 8, cy + E.lookY * 6, pr, Math.min(pr, Math.max(1, eh / 2)), 0, 0, 6.29); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + E.lookX * 8 + 4, cy + E.lookY * 6 - 5, 3.5 * E.pupil, 0, 6.29); g.fill();
    }
    g.save(); g.translate(cx, cy - 40 - E.open * 6 - Math.max(0, E.brow) * 6); g.rotate(s * E.brow * 0.35);
    g.fillStyle = E.creepy > 0.5 ? '#000' : '#2a1a10'; g.fillRect(-26, -7, 52, 13); g.restore();
  }
  g.fillStyle = '#3a1410';
  if (E.smile > 0.05) {
    const wdt = 26 + E.smile * 30, dep = 10 + E.smile * 22;
    g.beginPath(); g.moveTo(128 - wdt, 186); g.quadraticCurveTo(128, 186 + dep * 2, 128 + wdt, 186); g.quadraticCurveTo(128, 186 + dep * 0.6, 128 - wdt, 186); g.fill();
    if (E.smile > 1) { g.fillStyle = '#f2efe2'; for (let i = -3; i <= 3; i++) g.fillRect(128 + i * (wdt / 4) - 5, 190 + Math.abs(i) * -1, 9, 9); }
  } else if (E.mouth > 0.08) { g.beginPath(); g.ellipse(128, 196, 14 + E.mouth * 6, 6 + E.mouth * 20, 0, 0, 6.29); g.fill(); }
  else { g.fillRect(106, 192, 44, 7); }
  ch.face.tex.needsUpdate = true;
  ch.faceM.emissiveIntensity = E.creepy > 0.5 ? 2.5 : 0;
}

// ---------- characters ----------
export function makeArm(parent, color, skinHex) {
  const p = new THREE.Group(); parent.add(p);
  box(p, 0.48, 1.0, 0.5, color, 0, -0.45, 0); box(p, 0.46, 0.22, 0.48, std(skinHex), 0, -1.0, 0);
  return p;
}
export function makeChar(parent, { skin = '#e0ac69', shirt = 0xe0662a, pants = 0x2d3550, hair = 0x3b2414, longHair = false } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const skinHex = new THREE.Color(skin).getHex(), skinM = std(skinHex);
  const legs = [-0.27, 0.27].map(x => { const p = new THREE.Group(); p.position.set(x, 1.0, 0); g.add(p); box(p, 0.5, 1.0, 0.5, pants, 0, -0.5, 0); return p; });
  box(g, 1.1, 1.05, 0.56, shirt, 0, 1.55, 0);
  const arms = [-0.8, 0.8].map(x => { const a = makeArm(g, shirt, skinHex); a.position.set(x, 2.0, 0); return a; });
  const head = new THREE.Group(); head.position.set(0, 2.1, 0); g.add(head);
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const faceM = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.8 });
  const hm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.9, 0.9), [skinM, skinM, skinM, skinM, faceM, skinM]);
  hm.position.y = 0.45; hm.castShadow = hm.receiveShadow = true; head.add(hm);
  box(head, 1.02, 0.28, 0.98, hair, 0, 0.98, -0.02); box(head, 1.02, 0.6, 0.2, hair, 0, 0.62, -0.42);
  if (longHair) {
    box(head, 1.06, 1.3, 0.24, hair, 0, 0.3, -0.42); box(head, 0.14, 1.1, 0.8, hair, -0.53, 0.4, -0.05); box(head, 0.14, 1.1, 0.8, hair, 0.53, 0.4, -0.05);
    box(head, 1.02, 0.18, 0.2, hair, 0, 0.9, 0.42);
  } else for (let i = 0; i < 5; i++) box(head, 0.24, 0.2, 0.24, hair, -0.38 + i * 0.19, 1.14, 0.3 - (i % 2) * 0.1);
  const ch = { g, head, arms, legs, skin, faceM, face: { ctx: c.getContext('2d'), tex } };
  drawFace(ch, {});
  return ch;
}
export function sit(ch) { ch.legs.forEach(l => l.rotation.x = -Math.PI / 2); }
export function walkPose(ch, t, amt = 1) {
  const s = Math.sin(t * 7) * 0.5 * amt;
  ch.legs[0].rotation.x = s; ch.legs[1].rotation.x = -s; ch.arms[0].rotation.x = -s * 0.8; ch.arms[1].rotation.x = s * 0.8;
}

// ---------- renderer ----------
export function setup({ exposure = 1.0, bloom = [0.6, 0.5, 0.85] } = {}) {
  const canvas = document.getElementById('gl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, W / H, 0.05, 300);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), ...bloom));
  composer.addPass(new OutputPass());
  return { renderer, scene, camera, composer };
}

// ---------- shot runner ----------
// shots[i] belongs to narration line i: { run(ctx) } with ctx = { t, k (0..1 through shot), local (s), dur, word(w) }
export function runStory({ words, shots, composer, camera, after }) {
  const wordEl = document.getElementById('word'), black = document.getElementById('black');
  const lines = words.lines;
  const shotAt = (t) => { let i = 0; lines.forEach((l, j) => { if (t >= l.start) i = j; }); return i; };
  const wordTime = (i, txt) => (words.words.find(w => w.line === i && w.w.toLowerCase().replace(/\W/g, '').startsWith(txt.toLowerCase())) || { t: lines[i].say }).t;
  window.renderFrame = (t) => {
    const i = shotAt(t), L = lines[i];
    const start = i === 0 ? 0 : L.start, dur = L.shotEnd - start;
    const ctx = { t, local: t - start, dur, k: clamp((t - start) / dur), line: L, word: (w) => wordTime(i, w) - start };
    camera.fov = 45; shots[i](ctx); camera.updateProjectionMatrix();
    after?.(t, i, ctx);
    composer.render();
    let cur = null; for (const w of words.words) if (t >= w.t - 0.02) cur = w;
    const lastWordEnd = lines[lines.length - 1].end + 0.1;
    if (cur && t < lastWordEnd) {
      wordEl.textContent = cur.w.replace(/^["“]|[.,"”:]+$/g, '');
      wordEl.style.opacity = 1; wordEl.style.scale = lerp(1.25, 1, backOut((t - cur.t) / 0.12));
    } else wordEl.style.opacity = 0;
    black.style.opacity = 1 - smooth(t / 0.4);
  };
  window.DURATION = words.duration;
  window.ready = true;
}

export const PAGE_CSS = `
  html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #000; }
  #gl, #vig, #ui, #black { position: absolute; inset: 0; }
  #vig { background: radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,.55) 100%); }
  #word { position: absolute; left: 0; right: 0; top: 1300px; text-align: center;
    font-family: 'Inter'; font-weight: 900; font-size: 118px; letter-spacing: -1px;
    color: #ffe14d; -webkit-text-stroke: 5px #120d00; paint-order: stroke fill;
    text-shadow: 0 8px 0 rgba(0,0,0,.6), 0 0 40px rgba(0,0,0,.7); }
  #black { background: #000; }`;
