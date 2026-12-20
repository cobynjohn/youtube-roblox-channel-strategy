// KIT: toon
// ##################################################################################################
// #  SCENE   "My Teddy Bear Moves Every Time I Blink" (Dec 20 2026, flat cartoon). Each "blink" is a  #
// #  black frame and Teddy is somewhere new. I don't blink for a minute... then I do: he's gone.    #
// #  Cliffhanger: a tiny voice right behind my ear: "Blink again."                                  #
// ##################################################################################################
function teddy(x, y, s, p = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(0, 0, 70); ell(-40, -20, 26, 22, '#c98a45', 7); ell(40, -20, 26, 22, '#c98a45', 7); ell(0, -80, 62, 70, '#c98a45'); ell(0, -60, 34, 34, '#f2d2a0', 0); ell(-60, -110, 20, 34, '#c98a45', 7, .5); ell(60, -110, 20, 34, '#c98a45', 7, -.5);
  ell(0, -175, 60, 54, '#c98a45'); ell(-45, -220, 18, 18, '#c98a45', 6); ell(45, -220, 18, 18, '#c98a45', 6); ell(0, -158, 26, 18, '#f2d2a0', 5); ell(0, -165, 9, 7, OUT, 0);
  ctx.fillStyle = OUT; for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 22, -185, p.stare ? 9 : 7, 0, TAU); ctx.fill(); } if (p.mouth) mouth(0, -145, 26, p.mouth);
  if (p.brush) { rr(55, -150, 14, 90, 6, '#4fb0ff', 5); rr(50, -160, 24, 24, 6, '#ffffff', 5); } ctx.restore(); }
const B = [WT('blink', 2), WT('blink', 3), WT('blink', 4), WT('blinked')];
const SPOT = (t) => t < B[0] ? [1300, 1330, 'floor'] : t < B[1] ? [140, 740, 'shelf'] : t < B[2] ? [-430, 1010, 'pillow'] : t < L(5) ? [880, FLOOR + 20, 'brush'] : t < B[3] ? [880, FLOOR + 20, 'stare'] : null;
const SHOTS = [
  { t0: 0, cam: [[0, 600, 1080, 1.35, 0], [3, 600, 1080, 1.5, 0]] },
  { t0: 3, cam: [[3, 360, 1000, .9, 0], [L(4), 360, 1000, .95, 0]] },
  { t0: L(4), cam: [[L(4), 900, 1000, 1.0, 0], [L(6), 900, 1000, 1.1, 0]] },
  { t0: L(6), dark: 1, cam: [[L(6), 640, 1000, 1.3, 0], [L(7), 760, 980, 1.6, 0]] },
  { t0: L(7), dark: 1, cam: [[L(7), 880, 1150, 2.4, 0], [L(8), 880, 1150, 2.8, 0]] },
  { t0: L(8), dark: 1, cam: [[L(8), 640, 1000, 1.3, 0], [L(10), 640, 1000, 1.35, 0]] },
  { t0: L(10), dark: 1, cam: [[L(10), 470, 850, 2.2, 0], [TOTAL, 500, 830, 2.8, 0]] },
];
const caps = makeCaptions(WORDS, { blink: { text: 'BLINK.', color: '#ffffff', size: 180, tilt: -4 }, blinked: { text: 'BLINKED.', color: '#ffffff', size: 170 }, gone: { text: 'GONE.', color: BLOOD, size: 200 }, staring: { text: 'STARING', color: '#c49bff', size: 160 }, again: { text: 'AGAIN.', color: BLOOD, size: 200, tilt: 4 } });
function draw(t) {
  T = t; room(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t); applyCam(c, 0, t);
  set(sh.dark ? 1 : 0); rr(40, 760, 260, 26, 8, '#b07a4a');   // shelf
  const sp = SPOT(t); if (sp) teddy(sp[0], sp[1], sp[2] === 'shelf' ? .8 : 1, { brush: sp[2] === 'brush', stare: sp[2] === 'stare' });
  if (t < 3) kidOpener('spin', t, 600);
  else if (t < L(10)) kid(640, FLOOR + 20, 1, { mouth: talking(t, 0) ? 'talk' : t > L(9) ? 'o' : t > L(6) ? 'flat' : 'smile', eyes: t > L(6) && t < B[3] ? 'wide' : 'open', look: t > L(4) && t < L(8) ? 1 : -.6 });
  else { kid(640, FLOOR + 20, 1, { mouth: 'o', eyes: 'wide', look: -1 }); teddy(400, 760, .55, { mouth: 'talk', stare: true }); }
  if (t > L(4) && t < L(6)) mom(1300, FLOOR + 10, 1.1, { mouth: talking(t, 5) ? 'talk' : 'smile', eyes: 'open' });
  for (const b of B) if (t > b && t < b + .14) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
