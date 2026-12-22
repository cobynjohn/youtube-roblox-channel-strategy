# Cuts our own edit from a film we are allowed to reuse, on the beat of free music, and joins it to a Roblox story.
# python3 film_edit.py <edit.json> <film file> <music file> <story frames dir> <story mix.wav> <out.mp4> [--sheet stills.jpg]
# edit.json: {"music_start": s, "drop": [s, ...], "lead": s, "credit": ["line", ...], "bpm_beat": s, "sfx": [[time in the edit, name, variant, gain, max_len], ...],
#   "shots": [{"in": film second, "beats": length, "x": 0..1 crop centre, "speed": 1.25, "fx": "hit|soft|slow", "zoom": [from, to], "dip": true, "lift": 0.75 to brighten a dark shot}, ...]}
#   Film sound is never used (Sintel's score has its own non-commercial license): music and effects are all ours to use.
#   24 fps film: speed 1.25 plays every frame once at 30 fps, which is the smoothest; 1 keeps real speed.
# The film plays in a 1080x1080 window in the middle, the same window the story's black bars close to.
import json, os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib')); from sfxlib import sfx
ed, film, music, frames, mix, out = sys.argv[1:7]; E = json.load(open(ed)); sheet = sys.argv[8] if len(sys.argv) > 8 else None
FPS, W, H, S = 30, 1080, 1920, 1080; beat = E['bpm_beat']; story = sorted(f for f in os.listdir(frames) if f.endswith('.jpg')); cut = len(story) / FPS
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 27)
credit = Image.new('RGB', (W, H)); d = ImageDraw.Draw(credit)
for i, l in enumerate(E['credit']): d.text((W / 2, 1546 + i * 38), l, font=font, fill=(150, 150, 150), anchor='mm')
fw, fh = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', film], capture_output=True, text=True).stdout.split(','))
t, plan = 0.0, []
for s in E['shots']: a = round(t * FPS); t += s['beats'] * beat; plan.append((s, a, round(t * FPS)))
total = plan[-1][2]
def pull(s, n):      # n frames of the shot, cropped to a square a little larger than the window (room for zoom and shake)
    sp = s.get('speed', 1); x = int((fw - fh) * s.get('x', .5))
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f"{s['in']:.3f}", '-i', film, '-an', '-sn', '-vf', f"crop={fh}:{fh}:{x}:0,setpts=(PTS-STARTPTS)/{sp},fps={FPS},scale={S}:{S}:flags=lanczos,format=rgb24", '-frames:v', str(n), '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.uint8).reshape(-1, S, S, 3)
def look(im, s, k, a):   # k 0..1 through the shot, a = seconds since the cut
    z0, z1 = s.get('zoom', [1.0, 1.05]); z = z0 + (z1 - z0) * k; dx = dy = 0
    if s.get('fx') == 'hit': q = np.exp(-a * 9); z += .13 * q; dx, dy = 16 * q * np.sin(a * 70), 12 * q * np.cos(a * 58)
    w = S / z; x0, y0 = (S - w) / 2 + dx, (S - w) / 2 + dy
    if s.get("lift"): im = (255 * (np.arange(256) / 255) ** s["lift"]).astype(np.uint8)[im]
    p = Image.fromarray(im).transform((S, S), Image.Transform.EXTENT, (x0, y0, x0 + w, y0 + w), Image.Resampling.BICUBIC)
    if s.get('fx') == 'hit' and a < .14: f = 1 + 1.1 * (1 - a / .14); p = p.point(lambda v: min(255, int(v * f + 40 * (f - 1))))
    return p
tmp = tempfile.mkdtemp()
if sheet:
    n = len(plan); g = Image.new('RGB', (6 * 300, -(-n * 2 // 6) * 300)); dr = ImageDraw.Draw(g)
    for i, (s, a, b) in enumerate(plan):
        fr = pull(s, b - a)
        for j, k in enumerate([1, len(fr) - 2]): c = i * 2 + j; g.paste(look(fr[k], s, k / (b - a), 1).resize((296, 296)), (c % 6 * 300, c // 6 * 300)); dr.text((c % 6 * 300 + 6, c // 6 * 300 + 4), f"{i} {s['in']} {len(fr)}/{b - a}", fill='yellow', font=font)
    g.save(sheet, quality=85); sys.exit()
# ---- sound: story mix, then the music, which starts <lead> seconds before the cut under the last word
SR = 48000; N = int((cut + total / FPS) * SR)
def load(p, *pre): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *pre, '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def lufs(y):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=y.astype(np.float32).tobytes(), capture_output=True).stderr.decode(); return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])
A = np.zeros((N, 2), np.float32); v = load(mix)[:int(cut * SR)]; v *= 10 ** ((-14 - lufs(v)) / 20); v[-1440:] *= np.linspace(1, 0, 1440)[:, None]; A[:len(v)] += v
lead = E['lead']; i0 = int((cut - lead) * SR); m = load(music, '-ss', f"{E['music_start'] - lead:.4f}")[:N - i0]; m *= 10 ** ((-14.5 - lufs(m)) / 20)
fi = int(lead * SR); m[:fi] *= np.linspace(0, 1, fi)[:, None] ** 1.5; fo = int(1.1 * SR); m[-fo:] *= np.linspace(1, 0, fo)[:, None]; A[i0:i0 + len(m)] += m
for tt, name, var, g, mx in E.get('sfx', []):
    y = sfx(name, var)[:int(mx * SR)].copy(); q = min(len(y), int(.12 * SR)); y[-q:] *= np.linspace(1, 0, q); i = int((cut + tt) * SR); y = y[:N - i]; A[i:i + len(y)] += (g * y)[:, None]
raw = f'{tmp}/a.f32'; A.astype(np.float32).tofile(raw)
# ---- picture
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw, '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1',
  '-af', 'alimiter=limit=0.84:level=0', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-maxrate', '14M', '-bufsize', '28M', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for f in story: enc.stdin.write(Image.open(f'{frames}/{f}').convert('RGB').tobytes())
last = None
for n, (s, a, b) in enumerate(plan):
    fr = pull(s, b - a)
    for i in range(b - a):
        p = look(fr[min(i, len(fr) - 1)], s, i / (b - a), i / FPS)
        if s.get('fx') == 'soft' and last is not None and i < 8: p = Image.blend(last, p, (i + 1) / 9)      # short cross-fade
        left = total - (a + i); f = min(1, left / 30) if n == len(plan) - 1 else 1
        if n == 0: f = min(1, (i + 1) / 10)
        if s.get('dip') and b - a - i <= 4: f *= (b - a - i) / 5
        if f < 1: p = p.point(lambda v: int(v * f))
        page = credit.copy(); page.paste(p, (0, 420)); enc.stdin.write(page.tobytes())
    last = p
enc.stdin.close(); enc.wait(); print('ok', out, 'cut at', round(cut, 2), 'total', round(cut + total / FPS, 2))
