// KIT: toon
// ##################################################################################################
// #  SCENE   "The Monster Under My Bed Is Scared Of Me" (Dec 20 2026, flat cartoon style). One       #
// #  creature: Gus (six eyes, night light) screams every time I look under the bed. Twist: one night #
// #  he's shaking and whispers "don't look up": the thing on my ceiling isn't scared of anything.   #
// ##################################################################################################
const BED0 = 180, BED1 = 900, TOP = 1040;
const UP = WT('up', 2);
function myBed(dark) {
  ctx.fillStyle = '#1c1430'; ctx.fillRect(BED0 + 20, TOP + 70, BED1 - BED0 - 40, FLOOR - TOP - 70);
  const glow = ctx.createRadialGradient(320, FLOOR - 40, 10, 320, FLOOR - 40, 220); glow.addColorStop(0, 'rgba(255,220,120,.55)'); glow.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = glow; ctx.fillRect(BED0, TOP + 70, 400, FLOOR - TOP - 70);
  ell(320, FLOOR - 30, 22, 26, '#ffe08a', 6);
  rr(BED0, TOP, BED1 - BED0, 80, 20, '#6fa8ff'); rr(BED0 - 20, TOP - 220, 50, FLOOR - TOP + 220, 16, '#b07a4a'); rr(BED1 - 30, TOP - 120, 50, FLOOR - TOP + 120, 16, '#b07a4a'); rr(BED0 + 40, TOP - 60, 180, 70, 30, '#ffffff');
}
function gus(x, y, s, p = {}) {
  const sh = (p.shake || 0) * Math.sin(T * 60) * 6; ctx.save(); ctx.translate(x + sh, y); ctx.scale(s, s);
  ctx.beginPath(); for (let i = 0; i <= 28; i++) { const a = Math.PI + i * Math.PI / 28, r = (i % 2 ? 150 : 165); ctx.lineTo(Math.cos(a) * r * 1.2, Math.sin(a) * r * .9); } ctx.lineTo(180, 0); ctx.lineTo(-180, 0); ctx.closePath(); fillStroke('#8a5ad6');
  for (const [ex, ey, r] of [[-70, -95, 20], [0, -110, 24], [70, -95, 20], [-45, -55, 16], [45, -55, 16], [0, -50, 12]]) eyes(ex, ey, r, 0, { mode: p.eyes || 'open', look: p.look || 0, lookY: p.lookY || 0 });
  if (p.mouth === 'scream') { ell(0, -18, 50, 22 + 6 * Math.sin(T * 30), '#3a1030', 6); ctx.fillStyle = '#fff'; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 18 - 7, -38); ctx.lineTo(i * 18 + 7, -38); ctx.lineTo(i * 18, -26); ctx.fill(); } }
  else mouth(0, -22, 50, p.mouth || 'flat');
  if (p.teddy) { ell(130, -40, 42, 48, '#c98a45', 6); ell(130, -100, 34, 30, '#c98a45', 6); ell(108, -124, 12, 12, '#c98a45', 5); ell(152, -124, 12, 12, '#c98a45', 5); }
  ctx.restore();
}
function ceilingThing(k) {   // spread across the ceiling: dark blob, many red eyes, wide grin
  ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#0c0814'; ctx.beginPath(); ctx.ellipse(560, -120, 620, 300, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#ff2b3b'; for (let i = 0; i < 11; i++) { const x = 160 + i * 80 + 20 * Math.sin(i * 3), y = -180 + 70 * Math.sin(i * 1.7), r = 12 + (i % 3) * 6; ctx.beginPath(); ctx.ellipse(x, y, r * 1.4, r * (Math.floor(T * 2 + i) % 7 ? 1 : .15), 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(300, -20); ctx.quadraticCurveTo(560, 140, 820, -20); ctx.quadraticCurveTo(560, 60, 300, -20); ctx.fill(); ctx.restore();
}
const SHOTS = [
  { t0: 0, cam: [[0, 640, 1080, 1.3, 0], [3, 640, 1080, 1.45, 0]] },
  { t0: 3, cam: [[3, 700, 1100, 1.4, 0], [L(2), 680, 1150, 1.55, 0]] },
  { t0: L(2), cam: [[L(2), 560, 1180, 2.6, 0], [L(3), 560, 1180, 2.9, -2]] },
  { t0: L(3), cam: [[L(3), 480, 1180, 2.0, 0], [L(4), 480, 1180, 2.2, 0]] },
  { t0: L(4), cam: [[L(4), 560, 1180, 2.2, 0], [L(5), 560, 1180, 2.4, 0]] },
  { t0: L(5), cam: [[L(5), 900, 1000, 1.0, 0], [L(6), 920, 1000, 1.05, 0]] },
  { t0: L(6), cam: [[L(6), 760, 1000, 1.5, 0], [L(7), 760, 1000, 1.6, 0]] },
  { t0: L(7), dark: 1, cam: [[L(7), 560, 1180, 2.2, 0], [L(8), 560, 1180, 2.5, 0]] },
  { t0: L(8), dark: 1, cam: [[L(8), 560, 1170, 3.0, 0], [L(9), 560, 1170, 3.3, 0]] },
  { t0: L(9), dark: 1, cam: [[L(9), 760, 1050, 1.6, 0], [L(10), 760, 1050, 1.7, 0]] },
  { t0: L(10), dark: 1, cam: [[L(10), 560, 1180, 2.6, 0], [L(11), 560, 1180, 3.0, 0]] },
  { t0: L(11), dark: 1, cam: [[L(11), 760, 1050, 1.5, 0], [UP, 700, 700, 1.0, 0], [UP + 1.2, 560, 150, 1.1, 0], [TOTAL, 560, 120, 1.3, 0]] },
];
const caps = makeCaptions(WORDS, { scared: { text: 'SCARED', color: '#c49bff', size: 160, tilt: -4 }, screams: { text: 'SCREAMS', color: '#ffffff', size: 150 }, aaah: { text: 'AAAH!', color: '#c49bff', size: 190, tilt: 4 },
  six: { text: 'SIX', color: '#7dff6a', size: 170 }, scariest: { text: 'SCARIEST', color: BLOOD, size: 140 }, shaking: { text: 'SHAKING', color: '#c49bff', size: 150 }, ceiling: { text: 'CEILING', color: BLOOD, size: 150 }, up: { text: 'UP.', color: BLOOD, size: 190 } });

