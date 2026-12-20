# Sound for "The Ice Cream Truck" Part 1 (Dec 20 2026). Makes <out>/music.wav (default bed, loudnormed), sfx_*.wav
# and <out>/ice1_events.json for tools/mix.py.   python3 ice_audio.py <ice1_words.json> <bed.mp3> <outdir>
import sys, os, json, subprocess, numpy as np, soundfile as sf
spec, bed, out = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3]; os.makedirs(out, exist_ok=True)
L = [l['start'] for l in spec['lines']]
def word(w, n=1):
    for x in spec['words']:
        if ''.join(c for c in x[0].lower() if c.isalpha()) == w:
            n -= 1
            if n == 0: return x[1]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bed, '-af', 'loudnorm=I=-12:TP=-1.5', '-ar', '48000', '-ac', '1', f'{out}/music.wav'], check=True)
SR = 48000; r = np.random.default_rng(9)
def x(s): return np.arange(int(s * SR)) / SR
def save(name, y): sf.write(f'{out}/sfx_{name}.wav', (y / (np.abs(y).max() + 1e-9) * .9).astype(np.float32), SR); return f'{out}/sfx_{name}.wav'
def lp(y, n): return np.convolve(y, np.ones(n) / n, 'same')
# soft claps, one per squat (3 s opener under the first lines)
a = x(3.0); claps = np.zeros(len(a)); cl = x(.06); one = lp(r.normal(0, 1, len(cl)) * np.exp(-cl * 70), 24)
for n in range(int(3.0 * 3.6)):
    i = int((n + .5) / 3.6 * SR); claps[i:i + len(one)] += one[:len(claps) - i]
# ice cream truck jingle: a music-box tune (original), and the same tune reversed + slowed for 3 AM
notes = [72, 76, 79, 76, 77, 74, 71, 74, 72, 76, 79, 84, 83, 79, 77, 74]
jingle = np.concatenate([(lambda f, a: (np.sin(2 * np.pi * f * a) + .35 * np.sin(4 * np.pi * f * a)) * np.exp(-a * 7))(440 * 2 ** ((m - 69) / 12), x(.2)) for m in notes])
back = jingle[::-1].copy(); back = np.interp(np.arange(0, len(back), .85), np.arange(len(back)), back); back = back * (1 + .3 * np.sin(2 * np.pi * 5 * np.arange(len(back)) / SR))
# low hit
a = x(1.8); low = np.sin(2 * np.pi * 49 * a) * np.sin(np.pi * a / 1.8) + .4 * np.sin(2 * np.pi * 52 * a) * np.sin(np.pi * a / 1.8)
# a tiny bell ding for "name"
a = x(1.2); ding = np.sin(2 * np.pi * 1568 * a) * np.exp(-a * 4) + .4 * np.sin(2 * np.pi * 2350 * a) * np.exp(-a * 6)
ev = [[0, save('claps', claps), .12], [L[2], save('jingle', jingle), .3], [L[4] + .3, save('back', back), .45],
      [word('not') - .05, save('low', low), .7], [word('name') - .1, save('ding', ding), .35], [word('name') - .05, f'{out}/sfx_low.wav', .9]]
json.dump(ev, open(f'{out}/ice1_events.json', 'w')); print('ok', ev)
