// KIT: stick
// ##################################################################################################
// #  SCENE   "Every Time I Sneeze, I Swap Bodies" (Dec 20 2026, stick figures). Swaps with the dog,  #
// #  with Mom. Cliffhanger: old Mr. Green leans in, ACHOO, I'm old with a cane and my body runs off  #
// #  laughing: "Thanks for the young body, kid!" ...and he's not allergic to anything.              #
// ##################################################################################################
const ME = { hair: 'spike', id: 1 }, MOM = { hair: 'long', id: 2 }, OLD = { glasses: true, id: 3 };
const A1 = WT('achoo', 1), A2 = WT('achoo', 2), A3 = WT('achoo', 3);
function swirl(t, at, x, y) { const a = t - at; if (a < 0 || a > .6) return; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x, y, 60 + i * 50 + a * 200, a * 10 + i, a * 10 + i + 4); ctx.lineWidth = 8; ctx.strokeStyle = '#ff4fa8'; ctx.stroke(); } }
function cane(x, y) { line([[x, y], [x, GROUND], [x, y], [x - 30, y - 10]], { w: 9, color: '#8a5a35' }); }
const SHOTS = [
  { t0: 0, cam: [[0, 540, 1050, 1.7, 0], [3, 540, 1050, 1.9, 0]] },
  { t0: 3, cam: [[3, 540, 1020, 1.5, 0], [L(2), 560, 1020, 1.6, 0]] },
  { t0: L(2), cam: [[L(2), 540, 1000, 1.45, 0], [L(4), 560, 1000, 1.55, 0]] },
  { t0: L(4), cam: [[L(4), 540, 1000, 1.4, 0], [L(5), 540, 1000, 1.5, 0]] },
  { t0: L(5), cam: [[L(5), 560, 960, 1.5, 0], [L(7), 600, 940, 1.8, 0]] },
  { t0: L(7), cam: [[L(7), 560, 960, 1.6, 0], [L(9), 560, 960, 1.7, 0]] },
  { t0: L(9), cam: [[L(9), 600, 980, 1.2, 0], [L(11), 700, 980, 1.1, 0]] },
  { t0: L(11), cam: [[L(11), 380, 900, 2.0, 0], [TOTAL, 380, 900, 2.3, 0]] },
];
const caps = makeCaptions(WORDS, { sneeze: { text: 'SNEEZE', color: '#7dff6a', size: 160 }, achoo: { text: 'ACHOO!', color: '#ff4fa8', size: 190, tilt: -5 }, dog: { text: 'DOG', color: '#ffb54d', size: 180 }, cane: { text: 'CANE', color: '#ffb54d', size: 170 }, laughing: { text: 'LAUGHING', color: BLOOD, size: 150 }, anything: { text: 'ANYTHING.', color: BLOOD, size: 150 } });
function draw(t) {
  T = t; paper(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t); applyCam(c, 0, t);
  if (t < 3) { park(false, t); stickOpener('squats', t, 540, ME); }
  else if (t < L(2)) { park(false, t); stickDog(640, GROUND, 1.4, false, Math.sin(t * 14)); stick(330, GROUND, 1.1, { ...STAND(t), face: t > A1 ? 'grin' : 'o', lean: t > A1 - .4 && t < A1 ? -20 : t > A1 && t < A1 + .3 ? 25 : 0 }, t > A1 ? { hair: 'spike', id: 1 } : ME); if (t > A1) wordTag(780, 760, 'ME?!', '#e0262b'); swirl(t, A1, 500, 1050); }
  else if (t < L(4)) { home(false, null); const k = t > L(3); stick(330, GROUND, k ? 1.0 : 1.1, k ? { legL: [90, 90], legR: [90, 90], armL: [90, 0], armR: [100, 0], lean: 80, face: 'grin' } : { ...STAND(t), face: 'grin' }, ME);
    stick(740, GROUND, 1.25, { ...STAND(t), f: -1, face: talking(t, 3) ? 'talk' : 'shock' }, MOM); swirl(t, A2, 540, 1000); if (k) cookie(230, GROUND - 10, 18, true); }
  else if (t < L(5)) { home(false, null); table(640, false, 0); stick(380, GROUND, 1.1, { ...STAND(t), face: 'grin', armR: [60, -60] }, ME); wordTag(380, 720, '6:00 DINNER', '#3a64c8'); }
  else {
    park(false, t);
    const swapped = t > A3, run = t > L(9) ? smooth(L(9), L(11), t) : 0;
    // my body (Mr. Green inside after the swap): runs off laughing
    stick(swapped ? 420 + 900 * run : 380, GROUND, 1.1, swapped && run > 0 ? { ...RUN(t), face: talking(t, 10) ? 'talk' : 'grin' } : { ...STAND(t), face: t > L(6) && !swapped ? 'flat' : swapped ? 'sly' : 'smile', lean: t > A3 - .4 && t < A3 ? -20 : 0 }, ME);
    // Mr. Green's old body (me inside after the swap)
    const g = stick(swapped ? 300 : 700 - 150 * smooth(L(5), L(6), t), GROUND, 1.2, { ...STAND(t), f: swapped ? 1 : -1, lean: 22, face: swapped ? 'shock' : talking(t, 6) ? 'talk' : 'smile' }, OLD);
    cane(g.hands[1][0], g.hands[1][1]);
    swirl(t, A3, 500, 1000);
  }
  flash(t, A1, .25); flash(t, A2, .25); flash(t, A3, .3);
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
