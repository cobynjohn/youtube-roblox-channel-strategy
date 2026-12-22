# Joins a story to somebody's finished edit (the "bait and switch" format, docs/LESSONS.md Dec 21 2026).
# python3 blend_edit.py <story frames dir> <story mix.wav> <edit.mp4> <out.mp4> <start_s> <edit_end_s> <backdrop_from_s> [voice_end_s]
#   start_s: when the edit (picture AND sound, always kept in sync) starts, in story time. The story picture keeps playing over the
#   edit's black opening and smears into it; the song sits low under the last word, then jumps to full level at voice_end_s.
#   edit_end_s: cut the edit here (before TikTok's end card). backdrop_from_s: when the dim blurred copy fills the bars.
# The edit is shown whole, never cropped, so its creator's watermark stays visible.
import sys, os, subprocess, tempfile, numpy as np
from PIL import Image
frames, mix, edit, out = sys.argv[1:5]; start, end, drop = map(float, sys.argv[5:8]); FPS = 30
files = sorted(f for f in os.listdir(frames) if f.endswith('.jpg')); n0 = round(start * FPS); voice_end = float(sys.argv[8]) if len(sys.argv) > 8 else len(files) / FPS
tmp = tempfile.mkdtemp(); W, H = 1080, 1920
def smear(im, k):                      # k 0..1: punch in, zoom blur, colour split, fade to black
    acc = np.zeros((H, W, 3), np.uint16); N = 8
    for i in range(N):
        s = 1 + .55 * k ** 2 + .30 * k * i / N; w, h = W / s, H / s; cx, cy = W / 2, H * .40
        x0, y0 = cx - w / 2, cy - h * .40
        acc += np.asarray(im.transform((W, H), Image.Transform.EXTENT, (x0, y0, x0 + w, y0 + h), Image.Resampling.BILINEAR), np.uint8)
    a = (acc // N).astype(np.uint8); d = int(26 * k)
    if d: a = np.dstack([np.roll(a[..., 0], d, 1), a[..., 1], np.roll(a[..., 2], -d, 1)])
    return Image.fromarray(a).point(lambda v: int(v * (1 - k ** 3)))
for i, f in enumerate(files):
    src, dst = os.path.join(frames, f), f'{tmp}/{i:05d}.jpg'
    if i < n0: os.symlink(os.path.abspath(src), dst)
    else: smear(Image.open(src).convert('RGB'), (i - n0 + 1) / (len(files) - n0)).save(dst, quality=94)
total = start + end; hold = len(files) / FPS
fc = (f"[1:v]trim=0:{end},setpts=PTS-STARTPTS,split[a][b];[a]scale=-2:480,crop=270:480,gblur=sigma=9,scale={W}:{H},colorchannelmixer=rr=.42:gg=.42:bb=.42[bg];"
      f"[b]scale={W}:-2:flags=lanczos[fg];color=black:s={W}x{H}:r={FPS}:d={end}[k];[k][bg]overlay=enable='gte(t,{drop})':shortest=1[kb];[kb][fg]overlay=0:(H-h)/2:shortest=1,tpad=start_duration={start}:color=black,format=yuv420p[e];"
      f"[e][0:v]overlay=enable='lt(t,{hold - .5 / FPS})':eof_action=pass,format=yuv420p[v];"
      f"[2:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=out:st={voice_end}:d=0.04[s];"
      f"[1:a]atrim=0:{end},aresample=48000,loudnorm=I=-14:TP=-1.5:linear=true,aresample=48000,volume='if(lt(t,{voice_end - start}),.32*min(1,t/.12),min(1,.32+(t-{voice_end - start})*10))':eval=frame,afade=t=out:st={end - .12}:d=0.12,adelay={round(start * 1000)}:all=1[m];"
      f"[s][m]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=.84:level=false[au]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/%05d.jpg', '-i', edit, '-i', mix, '-filter_complex', fc, '-map', '[v]', '-map', '[au]', '-r', str(FPS), '-t', f'{total:.3f}',
                '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
print('ok', out, round(total, 2), 's')
