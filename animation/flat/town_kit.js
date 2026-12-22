// ##################################################################################################
// #  TOWN KIT (Dec 21 2026): the "I Knocked Back" cartoon look as reusable parts, plus the three      #
// #  upgrades from Mr omi's tutorial: a gliding camera (scenes slide into each other, no hard cuts),  #
// #  depth (background layers move slower than the front) and scene light on the characters.          #
// #  Needs toon_kit.js first: start a scene with  // KIT: toon,town                                    #
// ##################################################################################################
const GROUND = 1330; let INK = OUT;
const hit = (t, arr, len = .16) => { let m = 0; for (const a of arr) if (t >= a && t < a + len) m = Math.max(m, 1 - (t - a) / len); return m; };
const since = (t, arr) => { let r = 99; for (const a of arr) if (t >= a) r = t - a; return r; };
// ---------- light: setLight('day' | 'dusk' | 'night' | 'warm' | 'spook'). Everyone is tinted by it, shaded on the far side, rim-lit on the near side
const LIGHTS = { day: { mul: [1, 1, 1], dir: -1, shade: 'rgba(60,40,120,.17)', rim: 'rgba(255,250,215,.4)', len: .55, alpha: .2 }, dusk: { mul: [1, .82, .8], dir: -1, shade: 'rgba(70,20,110,.3)', rim: 'rgba(255,190,110,.62)', len: 1.1, alpha: .3 },
  night: { mul: [.74, .68, .9], dir: 1, shade: 'rgba(12,6,50,.36)', rim: 'rgba(160,205,255,.6)', len: .8, alpha: .34 }, warm: { mul: [1, .95, .86], dir: 1, shade: 'rgba(110,40,40,.18)', rim: 'rgba(255,240,190,.4)', len: .3, alpha: .16 }, spook: { mul: [.78, .84, .76], dir: -1, shade: 'rgba(5,20,30,.42)', rim: 'rgba(150,255,170,.6)', len: .9, alpha: .36 } };
