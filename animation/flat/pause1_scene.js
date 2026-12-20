// KIT: stick
// ##################################################################################################
// #  SCENE   "I Can Pause Time" (new series, Dec 20 2026). NEW STYLE: hand-drawn stick figures on     #
// #  paper (the viral "stickman comedy" look): black boiling lines, one colour accent per prop.      #
// #  One kid, one power: snapping pauses time. Twist: Grandma keeps moving; she has paused time      #
// #  since 1962, eats my cookie and says "your turn". Last word "Snap." loops into the first line.   #
// #  Paused world = blue tint + PAUSED badge + the lines stop boiling (only Grandma still wiggles).  #
// ##################################################################################################
const SNAP1 = WT('snap', 1), SNAP2 = WT('snap', 2), SNAP3 = WT('snap', 3), SNAP4 = WT('snapped', 1), GSNAP = WT('snapped', 2), LAST = WT('snap', 4);
const EAT = WT('eat'), TAG = WT('tag');
// ---------- shots (camera: [t, cx, cy, zoom, rot])
const SHOTS = [
  { t0: 0, set: 'park', cam: [[0, 540, 1050, 1.7, 0], [3, 540, 1050, 1.9, 0]] },
  { t0: 3, set: 'birds', cam: [[3, 540, 880, 1.2, -1], [L(2), 540, 860, 1.3, 1]] },
  { t0: L(2), set: 'rain', cam: [[L(2), 500, 1030, 1.6, 1], [L(3), 500, 1010, 1.75, -1]] },
  { t0: L(3), set: 'sneeze', cam: [[L(3), 540, 1040, 1.65, 0], [L(4), 560, 1040, 1.85, 1]] },
  { t0: L(4), set: 'tag', cam: [[L(4), 520, 1030, 1.55, 0], [EAT, 540, 1030, 1.7, 0]] },
  { t0: EAT - .1, set: 'cookie', cam: [[EAT, 520, 1040, 1.5, 0], [L(5), 500, 1040, 1.7, 0]] },
  { t0: L(5), set: 'gran', cam: [[L(5), 540, 1030, 1.45, 0], [L(6), 560, 1030, 1.55, 0]] },
  { t0: L(6), set: 'gran', cam: [[L(6), 700, 930, 1.9, 0], [L(7), 700, 910, 2.2, 0]] },
  { t0: L(7), set: 'gran', cam: [[L(7), 640, 960, 1.5, 0], [L(8), 640, 960, 1.6, 0]] },
  { t0: L(8), set: 'gran', cam: [[L(8), 540, 1030, 1.45, 0], [L(9), 540, 1030, 1.55, 0]] },
  { t0: L(9), set: 'gran', cam: [[L(9), 650, 860, 1.8, 0], [L(10), 650, 860, 2.0, -2]] },
  { t0: L(10), set: 'gran', cam: [[L(10), 460, 1020, 1.6, 0], [L(11), 450, 1000, 1.75, 0]] },
  { t0: L(11), set: 'gran', cam: [[L(11), 520, 800, 2.6, 0], [L(12), 520, 800, 3.0, 0]] },
  { t0: L(12), set: 'gran', cam: [[L(12), 430, 820, 2.0, 0], [L(13), 430, 820, 2.3, 0]] },
  { t0: L(13), set: 'gran', cam: [[L(13), 470, 790, 3.4, 0], [L(14), 470, 790, 4.0, 2]] },
  { t0: L(14), set: 'park', cam: [[L(14), 540, 1050, 1.9, 0], [TOTAL, 540, 1050, 1.7, 0]] },
];
const caps = makeCaptions(WORDS, { snap: { text: 'SNAP!', color: '#ff4fa8', size: 160, tilt: -4 }, pause: { text: 'PAUSE', color: '#7fd8ff', size: 160 }, paused: { text: 'PAUSED', color: '#7fd8ff', size: 160, tilt: 3 },
  grandma: { text: 'GRANDMA', color: '#ffffff', size: 140 }, cookie: { text: 'COOKIE', color: '#ffb54d', size: 150 }, '1962': { text: '1962', color: BLOOD, size: 190, tilt: -4 }, turn: { text: 'TURN', color: BLOOD, size: 190 } });

