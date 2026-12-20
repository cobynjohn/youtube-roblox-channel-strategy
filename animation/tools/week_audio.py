# Music + sound effects for the Dec 20 2026 series (I Shrink When I Lie / I Can Pause Time / My Dog Thinks I'm The Dog).
# python3 week_audio.py <shrink|pause|dog> <words.json (with lines)> <outdir> <total_sec>  ->  <out>/music.wav, sfx_*.wav, events.json for mix.py
# Music generators are the Room Outside ones (room_audio.py); sections are keyed to narration lines. Opener: a clap on every squat.
import sys, os, json, numpy as np, soundfile as sf
story, spec, out, total = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3], float(sys.argv[4]); os.makedirs(out, exist_ok=True)
L = [l['start'] for l in spec['lines']]; LS = [l['say'] for l in spec['lines']]
def word(w, n=1):
    for x in spec['words']:
        if ''.join(c for c in x[0].lower() if c.isalnum()) == w:
            n -= 1
            if n == 0: return x[1]
    return 0
SR = 48000; N = int(total * SR); t = np.arange(N) / SR; r = np.random.default_rng(5)
def silly(tt):
    b = 60 / 112; i = (tt // (b / 2)).astype(int); ph = tt % (b / 2)
    mel = np.take([523, 659, 784, 659, 587, 698, 880, 698], i % 8); bass = np.take([131, 196, 147, 220], (tt // (2 * b)).astype(int) % 4)
    return .28 * np.sin(2 * np.pi * mel * tt) * np.exp(-ph * 14) + .35 * np.sin(2 * np.pi * bass * tt) * np.exp(-(tt % b) * 5)
def mystery(tt):
    ph = tt % .5; tick = np.sin(2 * np.pi * np.where((tt // .5) % 2, 1800, 1400) * tt) * np.exp(-ph * 60)
    return .25 * tick + .12 * sum(np.sin(2 * np.pi * f * tt) for f in (110, 130.8, 164.8)) * (.6 + .4 * np.sin(2 * np.pi * .25 * tt))
def tense(tt): return .35 * np.sin(2 * np.pi * 73.4 * tt) * (np.sin(2 * np.pi * 1.6 * tt) > 0) * np.exp(-(tt % .625) * 5) + .15 * np.sin(2 * np.pi * 55 * tt)
def drone(tt): return .45 * np.sin(2 * np.pi * 55 * tt) * (.6 + .4 * np.sin(2 * np.pi * .3 * tt)) + .25 * np.sin(2 * np.pi * 58.3 * tt)
def wonder(tt):
    i = (tt // .3).astype(int); f = np.take([784, 988, 1175, 1568, 1175, 988], i % 6)
    return .2 * np.sin(2 * np.pi * f * tt) * np.exp(-(tt % .3) * 9) + .1 * sum(np.sin(2 * np.pi * g * tt) for g in (196, 247, 294))
def silence(tt): return np.zeros_like(tt)
G = {'silly': silly, 'mystery': mystery, 'tense': tense, 'drone': drone, 'wonder': wonder, 'none': silence}
def x(s): return np.arange(int(s * SR)) / SR
def save(name, y): sf.write(f'{out}/sfx_{name}.wav', (y / (np.abs(y).max() + 1e-9) * .9).astype(np.float32), SR); return f'{out}/sfx_{name}.wav'
# shared sounds
a = x(3.0); claps = np.zeros(len(a)); cl = x(.06); one = np.convolve(r.normal(0, 1, len(cl)) * np.exp(-cl * 70), np.ones(24) / 24, 'same')   # SOFT clap (person, Dec 20: the squat sound was obnoxious on headphones): muffled, short, quiet
for n in range(int(3.0 * 3.6)): i = int((n + .5) / 3.6 * SR); claps[i:i + len(one)] += one[:len(claps) - i]
CLAPS = save('claps', claps)
a = x(.35); POP = save('pop', np.sin(2 * np.pi * (500 + 900 * a / .35) * a) * np.exp(-a * 14))
a = x(.5); DOWN = save('shrink', np.sin(2 * np.pi * np.cumsum(1400 * np.exp(-a * 5) + 200) / SR) * np.exp(-a * 3))
a = x(1.0); UP = save('grow', np.sin(2 * np.pi * np.cumsum(120 + 700 * a ** 2) / SR) * np.sin(np.pi * a) ** .5)
a = x(.06); SNAP = save('snap', r.normal(0, 1, len(a)) * np.exp(-a * 160) + .6 * np.sin(2 * np.pi * 3200 * a) * np.exp(-a * 120))
a = x(1.4); CREAK = save('creak', np.sin(2 * np.pi * (300 + 120 * np.sin(a * 13)) * a) * np.sin(np.pi * a / 1.4) + .5 * r.normal(0, 1, len(a)) * np.sin(np.pi * a / 1.4) ** 4)
a = x(1.2); BOOM = save('boom', np.sin(2 * np.pi * (60 * np.exp(-a * 2)) * a * 3) * np.exp(-a * 3) + .3 * r.normal(0, 1, len(a)) * np.exp(-a * 8))
a = x(.7); WHOOSH = save('whoosh', np.convolve(r.normal(0, 1, len(a)), np.ones(30) / 30, 'same') * np.sin(np.pi * a / .7) ** 2)
a = x(.5); BOING = save('boing', np.sin(2 * np.pi * (180 + 60 * np.sin(a * 40) * np.exp(-a * 4)) * a) * np.exp(-a * 5))
a = x(.25); STEP = save('step', np.sin(2 * np.pi * 90 * a) * np.exp(-a * 25) + .3 * r.normal(0, 1, len(a)) * np.exp(-a * 40))
a = x(.9); TAPE = save('tapestop', np.sin(2 * np.pi * np.cumsum(440 * (1 - a / .9) ** 2 + 30) / SR) * (1 - a / .9))
a = x(.12); CRUNCH = save('crunch', r.normal(0, 1, len(a)) * (r.random(len(a)) > .7) * np.exp(-a * 20))
a = x(.25); BARK = save('bark', (np.sin(2 * np.pi * 420 * a) + .5 * np.sin(2 * np.pi * 840 * a) + .3 * r.normal(0, 1, len(a))) * np.exp(-a * 14) * np.minimum(1, a * 80))
a = x(.08); TICK = save('knit', np.sin(2 * np.pi * 2600 * a) * np.exp(-a * 90))
ev = [[0, CLAPS, .12]]   # keep the opener claps quiet, well under the voice
if story == 'shrink':
    parts = [(0, L[10], 'silly'), (L[10], L[12], 'mystery'), (L[12], L[14], 'tense'), (L[14], total, 'silly')]; mute = []
    for w in ['teeth', 'homework', 'amazing']: ev.append([word(w), DOWN, .55])
    ev += [[L[4] + .2, DOWN, .7], [word('yes'), DOWN, .6], [word('cooking'), DOWN, .6], [word('shrinking') - .1, UP, .6], [LS[13] - .1, UP, .7], [LS[13] + .5, CREAK, .6], [LS[13] + .9, BOOM, .7], [L[14], WHOOSH, .4], [word('fine'), UP, .5]]
    ev += [[L[10] + i * .35, STEP, .5] for i in range(5)]
elif story == 'pause':
    s1, s2, s3, s4, g, last = word('snap', 1), word('snap', 2), word('snap', 3), word('snapped', 1), word('snapped', 2), word('snap', 4)
    parts = [(0, L[5], 'silly'), (L[5], g, 'mystery'), (g, last, 'drone'), (last, total, 'silly')]
    mute = [(s1, L[2]), (s2, L[3]), (s3, L[5])]   # the music pauses too, then comes back with the next shot
    for s in (s1, s2, s3, s4): ev += [[s, SNAP, .9], [s + .02, TAPE, .35]]
    ev += [[g, SNAP, 1.0], [g + .02, BOOM, .6], [last, SNAP, 1.0], [last + .05, WHOOSH, .4]]
    ev += [[k, TICK, .35] for k in np.arange(L[5], L[10], .22)]   # Grandma's knitting needles keep clicking in paused time
    ev += [[word('cookie', 2) + .4 + i * .25, CRUNCH, .5] for i in range(8)]
elif story == 'dog':
    parts = [(0, L[3], 'silly'), (L[3], L[12], 'tense'), (L[12], total, 'silly')]; mute = []
    for w, n in [('food', 1), ('ball', 1), ('food', 2), ('squirrel', 1), ('food', 3), ('food', 4), ('ball', 2), ('walk', 1)]: ev.append([word(w, n), POP, .5])
    ev += [[LS[4], POP, .5], [word('stood') - .1, UP, .55], [word('sat'), BOING, .7], [word('treat'), CRUNCH, .5], [word('treat') + .3, CRUNCH, .5], [L[12] + .4, BARK, .5], [L[12] + .45, WHOOSH, .35]]
    ev += [[word('patted') + i * .16, STEP, .3] for i in range(5)]
elif story == 'word':
    parts = [(0, L[7], 'silly'), (L[7], L[9], 'mystery'), (L[9], total, 'drone')]; mute = []
    for w in ['tired', 'wig', 'robot', 'liar']: ev.append([word(w), POP, .45])
    ev += [[L[6] + .1, TICK, .4], [L[6] + .5, TICK, .4], [L[6] + .9, TICK, .4], [L[9] + .2, WHOOSH, .4], [word('emma', 2), BOOM, .5]]
elif story == 'toaster':
    parts = [(0, L[10], 'silly'), (L[10], total, 'tense')]; mute = []
    ev += [[L[1] + .9, POP, .5], [word('fork'), CRUNCH, .5], [word('mouse'), UP, .35], [word('cat'), UP, .4], [word('hat'), UP, .5], [L[10] + .3, BOOM, .7], [L[10] + .9, BOOM, .5]]
elif story == 'draw':
    parts = [(0, L[8], 'silly'), (L[8], total, 'tense')]; mute = []
    for w, n in [('cookie', 1), ('dog', 1), ('door', 1), ('sister', 1), ('crown', 1), ('castle', 1), ('dragon', 1)]: ev.append([word(w, n), POP, .45])
    ev += [[word('eraser'), WHOOSH, .4], [L[10] + .2, TAPE, .4]]
elif story == 'monster':
    parts = [(0, L[7], 'silly'), (L[7], L[11], 'tense'), (L[11], total, 'drone')]; mute = []
    ev += [[L[2], BARK, .3], [word('up', 2) + .2, BOOM, .6], [word('up', 2), WHOOSH, .4]]
elif story == 'mirror':
    parts = [(0, L[7], 'silly'), (L[7], L[9], 'tense'), (L[9], total, 'drone')]; mute = []
    ev += [[word('wave') + 3, POP, .4], [L[7], BOOM, .5], [L[8], WHOOSH, .4], [L[11], BOOM, .6]]
elif story == 'dad':
    parts = [(0, L[5], 'silly'), (L[5], L[10], 'mystery'), (L[10], total, 'drone')]; mute = []
    ev += [[L[i] + .5, POP, .4] for i in (1, 2, 3, 4)] + [[LS[6], WHOOSH, .4], [L[7] + .3, TICK, .6], [L[8] + .2, WHOOSH, .5], [word('now'), BOOM, .8]]
elif story == 'sneeze':
    parts = [(0, L[5], 'silly'), (L[5], L[8], 'mystery'), (L[8], total, 'tense')]; mute = []
    ev += [[word('achoo', n), WHOOSH, .5] for n in (1, 2, 3)] + [[word('achoo', 3), BOOM, .5], [L[11], BOOM, .5]]
elif story == 'fish':
    parts = [(0, L[6], 'silly'), (L[6], total, 'drone')]; mute = []
    ev += [[word('grape'), POP, .4], [word('banana'), POP, .4], [word('friday'), UP, .4], [word('blub'), BOING, .7], [word('blub') + .2, BOOM, .5]]
    ev += [[L[7] + .3 + i * .45, STEP, .35] for i in range(8)]
elif story == 'teddy':
    parts = [(0, L[6], 'silly'), (L[6], total, 'tense')]; mute = []
    ev += [[word('blink', n), WHOOSH, .35] for n in (2, 3, 4)] + [[word('blinked'), WHOOSH, .45], [word('gone'), BOOM, .5], [LS[11], TAPE, .3]]
elif story == 'sitter':
    parts = [(0, L[6], 'mystery'), (L[6], L[9], 'tense'), (L[9], total, 'drone')]; mute = []
    ev += [[L[6] + .3, TICK, .5], [L[6] + .7, TICK, .5], [word('cancelled'), BOOM, .4], [L[10], WHOOSH, .4], [LS[11], BOOM, .6]]
music = np.zeros(N)
for a0, b0, k in parts:
    n0, n1 = int(a0 * SR), min(N, int(b0 * SR))
    if n1 <= n0: continue
    seg = G[k](t[n0:n1] - t[n0]); fade = np.minimum(1, np.minimum(np.arange(len(seg)), np.arange(len(seg))[::-1]) / (.08 * SR)); music[n0:n1] += seg * fade
for a0, b0 in mute: music[int(a0 * SR):int(b0 * SR)] *= 0.04
sf.write(f'{out}/music.wav', (music / np.abs(music).max() * .9).astype(np.float32), SR)
json.dump([[float(a), b, c] for a, b, c in ev], open(f'{out}/events.json', 'w')); print('ok', out, len(ev))
