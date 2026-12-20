// ##################################################################################################
// #  SCENE   "I Can Pause Time" (new series, Dec 20 2026). NEW STYLE: hand-drawn stick figures on     #
// #  paper (the viral "stickman comedy" look): black boiling lines, one colour accent per prop.      #
// #  One kid, one power: snapping pauses time. Twist: Grandma keeps moving; she has paused time      #
// #  since 1962, eats my cookie and says "your turn". Last word "Snap." loops into the first line.   #
// #  Paused world = blue tint + PAUSED badge + the lines stop boiling (only Grandma still wiggles).  #
// ##################################################################################################
const INK = '#16161a', PAPER = '#f8f5ec', GROUND = 1250;
let T = 0;
const SNAP1 = WT('snap', 1), SNAP2 = WT('snap', 2), SNAP3 = WT('snap', 3), SNAP4 = WT('snapped', 1), GSNAP = WT('snapped', 2), LAST = WT('snap', 4);
const EAT = WT('eat'), TAG = WT('tag');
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
function home(still) {
  ground(still); rect(90, 560, 260, 300, { w: 9, still, id: 70, fill: '#dcecff' }); line([[220, 560], [220, 860]], { w: 7, still, id: 71 }); line([[90, 710], [350, 710]], { w: 7, still, id: 72 });
  rect(560, 600, 170, 130, { w: 8, still, id: 73 }); ctx.font = '800 40px Archivo'; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText('1962', 645, 680);   // the photo on the wall (clue)
}
function armchair(x, still) { rect(x - 120, GROUND - 230, 40, 230, { w: 9, still, id: 80 }); rect(x - 120, GROUND - 130, 250, 60, { w: 9, still, id: 81, fill: '#f2c2c2' }); rect(x + 90, GROUND - 170, 40, 170, { w: 9, still, id: 82 }); }
function table(x, still, cookies = 1) { line([[x - 110, GROUND - 160], [x + 110, GROUND - 160]], { w: 11, still, id: 85 }); line([[x - 90, GROUND - 160], [x - 90, GROUND]], { w: 9, still, id: 86 }); line([[x + 90, GROUND - 160], [x + 90, GROUND]], { w: 9, still, id: 87 }); line([[x - 60, GROUND - 168], [x + 60, GROUND - 168]], { w: 7, still, id: 88 }); for (let i = 0; i < cookies; i++) cookie(x + i * 40 - 10, GROUND - 195, 30, still); }
function pausedOverlay(t, strong) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = strong ? 'rgba(40,60,140,.26)' : 'rgba(60,100,190,.14)'; ctx.fillRect(0, 0, W, H);
  if (strong) { ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let y = (t * 300) % 12; y < H; y += 12) ctx.fillRect(0, y, W, 3); }
  ctx.fillStyle = '#e0262b'; ctx.fillRect(70, 150, 26, 80); ctx.fillRect(112, 150, 26, 80); ctx.font = '800 64px Montserrat'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('PAUSED', 162, 192);
}
// ---------- shots (camera: [t, cx, cy, zoom, rot])
const SHOTS = [
  { t0: 0, set: 'park', cam: [[0, 540, 1050, 1.7, 0], [3, 540, 1050, 1.9, 0]] },
  { t0: 3, set: 'birds', cam: [[3, 540, 880, 1.2, -1], [L(2), 540, 860, 1.3, 1]] },
  { t0: L(2), set: 'rain', cam: [[L(2), 500, 1030, 1.6, 1], [L(3), 500, 1010, 1.75, -1]] },
  { t0: L(3), set: 'sneeze', cam: [[L(3), 540, 1040, 1.65, 0], [L(4), 560, 1040, 1.85, 1]] },
  { t0: L(4), set: 'tag', cam: [[L(4), 520, 1030, 1.55, 0], [EAT, 540, 1030, 1.7, 0]] },
  { t0: EAT - .1, set: 'cookie', cam: [[EAT, 520, 1040, 1.5, 0], [L(5), 500, 1040, 1.7, 0]] },
  { t0: L(5), set: 'gran', cam: [[L(5), 540, 1030, 1.45, 0], [L(6), 560, 1030, 1.55, 0]] },
  { t0: L(6), set: 'gran', cam: [[L(6), 700, 930, 1.9, 0], [L(7), 700, 910, 2.2, 0]] },
  { t0: L(7), set: 'gran', cam: [[L(7), 640, 960, 1.5, 0], [L(8), 640, 960, 1.6, 0]] },
  { t0: L(8), set: 'gran', cam: [[L(8), 540, 1030, 1.45, 0], [L(9), 540, 1030, 1.55, 0]] },
  { t0: L(9), set: 'gran', cam: [[L(9), 650, 860, 1.8, 0], [L(10), 650, 860, 2.0, -2]] },
  { t0: L(10), set: 'gran', cam: [[L(10), 460, 1020, 1.6, 0], [L(11), 450, 1000, 1.75, 0]] },
  { t0: L(11), set: 'gran', cam: [[L(11), 520, 800, 2.6, 0], [L(12), 520, 800, 3.0, 0]] },
  { t0: L(12), set: 'gran', cam: [[L(12), 430, 820, 2.0, 0], [L(13), 430, 820, 2.3, 0]] },
  { t0: L(13), set: 'gran', cam: [[L(13), 470, 790, 3.4, 0], [L(14), 470, 790, 4.0, 2]] },
  { t0: L(14), set: 'park', cam: [[L(14), 540, 1050, 1.9, 0], [TOTAL, 540, 1050, 1.7, 0]] },
];
const caps = makeCaptions(WORDS, { snap: { text: 'SNAP!', color: '#ff4fa8', size: 160, tilt: -4 }, pause: { text: 'PAUSE', color: '#7fd8ff', size: 160 }, paused: { text: 'PAUSED', color: '#7fd8ff', size: 160, tilt: 3 },
  grandma: { text: 'GRANDMA', color: '#ffffff', size: 140 }, cookie: { text: 'COOKIE', color: '#ffb54d', size: 150 }, '1962': { text: '1962', color: BLOOD, size: 190, tilt: -4 }, turn: { text: 'TURN', color: BLOOD, size: 190 } });

