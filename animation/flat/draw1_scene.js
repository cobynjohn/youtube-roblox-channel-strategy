// KIT: stick
// ##################################################################################################
// #  SCENE   "Anything I Draw Becomes Real" (Dec 20 2026, stick-figure style). One kid, one power:    #
// #  my pencil makes drawings real (cookie, dog, a secret door). I draw a sister; she borrows the    #
// #  pencil, draws a crown, castle, dragon... then flips to the eraser and erases ME, and draws a    #
// #  new big brother. Drawings "draw on" left to right (drawOn clip).                                #
// ##################################################################################################
const ME = { hair: 'spike', id: 1 }, SIS = { hair: 'bow', id: 2 }, NEW = { hair: 'long', glasses: true, id: 3 };
const COOK = WT('cookie'), DOGW = WT('dog'), DOOR = WT('door'), SIST = WT('sister'), YES = WT('yes'), CROWN = WT('crown'), CASTLE = WT('castle'), DRAGON = WT('dragon'), ERASER = WT('eraser');
const SHOTS = [
  { t0: 0, cam: [[0, 540, 1050, 1.7, 0], [3, 540, 1050, 1.9, 0]] },
  { t0: 3, cam: [[3, 520, 1000, 1.6, 0], [L(2), 520, 990, 1.7, 0]] },
  { t0: L(2), cam: [[L(2), 600, 1040, 1.4, 0], [L(3), 600, 1040, 1.5, 0]] },
  { t0: L(3), cam: [[L(3), 600, 960, 1.3, 0], [L(4), 600, 960, 1.4, 0]] },
  { t0: L(4), cam: [[L(4), 540, 1000, 1.5, 0], [L(5), 560, 1000, 1.6, 0]] },
  { t0: L(5), cam: [[L(5), 640, 900, 2.0, 0], [L(6), 640, 900, 2.2, 0]] },
  { t0: L(6), cam: [[L(6), 520, 1000, 1.6, 0], [L(7), 520, 1000, 1.7, 0]] },
  { t0: L(7), cam: [[L(7), 600, 900, 1.05, 0], [L(8), 600, 880, 1.0, 0]] },
  { t0: L(8), cam: [[L(8), 560, 950, 1.7, 0], [L(9), 560, 950, 1.9, 0]] },
  { t0: L(9), cam: [[L(9), 420, 980, 1.8, 0], [L(10), 420, 980, 2.0, 0]] },
  { t0: L(10), cam: [[L(10), 520, 1000, 1.5, 0], [TOTAL, 540, 1000, 1.4, 0]] },
];
const caps = makeCaptions(WORDS, { real: { text: 'REAL', color: '#7dff6a', size: 170, tilt: -4 }, sister: { text: 'SISTER', color: '#ff4fa8', size: 150 }, eraser: { text: 'ERASER', color: '#ff6fa8', size: 160, tilt: 3 },
  dragon: { text: 'DRAGON', color: BLOOD, size: 160 }, mistake: { text: 'MISTAKE', color: BLOOD, size: 150 }, way: { text: 'WAY.', color: '#ffffff', size: 170 } });
function castle(still) { rect(560, 640, 420, 610, { w: 10, still, fill: '#e8e0f8', id: 120 }); for (let i = 0; i < 5; i++) rect(560 + i * 90, 590, 60, 50, { w: 9, still, id: 121 + i }); rect(720, 1060, 100, 190, { w: 9, still, fill: '#8a5a35', id: 127 }); }
function dragon(still, t) { const x = 100, y = 700; line([[x, y], [x + 180, y - 40], [x + 340, y + 20], [x + 420, y - 60]], { w: 12, still, id: 130, color: '#c8201f' }); circle(x - 30, y - 10, 55, { w: 10, still, fill: '#ffd2c8', id: 131, color: '#c8201f' });
  line([[x + 120, y - 30], [x + 200, y - 200], [x + 260, y - 30]], { w: 10, still, id: 132, color: '#c8201f' }); ctx.fillStyle = '#ff9a1f'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(x - 110 - i * 40, y + Math.sin(t * 20 + i) * 10, 30 - i * 5, 18 - i * 3, 0, 0, TAU); ctx.fill(); } }

