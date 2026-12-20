// KIT: toon
// ##################################################################################################
// #  SCENE   "A Tiny Dragon Lives In Our Toaster" (Dec 20 2026, flat cartoon style). One creature:    #
// #  Crumbs burns my toast, eats butter, jam and a fork, and grows every time he eats (mouse, cat,  #
// #  then wearing the toaster as a hat). Mom isn't scared: "that's not a dragon, that's a BABY".    #
// #  Twist: the house shakes and a giant eye looks in the window. Mom dragon.                       #
// ##################################################################################################
const COUNTER = 1010, TX = 760;
const BUT = WT('butter'), JAM = WT('jam'), FORK = WT('fork'), MOUSE = WT('mouse'), CAT = WT('cat'), FRI = WT('friday'), BABY = WT('baby'), SHOOK = WT('shook'), DARK = WT('dark');
function kitchen(dark) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, '#fff2c4'); ctx.fillStyle = g; ctx.fillRect(-800, -400, 2800, FLOOR + 400);
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 4; for (let y = 700; y < COUNTER; y += 70) { ctx.beginPath(); ctx.moveTo(-800, y); ctx.lineTo(2000, y); ctx.stroke(); }
  const ey = smooth(DARK - .2, DARK + .4, T);
  rr(80, 380, 380, 330, 26, ey > 0 ? `rgb(${lerp(159, 20, ey)},${lerp(227, 20, ey)},${lerp(255, 40, ey)})` : '#9fe3ff');
  if (ey > .5) { ctx.save(); ctx.beginPath(); ctx.rect(84, 384, 372, 322); ctx.clip(); const look = Math.sin(T * 2) * 20; ell(270, 545, 230, 150, '#ffcf3a', 9); ell(270 + look, 545, 38, 140, OUT, 0); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(250 + look, 480, 18, 0, TAU); ctx.fill(); ctx.restore(); }
  ow(9); ctx.beginPath(); ctx.moveTo(270, 380); ctx.lineTo(270, 710); ctx.moveTo(80, 545); ctx.lineTo(460, 545); ctx.stroke();
  rr(-300, COUNTER, 1600, 90, 16, '#ffffff'); ctx.fillStyle = '#7ec8c0'; ctx.fillRect(-300, COUNTER + 90, 1600, FLOOR - COUNTER - 90); ow(9); ctx.strokeRect(-300, COUNTER + 90, 1600, FLOOR - COUNTER - 90);
  ctx.fillStyle = '#d9b48a'; ctx.fillRect(-800, FLOOR, 2800, 1400); ow(9); ctx.beginPath(); ctx.moveTo(-800, FLOOR); ctx.lineTo(2000, FLOOR); ctx.stroke();
  if (dark) { ctx.fillStyle = `rgba(30,10,60,${.35 * dark})`; ctx.fillRect(-800, -400, 2800, 3000); }
}
function toaster(x, y, s = 1, smoke = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-90, -120, 180, 120, 34, '#c9d2dc'); rr(-55, -128, 40, 16, 6, OUT, 0); rr(15, -128, 40, 16, 6, OUT, 0); rr(90, -80, 20, 40, 8, OUT, 0);
  if (smoke) { ctx.fillStyle = `rgba(90,90,100,${.4 * smoke})`; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(Math.sin(T * 3 + i) * 20, -170 - i * 50 - (T * 60) % 50, 26 + i * 8, 0, TAU); ctx.fill(); } } ctx.restore(); }
