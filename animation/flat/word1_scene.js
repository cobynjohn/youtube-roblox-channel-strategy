// KIT: stick
// ##################################################################################################
// #  SCENE   "I See One Word Above Everyone's Head" (Dec 20 2026, stick-figure style). One kid, one   #
// #  power: a word floats over every head (Mom TIRED, Dad WIG, teacher ROBOT). The new girl's says   #
// #  LIAR. Twist: in the mirror there's no word over me, but behind me a word floats with nobody     #
// #  under it: EMMA. Then: "Hi."                                                                     #
// ##################################################################################################
const ME = { hair: 'spike', id: 1 }, MOM = { hair: 'long', id: 2 }, DAD = { hair: 'wig', id: 3 }, TEACH = { glasses: true, id: 4 }, EMMA = { hair: 'bow', id: 5 };
const KNOW = WT('know', 2);
const SHOTS = [
  { t0: 0, set: 'home', cam: [[0, 540, 1050, 1.7, 0], [3, 540, 1050, 1.9, 0]] },
  { t0: 3, set: 'home', cam: [[3, 540, 980, 1.5, 0], [L(2), 560, 960, 1.6, 0]] },
  { t0: L(2), set: 'home', cam: [[L(2), 560, 960, 1.6, 0], [L(3), 600, 920, 1.75, 0]] },
  { t0: L(3), set: 'school', cam: [[L(3), 540, 980, 1.45, 0], [L(4), 560, 980, 1.55, 0]] },
  { t0: L(4), set: 'school', cam: [[L(4), 540, 1000, 1.5, 0], [L(5), 600, 960, 1.65, 0]] },
  { t0: L(5), set: 'school', cam: [[L(5), 660, 900, 2.2, 0], [L(6), 660, 900, 2.4, 0]] },
  { t0: L(6), set: 'school', cam: [[L(6), 660, 820, 2.6, 0], [L(7), 660, 800, 3.0, 0]] },
  { t0: L(7), set: 'mirror', cam: [[L(7), 540, 1000, 1.4, 0], [L(8), 560, 980, 1.5, 0]] },
  { t0: L(8), set: 'mirror', cam: [[L(8), 680, 860, 2.2, 0], [L(9), 680, 860, 2.4, 0]] },
  { t0: L(9), set: 'mirror', cam: [[L(9), 640, 900, 1.8, 0], [L(10), 760, 800, 2.4, 0]] },
  { t0: L(10), set: 'mirror', cam: [[L(10), 780, 760, 3.0, 0], [L(11), 780, 760, 3.4, 0]] },
  { t0: L(11), set: 'mirror', cam: [[L(11), 700, 860, 2.2, 0], [TOTAL, 700, 860, 2.0, 0]] },
];
const caps = makeCaptions(WORDS, { tired: { text: 'TIRED', color: '#7fd8ff', size: 150 }, wig: { text: 'WIG', color: '#ffb54d', size: 180, tilt: -4 }, robot: { text: 'ROBOT', color: '#9fe3ff', size: 160 },
  liar: { text: 'LIAR', color: BLOOD, size: 180, tilt: 4 }, emma: { text: 'EMMA', color: BLOOD, size: 180 }, hi: { text: 'Hi.', color: '#ffffff', size: 170 }, nothing: { text: 'NOTHING', color: '#ffffff', size: 140 } });
function school() { ground(false); rect(140, 560, 520, 300, { w: 9, fill: '#3e6b4a', id: 90 }); ctx.font = '800 64px Archivo'; ctx.fillStyle = '#f4f1e0'; ctx.textAlign = 'center'; ctx.fillText('2 + 2 = ?', 400, 730);
  for (const x of [330, 700]) { line([[x - 110, GROUND - 150], [x + 110, GROUND - 150]], { w: 11, id: 91 + x }); line([[x - 90, GROUND - 150], [x - 90, GROUND]], { w: 9, id: 92 + x }); line([[x + 90, GROUND - 150], [x + 90, GROUND]], { w: 9, id: 93 + x }); } }
function bathroom() { ground(false); rect(470, 520, 560, 700, { w: 12, fill: '#26304a', id: 95 }); line([[440, 1220], [1060, 1220]], { w: 14, id: 96 }); }

