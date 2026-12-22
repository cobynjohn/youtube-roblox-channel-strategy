# Match cut on an impact, hidden inside a burst of leaves (Dec 22 2026): the story character lands, the leaves fly at the lens, and the
# clip appears behind them on ITS impact, so two landings read as one.
# python3 leaf_cut.py <story frames dir> <first blurred frame> <5x frames dir> <story mix.wav> <clip> <clip in-frame> <cut frame> <out.mp4>
#   5x frames dir: the last moments rendered at 150 fps (frames.js ... 150); every 5 are averaged into one frame = real motion blur.
#   cut frame: story frame on which the clip takes over. clip in-frame: the clip frame shown there. The clip's own sound stays in sync with
#   its picture and comes in one frame before the leaves cover the screen. The clip is shown whole (watermark stays), over a dim blurred copy of itself.
import os, re, subprocess, sys, tempfile, numpy as np
from PIL import Image, ImageDraw
fr, b0, sub, mix, clip, cin, cut, out = sys.argv[1:9]; b0, cin, cut = int(b0), int(cin), int(cut)
W, H, FPS, CLEAR = 1080, 1920, 30, 9; tmp = tempfile.mkdtemp()
rng = np.random.default_rng(5); N = 420
ang, rad, zt = rng.random(N) * 6.283, .12 + .95 * np.sqrt(rng.random(N)), cut + rng.normal(.3, 1.5, N).clip(-2.2, 4.5)   # zt: when each leaf passes the lens
size, rot, spin, asp = .24 + .2 * rng.random(N), rng.random(N) * 6.28, rng.normal(0, .25, N), .6 + .3 * rng.random(N)
COL = [(178, 92, 40), (150, 52, 32), (196, 140, 52), (128, 74, 36), (140, 132, 62), (206, 112, 44)]
def leaves(im, f):                                   # f = time in frames; drawn at half size, 8 moments averaged
    base = im.resize((W // 2, H // 2), Image.Resampling.BILINEAR); acc = np.zeros((H // 2, W // 2, 3), np.uint16); hit = np.zeros((H // 2, W // 2), np.uint16)
    dim = float(np.interp(f, [cut - 3, cut + 6], [1, .5]))
    for s in range(8):
        g = f + s / 8 * .8; L = base.copy(); M = Image.new('L', base.size, 0); d, m = ImageDraw.Draw(L), ImageDraw.Draw(M)
        for i in sorted(range(N), key=lambda i: -(zt[i] - g)):
            z = (zt[i] - g) / 3.2 + .28                # 1 = the pile, .28 = just in front of the lens, then it is gone past us
            if not .1 < z < .75: continue
            px, py = W / 4 + np.cos(ang[i]) * rad[i] * 175 / z, H / 4 + np.sin(ang[i]) * rad[i] * 260 / z; r = size[i] * 130 / z; a = rot[i] + spin[i] * (g - cut); c, n = np.cos(a), np.sin(a)
            P = [(px + r * (x * c - y * asp[i] * n), py + r * (x * n + y * asp[i] * c)) for x, y in [(-1, 0), (-.45, -.62), (.35, -.55), (1, 0), (.35, .55), (-.45, .62)]]
            k = dim * (.72 + .28 * min(1, z * 1.6)); d.polygon(P, fill=tuple(int(v * k) for v in COL[i % 6])); d.line([P[0], P[3]], fill=tuple(int(v * k * .7) for v in COL[i % 6]), width=max(1, int(r * .05))); m.polygon(P, fill=255)
        acc += np.asarray(L, np.uint8); hit += np.asarray(M, np.uint8)
    top = Image.fromarray((acc // 8).astype(np.uint8)).resize((W, H), Image.Resampling.BICUBIC); mask = Image.fromarray((hit // 8).astype(np.uint8)).resize((W, H), Image.Resampling.BICUBIC)
    return Image.composite(top, im, mask), float(hit.mean() / 2040)
subprocess.run(['ffmpeg', '-v', 'error', '-i', clip, '-vf', f'trim=start_frame={cin},setpts=PTS-STARTPTS,fps={FPS},split[a][b];[a]scale=-2:240,crop=135:240,gblur=sigma=6,scale={W}:{H},colorchannelmixer=rr=.38:gg=.38:bb=.38[bg];[b]scale={W}:-2:flags=lanczos[fg];[bg][fg]overlay=0:(H-h)/2', '-q:v', '2', f'{tmp}/c%05d.jpg'], check=True)
nc = len([f for f in os.listdir(tmp) if f[0] == 'c'])
for i in range(cut + nc):
    dst = f'{tmp}/o{i:05d}.jpg'
    if i < b0: os.symlink(os.path.abspath(f'{fr}/{i:05d}.jpg'), dst); continue
    if i < cut:
        acc = np.zeros((H, W, 3), np.uint16)
        for s in range(5): acc += np.asarray(Image.open(f'{sub}/{i * 5 + s:05d}.jpg').convert('RGB'), np.uint8)
        im = Image.fromarray((acc // 5).astype(np.uint8))
    else: im = Image.open(f'{tmp}/c{i - cut + 1:05d}.jpg').convert('RGB')
    if cut - 4 <= i <= cut + CLEAR:
        im, cov = leaves(im, i); print(i - cut, 'covered', round(cov, 2))
        im.save(dst, quality=95)
    elif i < cut: im.save(dst, quality=95)
    else: os.symlink(f'{tmp}/c{i - cut + 1:05d}.jpg', dst)
def lufs(p): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-vn', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
st = 'aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo'; lead = 2 / FPS; a0 = cin / FPS - lead; total = (cut + nc) / FPS
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/o%05d.jpg', '-i', mix, '-i', clip, '-filter_complex',
  f'[0:v]scale={W}:{H}:out_range=tv:out_color_matrix=bt709,format=yuv420p,setsar=1,fade=t=out:st={total - .35}:d=0.35[v];'
  f'[1:a]{st},volume={-14.5 - lufs(mix):.2f}dB[c];[2:a]{st},volume={-13.5 - lufs(clip):.2f}dB,atrim=start={a0:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,adelay={round((cut / FPS - lead) * 1000)}:all=1[d];'
  f'[c][d]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.84:level=0,afade=t=out:st={total - .4}:d=0.4[s]',
  '-map', '[v]', '-map', '[s]', '-t', f'{total:.3f}', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
print('clip from', round(cut / FPS, 2), 's, total', round(total, 2), 's')
