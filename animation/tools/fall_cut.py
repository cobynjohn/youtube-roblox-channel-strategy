# Slams a full-screen 9:16 edit onto the end of a story ("bait and switch", dramatic version, Dec 21 2026).
# python3 fall_cut.py <story frames dir> <story mix.wav> <edit.mp4> <out.mp4> <edit_end_s> [rush_frames=14] [black_frames=4]
# The last <rush_frames> of the story rush toward the viewer with a zoom blur and go dark, then <black_frames> of black and total silence,
# then the edit hits at full level on its first frame. The edit is never cropped or turned, so its creator's watermark stays visible.
# edit_end_s: cut the edit here (before TikTok's end card, which has a loud sound); its sound and picture fade out over the last .5 s.
import os, re, subprocess, sys, tempfile, numpy as np
from PIL import Image
frames, mix, edit, out = sys.argv[1:5]; end = float(sys.argv[5]); rush = int(sys.argv[6]) if len(sys.argv) > 6 else 14; gap = int(sys.argv[7]) if len(sys.argv) > 7 else 4
FPS, W, H = 30, 1080, 1920; files = sorted(f for f in os.listdir(frames) if f.endswith('.jpg')); n = len(files); tmp = tempfile.mkdtemp()
def smear(im, k):
    acc = np.zeros((H, W, 3), np.uint16); N = 8
    for i in range(N):
        s = 1 + .5 * k ** 2 + .28 * k * i / N; w, h = W / s, H / s; x0, y0 = W / 2 - w / 2, H * .36 - h * .36
        acc += np.asarray(im.transform((W, H), Image.Transform.EXTENT, (x0, y0, x0 + w, y0 + h), Image.Resampling.BILINEAR), np.uint8)
    return Image.fromarray((acc // N).astype(np.uint8)).point(lambda v: int(v * (1 - k ** 4)))
for i, f in enumerate(files):
    src, dst = os.path.join(frames, f), f'{tmp}/{i:05d}.jpg'
    if i < n - rush: os.symlink(os.path.abspath(src), dst)
    else: smear(Image.open(src).convert('RGB'), (i - n + rush + 1) / rush).save(dst, quality=94)
for i in range(gap): Image.new('RGB', (W, H)).save(f'{tmp}/{n + i:05d}.jpg')
cut = (n + gap) / FPS
def gain(p, target, dur):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-t', str(dur), '-i', p, '-vn', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return target - float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])
st, F = 'aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo', 'format=yuv420p,setsar=1'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/%05d.jpg', '-i', mix, '-i', edit, '-filter_complex',
  f'[0:v]scale={W}:{H}:out_range=tv:out_color_matrix=bt709,{F}[a];'
  f'[2:v]trim=0:{end},setpts=PTS-STARTPTS,fps={FPS},scale={W}:{H}:force_original_aspect_ratio=decrease:flags=lanczos,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:black,fade=t=out:st={end - .5}:d=0.5,{F}[b];[a][b]concat=n=2:v=1[v];'
  f'[1:a]{st},volume={gain(mix, -14.5, n / FPS):.2f}dB,atrim=end={n / FPS:.4f},afade=t=out:st={n / FPS - .05:.4f}:d=0.05[c];'
  f'[2:a]{st},volume={gain(edit, -13, end):.2f}dB,atrim=0:{end},afade=t=out:st={end - .5}:d=0.5,adelay={round(cut * 1000)}:all=1[d];'
  f'[c][d]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.84:level=0[s]',
  '-map', '[v]', '-map', '[s]', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
print('edit starts at', round(cut, 3), 's, total', round(cut + end, 2), 's')