let LIGHT = LIGHTS.day; const setLight = (n) => { LIGHT = LIGHTS[n]; }, TC = new Map();
function tint(hex, m = LIGHT.mul) { if (!hex || hex[0] !== '#' || m[0] + m[1] + m[2] === 3) return hex; const h = hex.length === 4 ? '#' + [...hex.slice(1)].map((c) => c + c).join('') : hex, key = h + m; if (!TC.has(key)) { const n = parseInt(h.slice(1), 16); TC.set(key, 'rgb(' + [n >> 16, (n >> 8) & 255, n & 255].map((v, i) => Math.round(v * m[i])) + ')'); } return TC.get(key); }
const OC = new Map(); function tinted(o) { if (LIGHT === LIGHTS.day) return o; let m = OC.get(o); if (!m) OC.set(o, m = {}); const k = LIGHT.mul + ''; if (!m[k]) { m[k] = { ...o }; for (const q of ['skin', 'shirt', 'pants', 'shoe', 'hairC', 'printC', 'capC', 'bow']) if (o[q]) m[k][q] = tint(o[q]); } return m[k]; }
function castShadow(f, h) { const d = -LIGHT.dir * f, l = h * LIGHT.len; ctx.fillStyle = `rgba(35,15,80,${LIGHT.alpha})`; ctx.beginPath(); ctx.moveTo(-52, -4); ctx.quadraticCurveTo(d * l * .6, -46, d * l, -30); ctx.ellipse(d * l, -14, 60, 18, 0, -Math.PI / 2, Math.PI / 2, d < 0); ctx.quadraticCurveTo(d * l * .4, 14, 52, 8); ctx.closePath(); ctx.fill(); }
// ---------- camera with depth. applyCam sets the camera; layer(d) draws at depth d (0 = far sky, 1 = people, >1 = foreground)
let CAM = [540, 960, 1, 0], SHK = [0, 0], OFF = [0, 0, 1];
applyCam = function (c, shake = 0, t = T) { CAM = [c[0], c[1], c[2], c[3] || 0]; SHK = [shake * Math.sin(t * 61), shake * Math.sin(t * 47)]; layer(1); };
function layer(d) { const z = 1 + (CAM[2] - 1) * Math.min(1.35, d); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540 + OFF[0] + SHK[0] * d, 960 + OFF[1] + SHK[1] * d); ctx.scale(OFF[2], OFF[2]); ctx.rotate(CAM[3] * D); ctx.scale(z, z); ctx.translate(-(540 + (CAM[0] - 540) * d), -(1080 + (CAM[1] - 1080) * d)); }
const full = () => ctx.setTransform(1, 0, 0, 1, OFF[0], OFF[1]);   // screen space that still slides with the scene
const cam = (t, a, b, k0, k1) => camFrom([[a, ...k0], [b, ...k1]], t);
// path: a camera that glides through several stops in one place: [[time, x, y, zoom, rot], ...]; it keeps creeping between glides
function glide(t, keys, dur = .75) { let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; const [a, x, y, z, r = 0] = keys[i], pr = keys[i - 1] || keys[i], g = i ? Math.min(1, (t - a) / dur) : 1, k = g * g * g * (g * (g * 6 - 15) + 10), cr = 1 + .012 * (t - a); return [lerp(pr[1], x, k), lerp(pr[2], y, k), lerp(pr[3] * (i ? 1 + .012 * (a - pr[0]) : 1), z, k) * (i ? lerp(1, cr, k) : cr), lerp(pr[4] || 0, r, k)]; }
// scenes: [[start, draw(t), how], ...]. how = 'l' | 'r' | 'u' | 'd' (the camera travels that way into the next place), 'z' (flies in), 'cut'
function runScenes(SC, t, dur = .5) {
  let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0] - dur / 2) i++;
  const how = SC[i][2] || 'r', a = SC[i][0] - dur / 2, k0 = clamp((t - a) / dur), k = k0 * k0 * k0 * (k0 * (k0 * 6 - 15) + 10), D2 = { l: [1, 0], r: [-1, 0], u: [0, 1], d: [0, -1] }[how];
  const one = (q, ox, oy, sc, tt) => { OFF = [ox, oy, sc]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(Math.max(0, ox), Math.max(0, oy), W - Math.abs(ox), H - Math.abs(oy)); ctx.clip(); q[1](tt); ctx.restore(); OFF = [0, 0, 1]; };
  if (i === 0 || k0 >= 1 || how === 'cut') { if (how === 'cut' && i && t < SC[i][0]) i--; one(SC[i], 0, 0, 1, t); return; }
  if (how === 'e') { const x = k * (W + 260), y = 960 + 620 * Math.sin(k * 15); one(SC[i - 1], 0, 0, 1, t); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, Math.max(0, x - 130), H); ctx.clip(); OFF = [0, 0, 1]; ctx.save(); SC[i][1](t); ctx.restore(); ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(235,238,228,.32)'; ctx.fillRect(x - 210, 0, 170, H); rr(x - 190, y - 170, 150, 340, 20, '#d9a05a', 10); rr(x - 60, y - 160, 46, 320, 10, '#8a8fa8', 9); return; }   // a blackboard eraser wipes to the next place
  if (how === 'i') { one(SC[k < .5 ? i - 1 : i], 0, 0, 1, t); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(540, 900, 1250 * Math.abs(1 - 2 * k), 0, TAU, true); ctx.fill(); return; }   // old film: the picture closes to a dot and opens on the next place
  if (how === 'x') { const x = k * (W + 900) - 450; one(SC[i - 1], 0, 0, 1, t); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(x + 330, -50); ctx.lineTo(x - 330, H + 50); ctx.lineTo(-50, H + 50); ctx.closePath(); ctx.clip(); OFF = [0, 0, 1]; ctx.save(); SC[i][1](t); ctx.restore(); ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [w, c] of [[74, '#0c0812'], [46, '#fff']]) { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(x + 330, -50); ctx.lineTo(x - 330, H + 50); ctx.stroke(); } return; }   // comic: a slanted panel edge sweeps across
  if (how === 'z') { if (k0 < .5) one(SC[i - 1], 0, 0, 1 + 2.2 * (k0 * 2) ** 3, t); else one(SC[i], 0, 0, 1 + .5 * (1 - (k0 - .5) * 2) ** 3, t); if (Math.abs(k0 - .5) < .3) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${.75 * (1 - Math.abs(k0 - .5) / .3)})`; ctx.fillRect(0, 0, W, H); } return; }
  one(SC[i - 1], D2[0] * W * k, D2[1] * H * k, 1, t); one(SC[i], D2[0] * W * (k - 1), D2[1] * H * (k - 1), 1, t);
}
// night(lights): darkness with soft pools of light. lights: [[x, y, radius, warm?], ...] in world coords. Drawn at quarter size.
const NC = document.createElement('canvas'); NC.width = 270; NC.height = 480; const ng = NC.getContext('2d');
function night(k, pools = [], col = '14,8,46') { const m = ctx.getTransform(); ng.setTransform(1, 0, 0, 1, 0, 0); ng.globalCompositeOperation = 'source-over'; ng.clearRect(0, 0, 270, 480); ng.fillStyle = `rgba(${col},${k})`; ng.fillRect(0, 0, 270, 480); ng.globalCompositeOperation = 'destination-out';
  for (const [x, y, r] of pools) { const px = (m.a * x + m.c * y + m.e) / 4, py = (m.b * x + m.d * y + m.f) / 4, pr = r * Math.hypot(m.a, m.b) / 4, g = ng.createRadialGradient(px, py, 0, px, py, pr); g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(.45, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ng.fillStyle = g; ng.fillRect(px - pr, py - pr, pr * 2, pr * 2); }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(NC, OFF[0], OFF[1], W, H); ctx.setTransform(m); }

// ---------- people. o = outfit, p = pose. arms: [[shoulder, elbow], [shoulder, elbow]] in degrees from hanging down, + = away from the body
function person(x, y, s, o0, p = {}) {
  const o = tinted(o0);
  const A = !!o.adult, leg = A ? 190 : 118, tor = A ? 178 : 132, hr = A ? 98 : 112, bw = A ? 72 : 64, sq = p.squat || 0, run = p.run;
  const bounce = run !== undefined ? -18 * Math.abs(Math.sin(run)) : 2.5 * Math.sin(T * 3 + x);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (p.flip ? -1 : 1), s); if (!p.noShadow) { shadow(0, 0, 115); castShadow(p.flip ? -1 : 1, o0.adult ? 520 : 400); }
  const hip = -leg - 14 + leg * .5 * sq + bounce;
  if (!p.noLegs) for (const d of [-1, 1]) {
    let kx = d * (36 + 46 * sq), ky = hip + leg * .5 - 12 * sq, fx = d * 38, fy = -14;
    if (run !== undefined) { const a = Math.sin(run) * d; kx = d * 16 + 62 * a; ky = hip + leg * .5 - 12 * Math.max(0, a); fx = d * 10 + 96 * a - 34 * Math.max(0, -a); fy = -14 - 62 * Math.max(0, -a); }
    limb([[d * 30, hip], [kx, ky], [fx, fy]], o.skirt ? o.skin : o.pants, A ? 38 : 36);
    ell(fx + (run !== undefined ? 12 : d * 8), fy + 2, 36, 19, o.shoe || '#ffffff', 8);
  }
  ctx.save(); ctx.translate(0, hip); ctx.rotate((p.lean || 0) * D);
  const sh = -tor, arms = p.arms || [[14, 8], [14, 8]], hands = [];
  const arm = (i) => { const d = i ? 1 : -1, [a, b] = arms[i], l = A ? 74 : 56, sx = d * (bw - 10), sy = sh + 34, ex = sx + d * l * Math.sin(a * D), ey = sy + l * Math.cos(a * D), hx = ex + d * l * Math.sin((a + b) * D), hy = ey + l * Math.cos((a + b) * D);
    limb([[sx, sy], [ex, ey], [hx, hy]], o.skin, 27); limb([[sx, sy], [lerp(sx, ex, .8), lerp(sy, ey, .8)]], o.shirt, 34); ell(hx, hy, o.glove ? 27 : 20, o.glove ? 27 : 20, o.glove || o.skin, 8); hands[i] = [hx, hy]; };
  if (o.hair === 'long' || o.hair === 'pony') { ctx.beginPath(); ctx.roundRect(-hr * .98, sh - hr * 1.2, hr * 1.96, hr * 2.15, 60); fillStroke(o.hairC); }
  if (!p.front && !p.noArms) { arm(0); arm(1); }
  if (o.skirt) { ctx.beginPath(); ctx.moveTo(-bw, sh + 60); ctx.lineTo(bw, sh + 60); ctx.lineTo(bw + 34, 44); ctx.lineTo(-bw - 34, 44); ctx.closePath(); fillStroke(o.pants); }
  ctx.beginPath(); ctx.roundRect(-bw, sh, bw * 2, tor + 16 - (o.skirt ? 40 : 0), 44); fillStroke(o.shirt);
  ctx.save(); ctx.beginPath(); ctx.roundRect(-bw + 4, sh + 4, bw * 2 - 8, tor + 8 - (o.skirt ? 40 : 0), 40); ctx.clip();
  if (o.print === 'stripes') { ctx.fillStyle = o.printC; for (let i = 0; i < 5; i++) ctx.fillRect(-100, sh + 34 + i * 36, 200, 15); }
  if (o.print === 'star') { ctx.fillStyle = o.printC; star(0, sh + 84, 32); }
  if (o.print === 'zip') { ctx.fillStyle = o.printC; ctx.fillRect(-5, sh, 10, 200); ctx.fillRect(-46, sh + 100, 28, 8); ctx.fillRect(18, sh + 100, 28, 8); }
  if (o.print === 'dots') { ctx.fillStyle = o.printC; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.arc(-54 + (i % 4) * 36, sh + 34 + Math.floor(i / 4) * 36, 8, 0, TAU); ctx.fill(); } }
  const lf = LIGHT.dir * (p.flip ? -1 : 1); ctx.fillStyle = LIGHT.shade; ctx.fillRect(lf < 0 ? bw * .45 : -bw * .45 - 80, sh, 80, tor + 40); if (LIGHT.rim) { ctx.fillStyle = LIGHT.rim; ctx.fillRect(lf < 0 ? -bw : bw - 13, sh, 13, tor + 40); } ctx.restore();
  // head
  ctx.save(); ctx.translate(0, sh - hr * .72); ctx.rotate((p.tilt || 0) * D);
  const fx = (p.look || 0) * 17, fy = (p.lookY || 0) * 12;
  ell(-hr, 12, 18, 24, o.skin, 8); ell(hr, 12, 18, 24, o.skin, 8);
  ell(0, 0, hr, hr * .93, o.skin);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, hr - 5, hr * .93 - 5, 0, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(120,30,60,.13)'; ctx.beginPath(); ctx.rect(-200, -200, 400, 400); ctx.ellipse(18 * lf, -14, hr, hr * .93, 0, 0, TAU, true); ctx.fill('evenodd'); if (LIGHT.rim) { ctx.fillStyle = LIGHT.rim; ctx.beginPath(); ctx.rect(-200, -200, 400, 400); ctx.ellipse(-12 * lf, 6, hr, hr * .95, 0, 0, TAU, true); ctx.fill('evenodd'); }
  ctx.fillStyle = 'rgba(255,100,130,.4)'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(d * hr * .62 + fx, 46 + fy, 19, 12, 0, 0, TAU); ctx.fill(); } ctx.restore();
  eyes(fx, 10 + fy, A ? 23 : 28, A ? 36 : 42, { mode: p.eyes || (Math.floor(T * 30 + x) % 97 < 4 ? 'blink' : 'open'), look: p.look || 0, lookY: p.lookY || 0 });
  if (p.brow) { ow(10); for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(fx + d * 20, -34 + fy - (p.brow === 'worry' ? 14 : -8)); ctx.lineTo(fx + d * 68, -34 + fy + (p.brow === 'worry' ? 6 : -12)); ctx.stroke(); } }
  if (o.glasses) { ow(7); for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(fx + d * 37, 10 + fy, 33, 0, TAU); ctx.stroke(); } }
  if (o.stache) { ctx.beginPath(); ctx.ellipse(fx - 24, 44 + fy, 30, 13, -.2, 0, TAU); ctx.ellipse(fx + 24, 44 + fy, 30, 13, .2, 0, TAU); ctx.fillStyle = o.hairC; ctx.fill(); }
  mouth(fx, (o.stache ? 66 : 58) + fy, A ? 50 : 54, p.mouth || 'smile');
  if (o.sick) { ell(fx, 38 + fy, 15, 12, '#ff6b6b', 5); if (p.thermo) { ctx.save(); ctx.translate(fx + 18, 64 + fy); ctx.rotate(-.35); rr(0, -7, 78, 14, 7, '#fff', 6); ctx.fillStyle = '#e0262b'; ctx.fillRect(30, -3, 38, 6); ctx.restore(); } }
  if (p.tears) for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const k = (T * 1.4 + i / 3 + (d > 0 ? .15 : 0)) % 1; ell(fx + d * 46, 38 + k * 70, 8, 11, '#8fd8ff', 4); }
  hairTop(o, hr);
  ctx.restore();
  if (p.front) { arm(0); arm(1); }
  if (p.held) { ctx.save(); ctx.translate(...hands[1]); p.held(); ctx.restore(); }
  if (p.heldL) { ctx.save(); ctx.translate(...hands[0]); p.heldL(); ctx.restore(); }
  ctx.restore(); ctx.restore();
}
function hairTop(o, r) {
  const c = o.hairC; ctx.beginPath();
  if (o.hair === 'bald') return;
  if (o.hair === 'cap') { ctx.moveTo(-r, -22); ctx.bezierCurveTo(-r, -r * 1.35, r, -r * 1.35, r, -22); ctx.closePath(); fillStroke(o.capC); rr(-r * .1, -42, r * 1.35, 26, 13, o.capC, 8); ell(0, -r * 1.02, 12, 9, '#fff', 6); return; }
  if (o.hair === 'beanie') { ctx.moveTo(-r, -26); ctx.bezierCurveTo(-r, -r * 1.5, r, -r * 1.5, r, -26); ctx.closePath(); fillStroke(o.capC); rr(-r - 6, -56, r * 2 + 12, 38, 18, '#fff', 8); ell(0, -r * 1.24, 28, 28, '#fff', 8); return; }
  if (o.hair === 'curly') { for (let i = 0; i <= 8; i++) { const a = Math.PI + i * Math.PI / 8; ctx.moveTo(Math.cos(a) * r * .95 + 36, Math.sin(a) * r * .85 - 12); ctx.arc(Math.cos(a) * r * .95, Math.sin(a) * r * .85 - 12, 36, 0, TAU); } fillStroke(c, 14); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, -r * .62, r * .8, r * .32, 0, 0, TAU); ctx.fill(); return; }
  if (o.hair === 'bun') ell(0, -r * 1.12, 42, 38, c, 9);
  if (o.hair === 'spiky') { ctx.beginPath(); ctx.moveTo(-r * 1.04, 0); for (const [a, b] of [[-1.16, -.55], [-.86, -.7], [-.8, -1.25], [-.4, -1], [-.12, -1.45], [.2, -1.02], [.62, -1.32], [.72, -.8], [1.18, -.62], [1.04, 0]]) ctx.lineTo(a * r, b * r); ctx.quadraticCurveTo(r * .8, -r * .42, r * .35, -r * .5); ctx.lineTo(r * .1, -r * .3); ctx.lineTo(-r * .15, -r * .52); ctx.quadraticCurveTo(-r * .8, -r * .4, -r * 1.04, 0); ctx.closePath(); fillStroke(c); return; }
  ctx.beginPath(); ctx.moveTo(-r * 1.03, 6); ctx.bezierCurveTo(-r * 1.1, -r * 1.28, r * 1.1, -r * 1.28, r * 1.03, 6); ctx.bezierCurveTo(r * .85, -r * .5, r * .3, -r * .62, -r * .2, -r * .5); ctx.bezierCurveTo(-r * .6, -r * .42, -r * .9, -r * .3, -r * 1.03, 6); ctx.closePath(); fillStroke(c);
  if (o.bow) { ctx.fillStyle = o.bow; for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(r * .55, -r * .78); ctx.lineTo(r * .55 + d * 40, -r * .78 - 26); ctx.lineTo(r * .55 + d * 40, -r * .78 + 26); ctx.closePath(); fillStroke(o.bow, 7); } ell(r * .55, -r * .78, 11, 11, o.bow, 6); }
}
const ME = { skin: '#f7c9a0', shirt: '#ffb52e', pants: '#3c5bb5', shoe: '#ff5252', hair: 'spiky', hairC: '#5d3420', print: 'star', printC: '#fff', sick: 0 }, SICK = { ...ME, shirt: '#8fc7ff', print: 'dots', printC: '#fff', pants: '#8fc7ff', shoe: '#ff9ec7', sick: 1 };
const MOM = { adult: 1, skin: '#f7c9a0', shirt: '#2fb8a6', pants: '#7b4fc9', shoe: '#ffd23f', hair: 'bun', hairC: '#5d3420', skirt: 1, print: 'zip', printC: '#1d8577' };
const SIS = { skin: '#f7c9a0', shirt: '#ff7eb6', pants: '#ff7eb6', shoe: '#fff', hair: 'long', hairC: '#5d3420', print: 'dots', printC: '#ffd9ea', skirt: 1, bow: '#ffd23f' };
const DADP = { adult: 1, skin: '#a86b43', shirt: '#4a86e8', pants: '#44405e', shoe: '#8a5a3a', hair: 'short', hairC: '#231a1f', stache: 1, print: 'stripes', printC: '#cfe2ff' };
const MIL = [ { adult: 1, skin: '#ffd9b8', shirt: '#d94f6b', pants: '#3b3f63', hair: 'long', hairC: '#d9762b', print: 'dots', printC: '#ffd0da' }, { adult: 1, skin: '#ffd9b8', shirt: '#5a9c4a', pants: '#6b4a2f', hair: 'short', hairC: '#d9762b', glasses: 1, print: 'zip', printC: '#33622a' },
  { skin: '#ffd9b8', shirt: '#7b5cff', pants: '#333a66', hair: 'curly', hairC: '#d9762b', print: 'star', printC: '#ffe27a' }, { skin: '#ffd9b8', shirt: '#36b5e0', pants: '#6b4a2f', hair: 'cap', capC: '#e0453a', hairC: '#d9762b', print: 'stripes', printC: '#fff' }, { skin: '#ffd9b8', shirt: '#ffcf3f', pants: '#c9588f', hair: 'long', hairC: '#d9762b', bow: '#5ad1b0', skirt: 1 },
  { skin: '#ffd9b8', shirt: '#e8e4f0', pants: '#4b4b6e', hair: 'spiky', hairC: '#d9762b', print: 'stripes', printC: '#d94f6b' } ];
const TOWN = [ { adult: 1, skin: '#8a5636', shirt: '#ff8a3c', pants: '#3c4a7a', hair: 'curly', hairC: '#20161c', print: 'zip', printC: '#b8551a' }, { adult: 1, skin: '#ffe0c2', shirt: '#c7d64a', pants: '#5a4a3a', hair: 'bald', stache: 1, hairC: '#b9b3c0', glasses: 1, print: 'stripes', printC: '#93a324' }, { adult: 1, skin: '#d99a6c', shirt: '#a64fd1', pants: '#2f3b52', hair: 'beanie', capC: '#e0453a', hairC: '#333', print: 'star', printC: '#fff' } ];

// ---------- sets
function plank(x, y, w, rot, k = 1) { if (k <= 0) return; const s = k < 1 ? lerp(1.5, 1, k) : 1; ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D); ctx.scale(s, s); rr(-w / 2, -22, w, 44, 6, '#c98d4e', 7); ow(3); ctx.beginPath(); ctx.moveTo(-w / 2 + 24, -4); ctx.lineTo(w * .2, -7); ctx.moveTo(-w * .1, 9); ctx.lineTo(w / 2 - 26, 7); ctx.stroke(); ctx.fillStyle = '#4a4458'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * (w / 2 - 14), 0, 5, 0, TAU); ctx.fill(); } ctx.restore(); }
function windowBox(x, y, w, h, glass, inside) { rr(x - 14, y - 14, w + 28, h + 28, 12, '#ffffff', 8); ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.fillStyle = glass; ctx.fill(); ctx.clip(); if (inside) inside(); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.moveTo(x + w * .1, y + h); ctx.lineTo(x + w * .45, y); ctx.lineTo(x + w * .65, y); ctx.lineTo(x + w * .3, y + h); ctx.fill(); ctx.restore(); ow(7); ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.stroke(); if (!inside) { ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke(); } }
// house: door centre x, ground y. o: wall, roof, door, board (0..6 planks), open 0..1, bulge, num, inside (draw in the left window)
function house(x, y, s, o) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(150, -900, 80, 190, 6, '#b5564e'); rr(136, -915, 108, 34, 8, '#8f3f3b');
  rr(-390, -580, 780, 560, 6, o.wall); ctx.save(); ctx.beginPath(); ctx.rect(-385, -575, 770, 550); ctx.clip(); ctx.strokeStyle = 'rgba(40,15,70,.13)'; ctx.lineWidth = 4; for (let i = 0; i < 13; i++) { ctx.beginPath(); ctx.moveTo(-390, -540 + i * 42); ctx.lineTo(390, -540 + i * 42); ctx.stroke(); } ctx.fillStyle = 'rgba(40,15,70,.2)'; ctx.fillRect(-390, -580, 780, 40); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-450, -565); ctx.lineTo(0, -905); ctx.lineTo(450, -565); ctx.closePath(); fillStroke(o.roof);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(40,15,70,.22)'; ctx.lineWidth = 5; for (let r = 0; r < 8; r++) for (let i = -10; i < 11; i++) { ctx.beginPath(); ctx.arc(i * 60 + (r % 2) * 30, -870 + r * 44, 30, 0, Math.PI); ctx.stroke(); } ctx.restore();
  ell(0, -690, 48, 48, o.board ? '#2a2038' : '#ffe9a3', 8);
  // string lights
  for (let i = 0; i < 13; i++) { const lx = -430 + i * 71.6, ly = -545 + 16 * Math.sin(i * 1.57) ** 2; ell(lx, ly, 10, 13, ['#ff5a5a', '#ffd23f', '#5ad1b0', '#6fa8ff'][i % 4], 5); }
  const g = o.board ? '#2a2038' : o.dim ? '#ffd98a' : '#bfeaff';
  windowBox(-335, -440, 180, 210, g, o.inside); windowBox(155, -440, 180, 210, g);
  for (const d of [-1, 1]) { rr(d * 245 - 105, -205, 210, 40, 8, '#a8623a', 7); if (!o.board) for (let i = 0; i < 5; i++) { ell(d * 245 - 80 + i * 40, -216, 18, 18, ['#ff7eb6', '#ffd23f', '#ff5a5a'][i % 3], 6); } }
  // door
  rr(-118, -400, 236, 385, 10, '#ffffff'); ctx.fillStyle = o.board ? '#1c1428' : '#ffe6a0'; ctx.fillRect(-98, -380, 196, 365);
  const op = o.open || 0, b = o.bulge || 0; ctx.save(); ctx.translate(-98, 0); ctx.scale(1 - .72 * op, 1); ctx.translate(98 + b * 5 * Math.sin(T * 90), 0); ctx.scale(1 + .07 * b, 1 + .04 * b); rr(-98, -380, 196, 365, 8, o.door); rr(-70, -350, 140, 120, 8, 'rgba(0,0,0,.12)', 5); rr(-70, -205, 140, 150, 8, 'rgba(0,0,0,.12)', 5); ell(70, -190, 12, 12, '#ffd23f', 6); ctx.fillStyle = '#fff'; ctx.font = '800 50px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.num || '7', 0, -290); ctx.restore();
  rr(-190, -26, 380, 40, 8, '#d8cfe0'); 
  const n = o.board || 0; [[0, -290, 300, -8], [-245, -375, 260, 9], [245, -375, 260, -9], [0, -130, 300, 7], [-245, -270, 260, -8], [245, -270, 260, 8], [0, -210, 290, -2]].forEach(([a, c, w, r], i) => plank(a, c, w, r, clamp((n - i) * 6)));
  ctx.restore();
}
function tree(x, y, s, c) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); limb([[0, 0], [0, -200]], '#8a5a3a', 34); ctx.rotate(.02 * Math.sin(T * 1.5 + x)); ctx.beginPath(); for (const [a, b, r] of [[0, -330, 120], [-90, -250, 90], [90, -250, 90]]) { ctx.moveTo(a + r, b); ctx.arc(a, b, r, 0, TAU); } fillStroke(c, 16); ctx.fillStyle = c; for (const [a, b, r] of [[0, -330, 115], [-90, -250, 85], [90, -250, 85]]) { ctx.beginPath(); ctx.arc(a, b, r, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.arc(-40, -370, 46, 0, TAU); ctx.fill(); ctx.restore(); }
const SKY = { night: ['#141a4a', '#4a4f9c'], day: ['#4db8ff', '#c9f0ff', '#7ed15e', '#5fb04a'], dusk: ['#5a3a9c', '#ff9a6b', '#7f9a52', '#5d7a45'] };
function skyBox(k, sun = [980, 40]) { const [a, b] = SKY[k]; full(); const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); layer(.15);
  if (k === 'night') { ctx.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { ctx.globalAlpha = .45 + .5 * Math.sin(T * 2 + i * 7) ** 2; ctx.beginPath(); ctx.arc(-300 + 1700 * hash(i), -100 + 1000 * hash(i + 50), 2 + 3 * hash(i + 9), 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.arc(820, 330, 90, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(200,190,170,.45)'; for (const [x, y, r] of [[790, 310, 18], [850, 350, 24], [830, 290, 11]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } return; }
  ctx.fillStyle = k === 'day' ? '#ffe35a' : '#ffd08a'; ctx.beginPath(); ctx.arc(k === 'day' ? 840 : 220, k === 'day' ? 300 : 620, 90, 0, TAU); ctx.fill(); layer(.28);
  ctx.fillStyle = k === 'day' ? 'rgba(255,255,255,.92)' : 'rgba(255,190,190,.5)'; for (let i = 0; i < 6; i++) { const cx = -500 + i * 400 + T * 12, cy = 120 + 190 * (i % 3); ctx.beginPath(); ctx.ellipse(cx, cy, 130, 42, 0, 0, TAU); ctx.ellipse(cx - 40, cy - 34, 66, 50, 0, 0, TAU); ctx.ellipse(cx + 48, cy - 24, 54, 40, 0, 0, TAU); ctx.fill(); } }
function hills(c1, c2) { layer(.42); ctx.beginPath(); ctx.moveTo(-1500, 1150); for (let i = 0; i <= 40; i++) ctx.lineTo(-1500 + i * 105, 1000 - 90 * Math.sin(i * .5)); ctx.lineTo(2700, 2200); ctx.lineTo(-1500, 2200); ctx.closePath(); fillStroke(c1, 6); layer(.6); ctx.beginPath(); ctx.moveTo(-1500, 1200); for (let i = 0; i <= 40; i++) ctx.lineTo(-1500 + i * 105, 1130 - 60 * Math.sin(i * .8 + 2)); ctx.lineTo(2700, 2200); ctx.lineTo(-1500, 2200); ctx.closePath(); fillStroke(c2, 6); }
const GR = { day: ['#b4e68c', '#93d873', '#7ed15e', '#5fb04a', '#6d6880'], dusk: ['#a07f8c', '#8f8f6b', '#7f9a52', '#5d7a45', '#4d4664'], night: ['#2c3a68', '#2a4262', '#2f5a5a', '#234646', '#2b2848'] };
// o.back: colours of the far row of houses (off = false), o.near: bushes in front
function street(k = 'day', o = {}) {
  const [h1, h2, g1, g2, rd] = GR[k]; skyBox(k); hills(h1, h2);
  if (o.back !== false) { layer(.74); [[-420, '#ffb3c7', '#8a5fd1'], [60, '#ffe08a', '#3f9d8f'], [560, '#b9e3ff', '#e0705a'], [1050, '#d9c2ff', '#4a6fc9'], [1520, '#c9e88f', '#d94f6b']].forEach(([x, w, rf], i) => house(x, GROUND - 90, .5, { wall: tint(w), roof: tint(rf), door: tint('#4a86e8'), num: '', dim: k === 'night', board: o.boards ? 7 : 0 })); }
  layer(1); ctx.fillStyle = g1; ctx.fillRect(-2500, GROUND - 60, 6200, 400); ow(8); ctx.beginPath(); ctx.moveTo(-2500, GROUND - 60); ctx.lineTo(3700, GROUND - 60); ctx.stroke();
  if (o.trees !== false) { tree(-20, GROUND - 60, .95, tint(k === 'dusk' ? '#6d8a4c' : '#58bd5b')); tree(1100, GROUND - 60, 1.05, tint(k === 'dusk' ? '#7d9450' : '#6acb52')); }
  ctx.fillStyle = g2; for (let i = 0; i < 90; i++) { const gx = -2300 + i * 66 + 30 * hash(i), gy = GROUND + 20 + 90 * hash(i + 90); ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 8, gy - 24); ctx.lineTo(gx + 16, gy); ctx.fill(); }
  if (o.path !== false) { ctx.fillStyle = tint('#e6dcec'); ctx.beginPath(); ctx.moveTo(430, GROUND - 40); ctx.lineTo(650, GROUND - 40); ctx.lineTo(760, GROUND + 170); ctx.lineTo(320, GROUND + 170); ctx.fill(); }
  ctx.fillStyle = tint('#d8cfe0'); ctx.fillRect(-2500, GROUND + 165, 6200, 55); ow(7); ctx.strokeRect(-2500, GROUND + 165, 6200, 55); ctx.fillStyle = rd; ctx.fillRect(-2500, GROUND + 220, 6200, 1600); ctx.fillStyle = tint('#ffe35a'); for (let i = 0; i < 23; i++) ctx.fillRect(-2450 + i * 270, GROUND + 420, 140, 22);
}
function bushes(xs, y = 1960, c = '#4aa84f') { layer(1.35); for (const x of xs) { ctx.beginPath(); for (const [a, b, r] of [[0, 0, 120], [-110, 40, 90], [110, 40, 90]]) { ctx.moveTo(x + a + r, y + b); ctx.arc(x + a, y + b, r, 0, TAU); } fillStroke(tint(c), 14); ctx.fillStyle = tint(c); for (const [a, b, r] of [[0, 0, 114], [-110, 40, 84], [110, 40, 84]]) { ctx.beginPath(); ctx.arc(x + a, y + b, r, 0, TAU); ctx.fill(); } } layer(1); }
function banner(text, y) { limb([[40, GROUND + 180], [40, y - 40]], '#8a86a0', 22); limb([[1040, GROUND + 180], [1040, y - 40]], '#8a86a0', 22); const w = 6 * Math.sin(T * 2.2); ctx.beginPath(); ctx.moveTo(40, y - 20); ctx.quadraticCurveTo(540, y + 50 + w, 1040, y - 20); ctx.lineTo(1040, y + 130); ctx.quadraticCurveTo(540, y + 200 + w, 40, y + 130); ctx.closePath(); fillStroke('#ff5a5a'); ctx.fillStyle = '#fff'; ctx.font = '800 92px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 540, y + 86 + w * .6); }
function mailbox(x, y) { limb([[x, y], [x, y - 130]], '#8a5a3a', 22); rr(x - 130, y - 300, 260, 180, 26, '#fff4dc'); ctx.fillStyle = INK; ctx.font = '800 38px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MILLER', x, y - 262); for (let i = 0; i < 6; i++) { const h = i < 2 ? 62 : 42, px = x - 95 + i * 38; ctx.fillStyle = ['#d94f6b', '#5a9c4a', '#7b5cff', '#36b5e0', '#f0a818', '#8a86a0'][i]; ctx.beginPath(); ctx.arc(px, y - 146 - h + 10, 12, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.roundRect(px - 11, y - 146 - h + 24, 22, h - 24, 7); ctx.fill(); } }
function car(x, y, t) {
  ctx.save(); ctx.translate(x, y + 3 * Math.sin(t * 5)); shadow(0, 60, 460);
  ctx.beginPath(); ctx.moveTo(-430, 0); ctx.lineTo(-430, -170); ctx.quadraticCurveTo(-420, -210, -370, -215); ctx.lineTo(-330, -425); ctx.quadraticCurveTo(-320, -455, -280, -455); ctx.lineTo(300, -455); ctx.quadraticCurveTo(330, -455, 345, -425); ctx.lineTo(390, -210); ctx.quadraticCurveTo(440, -200, 440, -150); ctx.lineTo(440, 0); ctx.closePath(); fillStroke('#38b6c9');
  ctx.save(); ctx.beginPath(); ctx.moveTo(-285, -225); ctx.lineTo(-262, -415); ctx.lineTo(285, -415); ctx.lineTo(328, -225); ctx.closePath(); ctx.fillStyle = '#dff6ff'; ctx.fill(); ctx.clip();
  const at = [WT('mom', 1), WT('dad', 1), WT('three', 2), WT('three', 2) + .16, WT('kids', 1)];
  [[-205, 0], [-90, 1], [25, 2], [130, 3], [235, 4]].forEach(([px, i]) => { const a = t - at[i]; if (a < 0) return; const u = 260 * (1 - Math.min(1, back(clamp(a / .2)))); person(px, (MIL[i].adult ? -62 : -132) + u, MIL[i].adult ? .56 : .5, MIL[i], { mouth: 'flat', eyes: t > WT('now') ? (i % 2 ? 'narrow' : 'open') : 'wide', noShadow: 1, brow: 'worry', noLegs: 1 }); });
  ctx.restore(); ow(9); ctx.beginPath(); ctx.moveTo(-285, -225); ctx.lineTo(-262, -415); ctx.lineTo(285, -415); ctx.lineTo(328, -225); ctx.closePath(); ctx.stroke();
  ow(6); ctx.beginPath(); ctx.moveTo(10, -215); ctx.lineTo(10, -20); ctx.stroke(); rr(-60, -165, 50, 14, 7, '#fff', 5); rr(70, -165, 50, 14, 7, '#fff', 5); ell(415, -130, 22, 30, '#ffe35a', 7);
  for (const d of [-270, 270]) { ell(d, 10, 82, 82, '#3a3448'); ell(d, 10, 38, 38, '#d8cfe0', 7); }
  // life on the roof: suitcase, pillow, laundry
  rr(-230, -545, 190, 90, 14, '#c9703a'); rr(-160, -565, 50, 24, 10, 'rgba(0,0,0,0)', 7); rr(0, -520, 160, 65, 30, '#fff'); rr(170, -560, 110, 105, 10, '#b98cff'); ctx.restore();
}
const FL = 1330;
function livingRoom(o = {}) {
  ctx.fillStyle = '#ffdca8'; ctx.fillRect(-1200, -600, 3400, FL + 600); ctx.fillStyle = 'rgba(255,150,110,.22)'; for (let i = -1200; i < 2200; i += 110) ctx.fillRect(i, -600, 46, FL + 600);
  rr(-1200, 1010, 3400, FL - 1010, 0, '#fff1dc', 7); ow(4); for (let i = -1200; i < 2200; i += 90) { ctx.beginPath(); ctx.moveTo(i, 1030); ctx.lineTo(i, FL); ctx.stroke(); }
  ctx.fillStyle = '#c9824a'; ctx.fillRect(-1200, FL, 3400, 1500); ow(4); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-1200, FL + 30 + i * 62); ctx.lineTo(2200, FL + 30 + i * 62); ctx.stroke(); } ow(9); ctx.beginPath(); ctx.moveTo(-1200, FL); ctx.lineTo(2200, FL); ctx.stroke();
  // stairs + cupboard under them (left)
  ctx.beginPath(); ctx.moveTo(-1000, FL); ctx.lineTo(-1000, 420); for (let i = 0; i < 9; i++) { ctx.lineTo(-900 + i * 95, 420 + i * 100); ctx.lineTo(-900 + i * 95, 520 + i * 100); } ctx.lineTo(-45, FL); ctx.closePath(); fillStroke('#e8a765'); ctx.fillStyle = '#e0453a'; for (let i = 0; i < 9; i++) ctx.fillRect(-990 + i * 95 + (i ? -4 : 0), 424 + i * 100, i ? 90 : 86, 16);
  const co = o.cup || 0, cs = o.cupShake || 0; rr(-590, 985, 230, FL - 985, 8, '#8a5a3a'); ctx.fillStyle = '#0c0814'; ctx.fillRect(-575, 1000, 200, FL - 1000);
  if (co > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-575, 1000, 200, FL - 1000); ctx.clip(); eyes(-440, 1170, 26, 34, { mode: 'wide', look: 1 }); ctx.restore(); }
  ctx.save(); ctx.translate(-575 + cs * 7 * Math.sin(T * 80), 0); ctx.scale(1 - .55 * co, 1); rr(0, 1000, 200, FL - 1002, 6, '#c9824a'); rr(26, 1030, 148, 110, 6, 'rgba(0,0,0,.1)', 5); rr(26, 1170, 148, 120, 6, 'rgba(0,0,0,.1)', 5); ell(172, 1155, 11, 11, '#ffd23f', 5); ctx.restore();
  if (co > .5) { for (let i = 0; i < 4; i++) ell(-485 + 2, 1216 + i * 22, 19, 11, '#ffd9b8', 6); }
  // pictures, lamp, window, door
  rr(60, 560, 150, 180, 8, '#fff'); ctx.save(); ctx.beginPath(); ctx.rect(74, 574, 122, 152); ctx.clip(); ctx.fillStyle = '#9fe3ff'; ctx.fillRect(60, 560, 160, 200); person(135, 850, .55, SIS, { noShadow: 1, noLegs: 1 }); ctx.restore();
  const night = o.dark; windowBox(330, 600, 330, 330, night ? '#ff9a6b' : '#8fdcff', () => { ctx.fillStyle = night ? '#6d5a52' : '#7ed15e'; ctx.fillRect(330, 850, 330, 100); });
  if (night) { plank(495, 670, 440, 6); plank(495, 760, 440, -5); plank(495, 865, 440, 4); }
  else for (const [x, d] of [[300, 1], [690, -1]]) { ctx.beginPath(); ctx.moveTo(x, 570); ctx.quadraticCurveTo(x + d * 90, 760, x + d * 10, 960); ctx.lineTo(x - d * 40, 960); ctx.lineTo(x - d * 40, 570); ctx.closePath(); fillStroke('#e0453a'); }
  rr(250, 545, 490, 30, 14, '#a8623a');
  const b = o.bulge || 0; rr(880, 760, 300, FL - 760, 8, '#fff'); ctx.save(); ctx.translate(1030 + 6 * b * Math.sin(T * 90), FL); ctx.scale(1 + .03 * b, 1 + .02 * b); rr(-125, -545, 250, 545, 6, '#3f9d8f'); rr(-90, -505, 180, 180, 8, 'rgba(0,0,0,.12)', 5); rr(-90, -285, 180, 230, 8, 'rgba(0,0,0,.12)', 5); ell(-95, -290, 15, 15, '#ffd23f', 6); ctx.restore();
  rr(1250, 700, 60, 60, 10, '#fff', 6); limb([[1330, FL - 20], [1330, 960]], '#6b5a80', 14); ctx.beginPath(); ctx.moveTo(1250, 970); ctx.lineTo(1410, 970); ctx.lineTo(1370, 840); ctx.lineTo(1290, 840); ctx.closePath(); fillStroke('#ffe08a');
  ctx.fillStyle = '#6fa8ff'; ctx.beginPath(); ctx.ellipse(560, FL + 150, 520, 78, 0, 0, TAU); ctx.fill(); ow(8); ctx.stroke(); ctx.beginPath(); ctx.ellipse(560, FL + 150, 440, 56, 0, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke();
}
function sofa(x) { rr(x - 270, 1010, 540, 230, 50, '#7b5cff'); rr(x - 250, 1160, 500, 130, 30, '#9a80ff'); }
function sofaFront(x) { rr(x - 310, 1090, 100, 215, 40, '#7b5cff'); rr(x + 210, 1090, 100, 215, 40, '#7b5cff'); }
function darken(slits, k = .58) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(18,8,48,' + k + ')'; ctx.fillRect(0, 0, W, H); const v = ctx.createRadialGradient(540, 960, 380, 540, 960, 1150); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(5,0,20,.75)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); if (slits) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,140,80,.13)'; for (const i of [0, 1]) { ctx.beginPath(); ctx.moveTo(420 + i * 190, 0); ctx.lineTo(450 + i * 190, 0); ctx.lineTo(300 + i * 330, H); ctx.lineTo(120 + i * 330, H); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; } }
// ---------- comic words and effects (world coords)
function pow(text, x, y, rot, t, t0, len = .5, size = 120, col = '#ffd23f') { const a = t - t0; if (a < 0 || a > len) return; const s = back(clamp(a / .1)) * (a > len - .1 ? Math.max(.01, (len - a) / .1) : 1); ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D); ctx.scale(Math.max(.01, s), Math.max(.01, s)); ctx.font = `800 ${size}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = size * .26; ctx.strokeText(text, 0, 0); ctx.strokeStyle = '#fff'; ctx.lineWidth = size * .1; ctx.strokeText(text, 0, 0); ctx.fillStyle = col; ctx.fillText(text, 0, 0); ctx.restore(); }
function burst(x, y, r0, r1, col = 'rgba(255,255,255,.85)') { ctx.fillStyle = col; const sd = Math.floor(T * 15); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + hash(i + sd) * .12, q = r0 * (1 + .3 * hash(i * 3 + sd)); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); ctx.lineTo(x + Math.cos(a - .025) * r1, y + Math.sin(a - .025) * r1); ctx.lineTo(x + Math.cos(a + .025) * r1, y + Math.sin(a + .025) * r1); ctx.fill(); } }
function dust(x, y, d) { for (let i = 0; i < 6; i++) { const k = (T * 2.4 + i / 6) % 1; ctx.globalAlpha = 1 - k; ell(x + d * k * 230, y - 30 * k - 14 * (i % 3), 18 + 34 * k, 15 + 28 * k, '#fff', 5); } ctx.globalAlpha = 1; }
function soup() { rr(-38, -4, 76, 78, 10, '#fff4dc', 7); ctx.fillStyle = '#e0453a'; ctx.font = '800 21px Montserrat'; ctx.textAlign = 'center'; ctx.fillText('SOUP', 0, 38); }
function hammer(k) { ctx.save(); ctx.rotate((-70 + 75 * k) * D); limb([[0, 14], [0, -84]], '#b07a4a', 14); rr(-42, -116, 84, 40, 8, '#8a86a0', 7); ctx.restore(); }
function momCarry(x, y, s, p) { person(x, y, s, MOM, { ...p, noArms: 1 }); const b = p.run !== undefined ? -18 * Math.abs(Math.sin(p.run)) * s : 0; person(x + 78 * s, y - 128 * s + b, s * .62, SIS, { noShadow: 1, noLegs: 1, look: p.sisLook || 0, eyes: 'wide', mouth: 'o', brow: 'worry', arms: p.cover ? [[150, 25], [150, 25]] : [[30, 20], [70, 60]], front: 1 }); limb([[x - 56 * s, y - 330 * s + b], [x + 24 * s, y - 210 * s + b], [x + 118 * s, y - 205 * s + b]], MOM.skin, 25 * s); }