function draw(t) {
  T = t; paper(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t);
  const meFrozen = t >= GSNAP && t < LAST, ME = { hair: 'spike', id: 1 }, GRAN = { hair: 'bun', glasses: true, id: 3 };
  applyCam(c, sh.set === 'gran' && t > GSNAP && t < GSNAP + .5 ? 10 * (1 - (t - GSNAP) / .5) : 0, t);
  let paused = false, strong = false;
  if (sh.set === 'park') {
    const opener = t < 3, k = squatK(t);
    park(false, t);
    if (opener) stick(540, GROUND, 1.25, { legL: [80 * k, 140 * k], legR: [70 * k, 130 * k], armL: [90 * k + 10, -20 * k], armR: [90 * k - 10, -20 * k], lean: 28 * k, face: k > .5 ? 'angry' : 'grin' }, ME);
    else { const p = SNAPPOSE(t, LAST); const m = stick(540, GROUND, 1.25, { ...p, face: 'sly' }, ME); sparks(...m.hands[1], t, LAST); }
  }
  if (sh.set === 'birds') { paused = t > SNAP1; const tt = paused ? SNAP1 : t; park(paused, tt); birds(tt, paused); const m = stick(540, GROUND, 1.15, { ...SNAPPOSE(t, SNAP1), face: paused ? 'grin' : 'smile' }, ME); sparks(...m.hands[1], t, SNAP1); }
  if (sh.set === 'rain') { paused = t > SNAP2; const tt = paused ? SNAP2 : t; street(paused); const m = stick(480, GROUND, 1.2, { ...SNAPPOSE(t, SNAP2), face: paused ? 'grin' : 'flat' }, ME); rain(tt, paused); sparks(...m.hands[1], t, SNAP2); }
  if (sh.set === 'sneeze') {
    paused = t > SNAP3; const tt = paused ? SNAP3 : t; home(paused);
    const m = stick(380, GROUND, 1.15, { ...SNAPPOSE(t, SNAP3), face: 'grin' }, ME);
    const k = clamp((tt - LS(3)) / 1.2), b = stick(700, GROUND, .8, { ...STAND(tt), f: -1, lean: lerp(-14, 22, k), tilt: lerp(-20, 25, k), face: k > .6 ? 'o' : 'flat' }, { still: paused, id: 2 });
    if (k > .6) for (let i = 0; i < 14; i++) { const a = (k - .6) * 2.5; circle(b.head[0] - 40 - hash(i) * 260 * a, b.head[1] + 20 + (hash(i + 4) - .4) * 120 * a, 6 + hash(i + 8) * 6, { w: 0, fill: '#7fc4ff', still: true }); }
    sparks(...m.hands[1], t, SNAP3);
  }
  if (sh.set === 'tag') { paused = true; park(true, 0); stick(700, GROUND, 1.1, { ...RUN(1.3), f: -1, face: 'shock' }, { still: true, id: 2 }); const k = smooth(TAG - .4, TAG, t); stick(lerp(300, 470, k), GROUND, 1.15, { ...STAND(t), armR: [lerp(-10, 85, k), 0], face: 'grin' }, ME); }
  if (sh.set === 'cookie') { paused = true; home(true); table(640, true, t < EAT + .5 ? 1 : 0); const k = smooth(EAT, EAT + .5, t); const m = stick(lerp(380, 470, k), GROUND, 1.15, { ...STAND(t), armR: [lerp(-10, 70, k), lerp(10, -40, k)], face: 'grin' }, ME); if (t > EAT + .5) cookie(m.hands[1][0], m.hands[1][1] - 10, 30, false); }
  if (sh.set === 'gran') {
    paused = t > SNAP4; strong = t > GSNAP && t < LAST; home(paused); armchair(760, paused); if (t < L(10)) table(990, paused, 0);
    // Grandma: knitting in her chair, looks at me, snaps, stands, takes my cookie, leans in to whisper
    let gx = 760, gp = { ...SIT(t), f: -1, face: 'smile', look: 0 }, gy = GROUND - 50;
    const knit = Math.sin(t * 14) * 10; gp.armL = [40 + knit, -70]; gp.armR = [30 - knit, -64];
    if (t > L(6)) { gp.tilt = -10; gp.face = 'flat'; gp.look = -1; }
    if (t > L(7)) gp.face = talking(t, 7) ? 'talk' : 'sly';
    if (t > L(8)) { const k = smooth(GSNAP - .35, GSNAP - .05, t) * (1 - smooth(GSNAP + .5, GSNAP + .9, t)); gp.armR = [lerp(30, 160, k), lerp(-64, -30, k)]; }
    if (t > L(9)) { const k = smooth(L(9), L(9) + .6, t); gp = { ...STAND(t), f: -1, face: talking(t, 9) ? 'talk' : 'wink', lean: 10 }; gy = lerp(GROUND - 50, GROUND, k); }
    if (t > L(10)) { const k = smooth(L(10), L(10) + 1, t); gx = lerp(760, 560, k); gp = { ...(k < 1 ? RUN(t * .5) : STAND(t)), f: -1, lean: 10, face: t > WT('cookie', 2) + .3 ? 'chew' : 'sly' }; if (t > WT('cookie', 2)) gp.armR = [150, 10]; }
    if (t > L(11)) gp = { ...STAND(t), f: -1, lean: 8, face: 'chew', look: 1, armR: [130, 30] };
    if (t > L(12)) { gp = { ...STAND(t), f: -1, lean: 34, tilt: 10, face: talking(t, 13) ? 'talk' : 'sly' }; gx = lerp(560, 520, smooth(L(12), L(12) + .5, t)); }
    const g = stick(gx, gy, 1.2, gp, GRAN);
    if (t > L(8)) sparks(...g.hands[1], t, GSNAP);
    if (t > WT('cookie', 2) && t < L(11) + 1.2) { const k = smooth(WT('cookie', 2), WT('cookie', 2) + .6, t); cookie(g.hands[1][0], g.hands[1][1] - 10, 30 * (1 - .5 * smooth(L(11), L(11) + 1.2, t)), false); }
    if (t > L(11)) for (let i = 0; i < 6; i++) circle(g.head[0] - 20 + hash(i + Math.floor(t * 6)) * 40, g.head[1] + 60 + hash(i * 3 + Math.floor(t * 6)) * 120, 5, { w: 0, fill: '#c98a45', still: true });
    // me: snaps at Grandma, then frozen solid (no boil, mid-snap) from her snap until the end
    const mp = t < GSNAP ? { ...SNAPPOSE(t, SNAP4), face: t > L(6) ? 'shock' : 'grin' } : { ...SNAPPOSE(GSNAP, SNAP4 + 50), armR: [150, -30], face: 'shock' };
    const m = stick(330, GROUND, 1.15, mp, { ...ME, still: meFrozen, color: meFrozen ? '#3a4a78' : INK });
    if (t < L(10) + 1 || t < WT('cookie', 2)) { if (t < WT('cookie', 2)) cookie(m.hands[1][0] + 10, m.hands[1][1] - 6, 30, meFrozen); }
    if (t < GSNAP) sparks(...m.hands[1], t, SNAP4);
  }
  if (paused) pausedOverlay(t, strong);
  flash(t, GSNAP, .4); flash(t, LAST, .35);
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
