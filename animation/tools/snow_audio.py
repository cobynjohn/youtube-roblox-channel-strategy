# Sound for "Every Kid Gets A Snowman" Part 1 (Dec 20 2026). Makes <out>/music.wav (default bed, loudnormed), sfx_*.wav
# and <out>/snow1_events.json for tools/mix.py.   python3 snow_audio.py <snow1_words.json> <bed.mp3> <outdir>
import sys, os, json, subprocess, numpy as np, soundfile as sf
spec, bed, out = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3]; os.makedirs(out, exist_ok=True)
L = [l['start'] for l in spec['lines']]; LE = [l['end'] for l in spec['lines']]
def word(w, n=1):
    for x in spec['words']:
        if ''.join(c for c in x[0].lower() if c.isalpha()) == w:
            n -= 1
            if n == 0: return x[1]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bed, '-af', 'loudnorm=I=-12:TP=-1.5', '-ar', '48000', '-ac', '1', f'{out}/music.wav'], check=True)
SR = 48000; r = np.random.default_rng(7)
def x(s): return np.arange(int(s * SR)) / SR
def save(name, y): sf.write(f'{out}/sfx_{name}.wav', (y / (np.abs(y).max() + 1e-9) * .9).astype(np.float32), SR); return f'{out}/sfx_{name}.wav'
def lp(y, n): return np.convolve(y, np.ones(n) / n, 'same')
# soft claps, one per squat (3 s opener under the first lines)
a = x(3.0); claps = np.zeros(len(a)); cl = x(.06); one = lp(r.normal(0, 1, len(cl)) * np.exp(-cl * 70), 24)
for n in range(int(3.0 * 3.6)):
    i = int((n + .5) / 3.6 * SR); claps[i:i + len(one)] += one[:len(claps) - i]
# snow crunch turn: many snowmen grinding round at once
a = x(1.0); turn = lp(r.normal(0, 1, len(a)), 30) * np.sin(np.pi * a) * (1 + .5 * np.sin(2 * np.pi * 9 * a)) + .5 * np.sin(2 * np.pi * 60 * a) * np.sin(np.pi * a)
# three taps on glass
a = x(.09); tap = np.sin(2 * np.pi * 1300 * a) * np.exp(-a * 60) + .4 * r.normal(0, 1, len(a)) * np.exp(-a * 120)
taps = np.zeros(int(.9 * SR)); [taps.__setitem__(slice(int(k * .28 * SR), int(k * .28 * SR) + len(tap)), tap) for k in range(3)]
# finger squeaking on frost
a = x(1.2); sq = np.sin(2 * np.pi * (1500 + 300 * np.sin(2 * np.pi * 3 * a)) * a) * (np.sin(np.pi * a * 4) ** 2) * .5 + .2 * lp(r.normal(0, 1, len(a)), 6)
# low hit on the words and on the smile
a = x(1.8); low = np.sin(2 * np.pi * 49 * a) * np.sin(np.pi * a / 1.8) + .4 * np.sin(2 * np.pi * 52 * a) * np.sin(np.pi * a / 1.8)
ev = [[0, save('claps', claps), .12], [word('turned') - .1, save('turn', turn), .55], [word('tapped') + .1, save('taps', taps), .8],
      [L[11] + 1.0, save('squeak', sq), .25], [L[12] - .05, save('low', low), .7], [word('smiled') - .05, f'{out}/sfx_low.wav', .9]]
json.dump(ev, open(f'{out}/snow1_events.json', 'w')); print('ok', ev)
