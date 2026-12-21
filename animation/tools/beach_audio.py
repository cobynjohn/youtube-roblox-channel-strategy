# Sound for "The Beach Closes At Sunset" Part 1 (Dec 20 2026). Makes <out>/music.wav (default bed, loudnormed), sfx_*.wav
# and <out>/beach1_events.json for tools/mix.py.   python3 beach_audio.py <beach1_words.json> <bed.mp3> <outdir>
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
# waves (soft noise swells) for the day, a whistle blast at sunset, a phone ring at the end
a = x(10.0); waves = lp(r.normal(0, 1, len(a)), 60) * (.4 + .6 * np.sin(np.pi * (a % 3.3) / 3.3) ** 2)
a = x(.9); whistle = np.sin(2 * np.pi * (2900 + 120 * np.sin(2 * np.pi * 34 * a)) * a) * np.minimum(1, a * 30) * np.minimum(1, (.9 - a) * 20)
a = x(2.2); ring = (np.sin(2 * np.pi * 1320 * a) + np.sin(2 * np.pi * 1760 * a)) * ((a * 12).astype(int) % 2) * ((a % 1.0) < .55)
# low hit
a = x(1.8); low = np.sin(2 * np.pi * 49 * a) * np.sin(np.pi * a / 1.8) + .4 * np.sin(2 * np.pi * 52 * a) * np.sin(np.pi * a / 1.8)
# a tiny bell ding for "name"
ev = [[0, save('claps', claps), .12], [0, save('waves', waves), .25], [word('whistle') - .05, save('whistle', whistle), .35],
      [word('ringing') + .15, save('ring', ring), .6], [word('ringing') + .15, save('low', low), .9]]
json.dump(ev, open(f'{out}/beach1_events.json', 'w')); print('ok', ev)
