# Joins a story and an edit on a cue.
# python3 bait_switch.py <frames dir> <story mix.wav> <edit.mp4> <first edit frame> <lead seconds> <out.mp4> [edit audio file]
# The story ends mid-sentence and cuts to the edit, shown full width in the middle of a black 1080x1920 frame (nothing cropped, watermarks stay).
# The edit's sound stays in sync with its picture, but fades in <lead> seconds BEFORE the cut, under the story's last word. Pick a lead that holds
# only music (look at a spectrogram), so no voice from the edit is heard early. Both halves are levelled to -14 LUFS with a fixed gain.
import os, re, subprocess, sys
frames, mix, edit, first, lead, out = sys.argv[1:7]; snd = sys.argv[7] if len(sys.argv) > 7 else edit
first, lead = int(first), float(lead); cut = len([f for f in os.listdir(frames) if f.endswith('.jpg')]) / 30; t = first / 30
def gain(p, ss=0):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-ss', str(ss), '-i', p, '-vn', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return -14 - float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])
st, F = 'aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo', 'format=yuv420p,setsar=1'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{frames}/%05d.jpg', '-i', mix, '-i', edit, '-i', snd, '-filter_complex',
  f'[0:v]scale=1080:1920:out_range=tv:out_color_matrix=bt709,{F}[a];'
  f'[2:v]trim=start_frame={first},setpts=PTS-STARTPTS,fps=30,scale=1080:-2,pad=1080:1920:0:(oh-ih)/2:black,{F}[b];[a][b]concat=n=2:v=1[v];'
  f'[1:a]{st},volume={gain(mix):.2f}dB,atrim=end={cut:.4f},afade=t=out:st={cut - .04:.4f}:d=0.04[c];'
  f'[3:a]{st},volume={gain(snd, t):.2f}dB,atrim=start={t - lead:.4f},asetpts=PTS-STARTPTS,afade=t=in:d={lead * .8:.3f},adelay={round((cut - lead) * 1000)}:all=1[d];'
  f'[c][d]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.84:level=0[s]',
  '-map', '[v]', '-map', '[s]', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], check=True)
print('cut at', round(cut, 3), 's')
