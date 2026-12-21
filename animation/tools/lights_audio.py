# Sound for "The Lights Spell A Name" (Dec 21 2026, first Roblox Studio episode). Real recorded SFX only (lib/sfxlib.py),
# huss + almost from project music/. Makes <out>/music.wav, sfx_*.wav, <out>/events.json for tools/mix.py.
# python3 lights_audio.py <words.json> <outdir>
import sys, os, json, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', 'lib')); from sfxlib import sfx
spec, out = json.load(open(sys.argv[1])), sys.argv[2]; os.makedirs(out, exist_ok=True); SR = 48000; M = '/mnt/project-files/music'
W = spec['words']
def word(w, n=1):
    for x in W:
        if ''.join(c for c in x['w'].lower() if c.isalpha()) == w:
            n -= 1
            if n == 0: return x['t']
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{M}/mystery-bed-roblox-story-bg.mp3', '-af', 'loudnorm=I=-12:TP=-1.5', '-ar', '48000', '-ac', '1', f'{out}/music.wav'], check=True)
def save(name, y): sf.write(f'{out}/sfx_{name}.wav', (y / (np.abs(y).max() + 1e-9) * .9).astype(np.float32), SR); return f'{out}/sfx_{name}.wav'
def cut(path, a, b):
    p = f'{out}/{os.path.basename(path)}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-to', str(b), '-i', path, '-ac', '1', '-ar', '48000', p], check=True); return p
clap = sfx('clap', 1)[:int(.15 * SR)]; claps = np.zeros(int(1.9 * SR))
for n in range(int(1.8 * 3.6)):
    i = int((n + .3) / 3.6 * SR); k = min(len(clap), len(claps) - i); claps[i:i + k] += clap[:k]
huss = cut(f'{M}/huss-huss-huss.mp3', 0, 2.0)
almost = cut(f'{M}/almost-almost.mp3', .7, 4.95)
click = save('click', sfx('click', 1)[:int(.25 * SR)])
I_ = word('i'); Y = word('y')
ev = [[0, save('claps', claps), .18], [word('night') + .2, huss, .9],
      [word('spelled'), click, .5], [word('leo'), save('buzz', sfx('magic', 1)), .25],
      [word('house') - .3, save('creak', sfx('door_creak', 1)), .45], [word('house') - .3, save('wind', sfx('wind', 1)[:int(3 * SR)]), .25],
      [word('cap'), save('thud', sfx('thud', 1)), .3],
      [word('blinking'), click, .4], [word('m'), click, .6], [I_, click, .6],
      [I_ + .25, almost, 1.0],
      [word('spelled', 2) - .6, save('riser', sfx('riser', 1)[:int(1.5 * SR)]), .35],
      [Y, click, .6], [word('o', 1), click, .6], [word('u'), click, .6], [word('u') + .05, save('hit', sfx('horror_hit', 1)), .9]]
json.dump(ev, open(f'{out}/events.json', 'w'), indent=0); print('ok', [(round(e[0], 2), os.path.basename(e[1])) for e in ev])
