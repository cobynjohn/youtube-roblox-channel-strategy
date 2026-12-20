# Music + sound effects for "Party Town" (Dec 19 2026). Makes <out>/music.wav, <out>/sfx_*.wav and <out>/party1_events.json
# for tools/mix.py.   python3 party_audio.py <outdir> <total_sec>
# Music: a 120 bpm party beat (kick, clap, bass, chord stabs) while the party is on, a low drone for the scary
# recording, quiet for the "next morning" scenes. Sections are listed in PARTS so the next episode can re-time them.
import sys, os, json, numpy as np, soundfile as sf
out, total = sys.argv[1], float(sys.argv[2]); os.makedirs(out, exist_ok=True)
SR = 48000; N = int(total * SR); t = np.arange(N) / SR; r = np.random.default_rng(3)
PARTS = [(0, 21.8, 'party'), (21.8, 34.75, 'morning'), (34.75, 37.3, 'tense'), (37.3, 39.1, 'party'), (39.1, 52.55, 'drone'), (52.55, 53.7, 'none'), (53.7, total, 'morning')]
BPM = 120; beat = 60 / BPM

def env(x, a, d): return np.minimum(1, x / a) * np.exp(-x / d)
def party(n0, n1):
    tt = t[n0:n1] - t[n0]; y = np.zeros(n1 - n0); ph = tt % beat
    y += .9 * np.sin(2 * np.pi * (50 + 90 * np.exp(-ph * 30)) * ph) * np.exp(-ph * 9)                 # kick on every beat
    ph2 = (tt + beat) % (2 * beat); y += .25 * r.normal(0, 1, len(tt)) * np.exp(-ph2 * 28)               # clap on 2 and 4
    hh = (tt + beat / 2) % beat; y += .08 * r.normal(0, 1, len(tt)) * np.exp(-hh * 60)                    # off-beat hat
    roots = [55, 55, 65.4, 49]; bar = (tt // (4 * beat)).astype(int) % 4; f = np.take(roots, bar)
    y += .35 * np.sign(np.sin(2 * np.pi * f * tt)) * (.6 + .4 * np.exp(-((tt % (beat / 2)) * 8)))       # pumping bass
    st = (tt + beat / 2) % beat; ch = sum(np.sin(2 * np.pi * f * 4 * m * tt) for m in (1, 1.26, 1.5)); y += .18 * ch * np.exp(-st * 10)   # chord stabs
    return y
def drone(n0, n1):
    tt = t[n0:n1] - t[n0]; return .5 * np.sin(2 * np.pi * 55 * tt) * (.6 + .4 * np.sin(2 * np.pi * .2 * tt)) + .3 * np.sin(2 * np.pi * 58.3 * tt) + .1 * np.sin(2 * np.pi * 220 * tt) * np.sin(2 * np.pi * .13 * tt)
def morning(n0, n1):
    tt = t[n0:n1] - t[n0]; notes = [523, 659, 784, 659]; i = (tt // .5).astype(int) % 4; f = np.take(notes, i)
    return .22 * np.sin(2 * np.pi * f * tt) * np.exp(-(tt % .5) * 5) + .12 * np.sin(2 * np.pi * 130.8 * tt)
def tense(n0, n1):
    tt = t[n0:n1] - t[n0]; return .4 * np.sin(2 * np.pi * 73.4 * tt) * (np.sin(2 * np.pi * 2 * tt) > 0) * np.exp(-(tt % .5) * 6) + .25 * drone(n0, n1)

music = np.zeros(N)
for a, b, k in PARTS:
    n0, n1 = int(a * SR), min(N, int(b * SR))
    if k == 'none' or n1 <= n0: continue
    seg = {'party': party, 'drone': drone, 'morning': morning, 'tense': tense}[k](n0, n1)
    fade = np.minimum(1, np.minimum(np.arange(len(seg)), np.arange(len(seg))[::-1]) / (.08 * SR)); music[n0:n1] += seg * fade
sf.write(f'{out}/music.wav', (music / np.abs(music).max() * .9).astype(np.float32), SR)

def save(name, y): sf.write(f'{out}/sfx_{name}.wav', (y / (np.abs(y).max() + 1e-9) * .9).astype(np.float32), SR); return f'{out}/sfx_{name}.wav'
x = np.arange(int(3 * SR)) / SR
rumble = np.convolve(r.normal(0, 1, len(x)), np.ones(400) / 400, 'same') * np.minimum(1, x / 2)                # the dust storm
x2 = np.arange(int(.9 * SR)) / SR; splash = r.normal(0, 1, len(x2)) * np.exp(-x2 * 5) * (1 - np.exp(-x2 * 80))
x3 = np.arange(int(.25 * SR)) / SR; beep = np.sin(2 * np.pi * 1200 * x3) * (x3 < .2)
x4 = np.arange(int(1.1 * SR)) / SR; static = r.normal(0, 1, len(x4)) * (x4 < 1.0)
knock = np.zeros(int(.9 * SR))
for k in (0, .22, .44): i = int(k * SR); kk = np.arange(int(.12 * SR)) / SR; knock[i:i + len(kk)] += np.sin(2 * np.pi * 140 * kk) * np.exp(-kk * 40) + .3 * r.normal(0, 1, len(kk)) * np.exp(-kk * 70)
x5 = np.arange(int(.5 * SR)) / SR; slurp = r.normal(0, 1, len(x5)) * np.sin(np.pi * x5 / .5) ** 2 * (.5 + .5 * np.sin(2 * np.pi * 18 * x5))
x6 = np.arange(int(.6 * SR)) / SR; sting = sum(np.sin(2 * np.pi * f * x6) for f in (233, 247, 466)) * np.exp(-x6 * 3)
x7 = np.arange(int(1.2 * SR)) / SR; scooter = np.sin(2 * np.pi * (300 + 200 * x7) * x7) * .5 + .3 * r.normal(0, 1, len(x7)); scooter *= np.minimum(1, x7 * 4) * np.exp(-x7)
ev = [[8.6, save('rumble', rumble), .7], [13.9, save('scooter', scooter), .35], [15.7, save('splash', splash), .8], [36.4, save('beep', beep), .5],
      [39.1, save('sting', sting), .6], [50.9, f'{out}/sfx_sting.wav', .7], [52.55, save('static', static), .45], [53.8, save('knock', knock), .8], [58.1, save('slurp', slurp), .35]]
json.dump(ev, open(f'{out}/party1_events.json', 'w')); print('ok', out)
