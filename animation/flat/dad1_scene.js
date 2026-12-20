// KIT: stick
// ##################################################################################################
// #  SCENE   "I Can Hear Everyone's Thoughts. Except Dad's." (Dec 20 2026, stick figures). Thought   #
// #  bubbles: teacher PIZZA, Max IS MY HAIR WEIRD?, Mom SO LOUD, Dad "..." for 11 years. Cliffhanger: #
// #  at dinner Dad thinks "He's starting to hear us"; the whole family turns and thinks: NOW.        #
// ##################################################################################################
const ME = { hair: 'spike', id: 1 }, MOM = { hair: 'long', id: 2 }, DAD = { glasses: true, id: 3 }, MAX = { hair: 'spike', id: 4 }, TEACH = { hair: 'bun', glasses: true, id: 5 }, BABY = { id: 6 };
const TURN = L(8), NOW = WT('now');
const SHOTS = [
  { t0: 0, cam: [[0, 540, 1050, 1.7, 0], [3, 540, 1050, 1.9, 0]] },
  { t0: 3, cam: [[3, 600, 940, 1.6, 0], [L(2), 620, 920, 1.75, 0]] },
  { t0: L(2), cam: [[L(2), 600, 940, 1.6, 0], [L(3), 620, 920, 1.75, 0]] },
  { t0: L(3), cam: [[L(3), 600, 940, 1.6, 0], [L(4), 620, 920, 1.75, 0]] },
  { t0: L(4), cam: [[L(4), 600, 940, 1.6, 0], [L(5), 640, 900, 1.9, 0]] },
  { t0: L(5), set: 'dinner', cam: [[L(5), 540, 1000, 1.05, 0], [L(6), 560, 980, 1.15, 0]] },
  { t0: L(6), set: 'dinner', cam: [[L(6), 820, 820, 2.0, 0], [L(7), 820, 820, 2.3, 0]] },
  { t0: L(7), set: 'dinner', cam: [[L(7), 260, 900, 2.0, 0], [L(8), 260, 900, 2.2, 0]] },
  { t0: L(8), set: 'dinner', cam: [[L(8), 540, 960, 1.0, 0], [L(9), 540, 960, 1.15, 0]] },
  { t0: L(9), set: 'dinner', cam: [[L(9), 560, 980, 2.2, 0], [L(10), 560, 980, 2.5, 0]] },
  { t0: L(10), set: 'dinner', cam: [[L(10), 540, 960, 1.15, 0], [NOW, 540, 960, 1.0, 0], [TOTAL, 540, 960, .95, 0]] },
];
const caps = makeCaptions(WORDS, { pizza: { text: 'PIZZA', color: '#ffb54d', size: 160 }, weird: { text: 'WEIRD?', color: '#7fd8ff', size: 160 }, loud: { text: 'LOUD', color: '#ff4fa8', size: 170 }, nothing: { text: 'NOTHING', color: '#ffffff', size: 150 }, silence: { text: 'SILENCE', color: '#ffffff', size: 150 }, hear: { text: 'HEAR', color: BLOOD, size: 170 }, now: { text: 'NOW.', color: BLOOD, size: 220 } });
function draw(t) {
  T = t; paper(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t); applyCam(c, t > NOW && t < NOW + .4 ? 10 : 0, t);
  ground(false);
  if (t < 3) { home(false, null); stickOpener('windmill', t, 540, ME); }
  else if (t < L(5)) {
    home(false, null); const who = t < L(2) ? [TEACH, 'PIZZA', '#c07a1a'] : t < L(3) ? [MAX, 'IS MY HAIR WEIRD?', '#3a64c8'] : t < L(4) ? [MOM, 'SO LOUD...', '#e0262b'] : [DAD, '. . .', INK];
    stick(330, GROUND, 1.1, { ...STAND(t), face: t > L(4) ? 'flat' : 'grin', look: 1 }, ME);
    const m = stick(760, GROUND, who[0] === MAX ? 1.1 : 1.25, { ...STAND(t), f: -1, face: who[0] === DAD ? 'flat' : 'smile' }, who[0]);
    bubbleWord(m.head[0] + 30, m.head[1] - 190, who[1], who[2], .95 + .03 * Math.sin(t * 6));
  } else {
    home(true, null); table(540, true, 0); line([[300, GROUND - 168], [780, GROUND - 168]], { w: 11, still: true });
    const look = t > TURN, dark = t > L(10);
    const mom = stick(230, GROUND, 1.2, { ...SIT(t), f: 1, face: look ? 'flat' : 'smile', tilt: look ? -10 : 0, armR: t > L(7) ? [20, 10] : [60, -40] }, MOM);
    const dad = stick(850, GROUND, 1.3, { ...SIT(t), f: -1, face: look ? 'flat' : 'smile', tilt: look ? 10 : 0 }, DAD);
    const baby = stick(700, GROUND - 120, .55, { ...SIT(t), f: -1, face: t > L(9) ? 'sly' : 'smile' }, BABY);
    line([[650, GROUND - 120], [650, GROUND], [760, GROUND]], { w: 8, still: true });
    stick(540, GROUND + 40, 1.0, { ...SIT(t), face: t > L(6) ? 'shock' : 'smile', look: 0 }, ME);
    if (t > L(6) && t < L(7) + .5) bubbleWord(dad.head[0] - 60, dad.head[1] - 190, "HE'S STARTING TO HEAR US", BLOOD, 1.2);
    if (t > NOW - .1) for (const p of [mom, dad, baby]) bubbleWord(p.head[0], p.head[1] - 170, 'NOW', BLOOD, p === baby ? .7 : 1);
    if (dark) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(30,10,30,${.35 * smooth(L(10), NOW, t)})`; ctx.fillRect(0, 0, W, H); }
  }
  flash(t, NOW, .3, '224,38,43');
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
