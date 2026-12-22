# python3 storm_beat.py <mix.wav> <words.json> <cut s> <drop s> <beats> <out.wav>: storm ambience plus a drum line made from real recordings, for the edit half of "My name is".
import sys, os, json, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../lib')); from sfxlib import sfx
mix, words, cut, drop, beats, out = sys.argv[1:7]; cut, drop, beats, B, SR = float(cut), float(drop), int(beats), .48, 48000
y, sr = sf.read(mix); assert sr == SR; t = np.arange(len(y)) / SR; fx = np.zeros(len(y)); end = drop + beats * B
def put(at, name, n, g, dur=9, fade=.12):
    a = sfx(name, n)[:int(dur * SR)].copy(); a /= max(1e-6, np.abs(a).max()); f = min(len(a), int(fade * SR)); a[-f:] *= np.linspace(1, 0, f); i = int(at * SR); j = min(len(fx), i + len(a)); fx[i:j] += g * a[:j - i]
def loop(name, n, g):                                                        # ambience that lives only inside the edit
    a = sfx(name, n); a = a / np.abs(a).max(); a = np.tile(a, int(len(y) / len(a)) + 2)[:len(y)]; return g * a * np.interp(t, [cut - .2, cut, end - .05, end], [0, 1, 1, 0])
fx += loop('rain', 1, .22) + loop('wind', 2, .2) + loop('waves', 2, .22)
put(cut, 'thunder', 1, .75, 3.2, 1); put(cut, 'thud', 1, .8, .5); put(drop - 1.5, 'riser', 2, .45, 1.5)
for b in range(beats):
    put(drop + b * B, 'thud', 1, .85 if b % 2 == 0 else .5, .35)              # kick
    if b % 2: put(drop + b * B, 'clap', 1, .34, .2)                           # snare
    put(drop + (b + .5) * B, 'click', 2, .16, .1)                             # hat
    if b % 4 == 0: put(drop + b * B, 'vine_boom', 1, .42, 1.2, .5)
M = lambda i: drop + i * 2 * B
for i, n, k, g, d in [(0, 'thunder', 2, .7, 2.4), (1, 'splash', 2, .5, .9), (2, 'steps_run', 1, .5, .9), (3, 'creature', 2, .55, 1), (4, 'splash', 1, .5, .6), (4, 'roar', 1, .6, 1.4), (5, 'whoosh', 2, .5, .8), (6, 'magic', 2, .5, 1), (7, 'roar', 2, .6, 1.2), (8, 'riser', 1, .4, 1.8), (9, 'thunder', 1, .7, .9)]: put(M(i), n, k, g, d, .3)
duck = 1 - .5 * np.interp(t, *zip(*[(a + o, v) for a, b in [(L['say'], L['end']) for L in json.load(open(words))['lines'] if cut - .1 < L['say'] < drop] for o, v in [(-.05, 0), (0, 1), (b - a, 1), (b - a + .1, 0)]]))
z = y + fx * duck; z = np.tanh(z * 1.1) / 1.1; sf.write(out, z, SR); print('ok', round(float(np.abs(z).max()), 2))