// ---------- captions: one white word at a time, black edge
const COL = {};   // scene fills this: { word: '#colour' } makes that caption word big and coloured
function caps(t) { let i = -1; WORDS.forEach((w, k) => { if (t >= w[1]) i = k; }); if (i < 0) return; const [w, t0] = WORDS[i], next = WORDS[i + 1] ? WORDS[i + 1][1] : 1e9; if (t > Math.min(next, t0 + .7)) return; const c = w.replace(/[.,!?]+$/, ''), k = c.toLowerCase().replace(/'/g, ''), a = t - t0, s = a < .07 ? lerp(1.25, 1, a / .07) : 1, sz = COL[k] ? 150 : 122;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, 1560); ctx.scale(s, s); ctx.font = `800 ${sz}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#0d0714'; ctx.lineWidth = sz * .2; ctx.strokeText(c, 0, 0); ctx.fillStyle = COL[k] || '#fff'; ctx.fillText(c, 0, 0); }
function badge(text, t0, t, y = 330) { const a = t - t0; if (a < 0) return; const s = a < .25 ? Math.max(.01, back(a / .25)) : 1 + .02 * Math.sin(a * 6); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, y); ctx.scale(s, s); rr(-430, -85, 860, 170, 46, '#e0262b'); ctx.fillStyle = '#fff'; ctx.font = '800 72px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); }

