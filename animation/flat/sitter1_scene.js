// KIT: toon
// ##################################################################################################
// #  SCENE   "Our New Babysitter Has No Shadow" (Dec 20 2026, flat cartoon). Miss June: no shadow,    #
// #  never blinks, not in the mirror, reads my mind (pancakes). Mom finally calls: "the babysitter  #
// #  cancelled, nobody's coming tonight." Cliffhanger: Miss June in the doorway, smiling: "Bedtime." #
// ##################################################################################################
const JUNE = { dress: '#5a6ad6', hair: '#1a1a26', noShadow: true };
function mirror() { rr(560, 520, 260, 360, 120, '#cfe4f6'); }
function phone(x, y) { rr(x - 22, y - 70, 44, 80, 10, '#2b1d3a', 6); ctx.fillStyle = '#9fe3ff'; ctx.fillRect(x - 15, y - 62, 30, 56); }
const SHOTS = [
  { t0: 0, cam: [[0, 600, 1080, 1.35, 0], [3, 600, 1080, 1.5, 0]] },
  { t0: 3, cam: [[3, 760, 1150, 1.4, 0], [L(1), 760, 1100, 1.3, 0]] },
  { t0: L(1), cam: [[L(1), 920, 640, 2.4, 0], [L(2), 920, 640, 2.7, 0]] },
  { t0: L(2), cam: [[L(2), 690, 760, 1.6, 0], [L(3), 690, 760, 1.7, 0]] },
  { t0: L(3), cam: [[L(3), 640, 900, 1.2, 0], [L(5), 660, 900, 1.3, 0]] },
  { t0: L(5), cam: [[L(5), 600, 1000, 1.05, 0], [L(6), 600, 1000, 1.1, 0]] },
  { t0: L(6), dark: 1, cam: [[L(6), 420, 950, 1.8, 0], [L(9), 420, 950, 2.1, 0]] },
  { t0: L(9), dark: 1, cam: [[L(9), 420, 900, 2.2, 0], [L(10), 420, 900, 2.0, 0]] },
  { t0: L(10), dark: 1, cam: [[L(10), 1300, 900, 1.3, 0], [TOTAL, 1300, 820, 1.8, 0]] },
];
const caps = makeCaptions(WORDS, { shadow: { text: 'SHADOW', color: '#c49bff', size: 160, tilt: -4 }, blinks: { text: 'BLINKS', color: '#ffffff', size: 160 }, mirrors: { text: 'MIRRORS', color: '#7fd8ff', size: 150 }, thinking: { text: 'THINKING', color: '#c49bff', size: 150 }, cancelled: { text: 'CANCELLED', color: BLOOD, size: 140 }, nobodys: { text: "NOBODY'S", color: BLOOD, size: 150 }, bedtime: { text: 'BEDTIME.', color: BLOOD, size: 190, tilt: 3 } });
function draw(t) {
  T = t; room(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t); applyCam(c, 0, t);
  set(sh.dark ? 1 : 0); mirror();
  const end = t > L(10);
  // Miss June: in the room (no shadow), gone from the mirror; at the end she's in the doorway
  if (!(t > L(6) && t < L(10))) mom(end ? 1300 : 920, FLOOR + 10, 1.15, { ...JUNE, eyes: 'open', mouth: talking(t, 4) || talking(t, 11) ? 'talk' : 'smile', look: -.6 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(566, 526, 248, 348, 116); ctx.clip(); ctx.globalAlpha = .55; kid(690, 1180, .75, { mouth: 'flat', eyes: 'open' }); ctx.globalAlpha = 1; ctx.restore();
  if (t < 3) kidOpener('jitter', t, 520);
  else { const k = kid(t > L(6) ? 420 : 560, FLOOR + 20, 1, { mouth: talking(t, 0) ? 'talk' : t > L(8) ? 'o' : 'flat', eyes: t > L(8) ? 'wide' : 'open', look: t > L(9) ? 1 : t > L(6) ? -.3 : 1, arms: t > L(6) && t < L(9) ? [20, 160] : [20, 20] }); if (t > L(6) && t < L(9)) phone(k.hand[0] - 10, k.hand[1] - 230); }
  if (t > L(3) && t < L(5)) bubble(430, 560, L(3) + .3, t, () => { for (let i = 0; i < 3; i++) ell(0, 40 - i * 26, 80, 20, '#e8a84a', 6); ell(0, -30, 30, 14, '#ffd23f', 5); });
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