function draw(t) {
  T = t; room(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t);
  applyCam(c, t > UP + .9 && t < UP + 1.4 ? 10 : 0, t);
  set(sh.dark ? 1 : 0);
  if (t > L(11)) ceilingThing(smooth(UP + .3, UP + 1.3, t));
  myBed(sh.dark);
  // Gus under the bed
  const scream = (t > L(1) + 1.0 && t < L(3)) || (t > 3 && t < 3 && false);
  const gp = { eyes: t > L(7) ? 'wide' : scream ? 'wide' : 'open', mouth: scream ? 'scream' : talking(t, 8) || talking(t, 10) ? 'talk' : t > L(7) ? 'o' : 'smile', look: t > L(7) ? 0 : .8, lookY: t > L(8) ? -1 : 0, shake: t > L(7) ? 1 : scream ? .6 : 0, teddy: t > L(4) };
  if (t > 3 || true) { ctx.save(); ctx.beginPath(); ctx.rect(BED0 + 20, TOP + 70, BED1 - BED0 - 40, FLOOR - TOP - 70); ctx.clip(); gus(560, FLOOR + 10, .85, gp); ctx.restore(); }
  // me
  if (t < 3) { const k = squatK(t); kid(1060, FLOOR + 20, 1, { squat: k, arms: [lerp(20, 80, k), lerp(20, 80, k)], eyes: k > .5 ? 'blink' : 'open', mouth: k > .5 ? 'o' : 'laugh' }); }
  else if (t < L(5)) kid(960, FLOOR + 20, 1, { squat: .9, tilt: -25, arms: [40, 30], mouth: t > L(2) ? 'laugh' : 'smile', eyes: t > L(2) && t < L(3) ? 'happy' : 'open', look: -1, lookY: .6 });
  else if (t < L(7)) kid(980, FLOOR + 20, 1, { sit: 1, mouth: talking(t, 6) ? 'talk' : 'smile', eyes: 'open', look: 1 });
  else kid(1020, FLOOR + 20, 1, { squat: .9, tilt: -25, arms: [40, 30], mouth: t > L(9) ? 'o' : 'flat', eyes: t > L(10) ? 'wide' : 'open', look: -1, lookY: t > UP ? -1 : .6 });
  if (t > L(5) && t < L(6)) mom(1300, FLOOR + 10, 1.1, { mouth: talking(t, 5) ? 'talk' : 'smile', eyes: 'open' });
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
