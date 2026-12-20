// ##################################################################################################
// #  STICK KIT (Dec 20 2026): hand-drawn stick figures on paper. Boiling lines (still=true stops the boil,  #
// #  used for paused/frozen things), stick() rig, poses, sparks, and paper sets (park, street, home).   #
// ##################################################################################################
const INK = '#16161a', PAPER = '#f8f5ec', GROUND = 1250;
let T = 0;
// ---------- drawing helpers. still = true stops the boil (a paused thing)
function boil(n, s, still) { if (still) return [0, 0]; const b = Math.floor(T * 10); return [(hash(b * 13.7 + n) - .5) * 5 * s, (hash(b * 7.3 + n * 3.1) - .5) * 5 * s]; }
function line(pts, { w = 10, id = 0, still = false, color = INK, close = false, fill = null } = {}) {
  ctx.beginPath(); pts.forEach(([x, y], i) => { const [a, b] = boil(id * 31 + i, 1, still); i ? ctx.lineTo(x + a, y + b) : ctx.moveTo(x + a, y + b); }); if (close) ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.lineWidth = w; ctx.strokeStyle = color; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke();
}
function circle(x, y, r, { w = 10, id = 0, still = false, fill = null, color = INK } = {}) { const [a, b] = boil(id * 17, 1, still); ctx.beginPath(); ctx.arc(x + a, y + b, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (w) { ctx.lineWidth = w; ctx.strokeStyle = color; ctx.stroke(); } }
const rect = (x, y, w, h, o = {}) => line([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { ...o, close: true });
function cookie(x, y, r = 34, still) { circle(x, y, r, { w: 7, fill: '#c98a45', still, id: 900 }); ctx.fillStyle = '#5a3418'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x + Math.cos(i * 2.4) * r * .5, y + Math.sin(i * 2.4) * r * .5, r * .13, 0, TAU); ctx.fill(); } }
// ---------- the stick figure. y = ground. p: f (1 faces right), lean, armL/armR [shoulder, elbow], legL/legR [hip, knee], tilt, face
function stick(x, y, s, p, o = {}) {
  const f = p.f || 1, still = !!o.still, id = o.id || 0, lw = 10 * s, sn = (a) => Math.sin(a * D) * f, cs = (a) => Math.cos(a * D);
  const legs = [p.legL || [8, 0], p.legR || [-8, 0]], hh = Math.max(...legs.map(([a, b]) => 80 * cs(a) + 80 * cs(a - b))) * s;
  const hip = [x, y - hh], lean = p.lean || 0, sh = [hip[0] + 120 * s * sn(lean), hip[1] - 120 * s * cs(lean)], hc = [sh[0] + 52 * s * sn(lean + (p.tilt || 0)), sh[1] - 52 * s * cs(lean + (p.tilt || 0))];
  const col = o.color || INK, L2 = (pts, k) => line(pts, { w: lw, id: id * 10 + k, still, color: col });
  legs.forEach(([a, b], k) => { const kn = [hip[0] + 80 * s * sn(a), hip[1] + 80 * s * cs(a)], ft = [kn[0] + 80 * s * sn(a - b), kn[1] + 80 * s * cs(a - b)]; L2([hip, kn, ft], k); });
  L2([hip, sh], 2);
  const hands = [p.armL || [10, 10], p.armR || [-10, 10]].map(([a, b], k) => { const el = [sh[0] + 62 * s * sn(lean + a), sh[1] + 62 * s * cs(lean + a)], hd = [el[0] + 62 * s * sn(lean + a + b), el[1] + 62 * s * cs(lean + a + b)]; L2([sh, el, hd], 3 + k); return hd; });
  const r = 40 * s; circle(hc[0], hc[1], r, { w: lw, fill: o.skin || PAPER, still, id: id * 10 + 6, color: col });
  // hair and extras
  if (o.hair === 'spike') for (let i = -1; i <= 1; i++) L2([[hc[0] + i * 14 * s, hc[1] - r + 2], [hc[0] + i * 22 * s + 6 * f * s, hc[1] - r - 22 * s]], 7 + i);
  if (o.hair === 'bun') { circle(hc[0] - f * r * .85, hc[1] - r * .7, r * .45, { w: lw * .8, fill: '#b9b9c2', still, id: id * 10 + 8 }); line([[hc[0] - r * .9, hc[1] - r * .3], [hc[0] - r * .5, hc[1] - r * .95], [hc[0] + r * .4, hc[1] - r * 1.02], [hc[0] + r * .95, hc[1] - r * .35]], { w: lw * 1.3, color: '#9c9ca8', still, id: id * 10 + 9 }); }
  if (o.hair === 'long' || o.hair === 'bow') { line([[hc[0] - r * .95, hc[1] - r * .2], [hc[0] - r * 1.1, hc[1] + r * 1.4]], { w: lw, still, color: col, id: id * 10 + 30 }); line([[hc[0] + r * .95, hc[1] - r * .2], [hc[0] + r * 1.1, hc[1] + r * 1.4]], { w: lw, still, color: col, id: id * 10 + 31 }); line([[hc[0] - r, hc[1] - r * .2], [hc[0] - r * .4, hc[1] - r * 1.05], [hc[0] + r * .5, hc[1] - r * 1.05], [hc[0] + r, hc[1] - r * .2]], { w: lw, still, color: col, id: id * 10 + 32 }); }
  if (o.hair === 'bow') { ctx.fillStyle = '#e0262b'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(hc[0] + r * .5, hc[1] - r * .95); ctx.lineTo(hc[0] + r * .5 + d * r * .45, hc[1] - r * 1.25); ctx.lineTo(hc[0] + r * .5 + d * r * .45, hc[1] - r * .65); ctx.closePath(); ctx.fill(); } }
  if (o.hair === 'wig') { const lift = o.wigLift || 0; ctx.save(); ctx.translate(hc[0], hc[1] - r * .55 - lift); ctx.rotate(lift * .004); ctx.beginPath(); ctx.ellipse(0, 0, r * 1.05, r * .55, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#6b3a1f'; ctx.fill(); ctx.lineWidth = lw * .6; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); }
  if (o.crown) { ctx.beginPath(); const cy = hc[1] - r * 1.05; ctx.moveTo(hc[0] - r * .6, cy); ctx.lineTo(hc[0] - r * .7, cy - r * .7); ctx.lineTo(hc[0] - r * .25, cy - r * .35); ctx.lineTo(hc[0], cy - r * .85); ctx.lineTo(hc[0] + r * .25, cy - r * .35); ctx.lineTo(hc[0] + r * .7, cy - r * .7); ctx.lineTo(hc[0] + r * .6, cy); ctx.closePath(); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.lineWidth = 5 * s; ctx.strokeStyle = col; ctx.stroke(); }
  // face (front-ish, eyes shifted toward f)
  const ex = hc[0] + f * r * .22, ey = hc[1] - r * .08, face = p.face || 'smile';
  if (o.glasses) { for (const d of [-1, 1]) circle(ex + d * r * .36, ey, r * .3, { w: 4 * s, still, id: id * 10 + 20 + d }); line([[ex - r * .06, ey], [ex + r * .06, ey]], { w: 4 * s, still }); }
  ctx.fillStyle = col;
  for (const d of [-1, 1]) { if (face === 'wink' && d === 1) line([[ex + d * r * .36 - 7 * s, ey], [ex + d * r * .36 + 7 * s, ey]], { w: 5 * s, still }); else if (face === 'shock') circle(ex + d * r * .36, ey, 7 * s, { w: 3 * s, fill: PAPER, still, id: 50 + d }); else { ctx.beginPath(); ctx.arc(ex + d * r * .36 + (p.look || 0) * 4 * s, ey, 5.5 * s, 0, TAU); ctx.fill(); } }
  if (face === 'angry' || face === 'sly') for (const d of [-1, 1]) line([[ex + d * r * .2, ey - r * .28 + (face === 'sly' ? 0 : 0)], [ex + d * r * .55, ey - r * (face === 'sly' ? .3 : .45)]], { w: 4 * s, still });
  const my = hc[1] + r * .42;
  ctx.lineWidth = 5 * s; ctx.strokeStyle = col; ctx.beginPath();
  if (face === 'shock' || face === 'o') ctx.arc(ex, my, r * .16, 0, TAU);
  else if (face === 'talk') ctx.ellipse(ex, my, r * .2, r * .14, 0, 0, TAU);
  else if (face === 'chew') ctx.ellipse(ex, my, r * .22, Math.floor(T * 8) % 2 ? r * .05 : r * .12, 0, 0, TAU);
  else if (face === 'flat') { ctx.moveTo(ex - r * .2, my); ctx.lineTo(ex + r * .2, my); }
  else if (face === 'grin' || face === 'sly' || face === 'wink') { ctx.moveTo(ex - r * .3, my - r * .08); ctx.quadraticCurveTo(ex, my + r * .3, ex + r * .32, my - r * .14); }
  else ctx.arc(ex, my - r * .12, r * .22, .15 * Math.PI, .85 * Math.PI);
  ctx.stroke();
  return { hands, head: hc, r };
}
const STAND = (t, s = 0) => ({ armL: [12 + 3 * Math.sin(t * 3 + s), 12], armR: [-10 - 3 * Math.sin(t * 3 + s), 12], legL: [8, 0], legR: [-8, 0], lean: 1.5 * Math.sin(t * 2 + s) });
const SNAPPOSE = (t, at) => { const k = smooth(at - .35, at - .05, t) * (1 - smooth(at + .5, at + .9, t)); return { ...STAND(t), armR: [lerp(-10, 150, k), lerp(12, -30, k)] }; };
const SIT = (t) => ({ legL: [88, 88], legR: [84, 84], armL: [40, -70], armR: [30, -64], lean: 8 });
const RUN = (t) => { const s = Math.sin(t * 11); return { legL: [40 * s, 50 + 40 * s], legR: [-40 * s, 50 - 40 * s], armL: [-50 * s, -70], armR: [50 * s, -70], lean: 14 }; };
function sparks(x, y, t, at) { const a = t - at; if (a < 0 || a > .3) return; for (let i = 0; i < 8; i++) { const an = i * TAU / 8, r0 = 30 + a * 200, r1 = r0 + 40; line([[x + Math.cos(an) * r0, y + Math.sin(an) * r0], [x + Math.cos(an) * r1, y + Math.sin(an) * r1]], { w: 7, color: '#e0262b', still: true }); } }
// ---------- sets
function paper() { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = 'rgba(80,120,200,.10)'; ctx.lineWidth = 3; for (let y = 140; y < H; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } }
function ground(still) { line([[-400, GROUND], [200, GROUND + 6], [700, GROUND - 4], [1500, GROUND + 3]], { w: 9, still, id: 1 }); }
function park(still, tt) {
  ground(still); circle(860, 430, 70, { w: 9, fill: '#ffd23f', still, id: 2 });
  for (let i = 0; i < 10; i++) { const an = i * TAU / 10; line([[860 + Math.cos(an) * 95, 430 + Math.sin(an) * 95], [860 + Math.cos(an) * 125, 430 + Math.sin(an) * 125]], { w: 7, still, id: 3 + i }); }
  line([[170, GROUND], [180, 880]], { w: 14, still, id: 20 }); for (let i = 0; i < 7; i++) circle(180 + Math.cos(i) * 90, 800 + Math.sin(i * 1.7) * 60, 75, { w: 9, fill: '#bfe3a6', still, id: 21 + i });
}
function birds(tt, still) { for (let i = 0; i < 6; i++) { const x = (hash(i) * 1400 + tt * 160) % 1500 - 200, y = 300 + hash(i + 9) * 380, fl = Math.sin(tt * 12 + i * 2) * 22; line([[x - 36, y - fl], [x, y + 10], [x + 36, y - fl]], { w: 8, still, id: 40 + i }); } }
function rain(tt, still) { ctx.globalAlpha = .7; for (let i = 0; i < 70; i++) { const x = hash(i * 3) * 1300 - 100, y = (hash(i * 5) * 2200 + tt * 1500) % 2200 - 300; line([[x, y], [x - 8, y + (still ? 34 : 70)]], { w: 6, color: '#4a7fe0', still: true }); } ctx.globalAlpha = 1; }
function street(still) { ground(still); line([[860, GROUND], [860, 640], [760, 600]], { w: 14, still, id: 60 }); circle(740, 625, 28, { w: 8, fill: '#ffd23f', still, id: 61 }); for (const x of [-80, 260]) rect(x, 820, 300, 430, { w: 9, still, id: 62 + x }); }
function home(still, photo = '1962') {
  ground(still); rect(90, 560, 260, 300, { w: 9, still, id: 70, fill: '#dcecff' }); line([[220, 560], [220, 860]], { w: 7, still, id: 71 }); line([[90, 710], [350, 710]], { w: 7, still, id: 72 });
  if (photo) { rect(560, 600, 170, 130, { w: 8, still, id: 73 }); ctx.font = '800 40px Archivo'; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(photo, 645, 680); }   // the photo on the wall (clue)
}
function armchair(x, still) { rect(x - 120, GROUND - 230, 40, 230, { w: 9, still, id: 80 }); rect(x - 120, GROUND - 130, 250, 60, { w: 9, still, id: 81, fill: '#f2c2c2' }); rect(x + 90, GROUND - 170, 40, 170, { w: 9, still, id: 82 }); }
function table(x, still, cookies = 1) { line([[x - 110, GROUND - 160], [x + 110, GROUND - 160]], { w: 11, still, id: 85 }); line([[x - 90, GROUND - 160], [x - 90, GROUND]], { w: 9, still, id: 86 }); line([[x + 90, GROUND - 160], [x + 90, GROUND]], { w: 9, still, id: 87 }); line([[x - 60, GROUND - 168], [x + 60, GROUND - 168]], { w: 7, still, id: 88 }); for (let i = 0; i < cookies; i++) cookie(x + i * 40 - 10, GROUND - 195, 30, still); }
function pausedOverlay(t, strong) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = strong ? 'rgba(40,60,140,.26)' : 'rgba(60,100,190,.14)'; ctx.fillRect(0, 0, W, H);
  if (strong) { ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let y = (t * 300) % 12; y < H; y += 12) ctx.fillRect(0, y, W, 3); }
  ctx.fillStyle = '#e0262b'; ctx.fillRect(70, 150, 26, 80); ctx.fillRect(112, 150, 26, 80); ctx.font = '800 64px Montserrat'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('PAUSED', 162, 192);
}
// a word floating above someone's head (word1). blink 0..1 flashes it
function wordTag(x, y, text, color = INK, blink = 0, s = 1) {
  if (blink && Math.floor(T * 8) % 2) return; ctx.save(); ctx.translate(x, y + 6 * Math.sin(T * 3 + x)); ctx.scale(s, s);
  ctx.font = '800 54px Montserrat'; const w = ctx.measureText(text).width + 50; ctx.fillStyle = '#fffef8'; ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -40, w, 80, 24); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3); ctx.restore();
}
function pencil(x, y, ang, eraser = false) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.rect(-14, -150, 28, 130); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff9ec7'; ctx.beginPath(); ctx.rect(-14, -180, 28, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f2d2a0'; ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(14, -20); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); if (eraser) { ctx.fillStyle = '#ff6fa8'; ctx.fillRect(-14, -180, 28, 30); } ctx.restore(); }
function stickDog(x, y, s, still, wag = 0) { line([[x - 70 * s, y - 80 * s], [x + 60 * s, y - 80 * s]], { w: 10 * s, still, id: 600 }); for (const dx of [-60, -35, 40, 60]) line([[x + dx * s, y - 80 * s], [x + (dx + 5) * s, y]], { w: 9 * s, still, id: 601 + dx });
  circle(x + 95 * s, y - 120 * s, 38 * s, { w: 9 * s, fill: PAPER, still, id: 610 }); line([[x + 70 * s, y - 150 * s], [x + 60 * s, y - 100 * s]], { w: 9 * s, still, id: 611 }); line([[x - 70 * s, y - 80 * s], [x - 110 * s, y - 130 * s + wag * 20 * s]], { w: 9 * s, still, id: 612 });
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x + 108 * s, y - 128 * s, 5 * s, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x + 132 * s, y - 115 * s, 8 * s, 0, TAU); ctx.fill(); }
// reveal a drawing left-to-right like it's being drawn: call before, then restore with ctx.restore()
function drawOn(x, y, w, h, k) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w * clamp(k), h); ctx.clip(); }
// 3-second openers for stick figures (person: vary them). kind: squats | spin | windmill
function stickOpener(kind, t, x, o, s = 1.25) {
  if (kind === 'spin') { const ph = t * 9; ctx.save(); ctx.translate(x, 0); ctx.scale(Math.cos(ph) || .01, 1); ctx.translate(-x, 0); const m = stick(x, GROUND, s, { ...STAND(t), armL: [100, 0], armR: [-100, 0], legL: [20, 0], legR: [-20, 0], face: 'grin', f: Math.cos(ph) > 0 ? 1 : -1 }, o); ctx.restore(); return m; }
  if (kind === 'windmill') { const a = t * 900; return stick(x, GROUND - 30 * Math.abs(Math.sin(t * 12)), s, { armL: [a % 360, 0], armR: [(a + 180) % 360, 0], legL: [25 * Math.sin(t * 24), 10], legR: [-25 * Math.sin(t * 24), 10], lean: 0, face: 'o' }, o); }
  const k = squatK(t); return stick(x, GROUND, s, { legL: [80 * k, 140 * k], legR: [70 * k, 130 * k], armL: [90 * k + 10, -20 * k], armR: [90 * k - 10, -20 * k], lean: 28 * k, face: k > .5 ? 'angry' : 'grin' }, o);
}
function bathroom(dark) { ground(false); rect(470, 520, 560, 700, { w: 12, fill: dark ? '#1a2036' : '#cfe4f6', id: 95 }); line([[440, 1220], [1060, 1220]], { w: 14, id: 96 }); }
function bubbleWord(x, y, text, color = INK, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fffef8'; ctx.strokeStyle = INK; ctx.lineWidth = 6; for (const [a, b, r] of [[-60, 0, 60], [0, -20, 70], [60, 0, 60], [0, 25, 55]]) { ctx.beginPath(); ctx.arc(a, b, r, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(0, 0, 110, 55, 0, 0, TAU); ctx.fill();
  for (const [a, b, r] of [[-70, 90, 14], [-95, 125, 8]]) { ctx.beginPath(); ctx.arc(a, b, r, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.font = `800 ${text.length > 9 ? 34 : 48}px Montserrat`; ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 0); ctx.restore(); }
