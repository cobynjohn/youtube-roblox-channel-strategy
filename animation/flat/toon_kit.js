// ##################################################################################################
// #  TOON KIT (Dec 20 2026): flat pastel cartoon. Outlined shapes, eyes/mouths, kid(), dog(), mom(),        #
// #  thought bubble() + ICONs, and the pastel bedroom set().                                          #
// ##################################################################################################
// ##################################################################################################
let OUT = '#2b1d3a'; const FLOOR = 1330;
let ow = (w = 9) => { ctx.lineWidth = w; ctx.strokeStyle = OUT; ctx.lineJoin = ctx.lineCap = 'round'; };
function fillStroke(fill, w = 9) { ctx.fillStyle = fill; ctx.fill(); ow(w); ctx.stroke(); }
function ell(x, y, rx, ry, fill, w = 9, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), rot, 0, TAU); fillStroke(fill, w); }
function rr(x, y, w, h, r, fill, lw = 9) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); fillStroke(fill, lw); }
function limb(pts, color, w) { ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineWidth = w + 18; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = color; ctx.stroke(); }
function shadow(x, y, rx) { ctx.fillStyle = 'rgba(60,30,80,.18)'; ctx.beginPath(); ctx.ellipse(x, y, rx, rx * .18, 0, 0, TAU); ctx.fill(); }
function eyes(x, y, r, gap, o = {}) {   // o.look [-1..1], o.mode open|blink|narrow|happy|sparkle|wide
  for (const d of [-1, 1]) {
    const ex = x + d * gap;
    if (o.mode === 'blink' || o.mode === 'happy') { ow(8); ctx.beginPath(); if (o.mode === 'happy') ctx.arc(ex, y + r * .3, r * .7, 1.15 * Math.PI, 1.85 * Math.PI); else { ctx.moveTo(ex - r * .8, y); ctx.lineTo(ex + r * .8, y); } ctx.stroke(); continue; }
    const ry = o.mode === 'narrow' ? r * .45 : o.mode === 'wide' ? r * 1.2 : r;
    ell(ex, y, r, ry, '#ffffff', 7);
    const lx = (o.look || 0) * r * .35, ly = (o.lookY || 0) * r * .3, pr = o.mode === 'wide' ? r * .35 : r * .55;
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(ex + lx, y + ly, pr, Math.min(pr, ry * .8), 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + lx + pr * .35, y + ly - pr * .4, pr * .32, 0, TAU); ctx.fill();
    if (o.mode === 'sparkle') { ctx.fillStyle = '#ffd23f'; star(ex + lx, y + ly, pr * .7); }
    if (o.mode === 'narrow') { ow(8); ctx.beginPath(); ctx.moveTo(ex - r * 1.1, y - r * .55 + d * 0); ctx.lineTo(ex + r * 1.1, y - r * .55 - d * r * .25); ctx.stroke(); }
  }
}
function star(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); ctx.fill(); }
function mouth(x, y, w, mode) { if (mode === 'none') return;
  ow(8); ctx.beginPath();
  if (mode === 'talk' || mode === 'laugh') { ctx.ellipse(x, y + w * .1, w * .5, mode === 'laugh' ? w * .45 : w * .3, 0, 0, TAU); fillStroke('#a3324a', 7); ctx.fillStyle = '#ff8fa8'; ctx.beginPath(); ctx.ellipse(x, y + w * .3, w * .28, w * .12, 0, 0, TAU); ctx.fill(); return; }
  if (mode === 'o') { ctx.ellipse(x, y + w * .1, w * .22, w * .28, 0, 0, TAU); fillStroke('#a3324a', 7); return; }
  if (mode === 'flat') { ctx.moveTo(x - w * .4, y); ctx.lineTo(x + w * .4, y); }
  else if (mode === 'smirk') { ctx.moveTo(x - w * .4, y + w * .05); ctx.quadraticCurveTo(x + w * .1, y + w * .2, x + w * .45, y - w * .2); }
  else if (mode === 'chew') { ctx.ellipse(x, y, w * .3, Math.floor(T * 8) % 2 ? w * .08 : w * .2, 0, 0, TAU); }
  else { ctx.moveTo(x - w * .45, y - w * .05); ctx.quadraticCurveTo(x, y + w * .45, x + w * .45, y - w * .05); }
  ctx.stroke();
}
let T = 0;
// ---------- the kid (me). p: squat 0..1, sit 0..1, arms [L, R] angle from down (deg, + = outward), eyes, mouth, look, bob, collar
function kid(x, y, s, p = {}) {
  const sq = p.squat || 0, sit = p.sit || 0, bob = p.bob || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + .08 * sq), s * (1 - .1 * sq)); shadow(0, 0, 120);
  const hip = -150 + 70 * sq + 85 * sit + bob;
  if (sit > .5) { limb([[-40, hip], [-90, -18], [-150, -12]], '#3a5aa8', 34); limb([[40, hip], [90, -18], [150, -12]], '#3a5aa8', 34); }
  else { limb([[-38, hip], [-48 - 40 * sq, hip + 75 - 20 * sq], [-40, -10]], '#3a5aa8', 34); limb([[38, hip], [48 + 40 * sq, hip + 75 - 20 * sq], [40, -10]], '#3a5aa8', 34); ell(-46, -10, 34, 18, '#ff5a5a', 8); ell(46, -10, 34, 18, '#ff5a5a', 8); }
  const sh = hip - 140, [aL, aR] = p.arms || [20, 20];
  limb([[-55, sh + 30], [-55 - 100 * Math.sin(aL * D), sh + 30 + 100 * Math.cos(aL * D)]], '#f5c79f', 30);
  limb([[55, sh + 30], [55 + 100 * Math.sin(aR * D), sh + 30 + 100 * Math.cos(aR * D)]], '#f5c79f', 30);
  rr(-70, sh, 140, 150, 50, '#3fc1b0');
  if (p.collar) { rr(-52, sh - 8, 104, 26, 13, '#e0262b', 7); ell(0, sh + 26, 13, 13, '#ffd23f', 6); }
  const hy = sh - 105 + (p.tilt || 0) * 0;
  ctx.save(); ctx.translate(0, hy); ctx.rotate((p.tilt || 0) * D);
  ell(0, 0, 118, 108, '#f5c79f');
  ctx.beginPath(); ctx.moveTo(-118, -10); ctx.bezierCurveTo(-120, -120, 120, -130, 118, -10); ctx.bezierCurveTo(90, -50, 40, -70, 0, -40); ctx.bezierCurveTo(-40, -70, -90, -40, -118, -10); fillStroke('#6b3a1f', 8);
  if (p.dogEars) { ell(-110, 10, 30, 62, '#c98a45', 8, .3); ell(110, 10, 30, 62, '#c98a45', 8, -.3); }
  eyes(0, 10, 30, 44, { mode: p.eyes || 'open', look: p.look || 0, lookY: p.lookY || 0 });
  ctx.fillStyle = 'rgba(255,110,140,.45)'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(d * 78, 46, 20, 12, 0, 0, TAU); ctx.fill(); }
  mouth(0, 60, 56, p.mouth || 'smile');
  ctx.restore(); ctx.restore();
  return { head: [x, y + hy * s], hand: [x + (55 + 100 * Math.sin(aR * D)) * s, y + (sh + 130) * s] };
}
// ---------- Biscuit. p: stand 0..1 (on two legs), f facing (1 = right), eyes, mouth, wag, paw (raised front paw 0..1), sock
function dog(x, y, s, p = {}) {
  const st = p.stand || 0, f = p.f || 1, wag = Math.sin(T * (p.wagSpeed || 14)) * (p.wag ?? 1);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s); shadow(0, 0, 140);
  const by = lerp(-110, -230, st), bodyRot = lerp(0, -1.45, st);
  // tail
  ctx.save(); ctx.translate(lerp(-120, -30, st), lerp(by - 20, -60, st)); ctx.rotate(-.6 + wag * .5); limb([[0, 0], [-40, -50], [-30, -100]], '#f0b85a', 26); ctx.restore();
  // back legs
  limb([[-70 * (1 - st) - 20 * st, by + 30], [-80 * (1 - st) - 30 * st, -12]], '#e8a84a', 30); limb([[-40 * (1 - st) + 30 * st, by + 30], [-40 * (1 - st) + 40 * st, -12]], '#f0b85a', 30);
  ctx.save(); ctx.translate(0, by); ctx.rotate(bodyRot); ell(0, 0, 135, 78, '#f0b85a'); ell(10, 30, 70, 34, '#fff1d6', 0); ctx.restore();
  // front legs / arms
  const sx = lerp(85, 10, st), sy = lerp(by + 20, by - 110, st), pw = p.paw || 0;
  if (st < .5) { limb([[sx - 20, sy], [sx - 25, -12]], '#e8a84a', 30); limb([[sx + 15, sy], [sx + 15 + 60 * pw, -12 - 120 * pw]], '#f0b85a', 30); }
  else { limb([[sx - 20, sy], [sx - 50, sy + 120]], '#e8a84a', 30); limb([[sx + 10, sy], [sx + 70 + 50 * pw, sy + 100 - 200 * pw]], '#f0b85a', 30); }
  // head
  const hx = lerp(150, 30, st), hy = lerp(by - 90, by - 250, st);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate((p.tilt || 0) * D);
  ell(-70, 10 + wag * 4, 34, 72, '#a86a2a', 8, .35); ell(0, 0, 100, 92, '#f0b85a'); ell(70, 12 - wag * 4, 34, 72, '#a86a2a', 8, -.35);
  ell(0, 50, 60, 40, '#fff1d6', 7); ell(0, 22, 22, 15, OUT, 0);
  eyes(0, -18, 24, 40, { mode: p.eyes || 'open', look: (p.look || 0) * f, lookY: p.lookY || 0 });
  mouth(0, 66, 46, p.mouth || 'smile');
  if (p.sock) { ctx.save(); ctx.translate(30, 80); ctx.rotate(.4); rr(-20, -10, 40, 110, 18, '#ffffff', 7); rr(-20, 70, 70, 40, 18, '#ffffff', 7); ctx.fillStyle = '#e0262b'; ctx.fillRect(-18, 0, 36, 14); ctx.restore(); }
  if (p.treat) { ctx.save(); ctx.translate(140, -40); bone(0, 0, .8); ctx.restore(); }
  ctx.restore(); ctx.restore();
  return { head: [x + hx * s * f, y + hy * s], paw: [x + (sx + 120) * s * f, y + (sy - 90) * s] };
}
function bone(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.roundRect(-50, -14, 100, 28, 14); for (const a of [-1, 1]) for (const b of [-1, 1]) { ctx.moveTo(a * 52 + 18, b * 16); ctx.arc(a * 52, b * 16, 18, 0, TAU); } fillStroke('#fff4dc', 7); ctx.restore(); }
function mom(x, y, s, p = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (!p.noShadow) shadow(0, 0, 120);
  limb([[-30, -170], [-36, -10]], '#f5c79f', 30); limb([[30, -170], [36, -10]], '#f5c79f', 30);
  ctx.beginPath(); ctx.moveTo(-60, -360); ctx.lineTo(60, -360); ctx.lineTo(100, -150); ctx.lineTo(-100, -150); ctx.closePath(); fillStroke(p.dress || '#ff7eb6');
  limb([[-60, -340], [-110, -250]], '#f5c79f', 28); limb([[60, -340], [120, -380 + 30 * Math.sin(T * 9)]], '#f5c79f', 28);
  ell(0, -460, 100, 95, '#f5c79f'); ctx.beginPath(); ctx.moveTo(-104, -440); ctx.bezierCurveTo(-130, -600, 130, -600, 104, -440); ctx.lineTo(116, -330); ctx.lineTo(70, -400); ctx.bezierCurveTo(40, -480, -40, -480, -70, -400); ctx.lineTo(-116, -330); ctx.closePath(); fillStroke(p.hair || '#7a3f1f');
  eyes(0, -460, 24, 38, { mode: p.eyes || 'happy', look: p.look || 0 }); mouth(0, -410, 48, p.mouth || 'smile');
  ctx.restore();
}
function bubble(x, y, t0, t, draw, w = 330, h = 250) {   // thought bubble that pops in at t0
  const a = t - t0; if (a < 0) return; const s = a < .2 ? Math.max(.01, back(a / .2)) : 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ctx.moveTo(Math.cos(an) * w * .5 + 60, Math.sin(an) * h * .45); ctx.arc(Math.cos(an) * w * .42, Math.sin(an) * h * .38, 62, 0, TAU); } fillStroke('#ffffff', 8);
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(0, 0, w * .46, h * .4, 0, 0, TAU); ctx.fill();
  ell(-w * .3, h * .62, 26, 22, '#fff', 7); ell(-w * .4, h * .85, 14, 12, '#fff', 6);
  draw(); ctx.restore();
}
const ICON = {
  food: () => { ctx.beginPath(); ctx.moveTo(-90, -10); ctx.lineTo(90, -10); ctx.lineTo(60, 60); ctx.lineTo(-60, 60); ctx.closePath(); fillStroke('#e0262b', 8); for (let i = 0; i < 5; i++) ell(-50 + i * 25, -22, 18, 14, '#a8672a', 5); },
  ball: () => { ell(0, 0, 70, 70, '#7dd23f', 8); ow(6); ctx.beginPath(); ctx.arc(-70, 0, 60, -.9, .9); ctx.stroke(); ctx.beginPath(); ctx.arc(70, 0, 60, Math.PI - .9, Math.PI + .9); ctx.stroke(); },
  squirrel: () => { ell(40, -10, 40, 70, '#a8672a', 7, .4); ell(-20, 20, 45, 50, '#c98a45', 7); ell(-35, -40, 30, 28, '#c98a45', 7); ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(-45, -45, 6, 0, TAU); ctx.fill(); },
  me: () => { ell(-62, 0, 20, 44, '#c98a45', 6, .3); ell(62, 0, 20, 44, '#c98a45', 6, -.3); ell(0, 0, 64, 60, '#f5c79f', 7); ctx.beginPath(); ctx.moveTo(-64, -6); ctx.bezierCurveTo(-64, -70, 64, -70, 64, -6); ctx.bezierCurveTo(30, -36, -30, -36, -64, -6); fillStroke('#6b3a1f', 6); eyes(0, 6, 13, 24, {}); ctx.fillStyle = '#e0262b'; ctx.fillRect(-40, 66, 80, 18); },
  walk: () => { ctx.font = '800 64px Montserrat'; ctx.fillStyle = OUT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('WALK', 0, -30); ctx.font = '800 46px Montserrat'; ctx.fillStyle = '#e0262b'; ctx.fillText('THE HUMAN', 0, 34); },
};
function room(dark = 0) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#20142c'; ctx.fillRect(0, 0, W, H);
}
function set(dark) {   // bedroom in world coords (about -300..1400 wide)
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#c9b6ff'); g.addColorStop(1, '#efd9ff'); ctx.fillStyle = g; ctx.fillRect(-800, -400, 2800, FLOOR + 400);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (let x = -800; x < 2000; x += 120) ctx.fillRect(x, -400, 50, FLOOR + 400);
  ctx.fillStyle = '#ffc9a3'; ctx.fillRect(-800, FLOOR, 2800, 1400); ow(9); ctx.beginPath(); ctx.moveTo(-800, FLOOR); ctx.lineTo(2000, FLOOR); ctx.stroke();
  rr(60, 520, 330, 380, 30, '#9fe3ff'); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(180, 640, 80, 40, 0, 0, TAU); ctx.ellipse(250, 620, 60, 36, 0, 0, TAU); ctx.fill(); ow(9); ctx.beginPath(); ctx.moveTo(225, 520); ctx.lineTo(225, 900); ctx.moveTo(60, 710); ctx.lineTo(390, 710); ctx.stroke();
  rr(1150, 560, 300, FLOOR - 560, 20, '#ffffff'); rr(1180, 590, 240, FLOOR - 590, 12, '#b98cff', 7); ell(1390, 980, 12, 12, '#ffd23f', 5);   // door (Mom)
  rr(-560, 1080, 560, 250, 40, '#6fa8ff'); rr(-560, 1000, 160, 100, 30, '#ffffff');   // bed
  ctx.fillStyle = '#ff9ec7'; ctx.beginPath(); ctx.ellipse(560, FLOOR + 120, 420, 70, 0, 0, TAU); ctx.fill();
  if (dark) { ctx.fillStyle = `rgba(30,10,60,${.45 * dark})`; ctx.fillRect(-800, -400, 2800, 3000); }
}
// 3-second openers for the cartoon kid (person: vary them). kind: squats | spin | jitter
function kidOpener(kind, t, x) {
  if (kind === 'spin') { ctx.save(); ctx.translate(x, 0); ctx.scale(Math.cos(t * 9) || .01, 1); ctx.translate(-x, 0); kid(x, FLOOR + 20, 1, { arms: [100, 100], eyes: 'happy', mouth: 'laugh' }); ctx.restore(); return; }
  if (kind === 'jitter') { const j = Math.abs(Math.sin(t * 11)); kid(x + 18 * Math.sin(t * 37), FLOOR + 20 - 160 * j, 1, { squat: 1 - j, arms: [150 - 60 * j, 150 - 60 * j], eyes: 'wide', mouth: 'o' }); return; }
  const k = squatK(t); kid(x, FLOOR + 20, 1, { squat: k, arms: [lerp(20, 80, k), lerp(20, 80, k)], eyes: k > .5 ? 'blink' : 'open', mouth: k > .5 ? 'o' : 'laugh' });
}
