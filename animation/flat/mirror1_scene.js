// KIT: stick
// ##################################################################################################
// #  SCENE   "My Reflection Is Always 3 Seconds Late" (Dec 20 2026, stick figures). The reflection   #
// #  copies my pose from 3 s ago (myPose(t - 3)). Cliffhanger: one morning it's EARLY, screaming and #
// #  pointing behind me at something I can't see yet. "I had three seconds." Opener: spin.          #
// ##################################################################################################
const ME = { hair: 'spike', id: 1 }, LILY = { hair: 'bow', id: 2 };
const EARLY = L(7), WAVE = WT('wave');
function myPose(t) {
  if (t < L(1)) return { ...STAND(t), face: 'flat' };
  if (t < L(2)) { const w = t > WAVE ? Math.sin((t - WAVE) * 14) : 0; return { ...STAND(t), armR: [t > WAVE ? 160 : -10, 20 * w], face: 'grin' }; }
  if (t < L(3)) return { ...STAND(t), armR: [130, -110 + 20 * Math.sin(t * 25)], face: 'grin' };
  if (t < L(5)) return { ...STAND(t), face: 'flat' };
  return { ...STAND(0), face: 'flat' };
}
const SHOTS = [
  { t0: 0, cam: [[0, 540, 1050, 1.7, 0], [3, 540, 1050, 1.9, 0]] },
  { t0: 3, cam: [[3, 560, 980, 1.35, 0], [L(3), 560, 980, 1.45, 0]] },
  { t0: L(3), cam: [[L(3), 520, 1000, 1.3, 0], [L(5), 540, 1000, 1.4, 0]] },
  { t0: L(5), cam: [[L(5), 560, 980, 1.35, 0], [L(7), 600, 960, 1.6, 0]] },
  { t0: L(7), cam: [[L(7), 720, 880, 2.0, 0], [L(9), 740, 860, 2.4, 0]] },
  { t0: L(9), shake: 1, cam: [[L(9), 620, 940, 1.5, 0], [L(11), 560, 980, 1.3, 0]] },
  { t0: L(11), cam: [[L(11), 380, 940, 1.6, 0], [TOTAL, 300, 900, 1.9, 0]] },
];
const caps = makeCaptions(WORDS, { late: { text: 'LATE', color: '#7fd8ff', size: 170, tilt: -4 }, early: { text: 'EARLY', color: BLOOD, size: 180, tilt: 4 }, screaming: { text: 'SCREAMING', color: BLOOD, size: 140 }, behind: { text: 'BEHIND', color: '#ffffff', size: 160 }, three: { text: 'THREE', color: BLOOD, size: 180 }, weirdo: { text: 'WEIRDO', color: '#ff4fa8', size: 150 } });
function draw(t) {
  T = t; paper(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t); applyCam(c, sh.shake ? 6 : 0, t);
  if (t < 3) { ground(false); stickOpener('spin', t, 540, ME); }
  else {
    const dark = t > EARLY; bathroom(dark);
    ctx.save(); ctx.beginPath(); ctx.rect(470, 520, 560, 700); ctx.clip();
    const rp = dark ? { ...STAND(t * 3), f: -1, face: 'o', armR: [-120 + 10 * Math.sin(t * 30), 0], armL: [150, 0], lean: -6 + 4 * Math.sin(t * 40) } : { ...myPose(t - 3), f: -1 };
    stick(760, 1240, 1.1, rp, { ...ME, color: dark ? '#f0f0ff' : '#5a6a90', skin: dark ? '#1a2036' : '#cfe4f6' });
    ctx.restore();
    const mp = dark ? { ...STAND(t), face: t > L(8) ? 'shock' : 'flat', look: 1 } : myPose(t);
    stick(330, GROUND, 1.15, mp, ME);
    if (t > L(3) && t < L(5)) stick(140, GROUND, 1.0, { ...STAND(t), face: talking(t, 4) ? 'talk' : 'sly' }, LILY);
    if (t > L(9)) { const k = smooth(L(9), TOTAL - 1, t); ctx.globalAlpha = .9 * k; ctx.fillStyle = '#0c0814'; ctx.beginPath(); ctx.ellipse(130, 820, 130, 480, 0, 0, TAU); ctx.fill(); ctx.fillStyle = "#ff2b3b"; ctx.beginPath(); ctx.ellipse(100, 580, 16, 9, 0, 0, TAU); ctx.ellipse(160, 580, 16, 9, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
    if (dark) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(10,12,40,.3)'; ctx.fillRect(0, 0, W, H); }
  }
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
