// KIT: toon
// ##################################################################################################
// #  SCENE   "My Dog Thinks I'm The Dog" (new series, Dec 20 2026). NEW STYLE: flat pastel cartoon     #
// #  (thick dark outlines, big shiny eyes, squash-and-stretch bounce), the look of the viral 2D      #
// #  comedy Shorts. One kid, one power: I hear my dog Biscuit's thoughts (thought bubbles). Twist:   #
// #  Biscuit thinks I'M the dog, stands up, says "Sit" and I sit. Mom walks in, he drops to 4 legs.  #
// ---------- shots [t, cx, cy, zoom, rot]
const F1 = WT('food', 1), B1 = WT('ball', 1), F2 = WT('food', 2), SQ = WT('squirrel'), F3 = WT('food', 3), LOSE = WT('loses'), STOOD = WT('stood'), SAT = WT('sat'), PAT = WT('patted'), TREAT = WT('treat');
const F4 = WT('food', 4), B2 = WT('ball', 2), WALK = WT('walk');
const SHOTS = [
  { t0: 0, cam: [[0, 600, 1080, 1.35, 0], [3, 600, 1080, 1.5, 0]] },
  { t0: 3, cam: [[3, 760, 950, 1.5, 0], [L(2), 760, 950, 1.6, 0]] },
  { t0: L(2), cam: [[L(2), 620, 1050, 1.05, 0], [LOSE - .2, 620, 1050, 1.1, 0], [LOSE, 640, 900, 1.9, 0], [L(3), 640, 900, 2.0, 0]] },
  { t0: L(3), dark: 1, cam: [[L(3), 820, 820, 2.2, 0], [L(4), 820, 830, 2.7, 0]] },
  { t0: L(4), dark: 1, cam: [[L(4), 700, 880, 1.45, 0], [L(5), 700, 880, 1.55, 0]] },
  { t0: L(5), cam: [[L(5), 600, 1000, 1.4, 0], [L(6), 620, 1000, 1.5, 0]] },
  { t0: L(6), dark: 1, cam: [[L(6), 700, 1150, 1.4, 0], [L(6) + 1.6, 720, 820, 1.25, 0], [L(7), 720, 800, 1.3, 0]] },
  { t0: L(7), dark: 1, cam: [[L(7), 760, 760, 1.9, 0], [L(8), 760, 760, 2.1, 0]] },
  { t0: L(8), cam: [[L(8), 600, 1060, 1.5, 0], [L(9), 600, 1080, 1.6, 0]] },
  { t0: L(9), dark: 1, cam: [[L(9), 760, 760, 1.9, 0], [L(10), 760, 760, 2.1, 0]] },
  { t0: L(10), cam: [[L(10), 620, 950, 1.35, 0], [L(11), 620, 950, 1.45, 0]] },
  { t0: L(11), cam: [[L(11), 470, 1000, 2.2, 0], [L(12), 470, 1000, 2.5, 0]] },
  { t0: L(12), cam: [[L(12), 800, 1000, .95, 0], [L(13), 800, 1000, 1.0, 0]] },
  { t0: L(13), cam: [[L(13), 640, 1000, 1.35, 0], [L(14), 640, 1000, 1.45, 0]] },
  { t0: L(14), cam: [[L(14), 760, 960, 1.15, 0], [TOTAL, 860, 960, 1.15, 0]] },
];
const caps = makeCaptions(WORDS, { food: { text: 'FOOD', color: '#ff6a4a', size: 150 }, ball: { text: 'BALL', color: '#7dff6a', size: 150 }, squirrel: { text: 'SQUIRREL', color: '#ffb54d', size: 140 },
  dog: { text: 'DOG', color: '#ff4fa8', size: 180, tilt: -4 }, sit: { text: 'SIT.', color: '#ffffff', size: 200 }, legs: { text: 'LEGS', color: '#7fd8ff', size: 160 }, delicious: { text: 'DELICIOUS', color: '#ffb54d', size: 130 }, human: { text: 'HUMAN', color: BLOOD, size: 170, tilt: 3 } });