function draw(t) {
  T = t; paper(); const sh = shotAt(SHOTS, t), c = camFrom(sh.cam, t); applyCam(c, 0, t);
  ground(false);
  const meGone = t > L(9) ? smooth(LS(9) + .2, LE(9) + .3, t) : 0;   // erased top to bottom
  const sisIn = t > SIST ? smooth(SIST, SIST + .9, t) : 0, hasPencil = t < YES + .3 ? 'me' : 'sis';
  if (t < 3) { const k = squatK(t); stick(540, GROUND, 1.25, { legL: [80 * k, 140 * k], legR: [70 * k, 130 * k], armL: [90 * k + 10, -20 * k], armR: [90 * k - 10, -20 * k], lean: 28 * k, face: k > .5 ? 'angry' : 'grin' }, ME); }
  else {
    // props I drew
    if (t > COOK && t < L(2)) { const k = smooth(COOK, COOK + .6, t), bite = clamp((t - WT('ate')) / .6); drawOn(560, 900, 120, 120, k); cookie(620, 960 - 40 * bite, 50 * (1 - .8 * bite), false); ctx.restore(); }
    if (t > DOGW && t < L(3)) { const k = smooth(DOGW, DOGW + .7, t); drawOn(560, 1000, 360, 260, k); stickDog(660, GROUND, 1.3, false, Math.sin(t * 15)); ctx.restore(); if (t > WT('licked')) line([[740, 1060], [700, 1020 + 10 * Math.sin(t * 20)]], { w: 14, color: '#ff6f91' }); }
    if (t > DOOR) { const k = smooth(DOOR, DOOR + .7, t), open = t > WT('exit') - .3 && t < L(4) ? smooth(WT('exit') - .3, WT('exit') + .2, t) : 0; drawOn(700, 820, 240, 440, k); rect(720, 840, 200 * (1 - .7 * open), 410, { w: 10, fill: open ? '#ffffff' : null, id: 140 }); if (open) rect(720 + 200 * (1 - .7 * open), 840, 200 * .7 * open, 410, { w: 0, fill: '#26304a', id: 141 }); circle(890 - 140 * open, 1060, 10, { w: 0, fill: INK }); ctx.restore(); }
    if (t > CASTLE && t < L(10)) { drawOn(560, 580, 420, 680, smooth(CASTLE, CASTLE + .8, t)); castle(false); ctx.restore(); }
    if (t > DRAGON && t < L(10)) { drawOn(-120, 480, 600, 400, smooth(DRAGON, DRAGON + .8, t)); dragon(false, t); ctx.restore(); }
    // my sister: drawn on, then she has the pencil
    let sx = 720;
    if (sisIn > 0) {
      const talk = talking(t, 5) || talking(t, 9);
      drawOn(sx - 150, 700, 300, 600, sisIn);
      const s = stick(sx, GROUND, 1.0, { ...STAND(t), f: -1, face: talk ? 'talk' : t > L(8) ? 'sly' : 'grin', armR: hasPencil === 'sis' ? [80 + 20 * Math.sin(t * 12) * (t > L(7) && t < L(8) ? 1 : 0), -40] : [-10, 10] }, { ...SIS, crown: t > CROWN + .2 });
      ctx.restore();
      if (hasPencil === 'sis') pencil(s.hands[1][0], s.hands[1][1], t > ERASER ? Math.PI + .3 : -.4, t > ERASER);
    }
    // me (erased from the top down)
    if (meGone < 1) {
      ctx.save(); ctx.beginPath(); ctx.rect(-500, 700 + 600 * meGone, 2000, 2000); ctx.clip();
      const draws = t > COOK - .4 && t < L(4) + 1 && hasPencil === 'me', m = stick(380, GROUND, 1.15, { ...STAND(t), armR: draws ? [70 + 25 * Math.sin(t * 14), -50] : [-10, 10], face: t > L(8) ? 'shock' : t > WT('mistake') ? 'flat' : 'grin', look: 1 }, ME);
      if (hasPencil === 'me') pencil(m.hands[1][0], m.hands[1][1], -.4 + (t > YES ? .8 : 0));
      ctx.restore();
      if (meGone > 0) for (let i = 0; i < 10; i++) circle(330 + hash(i) * 110, 700 + 600 * meGone + hash(i + 3) * 30, 7, { w: 0, fill: '#ff9ec7', still: true });
    }
    // the new big brother she draws
    if (t > L(10) + .4) { drawOn(230, 700, 300, 600, smooth(L(10) + .4, L(10) + 1.6, t)); stick(380, GROUND, 1.15, { ...STAND(t), face: 'grin' }, NEW); ctx.restore(); }
  }
  caps(t); endBadge('FOLLOW FOR PART 2', VO + .15, t);
}
