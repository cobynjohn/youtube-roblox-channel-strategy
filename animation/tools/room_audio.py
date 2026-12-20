# Music + sound effects for "Room Outside" ep 1 (Dec 20 2026). Makes <out>/music.wav, <out>/sfx_*.wav and <out>/room1_events.json
# for tools/mix.py.   python3 room_audio.py <words.json from prep (has lines)> <outdir> <total_sec>
# Music follows the story: bouncy pizzicato for the silly town rules, a ticking mystery pulse for the clues, a dark drone for the
# night in my room, then a soft music-box "wonder" theme for the reveal. Section starts come from the narration line times.
import sys, os, json, numpy as np, soundfile as sf
spec, out, total = json.load(open(sys.argv[1])), sys.argv[2], float(sys.argv[3]); os.makedirs(out, exist_ok=True)
L = [l['start'] for l in spec['lines']]
def word(w, n=1):
    for x in spec['words']:
        if ''.join(c for c in x[0].lower() if c.isalpha()) == w:
            n -= 1
            if n == 0: return x[1]
SR = 48000; N = int(total * SR); t = np.arange(N) / SR; r = np.random.default_rng(5)
PARTS = [(0, L[11], 'silly'), (L[11], L[16], 'mystery'), (L[16], L[18], 'tense'), (L[18], L[20], 'drone'), (L[20], total, 'wonder')]

def silly(n0, n1):   # 112 bpm plucks: root-fifth bass + a bouncy little melody
    tt = t[n0:n1] - t[n0]; b = 60 / 112; i = (tt // (b / 2)).astype(int); ph = tt % (b / 2)
    mel = np.take([523, 659, 784, 659, 587, 698, 880, 698], i % 8); bass = np.take([131, 196, 147, 220], (tt // (2 * b)).astype(int) % 4)
    return .28 * np.sin(2 * np.pi * mel * tt) * np.exp(-ph * 14) + .35 * np.sin(2 * np.pi * bass * tt) * np.exp(-(tt % b) * 5)
def mystery(n0, n1):  # tick-tock + low minor pad
    tt = t[n0:n1] - t[n0]; ph = tt % .5; tick = np.sin(2 * np.pi * np.where((tt // .5) % 2, 1800, 1400) * tt) * np.exp(-ph * 60)
    pad = sum(np.sin(2 * np.pi * f * tt) for f in (110, 130.8, 164.8)) * (.6 + .4 * np.sin(2 * np.pi * .25 * tt))
    return .25 * tick + .12 * pad
def tense(n0, n1):
    tt = t[n0:n1] - t[n0]; return .35 * np.sin(2 * np.pi * 73.4 * tt) * (np.sin(2 * np.pi * 1.6 * tt) > 0) * np.exp(-(tt % .625) * 5) + .15 * np.sin(2 * np.pi * 55 * tt)
def drone(n0, n1):
    tt = t[n0:n1] - t[n0]; return .45 * np.sin(2 * np.pi * 55 * tt) * (.6 + .4 * np.sin(2 * np.pi * .3 * tt)) + .25 * np.sin(2 * np.pi * 58.3 * tt)
def wonder(n0, n1):   # music box arpeggio over a warm pad
    tt = t[n0:n1] - t[n0]; i = (tt // .3).astype(int); f = np.take([784, 988, 1175, 1568, 1175, 988], i % 6)
    return .2 * np.sin(2 * np.pi * f * tt) * np.exp(-(tt % .3) * 9) + .1 * sum(np.sin(2 * np.pi * g * tt) for g in (196, 247, 294))

music = np.zeros(N)
for a, b, k in PARTS:
    n0, n1 = int(a * SR), min(N, int(b * SR))
    if n1 <= n0: continue
    seg = {'silly': silly, 'mystery': mystery, 'tense': tense, 'drone': drone, 'wonder': wonder}[k](n0, n1)
    fade = np.minimum(1, np.minimum(np.arange(len(seg)), np.arange(len(seg))[::-1]) / (.08 * SR)); music[n0:n1] += seg * fade
sf.write(f'{out}/music.wav', (music / np.abs(music).max() * .9).astype(np.float32), SR)

def save(name, y): sf.write(f'{out}/sfx_{name}.wav', (y / (np.abs(y).max() + 1e-9) * .9).astype(np.float32), SR); return f'{out}/sfx_{name}.wav'
def x(s): return np.arange(int(s * SR)) / SR
a = x(3.0); claps = np.zeros(len(a))   # opener: a clap on every squat (person, Dec 20: claps, not the squeaky boing). Squat bottoms at (n + .5) / 3.6 s
cl = x(.09); one = r.normal(0, 1, len(cl)) * np.exp(-cl * 45); one = one - np.convolve(one, np.ones(12) / 12, 'same')   # bright noise burst
for n in range(int(3.0 * 3.6)):
    i = int((n + .5) / 3.6 * SR); claps[i:i + len(one)] += one[:len(claps) - i]
a = x(.08); click = r.normal(0, 1, len(a)) * np.exp(-a * 120) + np.sin(2 * np.pi * 2500 * a) * np.exp(-a * 90)
a = x(2.2); rumble = np.convolve(r.normal(0, 1, len(a)), np.ones(300) / 300, 'same') * np.sin(np.pi * a / 2.2)
a = x(1.6); carp = (np.sin(2 * np.pi * (90 + 30 * a) * a) + .4 * r.normal(0, 1, len(a))) * np.sin(np.pi * a / 1.6) ** 2
a = x(1.4); creak = np.sin(2 * np.pi * (300 + 120 * np.sin(a * 13)) * a) * np.sin(np.pi * a / 1.4) + .5 * r.normal(0, 1, len(a)) * np.sin(np.pi * a / 1.4) ** 4
a = x(1.2); boom = np.sin(2 * np.pi * (60 * np.exp(-a * 2)) * a * 3) * np.exp(-a * 3) + .3 * r.normal(0, 1, len(a)) * np.exp(-a * 8)
a = x(.7); whoosh = np.convolve(r.normal(0, 1, len(a)), np.ones(30) / 30, 'same') * np.sin(np.pi * a / .7) ** 2
ev = [[0, save('claps', claps), .6], [L[4] + .1, save('car', carp), .4], [word('shakes') - .2, save('rumble', rumble), .8],
      [word('click', 1), save('click', click), .9], [word('click', 2), f'{out}/sfx_click.wav', .9], [word('roof') - .2, save('creak', creak), .7],
      [L[20], save('boom', boom), .8], [L[22] + .1, save('whoosh', whoosh), .4], [3.0, f'{out}/sfx_whoosh.wav', .35]]
json.dump(ev, open(f'{out}/room1_events.json', 'w')); print('ok', out)