function flame(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + .15 * Math.sin(T * 30))); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-50, -40, -20, -90, 0, -130); ctx.bezierCurveTo(20, -90, 50, -40, 0, 0); fillStroke('#ff8a1f', 6); ctx.beginPath(); ctx.moveTo(0, -5); ctx.bezierCurveTo(-22, -30, -10, -60, 0, -80); ctx.bezierCurveTo(10, -60, 22, -30, 0, -5); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.restore(); }
function crumbs(x, y, s, p = {}) {   // the dragon. y = feet
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (p.f || 1), s); shadow(0, 0, 120);
  const flap = Math.sin(T * 12) * .25;
  ctx.save(); ctx.translate(-30, -190); ctx.rotate(-.5 + flap); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-150, -110); ctx.lineTo(-110, 10); ctx.closePath(); fillStroke('#a8e06a'); ctx.restore();
  limb([[-80, -60], [-170, -40], [-210, -110]], '#5cbf4a', 26);
  limb([[-35, -60], [-40, -8]], '#4aa83a', 30); limb([[35, -60], [40, -8]], '#5cbf4a', 30);
  ell(0, -120, 105, 100, '#5cbf4a'); ell(10, -100, 60, 62, '#e8f7a0', 0);
  limb([[60, -150], [100, -110 - (p.arm || 0) * 60]], '#5cbf4a', 22);
  ctx.save(); ctx.translate(60, -260); ell(-30, -80, 14, 34, '#ffd23f', 7, -.3); ell(30, -85, 14, 34, '#ffd23f', 7, .3); ell(0, 0, 95, 82, '#5cbf4a'); ell(55, 25, 55, 38, '#7fd35f', 7);
  eyes(-10, -15, 24, 36, { mode: p.eyes || 'open', look: p.look || .4 }); ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(80, 18, 6, 0, TAU); ctx.arc(95, 18, 6, 0, TAU); ctx.fill();
  mouth(45, 48, 44, p.mouth || 'smile'); if (p.fire) flame(110, 35, .8);
  if (p.hat) { ctx.save(); ctx.translate(0, -70); ctx.rotate(-.1); toaster(0, 0, .8, 0); ctx.restore(); }
  ctx.restore(); ctx.restore();
}
const SHOTS = [
  { t0: 0, cam: [[0, 620, 1080, 1.35, 0], [3, 620, 1080, 1.5, 0]] },
  { t0: 3, cam: [[3, TX, 920, 2.2, 0], [L(2), TX, 900, 2.5, 0]] },
  { t0: L(2), cam: [[L(2), 820, 980, 1.5, 0], [L(3), 820, 980, 1.6, 0]] },
  { t0: L(3), cam: [[L(3), 600, 960, 1.4, 0], [L(4), 640, 960, 1.5, 0]] },
  { t0: L(4), cam: [[L(4), TX - 110, 940, 2.3, 0], [L(5), TX - 110, 940, 2.5, 0]] },
  { t0: L(5), cam: [[L(5), TX - 110, 940, 2.2, 0], [L(6), TX - 100, 920, 1.9, 0]] },
  { t0: L(6), cam: [[L(6), TX - 100, 900, 1.8, 0], [L(7), TX - 60, 880, 1.5, 0]] },
  { t0: L(7), cam: [[L(7), 760, 960, 1.05, 0], [L(8), 760, 940, 1.0, 0]] },
  { t0: L(8), cam: [[L(8), 420, 950, 1.6, 0], [L(9), 420, 950, 1.7, 0]] },
  { t0: L(9), cam: [[L(9), 420, 880, 1.8, 0], [L(10), 420, 880, 2.0, 0]] },
  { t0: L(10), cam: [[L(10), 560, 900, 1.0, 0], [L(11), 300, 640, 1.6, 0]] },
  { t0: L(11), cam: [[L(11), 270, 560, 2.0, 0], [TOTAL, 270, 560, 2.4, 0]] },
];
const caps = makeCaptions(WORDS, { dragon: { text: 'DRAGON', color: '#7dff6a', size: 160, tilt: -4 }, fire: { text: 'FIRE', color: '#ff8a1f', size: 170 }, fork: { text: 'FORK', color: '#cfd6e0', size: 160 }, grows: { text: 'GROWS', color: '#7dff6a', size: 170 },
  hat: { text: 'HAT', color: '#ffd23f', size: 170, tilt: 4 }, baby: { text: 'BABY', color: '#ff4fa8', size: 190, tilt: -4 }, bigger: { text: 'BIGGER', color: BLOOD, size: 170 } });

