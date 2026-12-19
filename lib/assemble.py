# Turns rendered stills + narration timing into the final video: slow zooms/pans, cuts on words,
# shake, word-by-word captions, vignette, fade-in, end button. Audio from audio/mix.wav.
# usage: python3 lib/assemble.py stories/<name> output.mp4
# reads <story>/edit.json: [{"stills": [["s03a", 0], ["s03b", "12"]], "move": "in"|"out"|"left"|"right", "shake": 0.0,
#                            "flicker": 0.0 (seconds; alternates the stills), "zoom": 0.08}]   one entry per narration line
import json, sys, math, subprocess, re
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

story, out = sys.argv[1].rstrip('/'), sys.argv[2]
W, H, FPS = 1080, 1920, 30
words = json.load(open(f'{story}/audio/words.json'))
edit = json.load(open(f'{story}/edit.json'))
lines = words['lines']
END_BUTTON = json.load(open(f'{story}/edit_extra.json')).get('end_button') if __import__('os').path.exists(f'{story}/edit_extra.json') else 'Follow for Part 2'
FONT = '/usr/share/fonts/opentype/inter/Inter-Black.otf'
cache = {}
def still(name):
    if name not in cache: cache[name] = Image.open(f'{story}/' + __import__('os').environ.get('STILLS', 'stills') + f'/{name}.png').convert('RGB')
    return cache[name]
def norm(w): return re.sub(r'\W', '', w.lower())
def word_time(i, prefix):
    for w in words['words']:
        if w['line'] == i and norm(w['w']).startswith(norm(prefix)): return w['t']
    raise SystemExit(f'cue word {prefix!r} not in line {i}')
def shot_start(i): return 0.0 if i == 0 else lines[i]['start']
# resolve cue times
for i, e in enumerate(edit):
    e['_cues'] = [(n, shot_start(i) + c if isinstance(c, (int, float)) else word_time(i, c) - 0.03) for n, c in e['stills']]
smooth = lambda x: (lambda y: y * y * (3 - 2 * y))(min(1, max(0, x)))

# vignette
yy, xx = np.mgrid[0:H, 0:W]
d = np.sqrt(((xx - W / 2) / (W * 0.62)) ** 2 + ((yy - H * 0.45) / (H * 0.62)) ** 2)
VIG = (1 - 0.55 * np.clip((d - 0.55) / 0.6, 0, 1) ** 1.5)[..., None].astype(np.float32)

fonts = {}
def font(sz):
    sz = int(sz)
    if sz not in fonts: fonts[sz] = ImageFont.truetype(FONT, sz)
    return fonts[sz]
def caption(img, text, scale):
    dr = ImageDraw.Draw(img); f = font(118 * scale)
    dr.text((W / 2 + 4, 1440 + 8), text, font=f, fill=(0, 0, 0), anchor='mm', stroke_width=int(7 * scale), stroke_fill=(0, 0, 0))
    dr.text((W / 2, 1440), text, font=f, fill=(255, 225, 77), anchor='mm', stroke_width=int(7 * scale), stroke_fill=(18, 13, 0))
def button(img, text, k):
    if k <= 0: return
    dr = ImageDraw.Draw(img); f = font(64)
    bw = dr.textlength(text, font=f) + 88; y = 1430 + (1 - k) * 60
    dr.rounded_rectangle([W / 2 - bw / 2, y - 50, W / 2 + bw / 2, y + 50], radius=24, fill=(216, 30, 44))
    dr.text((W / 2, y), text, font=f, fill='white', anchor='mm')

dur = words['duration']; N = int(round(dur * FPS))
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-i', f'{story}/audio/mix.wav', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p',
                       '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
last_word_end = lines[-1]['end'] + 0.1
for fi in range(N):
    t = fi / FPS
    i = max(j for j in range(len(lines)) if j == 0 or t >= lines[j]['start'])
    e = edit[i]; s0, s1 = shot_start(i), lines[i]['shotEnd']; k = (t - s0) / max(0.01, s1 - s0)
    cues = e['_cues']
    if e.get('flicker'):
        name = cues[int((t - s0) / e['flicker']) % len(cues)][0]
    else:
        name = [n for n, ct in cues if t >= ct or ct == cues[0][1]][-1]
    src = still(name); sw, sh = src.size
    z = 1 + e.get('zoom', 0.07) * (k if e.get('move', 'in') != 'out' else 1 - k)
    cw, ch = sw / z, sh / z
    px = {'left': -1, 'right': 1}.get(e.get('move'), 0) * (sw - cw) / 2 * (k * 2 - 1)
    sh_amp = e.get('shake', 0) * sw
    jx = sh_amp * math.sin(t * 47) + sh_amp * 0.6 * math.sin(t * 91); jy = sh_amp * math.sin(t * 53 + 1)
    cx, cy = sw / 2 + px + jx, sh / 2 + jy
    cx = min(max(cx, cw / 2), sw - cw / 2); cy = min(max(cy, ch / 2), sh - ch / 2)
    frame = src.resize((W, H), Image.BILINEAR, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2))
    # quick flash on a hard cut between stills inside a shot
    arr = np.asarray(frame).astype(np.float32) * VIG
    if t < 0.35: arr *= smooth(t / 0.35)
    frame = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    cur = None
    for w in words['words']:
        if t >= w['t'] - 0.02: cur = w
    if cur and t < last_word_end:
        p = min(1, (t - cur['t']) / 0.12); sc = 1.25 - 0.25 * (1 - (1 - p) ** 3)
        caption(frame, re.sub(r'^["“]|[.,"”:!?]+$', '', cur['w']), sc)
    button(frame, END_BUTTON, smooth((t - (lines[-1]['end'] + 0.3)) / 0.3))
    ff.stdin.write(frame.tobytes())
    if fi % 90 == 0: print('frame', fi, '/', N, flush=True)
ff.stdin.close(); ff.wait(); print('wrote', out)
