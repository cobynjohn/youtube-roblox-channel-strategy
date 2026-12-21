// ##################################################################################################
// #  FLAT 2D KIT (Dec 20 2026): shared helpers for the canvas-drawn styles (stick figure, flat       #
// #  cartoon). Same story rules as the 3D videos: word captions from narration, end badge, the       #
// #  3-second frantic squats opener, shots with camera keys. Everything is a function of t.          #
// ##################################################################################################
const W = 1080, H = 1920, cv = document.getElementById('c'), ctx = cv.getContext('2d');
const D = Math.PI / 180, TAU = Math.PI * 2, YELLOW = '#ffd23f', BLOOD = '#ff3b3b';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, t) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const back = (k) => { const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const WORDS = SPEC.words, VO = SPEC.dur, LN = SPEC.lines, TOTAL = SPEC.total;
const L = (i) => LN[i].start, LS = (i) => LN[i].say, LE = (i) => LN[i].end;
const WT = (w, n = 1) => { for (const x of WORDS) if (x[0].toLowerCase().replace(/[^a-z0-9]/g, '') === w && --n === 0) return x[1]; return 0; };
const talking = (t, i) => t > LS(i) && t < LE(i) && Math.floor(t * 10) % 2 === 0;
// shots: [{ t0, cam: [[t, cx, cy, zoom, rotDeg], ...] }]
function shotAt(shots, t) { let s = shots[0], i = 0; shots.forEach((q, k) => { if (t >= q.t0) { s = q; i = k; } }); return { ...s, i }; }
function camFrom(keys, t) { if (keys.length === 1) return keys[0].slice(1); let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1], k = smooth(a[0], b[0], t); return a.slice(1).map((v, j) => lerp(v, b[j + 1], k)); }
let applyCam = function (c, shake = 0, t = 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540 + shake * Math.sin(t * 61), 960 + shake * Math.sin(t * 47)); ctx.rotate((c[3] || 0) * D); ctx.scale(c[2], c[2]); ctx.translate(-c[0], -c[1]); };
// frantic squats opener (person's rule): k = 0 standing .. 1 deep squat, one clap per squat bottom at (n + .5) / rate
const squatK = (t, rate = 3.6) => (1 - Math.cos(t * rate * TAU)) / 2;
// ---------- captions: 1-2 word chunks, yellow with a dark outline, pop in (same look as the 3D videos)
function makeCaptions(words, special = {}) {
  const chunks = []; let i = 0; const cl = (w) => w.replace(/[^A-Za-z0-9']/g, '');
  while (i < words.length) {
    const [w, a] = words[i], next = words[i + 1], sp = special[cl(w).toLowerCase()];
    if (!sp && next && !special[cl(next[0]).toLowerCase()] && (cl(w).length <= 3 || cl(next[0]).length <= 2) && !/[.,!?]$/.test(w)) { chunks.push({ text: (w + ' ' + next[0]).replace(/[.,!?]+$/, ''), t0: a }); i += 2; }
    else { chunks.push({ text: w.replace(/[,.!?]+$/, ''), t0: a, sp }); i++; }
  }
  chunks.forEach((c, k) => { c.t1 = k + 1 < chunks.length ? chunks[k + 1].t0 : c.t0 + 1.2; if (c.t1 - c.t0 > 1.4) c.t1 = c.t0 + 1.4; });
  return (t, y = 1460) => {
    const c = chunks.find((q) => t >= q.t0 && t < q.t1); if (!c) return;
    const s = c.sp || {}, sz = s.size || 112, a = t - c.t0, sc = a < .07 ? lerp(1.35, .93, a / .07) : 1 + .05 * Math.exp(-a * 6) * Math.sin(a * 30);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, s.y || y); ctx.rotate(((s.tilt || 0) + 1.2 * Math.sin(a * 7)) * D); ctx.scale(sc, sc);
    ctx.font = `800 ${sz}px Montserrat, Archivo, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    const txt = (s.text || c.text);
    ctx.lineWidth = sz * .19; ctx.strokeStyle = 'rgba(10,6,10,.45)'; ctx.strokeText(txt, 0, sz * .075); ctx.fillStyle = 'rgba(10,6,10,.45)'; ctx.fillText(txt, 0, sz * .075);
    ctx.strokeStyle = '#1a1020'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = s.color || YELLOW; ctx.fillText(txt, 0, 0);
  };
}
function endBadge(text, t0, t) {
  const a = t - t0; if (a < 0) return; const s = a < .25 ? Math.max(.01, back(a / .25)) : 1 + .03 * Math.sin(a * 6);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, 960); ctx.scale(s, s);
  ctx.fillStyle = '#e0262b'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-440, -95, 880, 190, 46); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = '800 76px Montserrat, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4);
}
function flash(t, at, len = .35, color = '255,255,255') { const a = t - at; if (a < 0 || a > len) return; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${color},${(1 - a / len) * .9})`; ctx.fillRect(0, 0, W, H); }