function draw(t) {
  T = t; paper(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t);
  const meFrozen = t >= GSNAP && t < LAST, ME = { hair: 'spike', id: 1 }, GRAN = { hair: 'bun', glasses: true, id: 3 };
  applyCam(c, sh.set === 'gran' && t > GSNAP && t < GSNAP + .5 ? 10 * (1 - (t - GSNAP) / .5) : 0, t);
  let paused = false, strong = false;
  if (sh.set === 'park') {
    const opener = t < 3, k = squatK(t);
    park(false, t);
    if (opener) stick(540, GROUND, 1.25, { legL: [80 * k, 140 * k], legR: [70 * k, 130 * k], armL: [90 * k + 10, -20 * k], armR: [90 * k - 10, -20 * k], lean: 28 * k, face: k > .5 ? 'angry' : 'grin' }, ME);
    else { const p = SNAPPOSE(t, LAST); const m = stick(540, GROUND, 1.25, { ...p, face: 'sly' }, ME); sparks(...m.hands[1], t, LAST); }
  }
  if (sh.set === 'birds') { paused = t > SNAP1; const tt = paused ? SNAP1 : t; park(paused, tt); birds(tt, paused); const m = stick(540, GROUND, 1.15, { ...SNAPPOSE(t, SNAP1), face: paused ? 'grin' : 'smile' }, ME); sparks(...m.hands[1], t, SNAP1); }
  if (sh.set === 'rain') { paused = t > SNAP2; const tt = paused ? SNAP2 : t; street(paused); const m = stick(480, GROUND, 1.2, { ...SNAPPOSE(t, SNAP2), face: paused ? 'grin' : 'flat' }, ME); rain(tt, paused); sparks(...m.hands[1], t, SNAP2); }
  if (sh.set === 'sneeze') {
    paused = t > SNAP3; const tt = paused ? SNAP3 : t; home(paused);
    const m = stick(380, GROUND, 1.15, { ...SNAPPOSE(t, SNAP3), face: 'grin' }, ME);
    const k = clamp((tt - LS(3)) / 1.2), b = stick(700, GROUND, .8, { ...STAND(tt), f: -1, lean: lerp(-14, 22, k), tilt: lerp(-20, 25, k), face: k > .6 ? 'o' : 'flat' }, { still: paused, id: 2 });
    if (k > .6) for (let i = 0; i < 14; i++) { const a = (k - .6) * 2.5; circle(b.head[0] - 40 - hash(i) * 260 * a, b.head[1] + 20 + (hash(i + 4) - .4) * 120 * a, 6 + hash(i + 8) * 6, { w: 0, fill: '#7fc4ff', still: true }); }
    sparks(...m.hands[1], t, SNAP3);
  }
  if (sh.set === 'tag') { paused = true; park(true, 0); stick(700, GROUND, 1.1, { ...RUN(1.3), f: -1, face: 'shock' }, { still: true, id: 2 }); const k = smooth(TAG - .4, TAG, t); stick(lerp(300, 470, k), GROUND, 1.15, { ...STAND(t), armR: [lerp(-10, 85, k), 0], face: 'grin' }, ME); }
  if (sh.set === 'cookie') { paused = true; home(true); table(640, true, t < EAT + .5 ? 1 : 0); const k = smooth(EAT, EAT + .5, t); const m = stick(lerp(380, 470, k), GROUND, 1.15, { ...STAND(t), armR: [lerp(-10, 70, k), lerp(10, -40, k)], face: 'grin' }, ME); if (t > EAT + .5) cookie(m.hands[1][0], m.hands[1][1] - 10, 30, false); }
  if (sh.set === 'gran') {
    paused = t > SNAP4; strong = t > GSNAP && t < LAST; home(paused); armchair(760, paused); if (t < L(10)) table(990, paused, 0);
    // Grandma: knitting in her chair, looks at me, snaps, stands, takes my cookie, leans in to whisper
    let gx = 760, gp = { ...SIT(t), f: -1, face: 'smile', look: 0 }, gy = GROUND - 50;
    const knit = Math.sin(t * 14) * 10; gp.armL = [40 + knit, -70]; gp.armR = [30 - knit, -64];
    if (t > L(6)) { gp.tilt = -10; gp.face = 'flat'; gp.look = -1; }
    if (t > L(7)) gp.face = talking(t, 7) ? 'talk' : 'sly';
    if (t > L(8)) { const k = smooth(GSNAP - .35, GSNAP - .05, t) * (1 - smooth(GSNAP + .5, GSNAP + .9, t)); gp.armR = [lerp(30, 160, k), lerp(-64, -30, k)]; }
    if (t > L(9)) { const k = smooth(L(9), L(9) + .6, t); gp = { ...STAND(t), f: -1, face: talking(t, 9) ? 'talk' : 'wink', lean: 10 }; gy = lerp(GROUND - 50, GROUND, k); }
    if (t > L(10)) { const k = smooth(L(10), L(10) + 1, t); gx = lerp(760, 560, k); gp = { ...(k < 1 ? RUN(t * .5) : STAND(t)), f: -1, lean: 10, face: t > WT('cookie', 2) + .3 ? 'chew' : 'sly' }; if (t > WT('cookie', 2)) gp.armR = [150, 10]; }
    if (t > L(11)) gp = { ...STAND(t), f: -1, lean: 8, face: 'chew', look: 1, armR: [130, 30] };
    if (t > L(12)) { gp = { ...STAND(t), f: -1, lean: 34, tilt: 10, face: talking(t, 13) ? 'talk' : 'sly' }; gx = lerp(560, 520, smooth(L(12), L(12) + .5, t)); }
    const g = stick(gx, gy, 1.2, gp, GRAN);
    if (t > L(8)) sparks(...g.hands[1], t, GSNAP);
    if (t > WT('cookie', 2) && t < L(11) + 1.2) { const k = smooth(WT('cookie', 2), WT('cookie', 2) + .6, t); cookie(g.hands[1][0], g.hands[1][1] - 10, 30 * (1 - .5 * smooth(L(11), L(11) + 1.2, t)), false); }
    if (t > L(11)) for (let i = 0; i < 6; i++) circle(g.head[0] - 20 + hash(i + Math.floor(t * 6)) * 40, g.head[1] + 60 + hash(i * 3 + Math.floor(t * 6)) * 120, 5, { w: 0, fill: '#c98a45', still: true });
    // me: snaps at Grandma, then frozen solid (no boil, mid-snap) from her snap until the end
    const mp = t < GSNAP ? { ...SNAPPOSE(t, SNAP4), face: t > L(6) ? 'shock' : 'grin' } : { ...SNAPPOSE(GSNAP, SNAP4 + 50), armR: [150, -30], face: 'shock' };
    const m = stick(330, GROUND, 1.15, mp, { ...ME, still: meFrozen, color: meFrozen ? '#3a4a78' : INK });
    if (t < L(10) + 1 || t < WT('cookie', 2)) { if (t < WT('cookie', 2)) cookie(m.hands[1][0] + 10, m.hands[1][1] - 6, 30, meFrozen); }
    if (t < GSNAP) sparks(...m.hands[1], t, SNAP4);
  }
  if (paused) pausedOverlay(t, strong);
  flash(t, GSNAP, .4); flash(t, LAST, .35);
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