function draw(t) {
  T = t; paper(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t);
  applyCam(c, t > WT('emma', 2) && t < WT('emma', 2) + .4 ? 9 : 0, t);
  if (sh.set === 'home') {
    home(false, null);
    if (t < 3) { const k = squatK(t); stick(540, GROUND, 1.25, { legL: [80 * k, 140 * k], legR: [70 * k, 130 * k], armL: [90 * k + 10, -20 * k], armR: [90 * k - 10, -20 * k], lean: 28 * k, face: k > .5 ? 'angry' : 'grin' }, ME); }
    else {
      stick(330, GROUND, 1.1, { ...STAND(t), face: t > KNOW ? 'grin' : 'smile', look: 1 }, ME);
      if (t < L(2)) { const m = stick(700, GROUND, 1.25, { ...STAND(t), f: -1, lean: 10, tilt: 12, face: 'flat', armR: [60, -60], armL: [40, -40] }, MOM); if (t > WT('tired') - .2) wordTag(m.head[0], m.head[1] - 120, 'TIRED', '#3a64c8'); }
      else { const lift = t > KNOW ? 40 + 20 * Math.sin(t * 9) : 0, m = stick(700, GROUND, 1.3, { ...STAND(t), f: -1, face: t > KNOW ? 'shock' : 'smile' }, { ...DAD, wigLift: lift }); if (t > WT('wig') - .2) wordTag(m.head[0], m.head[1] - 140, 'WIG', '#c07a1a'); }
    }
  }
  if (sh.set === 'school') {
    school(); const robo = Math.floor(t * 3) % 2;
    if (t < L(4)) { const m = stick(700, GROUND, 1.25, { ...STAND(0), f: -1, armR: [robo ? 90 : 0, 0], armL: [robo ? 0 : 90, 0], tilt: robo ? 8 : -8, face: 'flat' }, TEACH); if (t > WT('robot') - .2) wordTag(m.head[0], m.head[1] - 130, 'ROBOT', '#4a7fe0'); stick(330, GROUND, 1.1, { ...STAND(t), face: 'grin' }, ME); }
    else {
      const sit = (x, f, o, face, talk) => stick(x, GROUND - 40, 1.1, { ...SIT(t), f, face: talk ? 'talk' : face, armL: [60, -30], armR: [60, -30] }, o);
      const k = smooth(L(4), L(4) + .8, t), e = stick(lerp(1000, 700, k), k < 1 ? GROUND : GROUND, 1.1, k < 1 ? { ...RUN(t), f: -1, face: 'smile' } : { ...STAND(t), f: -1, face: talking(t, 5) ? 'talk' : 'smile' }, EMMA);
      stick(330, GROUND, 1.1, { ...STAND(t), face: t > WT('liar') ? 'shock' : 'smile', look: 1 }, ME);
      if (t > WT('liar') - .1) wordTag(e.head[0], e.head[1] - 130, 'LIAR', '#e0262b', t > L(6) ? 1 : 0);
    }
  }
  if (sh.set === 'mirror') {
    bathroom();
    // the reflection, inside the mirror frame (drawn mirrored, facing out)
    ctx.save(); ctx.beginPath(); ctx.rect(470, 520, 560, 700); ctx.clip();
    stick(700, 1240, 1.1, { ...STAND(t), f: -1, face: t > L(9) ? 'shock' : 'flat', look: t > L(9) ? 1 : 0 }, { ...ME, color: '#e8e8f4', skin: '#26304a' });
    if (t > L(9)) { const k = smooth(L(9) + .6, L(10), t); ctx.globalAlpha = k; wordTag(880, 700, t > WT('emma', 2) - .1 ? 'EMMA' : '...', '#e0262b', 0, 1.0); ctx.globalAlpha = 1; }
    if (t > L(11)) { ctx.globalAlpha = .5 * smooth(L(11), L(11) + .6, t); stick(880, 1240, 1.1, { ...STAND(t), f: -1, face: 'grin' }, { ...EMMA, color: '#e8e8f4', skin: '#26304a' }); ctx.globalAlpha = 1; }
    ctx.restore();
    stick(330, GROUND, 1.15, { ...STAND(t), face: t > L(9) ? 'shock' : 'flat', look: 1 }, ME);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(10,12,40,.35)'; ctx.fillRect(0, 0, W, H);
  }
  flash(t, WT('emma', 2), .3, '224,38,43');
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
