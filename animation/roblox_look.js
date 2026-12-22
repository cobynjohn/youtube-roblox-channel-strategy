// ##################################################################################################
// #  ROBLOX LOOK (Dec 21 2026). Person: "the Roblox characters are good" (the Studio episodes) but   #
// #  "the old style" town (Snowman / Ice Cream Truck, three.js) looks way better: combine them.     #
// #  Loaded after style_lock.js. It keeps every scene's poses and outfits and only changes the      #
// #  character build toward real Roblox avatars:                                                     #
// #   - classic Roblox faces: small solid black oval eyes, thin smile, thin brows only for emotion  #
// #   - Roblox head size (about 60% of the torso width instead of the kit's big toy head)           #
// #   - flatter, sharper "SmoothPlastic" shading on bodies (less toy-like gloss and rounding)       #
// #  ROBLOX_LOOK = false turns it off for a scene.                                                   #
// ##################################################################################################
const ROBLOX_LOOK = true;
const RBX = { head: .8, rough: .55 };

if (ROBLOX_LOOK) {
  const RINK = '#111111';
  // Same names as the kit's FACES so every scene's face: 'scared' etc. keeps working.
  const RFACE = {
    smile: { e: 'oval', m: 'smile' }, blink: { e: 'closed', m: 'smile' }, happy: { e: 'arc', m: 'open' },
    grin: { e: 'oval', m: 'grin' }, focus: { e: 'oval', m: 'flat', b: 'angry' }, go: { e: 'oval', m: 'open', b: 'angry' },
    yell: { e: 'oval', m: 'open', b: 'up' }, yell2: { e: 'big', m: 'OPEN', b: 'up' }, shock: { e: 'big', m: 'o', b: 'up' },
    scared: { e: 'big', m: 'OPEN', b: 'worry' }, wince: { e: 'shut', m: 'flat', b: 'angry' }, worry: { e: 'oval', m: 'wavy', b: 'worry' },
    sideeye: { e: 'oval', m: 'side', look: -26 }, awkward: { e: 'oval', m: 'flat', b: 'worry', look: -26 },
    dizzy: { e: 'x', m: 'o' }, stare: { e: 'big', m: 'flat' }, creep: { e: 'dot', m: 'grin' }, cold: { e: 'shut', m: 'flat' },
    cry: { e: 'oval', m: 'wavy', b: 'worry', tears: true }, sad: { e: 'oval', m: 'frown', b: 'worry' },
    snore: { e: 'closed', m: 'o' }, asleep: { e: 'closed', m: 'flat' }, mutter: { e: 'closed', m: 'open' }, void: { e: 'none', m: 'flat' }, voidgrin: { e: 'none', m: 'grin' },   // for eyes under a mask: no brows (void: eyes drawn by the scene)
    plead: { e: 'oval', m: 'o', b: 'worry', tears: true }, vow: { e: 'oval', m: 'flat', b: 'angry', tears: true },
  };
  faceTexture = function (name, o = {}) {
    return once('rf' + name + JSON.stringify(o), () => paint(640, 360, (g) => {
      const f = RFACE[name] || RFACE.smile, lx = f.look || 0, ink = RINK;
      g.lineCap = g.lineJoin = 'round'; g.translate(320, 190); g.scale(1.65, 1.65); g.translate(-320, -190);   // Roblox faces fill more of the head
      const oval = (x, y, rx, ry, c = ink) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fillStyle = c; g.fill(); };
      const line = (pts, w) => { g.strokeStyle = ink; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => i ? (p.length > 2 ? g.quadraticCurveTo(...p) : g.lineTo(...p)) : g.moveTo(...p)); g.stroke(); };
      if (o.blush) for (const s of [-1, 1]) oval(320 + s * 120, 222, 34, 18, 'rgba(255,90,90,.25)');
      if (o.freckles) for (const [x, y] of [[-120, 200], [-100, 210], [-82, 198], [120, 200], [100, 210], [82, 198]]) oval(320 + x, y, 4, 4, 'rgba(150,80,40,.55)');
      for (const s of [-1, 1]) {
        const x = 320 + s * 58 + lx, y = 150;
        if (f.e === 'oval') oval(x, y, 15, 27);
        if (f.e === 'big') { oval(x, y, 24, 34, '#ffffff'); oval(x, y + 3, 11, 15); }
        if (f.e === 'dot') oval(x, y, 7, 9);
        if (f.e === 'arc') line([[x - 20, y + 10], [x, y - 22, x + 20, y + 10]], 9);
        if (f.e === 'closed') line([[x - 18, y], [x, y + 10, x + 18, y]], 8);
        if (f.e === 'shut') line([[x + s * 18, y - 16], [x - s * 14, y], [x + s * 18, y + 16]], 9);
        if (f.e === 'x') { line([[x - 16, y - 18], [x + 16, y + 18]], 9); line([[x + 16, y - 18], [x - 16, y + 18]], 9); }
        if (f.b === 'angry') line([[x - s * 26, y - 40], [x + s * 22, y - 54]], 8);   // inner end low = angry (Dec 21: these two were swapped)
        if (f.b === 'worry') line([[x - s * 26, y - 54], [x + s * 22, y - 40]], 8);
        if (f.b === 'up') line([[x - 22, y - 56], [x, y - 64, x + 22, y - 56]], 8);
        if (f.tears) oval(x + s * 6, y + 46, 7, 14, 'rgba(110,190,255,.9)');
      }
      const mx = 320 + lx * .5, my = 236;
      if (f.m === 'smile') line([[mx - 40, my - 8], [mx, my + 22, mx + 40, my - 8]], 8);
      if (f.m === 'frown') line([[mx - 34, my + 14], [mx, my - 12, mx + 34, my + 14]], 8);
      if (f.m === 'flat') line([[mx - 26, my + 4], [mx + 26, my + 4]], 8);
      if (f.m === 'side') line([[mx - 34, my + 6], [mx + 30, my - 6]], 8);
      if (f.m === 'wavy') line([[mx - 36, my + 6], [mx - 18, my - 8, mx, my + 6], [mx + 18, my + 18, mx + 36, my + 4]], 7);
      if (f.m === 'o') oval(mx, my + 4, 15, 20);
      if (f.m === 'grin') { g.beginPath(); g.moveTo(mx - 44, my - 10); g.quadraticCurveTo(mx, my + 40, mx + 44, my - 10); g.closePath(); g.fillStyle = ink; g.fill(); g.fillStyle = '#fff'; g.fillRect(mx - 38, my - 9, 76, 9); }
      if (f.m === 'open' || f.m === 'OPEN') { const h = f.m === 'OPEN' ? 50 : 36; g.beginPath(); g.moveTo(mx - 36, my - 8); g.lineTo(mx + 36, my - 8); g.quadraticCurveTo(mx + 30, my - 8 + h, mx, my - 8 + h); g.quadraticCurveTo(mx - 30, my - 8 + h, mx - 36, my - 8); g.fillStyle = ink; g.fill(); }
    }));
  };
  const kitMakeKid = makeKid;
  makeKid = function (s) {
    const K = kitMakeKid(s); (window.__kids = window.__kids || []).push(K);
    K.head.scale.setScalar(RBX.head); K.head.position.y = .63 * RBX.head;          // keep the chin on the neck
    K.root.traverse((m) => { if (m.isMesh && m.material && m.material.isMeshStandardMaterial && m.material !== K.faceMat) { m.material.roughness = Math.max(m.material.roughness, RBX.rough); m.material.metalness = 0; } });
    return K;
  };
}

// Hook for tools/collide.js (the glitch check): characters and the scene, readable from outside the module.
window.__rbx = { THREE, get scene() { return scene; }, get camera() { return camera; } };
