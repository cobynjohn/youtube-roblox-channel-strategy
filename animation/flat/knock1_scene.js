// KIT: toon
// ##################################################################################################
// #  SCENE   "I Knocked Back" (Dec 21 2026, flat 2D cartoon). New here and reusable: person() (any    #
// #  outfit, hair, age, running), house() with boards, street(), livingRoom(), pow() comic words.     #
// ##################################################################################################
WORDS.push(['Huss', 2.66], ['huss', 2.86], ['huss', 3.06]); WORDS.sort((a, b) => a[1] - b[1]);   // the huss meme sound has no narration line
const GROUND = 1330, INK = OUT;
const K1 = [12.15, 12.47, 12.79], K2 = [14.62, 14.9, 15.18], K3 = [25.45, 25.85, 26.25];   // the three triple knocks (knock1_audio.py uses the same times)
const BAM = [5.2, 5.55], HAM = [19.6, 19.92, 20.24, 20.56, 20.88, 21.2];
const hit = (t, arr, len = .16) => { let m = 0; for (const a of arr) if (t >= a && t < a + len) m = Math.max(m, 1 - (t - a) / len); return m; };
const since = (t, arr) => { let r = 99; for (const a of arr) if (t >= a) r = t - a; return r; };

// ---------- people. o = outfit, p = pose. arms: [[shoulder, elbow], [shoulder, elbow]] in degrees from hanging down, + = away from the body
function person(x, y, s, o, p = {}) {
  const A = !!o.adult, leg = A ? 190 : 118, tor = A ? 178 : 132, hr = A ? 98 : 112, bw = A ? 72 : 64, sq = p.squat || 0, run = p.run;
  const bounce = run !== undefined ? -18 * Math.abs(Math.sin(run)) : 2.5 * Math.sin(T * 3 + x);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (p.flip ? -1 : 1), s); if (!p.noShadow) shadow(0, 0, 115);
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
    limb([[sx, sy], [ex, ey], [hx, hy]], o.skin, 27); limb([[sx, sy], [lerp(sx, ex, .8), lerp(sy, ey, .8)]], o.shirt, 34); ell(hx, hy, 20, 20, o.skin, 8); hands[i] = [hx, hy]; };
  if (o.hair === 'long' || o.hair === 'pony') { ctx.beginPath(); ctx.roundRect(-hr * .98, sh - hr * 1.2, hr * 1.96, hr * 2.15, 60); fillStroke(o.hairC); }
  if (!p.front && !p.noArms) { arm(0); arm(1); }
  if (o.skirt) { ctx.beginPath(); ctx.moveTo(-bw, sh + 60); ctx.lineTo(bw, sh + 60); ctx.lineTo(bw + 34, 44); ctx.lineTo(-bw - 34, 44); ctx.closePath(); fillStroke(o.pants); }
  ctx.beginPath(); ctx.roundRect(-bw, sh, bw * 2, tor + 16 - (o.skirt ? 40 : 0), 44); fillStroke(o.shirt);
  ctx.save(); ctx.beginPath(); ctx.roundRect(-bw + 4, sh + 4, bw * 2 - 8, tor + 8 - (o.skirt ? 40 : 0), 40); ctx.clip();
  if (o.print === 'stripes') { ctx.fillStyle = o.printC; for (let i = 0; i < 5; i++) ctx.fillRect(-100, sh + 34 + i * 36, 200, 15); }
  if (o.print === 'star') { ctx.fillStyle = o.printC; star(0, sh + 84, 32); }
  if (o.print === 'zip') { ctx.fillStyle = o.printC; ctx.fillRect(-5, sh, 10, 200); ctx.fillRect(-46, sh + 100, 28, 8); ctx.fillRect(18, sh + 100, 28, 8); }
  if (o.print === 'dots') { ctx.fillStyle = o.printC; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.arc(-54 + (i % 4) * 36, sh + 34 + Math.floor(i / 4) * 36, 8, 0, TAU); ctx.fill(); } }
  ctx.fillStyle = 'rgba(40,15,70,.16)'; ctx.fillRect(bw * .45, sh, 80, tor + 40); ctx.restore();
  // head
  ctx.save(); ctx.translate(0, sh - hr * .72); ctx.rotate((p.tilt || 0) * D);
  const fx = (p.look || 0) * 17, fy = (p.lookY || 0) * 12;
  ell(-hr, 12, 18, 24, o.skin, 8); ell(hr, 12, 18, 24, o.skin, 8);
  ell(0, 0, hr, hr * .93, o.skin);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, hr - 5, hr * .93 - 5, 0, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(120,30,60,.13)'; ctx.beginPath(); ctx.rect(-200, -200, 400, 400); ctx.ellipse(-18, -14, hr, hr * .93, 0, 0, TAU, true); ctx.fill('evenodd');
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
  const g = o.board ? '#2a2038' : '#bfeaff';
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
const SKY = { day: ['#4db8ff', '#c9f0ff', '#7ed15e', '#5fb04a'], dusk: ['#5a3a9c', '#ff9a6b', '#7f9a52', '#5d7a45'] };
function street(k = 'day', o = {}) {   // the main house is drawn by the caller at x = 540
  const [a, b, g1, g2] = SKY[k], g = ctx.createLinearGradient(0, -500, 0, GROUND - 150); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-1500, -1400, 4200, 2800);
  ctx.fillStyle = k === 'day' ? '#ffe35a' : '#ffd08a'; ctx.beginPath(); ctx.arc(k === 'day' ? 980 : 180, k === 'day' ? 40 : 420, 105, 0, TAU); ctx.fill();
  ctx.fillStyle = k === 'day' ? 'rgba(255,255,255,.92)' : 'rgba(255,190,190,.5)'; for (let i = 0; i < 6; i++) { const cx = -700 + i * 520 + T * 12, cy = -330 + 210 * (i % 3); ctx.beginPath(); ctx.ellipse(cx, cy, 130, 42, 0, 0, TAU); ctx.ellipse(cx - 40, cy - 34, 66, 50, 0, 0, TAU); ctx.ellipse(cx + 48, cy - 24, 54, 40, 0, 0, TAU); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-1500, 1100); for (let i = 0; i <= 40; i++) ctx.lineTo(-1500 + i * 105, 1000 - 70 * Math.sin(i * .5)); ctx.lineTo(2700, 1400); ctx.lineTo(-1500, 1400); ctx.closePath(); fillStroke(k === 'day' ? '#a5e07f' : '#8a7f7a', 7);
  ctx.fillStyle = g1; ctx.fillRect(-1500, GROUND - 60, 4200, 400); ow(8); ctx.beginPath(); ctx.moveTo(-1500, GROUND - 60); ctx.lineTo(2700, GROUND - 60); ctx.stroke();
  tree(60, GROUND - 60, .95, k === 'day' ? '#58bd5b' : '#6d8a4c'); tree(1030, GROUND - 60, 1.05, k === 'day' ? '#6acb52' : '#7d9450');
  house(-330, GROUND - 40, .8, { wall: '#ffb3c7', roof: '#8a5fd1', door: '#4a86e8', board: 7, num: '5' }); house(1410, GROUND - 40, .8, { wall: '#ffe08a', roof: '#3f9d8f', door: '#e0453a', board: 7, num: '9' });
  ctx.fillStyle = g2; for (let i = 0; i < 60; i++) { const gx = -1400 + i * 70 + 30 * hash(i), gy = GROUND + 30 + 90 * hash(i + 90); ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 8, gy - 24); ctx.lineTo(gx + 16, gy); ctx.fill(); }
  ctx.fillStyle = '#e6dcec'; ctx.beginPath(); ctx.moveTo(430, GROUND - 40); ctx.lineTo(650, GROUND - 40); ctx.lineTo(760, GROUND + 170); ctx.lineTo(320, GROUND + 170); ctx.fill();
  ctx.fillStyle = '#d8cfe0'; ctx.fillRect(-1500, GROUND + 165, 4200, 55); ow(7); ctx.strokeRect(-1500, GROUND + 165, 4200, 55); ctx.fillStyle = k === 'day' ? '#6d6880' : '#4d4664'; ctx.fillRect(-1500, GROUND + 220, 4200, 1600); ctx.fillStyle = '#ffe35a'; for (let i = 0; i < 16; i++) ctx.fillRect(-1450 + i * 270, GROUND + 420, 140, 22);
}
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
const COL = { knock: '#ffd23f', knocks: '#ffd23f', knocked: '#ffd23f', run: '#ff4b4b', ran: '#ff4b4b', four: '#ff4b4b', three: '#ffd23f', me: '#ffd23f' };
function caps(t) { let i = -1; WORDS.forEach((w, k) => { if (t >= w[1]) i = k; }); if (i < 0) return; const [w, t0] = WORDS[i], next = WORDS[i + 1] ? WORDS[i + 1][1] : 1e9; if (t > Math.min(next, t0 + .7)) return; const c = w.replace(/[.,!?]+$/, ''), k = c.toLowerCase().replace(/'/g, ''), a = t - t0, s = a < .07 ? lerp(1.25, 1, a / .07) : 1, sz = COL[k] ? 150 : 122;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, 1560); ctx.scale(s, s); ctx.font = `800 ${sz}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#0d0714'; ctx.lineWidth = sz * .2; ctx.strokeText(c, 0, 0); ctx.fillStyle = COL[k] || '#fff'; ctx.fillText(c, 0, 0); }
function badge(text, t0, t, y) { const a = t - t0; if (a < 0) return; const s = a < .25 ? Math.max(.01, back(a / .25)) : 1 + .02 * Math.sin(a * 6); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, y); ctx.scale(s, s); rr(-430, -85, 860, 170, 46, '#e0262b'); ctx.fillStyle = '#fff'; ctx.font = '800 72px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); }

const HOME = { wall: '#9fdcf5', roof: '#e0705a', door: '#3f9d8f', num: '7' }, PARK = { wall: '#c9e88f', roof: '#4a6fc9', door: '#e08a2e', num: '4' }, MILH = { wall: '#f3c9ff', roof: '#6b5a9c', door: '#d94f6b', num: '3', board: 7 };
const RUN = WT('run'), CARIN = WT('mom', 1) - .08, PORCH = 10.8;
const cam = (t, a, b, k0, k1) => camFrom([[a, ...k0], [b, ...k1]], t);
const SH = [
  [0, (t) => { applyCam(cam(t, 0, 2.6, [540, 1010, .8], [540, 1060, .9])); street(); const kn = t > WT('knock') && t < 1.6 ? Math.abs(Math.sin((t - WT('knock')) * 10.5)) : 0; house(540, GROUND - 20, 1, HOME); person(330, GROUND + 4, .74, DADP, { look: 1, arms: [[14, 8], [100 + 14 * kn, -5]], mouth: 'flat' }); for (let i = 0; i < 3; i++) pow('KNOCK', 720 + i * 50, 700 + i * 110, -10 + i * 10, t, WT('knock') + i * .3, .6, 74);
    banner('KNOCK FIRST!', 120); const k = squatK(t); person(540, GROUND + 330, 1.02, ME, { squat: k, arms: [[lerp(20, 95, k), 10], [lerp(20, 95, k), 10]], eyes: k > .5 ? 'happy' : 'wide', mouth: k > .5 ? 'o' : 'laugh' }); }],
  [2.6, (t) => { applyCam(cam(t, 2.6, 3.5, [540, 1330, 1.45], [540, 1310, 1.7]), 7, t); street(); house(540, GROUND - 20, 1, HOME); burst(540, 1330, 330, 900, 'rgba(255,255,255,.55)'); const j = Math.abs(Math.sin(t * 15)); person(540, GROUND + 330, 1.02, ME, { squat: j, arms: [[90 + 80 * Math.sin(t * 24), 20], [90 - 80 * Math.sin(t * 24), 20]], eyes: 'wide', mouth: 'talk', look: Math.sin(t * 15) }); }],
  [3.5, (t) => { applyCam(cam(t, 3.5, 4.92, [470, 1070, 1.42], [490, 1060, 1.55])); street(); const op = smooth(4.4, 4.65, t), kn = t < 4.2 ? Math.abs(Math.sin((t - 3.5) * 13)) : 0; house(540, GROUND - 20, 1, { ...PARK, open: op }); person(310, GROUND + 14, .84, DADP, { look: 1, arms: [[14, 8], [op > .3 ? 150 : 96 + 14 * kn, op > .3 ? 15 : -4]], mouth: op > .3 ? 'laugh' : 'smile', eyes: op > .3 ? 'happy' : 'open' }); if (op > .3) { pow('OK!', 670, 800, 8, t, 4.5, .6, 120, '#7dea6a'); } }],
  [4.92, (t) => { const b = hit(t, BAM, .3), rn = Math.max(0, t - RUN + .15); applyCam(cam(t, 4.92, 6.25, [500, 1070, 1.35], [500, 1060, 1.45]), 14 * b, t); street(); house(540, GROUND - 20, 1, { ...PARK, bulge: b }); if (b > 0) burst(540, 1120, 190, 600); person(310 - rn * 780, GROUND + 14, .84, DADP, rn > 0 ? { run: t * 22, flip: 1, look: 1, lean: 12, arms: [[60, 60], [70, 60]], mouth: 'talk', eyes: 'wide', brow: 'worry' } : { look: 1, tilt: t > BAM[0] ? -8 : 0, arms: t > BAM[0] ? [[130, 30], [130, 30]] : [[14, 8], [40, 20]], mouth: t > BAM[0] ? 'o' : 'smile', eyes: t > BAM[0] ? 'wide' : 'open', brow: t > BAM[0] ? 'worry' : 0 }); if (rn > .1) dust(430 - rn * 780, GROUND + 10, 1); pow('KNOCK', 640, 830, 10, t, BAM[0], .5, 100, '#ff4b4b'); pow('KNOCK', 590, 700, -8, t, BAM[1], .55, 120, '#ff4b4b'); }],
  [6.25, (t) => { applyCam(cam(t, 6.25, CARIN, [600, 1090, 1.0], [560, 1110, 1.1])); street(); house(540, GROUND - 20, 1, MILH); const q = (t - 6.25) * 620; [0, 1, 2, 3, 4].forEach((i) => person(790 - i * 178 + q, GROUND + 110 + 26 * (i % 2), MIL[i].adult ? .66 : .6, MIL[i], { run: t * 20 + i * 1.3, lean: 10, look: 1, eyes: 'wide', mouth: i % 2 ? 'talk' : 'o', brow: 'worry', arms: [[60, 70], [50, 80]] })); dust(20 + q, GROUND + 120, -1); mailbox(880, GROUND + 190); }],
  [CARIN, (t) => { applyCam(cam(t, CARIN, 9.33, [540, 1180, 1.02], [540, 1170, 1.16])); street(); house(540, GROUND - 20, 1, MILH); car(540, GROUND + 250, t); }],
  [9.33, (t) => { applyCam(cam(t, 9.33, PORCH, [430, 1080, 1.35], [440, 1060, 1.5])); livingRoom(); sofa(430); person(430, 1330, .95, SICK, { noLegs: 1, noShadow: 1, thermo: 1, eyes: 'narrow', mouth: 'flat', tilt: -7 + 3 * Math.sin(t * 2), arms: [[20, 10], [20, 10]] }); rr(200, 1190, 460, 130, 50, '#ff9ec7'); ctx.fillStyle = '#fff'; for (let i = 0; i < 6; i++) star(250 + i * 72, 1255 + 18 * (i % 2), 17); sofaFront(430); pow('ACHOO', 565, 740, 10, t, 10.15, .55, 100, '#8fe0a0'); }],
  [PORCH, (t) => { applyCam(cam(t, PORCH, 12.04, [420, 1080, 1.25], [440, 1070, 1.4])); street(); house(540, GROUND - 20, 1, HOME); const w = smooth(PORCH, PORCH + .8, t); person(110 + 60 * w, GROUND + 40, .62, SIS, { look: 1, mouth: 'smile', arms: [[14, 8], [30, 10]] }); person(260 + 65 * w, GROUND + 14, .82, MOM, { look: 1, mouth: 'smile', eyes: 'happy', arms: [[24, 30], [t > 11.8 ? 98 : 18, 0]], heldL: soup }); }],
  [12.04, (t) => { const b = hit(t, K1, .2); applyCam(cam(t, 12.04, 13.25, [800, 1080, 1.2], [780, 1080, 1.35]), 8 * b, t); livingRoom({ bulge: b }); const g = smooth(12.7, 13, t); person(560, FL + 60, .95, SICK, { look: 1, eyes: g > .5 ? 'narrow' : 'wide', mouth: g > .5 ? 'smirk' : 'o', arms: g > .5 ? [[35, 115], [35, 115]] : [[14, 8], [14, 8]], front: 1 }); K1.forEach((k, i) => pow('KNOCK', 920 + 40 * (i % 2), 830 + i * 120, -9 + i * 9, t, k, .7, 92)); }],
  [13.25, (t) => { const b = hit(t, K2, .18), w = smooth(13.25, 14.3, t); applyCam(cam(t, 13.25, 15.45, [740, 1090, 1.25], [850, 1070, 1.65]), 9 * b, t); livingRoom({ bulge: b * .7 }); if (b > 0) burst(960, 1090, 150, 420); const kn = t > 14.4 ? 1 - Math.min(1, since(t, K2) / .14) : 0; person(lerp(540, 745, w), FL + 50 - 24 * Math.abs(Math.sin(w * 9)), .95, SICK, { look: 1, squat: .12, eyes: t > 15.2 ? 'happy' : 'narrow', mouth: t > 15.2 ? 'laugh' : 'smirk', arms: [[20, 20], t > 14.3 ? [78 + 22 * kn, 30 - 25 * kn] : [30, 90]], front: 1 }); K2.forEach((k, i) => pow('KNOCK', 960 - 30 * (i % 2), 700 + i * 98, 9 - i * 9, t, k, .75, 92, '#ff4b4b')); }],
  [15.45, (t) => { applyCam(cam(t, 15.45, 16.0, [385, 990, 2.0], [385, 975, 2.7])); street(); house(540, GROUND - 20, 1, HOME); person(385, GROUND + 14, .82, MOM, { look: .25, eyes: 'wide', mouth: 'flat', brow: 'worry', arms: [[14, 8], [60, 60]] }); darken(); }],
  [16.0, (t) => { const q = (t - 16) * 1050; applyCam(cam(t, 16, 16.5, [600, 1110, 1.15], [700, 1110, 1.15]), 6, t); street(); house(540, GROUND - 20, 1, HOME); momCarry(520 + q, GROUND + 120, .92, { run: t * 24, lean: 10, look: .8, eyes: 'wide', mouth: 'talk', brow: 'worry', sisLook: -1 }); dust(400 + q, GROUND + 115, -1); const a = t - 16; ctx.save(); ctx.translate(500 - 120 * a, 1010 - 500 * a + 1500 * a * a); ctx.rotate(-a * 9); soup(); ctx.restore(); }],
  [16.5, (t) => { applyCam(cam(t, 16.5, 17.36, [295, 975, 2.5], [295, 975, 3.1]), 5, t); street(); house(540, GROUND - 20, 1, { ...HOME, inside: () => { ctx.fillStyle = '#ffdca8'; ctx.fillRect(-340, -450, 200, 230); person(-245, -110, .62, SICK, { noLegs: 1, noShadow: 1, eyes: 'wide', mouth: talking(t, 5) || t > 17.2 ? 'talk' : 'laugh', brow: 'worry', front: 1, arms: [[125, 30], [125, 30]] }); } }); }],
  [17.36, (t) => { applyCam(cam(t, 17.36, 19.38, [590, 1190, 1.45], [600, 1150, 1.75]), 2, t); street(); house(540, GROUND - 20, 1, HOME); momCarry(560, GROUND + 260, 1.05, { look: t < 18.3 ? .8 : -.9, lookY: t < 18.3 ? .6 : -.2, tears: 1, eyes: 'wide', mouth: talking(t, 6) ? 'talk' : 'flat', brow: 'worry', cover: 1, sisLook: 0, tilt: t < 18.3 ? 6 : -5 }); }],
  [19.38, (t) => { const b = hit(t, HAM, .14); applyCam(cam(t, 19.38, 21.5, [540, 1040, .86], [540, 1060, 1.02]), 7 * b, t); street('dusk'); let n = 0; HAM.forEach((h) => { if (t >= h) n += clamp((t - h) / .1); }); house(540, GROUND - 20, 1, { ...HOME, board: n + .01, inside: () => { ctx.fillStyle = '#4a3558'; ctx.fillRect(-340, -450, 200, 230); person(-245, -110, .62, SICK, { noLegs: 1, noShadow: 1, eyes: 'wide', mouth: 'o', brow: 'worry', front: 1, arms: [[125, 30], [125, 30]] }); } });
    const sw = 1 - Math.min(1, since(t, HAM) / .16); [[80, 0], [400, 1], [690, 2]].forEach(([x, i]) => person(x, GROUND + 215 + 12 * i, .8, TOWN[i], { flip: i === 2, look: .7, lookY: -.5, eyes: 'narrow', mouth: 'flat', arms: [[14, 20], [105 + 30 * sw, 20]], held: () => hammer(sw) })); person(990, GROUND + 220, .8, DADP, { look: -.8, eyes: 'narrow', mouth: 'flat', arms: [[60, 30], [60, 30]], heldL: () => plank(40, -20, 230, -10) }); }],
  [21.5, (t) => { applyCam(cam(t, 21.5, 23.57, [520, 1080, 1.35], [540, 1120, 1.9])); livingRoom({ dark: 1 }); person(560, FL + 80, .95, SICK, { squat: .8, eyes: t > 22.9 ? 'wide' : 'open', look: t > 22.9 ? 0 : -.6 + 1.2 * smooth(21.7, 22.5, t), mouth: t > 22.9 ? 'o' : 'flat', brow: 'worry', arms: [[25, 100], [25, 100]], front: 1 }); darken(1); }],
  [23.57, (t) => { const f = WT('four'); applyCam(t < f - .05 ? cam(t, 23.57, f, [540, 960, 1.0], [540, 960, 1.08]) : cam(t, f, 25.15, [800, 1080, 1.8], [820, 1080, 2.3]), t < f + .2 && t > f ? 12 : 0, t); ctx.fillStyle = '#2a1a3d'; ctx.fillRect(-900, -900, 3000, 3800); ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let i = -900; i < 2100; i += 120) ctx.fillRect(i, -900, 50, 3800);
    rr(40, 520, 1000, 860, 20, '#c9824a'); rr(85, 565, 910, 770, 8, '#fff4dc'); ctx.save(); ctx.beginPath(); ctx.rect(115, 595, 850, 620); ctx.clip(); ctx.fillStyle = '#9fdcf5'; ctx.fillRect(100, 580, 900, 700); ctx.fillStyle = '#7ed15e'; ctx.fillRect(100, 1080, 900, 200);
    person(330, 1260, .78, MIL[0], { noShadow: 1, eyes: 'happy' }); person(600, 1260, .78, MIL[1], { noShadow: 1 }); person(200, 1330, .66, MIL[2], { noShadow: 1, mouth: 'laugh' }); person(430, 1330, .66, MIL[3], { noShadow: 1 }); person(645, 1330, .66, MIL[4], { noShadow: 1, eyes: 'happy' }); person(850, 1330, .66, MIL[5], { noShadow: 1, mouth: 'flat', eyes: 'open' }); ctx.restore(); ow(7); ctx.strokeRect(115, 595, 850, 620); ctx.fillStyle = INK; ctx.font = '800 58px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('THE MILLERS', 540, 1276);
    const k = clamp((t - f - .05) / .3); if (k > 0) { ctx.lineCap = 'round'; ctx.lineWidth = 15; ctx.strokeStyle = '#ff2b3b'; ctx.beginPath(); ctx.ellipse(850, 1095, 118, 128, -.2, -1.5, -1.5 + k * 6.6); ctx.stroke(); } }],
  [25.15, (t) => { const b = hit(t, K3, .24), co = smooth(26.75, 27.5, t); applyCam(cam(t, 25.15, 27.6, [-250, 1110, 1.2], [-300, 1130, 1.42]), 9 * b, t); livingRoom({ dark: 1, cupShake: b, cup: co }); const lk = t > 25.55; person(-90, FL + 90, .95, SICK, { squat: .5, look: lk ? -1 : 0, tilt: lk ? 5 : 0, eyes: 'wide', mouth: lk ? 'o' : 'flat', brow: 'worry', arms: [[25, 100], [25, 100]], front: 1 }); darken(0, .4);
    applyCam(cam(t, 25.15, 27.6, [-250, 1110, 1.2], [-300, 1130, 1.42])); if (b > 0) burst(-475, 1165, 190, 460, 'rgba(255,220,120,.6)'); K3.forEach((k, i) => pow('KNOCK', -420 + 30 * (i % 2), 700 + i * 105, -8 + i * 8, t, k, 1.0, 92, '#ff4b4b'));
    if (co > .05) { ctx.globalAlpha = co; ctx.save(); ctx.beginPath(); ctx.rect(-485, 1000, 110, FL - 1000); ctx.clip(); eyes(-430, 1160, 21, 25, { mode: 'wide', look: 1 }); ctx.restore(); for (let i = 0; i < 4; i++) ell(-483, 1212 + i * 21, 17, 10, '#ffd9b8', 5); ctx.globalAlpha = 1; } }],
];
function draw(t) { T = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#20142c'; ctx.fillRect(0, 0, W, H); let s = SH[0]; for (const q of SH) if (t >= q[0]) s = q; s[1](t); caps(t); badge('FOLLOW FOR PART 2', 27.1, t, 330); }