function draw(t) {
  T = t; room(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t);
  const shake = t > SHOOK - .1 && t < SHOOK + 1.4 ? 14 * (1 - (t - SHOOK) / 1.5) : 0;
  applyCam(c, shake, t); kitchen(t > L(10) ? smooth(L(10), L(10) + .5, t) : 0);
  // dragon size by time
  let s = .22; s = lerp(s, .32, smooth(L(5) + .3, L(5) + .8, t)); s = lerp(s, .42, smooth(MOUSE, MOUSE + .3, t)); s = lerp(s, .7, smooth(CAT, CAT + .3, t)); s = lerp(s, 1.5, smooth(FRI - .2, FRI + .4, t));
  const big = t > FRI - .2;
  const momIn = (t > L(2) && t < L(3)) || t > L(8);
  if (momIn) { const talk = talking(t, 2) || talking(t, 8) || talking(t, 9); mom(t > L(8) ? 240 : 980, FLOOR + 10, 1.1, { mouth: talk ? 'talk' : t > L(10) ? 'o' : 'smile', eyes: t > L(10) ? 'wide' : t > L(9) ? 'happy' : t > L(8) ? 'blink' : 'open' }); }
  if (!big) toaster(TX, COUNTER, 1, t < 3 || (t > 3 && t < L(2)) ? 1 : 0);
  // burning toast pops up
  if (t > 3 && t < L(2)) { const k = smooth(L(1) + .8, L(1) + 1.1, t), y = COUNTER - 120 - 160 * k * (1 - .3 * smooth(L(1) + 1.1, L(1) + 1.6, t)); rr(TX - 50, y - 90, 100, 100, 24, '#5a3418'); flame(TX, y - 90, .8); }
  // Crumbs: peeks from the toaster, then on the counter, then on the floor wearing the toaster
  const peek = t > L(3) && t < L(4);
  if (peek) { ctx.save(); ctx.beginPath(); ctx.rect(TX - 120, COUNTER - 300, 240, 172); ctx.clip(); crumbs(TX - 70, COUNTER - 80 - 40 * smooth(L(3) + .5, L(3) + 1, t), .3, { eyes: 'open', look: -.6, mouth: 'smirk' }); ctx.restore(); toaster(TX, COUNTER, 1); }
  if (t > L(4)) {
    const eating = [[BUT, '#ffd23f'], [JAM, '#e0262b'], [FORK, '#cfd6e0']].filter(([a]) => t > a - .4 && t < a + .5);
    const chew = t < L(5) || (t > L(6) && t < L(7));
    crumbs(big ? 860 : TX - 170, big ? FLOOR + 20 : COUNTER, s, { mouth: big && t > L(10) ? 'o' : chew ? 'chew' : 'smile', eyes: t > L(10) ? 'wide' : 'open', hat: big, look: t > L(10) ? -1 : .4, fire: t > FRI + .6 && t < L(8), arm: eating.length ? 1 : 0 });
    for (const [a, col] of eating) { const k = clamp((t - a + .4) / .9), x = lerp(TX + 60, TX - 120, k), y = COUNTER - 60 - 80 * Math.sin(Math.PI * k); if (col === '#cfd6e0') { rr(x - 8, y - 70, 16, 120, 6, col, 6); } else rr(x - 30, y - 24, 60, 48, 12, col, 6); }
  }
  // me
  if (t < 3) { const k = squatK(t); kid(540, FLOOR + 20, 1, { squat: k, arms: [lerp(20, 80, k), lerp(20, 80, k)], eyes: k > .5 ? 'blink' : 'open', mouth: k > .5 ? 'o' : 'laugh' }); }
  else if (t < L(8)) kid(t > L(7) ? 330 : 420, FLOOR + 20, 1, { arms: t > L(3) && t < L(4) ? [60, 60] : [20, 20], mouth: talking(t, 3) ? 'talk' : t > L(7) ? 'o' : 'smile', eyes: t > L(7) ? 'wide' : 'open', look: 1 });
  else if (t < L(10)) kid(500, FLOOR + 20, .9, { mouth: 'flat', eyes: 'open', look: -1 });
  else kid(500, FLOOR + 20, .9, { mouth: 'o', eyes: 'wide', look: -1, lookY: -.6 });
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