function draw(t) {
  T = t; room(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t);
  const punch = [STOOD, WT('sit'), SAT, WT('good')].reduce((s, b) => s + (t > b ? Math.exp(-(t - b) * 6) * .06 : 0), 0);
  applyCam([c[0], c[1], c[2] * (1 + punch), c[3]], t > SAT && t < SAT + .3 ? 8 : 0, t);
  set(sh.dark ? smooth(sh.t0, sh.t0 + .4, t) : 0);
  // ---- who is where
  const standing = t > STOOD && t < L(12) + .35, momIn = t > L(12) && t < L(13);
  const st = standing ? smooth(STOOD, STOOD + .9, t) : t > L(12) + .35 && t < L(14) ? 1 - smooth(L(12) + .35, L(12) + .55, t) : t > L(14) ? 1 : 0;
  let dx = 820, dp = { stand: st, f: -1, eyes: 'open', mouth: 'smile', wag: 1 };
  let kx = 420, kp = { arms: [20, 20], mouth: 'smile', look: .6 };
  if (t < 3) { const k = squatK(t); kp = { squat: k, arms: [lerp(20, 80, k), lerp(20, 80, k)], eyes: k > .5 ? 'blink' : 'open', mouth: k > .5 ? 'o' : 'laugh' }; dp = { ...dp, tilt: 15 * Math.sin(t * 3), eyes: 'wide', mouth: 'o', wag: 0 }; }
  else if (t < L(2)) { dp.mouth = 'smile'; dp.look = -.4; }
  else if (t < L(3)) { if (t < LOSE - .2) { dx = lerp(1300, -200, smooth(L(2), LOSE - .3, t)); dp = { ...dp, f: -1, sock: true, wagSpeed: 22 }; kp = { ...kp, mouth: 'o', look: -1, arms: [30, 60] }; } else { dx = 820; dp = { ...dp, eyes: t > LOSE + .5 ? 'blink' : 'wide', mouth: 'flat', wag: 0 }; kp = { ...kp, eyes: 'wide', mouth: 'flat', look: 1 }; } }
  else if (t < L(5)) { dp = { ...dp, eyes: 'narrow', mouth: t > L(4) ? 'smirk' : 'flat', wag: 0, look: -1 }; kp = { ...kp, eyes: 'open', mouth: 'smile', look: 1 }; }
  else if (t < L(6)) { dp = { ...dp, eyes: 'narrow', mouth: 'flat', wag: 0, look: -1 }; kp = { ...kp, eyes: 'happy', mouth: 'laugh', arms: [30, 30], bob: 6 * Math.sin(t * 30) }; if (t > WT('didnt') - .1) kp = { ...kp, eyes: 'open', mouth: 'o', bob: 0 }; }
  else if (t < L(12)) {
    dp = { ...dp, eyes: 'narrow', mouth: talking(t, 7) || talking(t, 9) ? 'talk' : 'smirk', wag: .3, look: -1, lookY: .6, paw: t > L(7) && t < L(8) ? 1 : t > PAT && t < PAT + 1 ? .8 + .2 * Math.sin(t * 20) : 0, treat: t > TREAT - .3 && t < TREAT + .4 };
    kp = { ...kp, eyes: 'wide', mouth: 'o', look: 1, lookY: -.6, sit: t > SAT ? 1 : 0, collar: t > L(9), bob: t > PAT && t < PAT + 1 ? 10 * Math.abs(Math.sin(t * 20)) : 0 };
    if (t > L(9)) kp.mouth = 'smile';
    if (t > TREAT + .2) { kp.mouth = 'chew'; } if (t > L(11)) { kp = { ...kp, eyes: 'sparkle', mouth: 'laugh' }; }
  }
  else if (t < L(13)) { dp = { ...dp, stand: st, eyes: 'open', mouth: 'smile', wag: 1.4, look: 1 }; kp = { ...kp, sit: 1, collar: true, eyes: 'open', mouth: 'flat', look: 1 }; }
  else if (t < L(14)) { dp = { ...dp, eyes: 'narrow', mouth: 'smirk', look: -1 }; kp = { ...kp, sit: 1, collar: true, mouth: 'flat', look: 1 }; }
  else { const k = smooth(L(14), TOTAL, t); dx = lerp(820, 1200, k); kx = lerp(420, 820, k); dp = { ...dp, stand: 1, f: 1, eyes: 'open', mouth: 'smile', wag: 1 }; kp = { ...kp, collar: true, sit: 0, squat: .5, arms: [40, 40], eyes: 'open', mouth: 'smile', look: 1 }; }
  if (momIn) mom(1300, FLOOR + 10, 1.1, { mouth: talking(t, 12) ? 'talk' : 'smile' });
  const K = kid(kx, FLOOR + 20, 1, kp), Dg = dog(dx, FLOOR + 20, 1, dp);
  if (t > L(14)) { limb([[K.head[0] + 0, K.head[1] + 95], [lerp(K.head[0], Dg.paw[0], .5), K.head[1] + 140], [Dg.paw[0] - 40, Dg.paw[1] + 80]], '#e0262b', 8); }
  if (t > L(8) && t < L(9) + 2) { const a = t - SAT; if (a > 0 && a < .6) for (let i = 0; i < 6; i++) ell(kx - 150 + i * 60, FLOOR - 20 - a * 80, 40 * (1 - a), 30 * (1 - a), '#ffffff', 6); }
  // ---- thought bubbles (Biscuit's thoughts)
  const bx = Dg.head[0] + 40, by = Dg.head[1] - 300;
  if (t > 3 && t < L(2)) { const seq = [[F1, 'food'], [B1, 'ball'], [F2, 'food'], [SQ, 'squirrel'], [F3, 'food']].filter(([a]) => t >= a).pop(); if (seq) bubble(bx, by, seq[0], t, ICON[seq[1]]); }
  if (t > LS(4) && t < L(5)) bubble(bx - 40, by + 20, LS(4), t, ICON.me);
  if (t > L(13) && t < L(14)) bubble(bx, by, L(13) + .3, t, ICON.food);
  if (t > L(14)) { const seq = [[F4, 'food'], [B2, 'ball'], [WALK, 'walk']].filter(([a]) => t >= a).pop(); if (seq) bubble(Dg.head[0] - 80, Dg.head[1] - 330, seq[0], t, ICON[seq[1]]); }
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
