// ##################################################################################################
// #  STYLE KIT (Dec 21 2026): the person said "it can be any type of 2D", so the same drawings can   #
// #  come out as a painted storybook, pixel art, cut paper, chalk, black-white-red ink or a comic.   #
// #  Load it LAST:  // KIT: toon,town,props,story,decor,style   then  setStyle('story').             #
// #  It works by (1) translating every colour and line on its way to the canvas and (2) one pass     #
// #  over the finished frame (window.POST, called before the captions so those stay sharp).          #
// ##################################################################################################
const PX = Object.getPrototypeOf(ctx), rawF = Object.getOwnPropertyDescriptor(PX, 'fillStyle'), rawS = Object.getOwnPropertyDescriptor(PX, 'strokeStyle'), rawT = PX.fillText;
let ST = null, lastFill = '#000'; const CC = new Map();
Object.defineProperty(ctx, 'fillStyle', { get() { return rawF.get.call(ctx); }, set(v) { lastFill = v; rawF.set.call(ctx, ST && ST.fill && typeof v === 'string' ? mapc(v, ST.fill, 'f') : v); } });
Object.defineProperty(ctx, 'strokeStyle', { get() { return rawS.get.call(ctx); }, set(v) { rawS.set.call(ctx, ST && ST.stroke && typeof v === 'string' ? mapc(v, ST.stroke, 's') : v); } });
ctx.fillText = function (...a) { if (ST && ST.text) { const k = rawF.get.call(ctx); rawF.set.call(ctx, mapc(lastFill, ST.text, 't')); rawT.apply(ctx, a); rawF.set.call(ctx, k); } else rawT.apply(ctx, a); };
// big flat areas (walls, floors, skies) can have their own colour rule: ST.bg
ctx.fillRect = function (x, y, w, h) { if (ST && ST.bg && Math.abs(w * h) > 90000 && typeof lastFill === 'string') { const k = rawF.get.call(ctx); rawF.set.call(ctx, mapc(lastFill, ST.bg, 'b')); PX.fillRect.call(ctx, x, y, w, h); rawF.set.call(ctx, k); } else PX.fillRect.call(ctx, x, y, w, h); };
ctx.createLinearGradient = function (...a) { const g = PX.createLinearGradient.apply(ctx, a); if (ST && ST.bg) { const f = g.addColorStop.bind(g); g.addColorStop = (o, c) => f(o, mapc(c, ST.bg, 'b')); } return g; };
function parse(v) { if (v[0] === '#') { const h = v.length === 4 ? [...v.slice(1)].map((c) => c + c).join('') : v.slice(1), n = parseInt(h, 16); return [n >> 16, (n >> 8) & 255, n & 255, 1]; } const m = v.match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]] : [0, 0, 0, 1]; }
function mapc(v, f, k) { const key = k + v; let r = CC.get(key); if (!r) { if (CC.size > 9000) CC.clear(); const c = f(...parse(v)); r = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${c[3] ?? 1})`; CC.set(key, r); } return r; }
const mixc = (a, b, k) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k);
// smooth random field, w x h bytes. g = size of the blobs in px
function field(g, sd = 1, oct = 1) { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); for (let o = 0; o < oct; o++) { const gw = Math.ceil(W / g * 2 ** o) + 1, gh = Math.ceil(H / g * 2 ** o) + 1, s = document.createElement('canvas'); s.width = gw; s.height = gh; const q = s.getContext('2d'), d = q.createImageData(gw, gh); for (let i = 0; i < gw * gh; i++) { const v = 255 * hash(i * 1.37 + sd * 91 + o * 17); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } q.putImageData(d, 0, 0); x.globalAlpha = o ? .5 : 1; x.imageSmoothingQuality = 'high'; x.filter = `blur(${(g / 2 ** o / 2.6).toFixed(1)}px)`; x.drawImage(s, 0, 0, gw * g / 2 ** o, gh * g / 2 ** o); } const r = x.getImageData(0, 0, W, H).data, out = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) out[i] = r[i * 4]; return out; }
// where each pixel is read from: edges wobble by up to a px, a few versions so the line "boils"
function wobble(amp, g, n) { const out = []; for (let k = 0; k < n; k++) { const a = field(g, k * 3 + 1, 2), b = field(g, k * 3 + 2, 2), m = new Int32Array(W * H); for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const sx = clamp(Math.round(x + (a[i] - 128) / 128 * amp), 0, W - 1), sy = clamp(Math.round(y + (b[i] - 128) / 128 * amp), 0, H - 1); m[i] = (sy * W + sx) * 4; } out.push(m); } return out; }
const grain = (sd = 1) => { const g = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) g[i] = 255 * hash(i * .731 + sd); return g; };
const TEX = {};
const frameOp = (f) => { const im = ctx.getImageData(0, 0, W, H); f(im.data, im); ctx.putImageData(im, 0, 0); };
const STYLES = {
  // painted storybook: soft brown pencil line, watercolour blooms, paper
  story: { step: 15, line: .62, out: '#6a4038', fill: (r, g, b, a) => [...mixc([r, g, b], [255, 238, 208], .13), a], stroke: 0,
    init() { TEX.w = wobble(5, 34, 3); TEX.b = field(210, 5, 4); TEX.p = field(5, 9, 2); },
    post(t) { frameOp((d) => { const s = new Uint8ClampedArray(d), m = TEX.w[Math.floor(t * 6) % 3], B = TEX.b, P = TEX.p; for (let i = 0, j = 0; i < W * H; i++, j += 4) { const q = m[i], e = 1.05 + (B[i] - 128) * .0011 + (P[i] - 128) * .0009, lift = (B[i] - 128) * .07; d[j] = s[q] * e + lift + 6; d[j + 1] = s[q + 1] * e + lift * .8 + 3; d[j + 2] = s[q + 2] * e + lift * .4; } }); } },
  // pixel art, 5 x 5 px blocks and a small set of colours per channel
  pixel: { step: 12, line: 1.15, out: '#1a1030',
    init() { TEX.lo = document.createElement('canvas'); TEX.lo.width = 216; TEX.lo.height = 384; TEX.lc = TEX.lo.getContext('2d', { willReadFrequently: true }); },
    post() { const c = TEX.lc; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; c.drawImage(cv, 0, 0, 216, 384); const im = c.getImageData(0, 0, 216, 384), d = im.data, M = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], q = 28; for (let y = 0, j = 0; y < 384; y++) for (let x = 0; x < 216; x++, j += 4) { const o = (M[(y % 4) * 4 + x % 4] / 16 - .47) * q * .42; for (let k = 0; k < 3; k++) { const v = (d[j + k] - 128) * 1.12 + 137 + o; d[j + k] = Math.round(v / q) * q; } } c.putImageData(im, 0, 0); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(TEX.lo, 0, 0, W, H); ctx.imageSmoothingEnabled = true; } },
  // cut paper: no ink line, each piece has a pale cut edge and throws a small shadow. Moves on twos, like stop motion
  paper: { step: 12, line: .34, out: '#5a3f63', paper: 1,
    init() { TEX.p = field(4, 9, 2); TEX.f = field(26, 4, 3); },
    post() { frameOp((d) => { const P = TEX.p, F = TEX.f; for (let i = 0, j = 0; i < W * H; i++, j += 4) { const up = i > W ? P[i - W - 1] : 128, e = 1 + (P[i] - up) * .0032 + (F[i] - 128) * .0008; d[j] *= e; d[j + 1] *= e; d[j + 2] *= e; } }); } },
  // chalk on a blackboard: thin colour, bright rough line
  chalk: { step: 12, line: .82, out: '#f4f1e6', rawpow: 1, bg: (r, g, b, a) => [...mixc([26, 46, 42], [r, g, b], .11), a], fill: (r, g, b, a) => [...mixc([26, 46, 42], [r, g, b], a < 1 ? .5 : .56), a], stroke: (r, g, b, a) => [...mixc([r, g, b], [255, 252, 240], .5), a], text: (r, g, b, a) => [...mixc([r, g, b], [255, 252, 240], r + g + b < 260 ? .95 : .35), a],
    init() { TEX.w = wobble(4, 14, 4); TEX.g = field(3, 7, 1); TEX.d = field(260, 11, 4); },
    post(t) { frameOp((d) => { const s = new Uint8ClampedArray(d), k = Math.floor(t * 6) % 4, m = TEX.w[k], G = TEX.g, Q = TEX.d, sh = k * 7919; for (let i = 0, j = 0; i < W * H; i++, j += 4) { const q = m[i], r = s[q], g = s[q + 1], b = s[q + 2], l = Math.max(0, (r + g + b) / 3 - 44) / 211, gr = G[(i + sh) % (W * H)], hole = gr > 150 ? (gr - 150) / 105 * (.25 + .5 * l) : 0, du = (Q[i] - 128) * .13; d[j] = r + (26 - r) * hole + du; d[j + 1] = g + (46 - g) * hole + du; d[j + 2] = b + (42 - b) * hole + du; } }); } },
  // ink: black, white and red only
  noir: { step: 24, line: 1.1, out: '#08060a',
    init() { TEX.g = field(3, 21, 1); TEX.w = wobble(3, 26, 2); },
    post(t) { frameOp((d) => { const s = new Uint8ClampedArray(d), m = TEX.w[Math.floor(t * 5) % 2], G = TEX.g, sh = (Math.floor(t * 12) * 7919) % (W * H); for (let i = 0, j = 0; i < W * H; i++, j += 4) { const q = m[i], r = s[q], g = s[q + 1], b = s[q + 2], red = r - Math.max(g, b); let l = r * .3 + g * .5 + b * .2; l = (l - 118) * 1.42 + 122; const x = i % W, y = (i / W) | 0, hs = ((x + y) % 9) < 3 && l < 118 && l > 26 ? -26 : 0; l += hs + (G[(i + sh) % (W * H)] - 128) * .11; if (red > 95 && g < 120 && b < 130) { const k = Math.min(1, (red - 95) / 40); d[j] = l + (Math.min(255, r * 1.02) - l) * k; d[j + 1] = l + (g * .32 - l) * k; d[j + 2] = l + (b * .36 - l) * k; } else { d[j] = l + 3; d[j + 1] = l; d[j + 2] = l + 5; } } }); } },
  // superhero comic: heavy black line, bold colour, printed dots in the shade
  comic: { step: 24, line: 1.35, out: '#0c0812', fill: (r, g, b, a) => { const m = (r + g + b) / 3; return [m + (r - m) * 1.22, m + (g - m) * 1.22, m + (b - m) * 1.22, a]; },
    init() { const D2 = new Uint8Array(W * H), p = 11, c = Math.SQRT1_2; for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const u = ((x + y) * c) % p, v = ((((x - y) * c) % p) + p) % p; D2[i] = Math.min(255, Math.hypot(u - p / 2, v - p / 2) / (p * .7) * 255); } TEX.d = D2; TEX.p = field(6, 3, 2); },
    post() { frameOp((d) => { const Q = TEX.d, P = TEX.p; for (let i = 0, j = 0; i < W * H; i++, j += 4) { const r = d[j], g = d[j + 1], b = d[j + 2], l = (r * .3 + g * .55 + b * .15) / 255, sz = (1 - l) * 185, dot = Q[i] < sz && l > .09 ? .8 : 1, e = dot * (1 + (P[i] - 128) * .0007); d[j] = r * e + (1 - l) * 4; d[j + 1] = g * e; d[j + 2] = b * e + (dot < 1 ? 10 : 0); } }); } },
};
function setStyle(n) { const S = STYLES[n]; ST = S; S.init(); OUT = S.out; INK = S.ink || S.out; const k = S.line; ow = (w = 9) => { ctx.lineWidth = w * k; ctx.strokeStyle = OUT; ctx.lineJoin = ctx.lineCap = 'round'; };
  if (S.paper) { const sh = (on) => { ctx.shadowColor = on ? 'rgba(50,20,60,.42)' : 'rgba(0,0,0,0)'; ctx.shadowBlur = on ? 7 : 0; ctx.shadowOffsetX = on ? 5 : 0; ctx.shadowOffsetY = on ? 8 : 0; }; fillStroke = (f, w = 9) => { ctx.fillStyle = f; if (w >= 5) sh(1); ctx.fill(); sh(0); if (w > .1) { ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineJoin = 'round'; ctx.stroke(); } };
    limb = (pts, c, w) => { ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); sh(1); ctx.lineWidth = w + 6; ctx.strokeStyle = 'rgba(255,255,255,1)'; ctx.stroke(); sh(0); ctx.lineWidth = w + 2; ctx.strokeStyle = c; ctx.stroke(); }; }
  else limb = (pts, c, w) => { ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineWidth = w + 18 * k; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = w; const f = ST.fill; rawS.set.call(ctx, f ? mapc(c, f, 'f') : c); ctx.stroke(); };
  window.POST = (t) => S.post(t); window.STEP = S.step; }
