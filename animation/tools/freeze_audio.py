# Sound for "Freeze Time" Part 1 (Dec 20 2026). Makes <out>/music.wav (the person's default bed, louder), sfx_*.wav and
# <out>/freeze1_events.json for tools/mix.py.
#   python3 freeze_audio.py <freeze1_words.json> <bed.mp3> <outdir> <total_sec>
# Bed: project music/mystery-bed-roblox-story-bg.mp3 (person, Dec 20: use it in a lot of videos). It's recorded very quiet
# (-28 LUFS), so it is loudness-normalised to -12 LUFS first; mix.py then plays it at 0.22, well under the voice.
import sys, os, json, subprocess, numpy as np, soundfile as sf
spec, bed, out, total = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3], float(sys.argv[4]); os.makedirs(out, exist_ok=True)
L = [l['start'] for l in spec['lines']]; LE = [l['end'] for l in spec['lines']]
def word(w, n=1):
    for x in spec['words']:
        if ''.join(c for c in x[0].lower() if c.isalpha()) == w:
            n -= 1
            if n == 0: return x[1]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bed, '-af', 'loudnorm=I=-12:TP=-1.5', '-ar', '48000', '-ac', '1', f'{out}/music.wav'], check=True)
SR = 48000; r = np.random.default_rng(5)
def x(s): return np.arange(int(s * SR)) / SR
def save(name, y): sf.write(f'{out}/sfx_{name}.wav', (y / (np.abs(y).max() + 1e-9) * .9).astype(np.float32), SR); return f'{out}/sfx_{name}.wav'
# opener claps, one per squat bottom (person: soft and quiet; loud ones were obnoxious on headphones)
a = x(3.0); claps = np.zeros(len(a)); cl = x(.06); one = np.convolve(r.normal(0, 1, len(cl)) * np.exp(-cl * 70), np.ones(24) / 24, 'same')   # SOFT clap, as in week_audio.py
for n in range(int(3.0 * 3.6)):
    i = int((n + .5) / 3.6 * SR); claps[i:i + len(one)] += one[:len(claps) - i]
a = x(.12); snap = r.normal(0, 1, len(a)) * np.exp(-a * 90); snap -= np.convolve(snap, np.ones(6) / 6, 'same'); snap += .5 * np.sin(2 * np.pi * 1900 * a) * np.exp(-a * 70)
a = x(1.1); stop = np.sin(2 * np.pi * (900 * np.exp(-a * 3.2)) * a) * np.exp(-a * 1.6) + .35 * np.convolve(r.normal(0, 1, len(a)), np.ones(40) / 40, 'same') * np.exp(-a * 3)   # time stops: falling sweep
go = stop[::-1].copy()                                                                                                   # time starts: rising sweep
a = x(.25); bonk = np.sin(2 * np.pi * (520 - 300 * a) * a) * np.exp(-a * 18)
a = x(.06); tick = np.sin(2 * np.pi * 2400 * a) * np.exp(-a * 140)
ticks = np.zeros(int(1.6 * SR)); [ticks.__setitem__(slice(int(k * .5 * SR), int(k * .5 * SR) + len(tick)), tick) for k in range(3)]
a = x(1.8); low = np.sin(2 * np.pi * 49 * a) * np.sin(np.pi * a / 1.8) + .4 * np.sin(2 * np.pi * 52 * a) * np.sin(np.pi * a / 1.8)   # ominous hit on Lily's line
SNAP, FAIL, LILY = word('snapped', 1) + .15, word('snapped', 2) + .1, LE[12] - .05
ev = [[0, save("claps", claps), .12], [SNAP, save('snap', snap), .9], [SNAP + .03, save('stop', stop), .7], [word('clock'), save('ticks', ticks), .5],
      [word('pencil') + .55, save('bonk', bonk), .7], [FAIL, f'{out}/sfx_snap.wav', .6], [LILY, f'{out}/sfx_snap.wav', .9], [LILY + .03, save('go', go), .7],
      [L[14] - .1, save('low', low), .8]]
json.dump(ev, open(f'{out}/freeze1_events.json', 'w')); print('ok', out)
