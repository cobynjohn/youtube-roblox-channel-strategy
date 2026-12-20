// KIT: toon
// ##################################################################################################
// #  SCENE   "My Goldfish Gets Bigger Every Night" (Dec 20 2026, flat cartoon). Grape, banana, too   #
// #  big for the bowl, a bigger tank, he waves his fin. Cliffhanger: tank empty, wet footprints down #
// #  the hall stop at my bed, and something under my blanket goes BLUB.                            #
// ##################################################################################################
const TKX = 760, TKY = 1000;
function fish(x, y, s, wave = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-130, -45); ctx.lineTo(-130, 45); ctx.closePath(); fillStroke('#ff8a1f', 7); ell(0, 0, 80, 55, '#ffa53a', 7); ell(-10, 50 + wave * 10, 22, 30, '#ff8a1f', 6, .5 + wave); eyes(35, -12, 16, 0, { look: .5 }); mouth(55, 18, 26, 'smile'); ctx.restore(); }
function tank(w, h, water = 1) { rr(TKX - w / 2, TKY - h, w, h, 18, 'rgba(160,220,255,.35)', 9); if (water) { ctx.fillStyle = 'rgba(90,170,255,.45)'; ctx.fillRect(TKX - w / 2 + 6, TKY - h * .85, w - 12, h * .85 - 6); } rr(TKX - w / 2 - 20, TKY, w + 40, 40, 12, '#b07a4a'); rr(TKX - 30, TKY + 40, 60, FLOOR - TKY - 40, 8, '#b07a4a'); }
function steps(t, t0, t1) { const n = 9; for (let i = 0; i < n; i++) { const k = i / (n - 1); if (t < lerp(t0, t1, k)) break; const x = lerp(1300, 120, k), y = FLOOR + 60 + (i % 2) * 40; ctx.fillStyle = 'rgba(90,150,255,.55)'; ctx.beginPath(); ctx.ellipse(x, y, 54, 28, 0, 0, TAU); ctx.fill(); for (let j = -1; j <= 1; j++) { ctx.beginPath(); ctx.arc(x - 48, y + j * 24, 14, 0, TAU); ctx.fill(); } } }
const SIZE = (t) => { let s = .25; s = lerp(s, .45, smooth(WT('banana') - .2, WT('banana') + .3, t)); s = lerp(s, .8, smooth(WT('friday') - .2, WT('friday') + .3, t)); return s; };
const SHOTS = [
  { t0: 0, cam: [[0, 600, 1080, 1.35, 0], [3, 600, 1080, 1.5, 0]] },
  { t0: 3, cam: [[3, TKX, 880, 2.3, 0], [L(3), TKX, 880, 2.0, 0]] },
  { t0: L(3), cam: [[L(3), 820, 960, 1.15, 0], [L(5), 820, 960, 1.25, 0]] },
  { t0: L(5), cam: [[L(5), TKX, 820, 1.9, 0], [L(6), TKX, 820, 2.1, 0]] },
  { t0: L(6), dark: 1, cam: [[L(6), TKX, 860, 1.6, 0], [L(7), TKX, 900, 1.5, 0]] },
  { t0: L(7), dark: 1, cam: [[L(7), 900, 1200, 1.2, 0], [L(10), 300, 1200, 1.2, 0]] },
  { t0: L(10), dark: 1, cam: [[L(10), -200, 1100, 1.3, 0], [L(11), -260, 1080, 1.5, 0]] },
  { t0: L(11), dark: 1, cam: [[L(11), -280, 1080, 1.8, 0], [TOTAL, -280, 1060, 2.3, 0]] },
];
const caps = makeCaptions(WORDS, { bigger: { text: 'BIGGER', color: '#ffb54d', size: 170, tilt: -4 }, grape: { text: 'GRAPE', color: '#c49bff', size: 160 }, banana: { text: 'BANANA', color: '#ffd23f', size: 160 }, empty: { text: 'EMPTY', color: '#7fd8ff', size: 170 }, footprints: { text: 'FOOTPRINTS', color: '#7fd8ff', size: 130 }, bed: { text: 'BED', color: BLOOD, size: 180 }, blub: { text: 'BLUB.', color: '#ff8a1f', size: 220 } });
function draw(t) {
  T = t; room(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t); applyCam(c, 0, t);
  set(sh.dark ? 1 : 0);
  const big = t > L(3);
  if (t < L(6)) { tank(big ? 420 : 260, big ? 300 : 220); fish(TKX + 30 * Math.sin(t * 1.5), TKY - (big ? 150 : 100), SIZE(t), t > L(5) ? Math.sin(t * 10) : 0); }
  else { tank(420, 300, 0); if (t > L(7)) steps(t, L(7) + .3, L(10) + .3); }
  if (t < 3) kidOpener('jitter', t, 400);
  else if (t < L(6)) kid(400, FLOOR + 20, 1, { mouth: talking(t, 0) ? 'talk' : 'smile', eyes: t > L(5) ? 'happy' : 'open', look: 1, arms: t > L(5) ? [20, 150] : [20, 20] });
  if (t > L(3) && t < L(5)) mom(1150, FLOOR + 10, 1.05, { mouth: talking(t, 4) ? 'talk' : 'smile', eyes: 'happy' });
  // my bed + the lump under the blanket
  if (t > L(10)) { ell(-280, 1040, 160, 70 + 8 * Math.sin(t * 6), '#6fa8ff', 8); if (t > WT('blub')) { ctx.save(); ctx.translate(-130, 1000); ctx.rotate(-.4 + .2 * Math.sin(t * 8)); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(70, -40); ctx.lineTo(70, 40); ctx.closePath(); fillStroke('#ff8a1f', 7); ctx.restore(); } }
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
