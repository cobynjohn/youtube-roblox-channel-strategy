# Generic sound builder for Studio episodes (Dec 21 2026). Reads <story>/sfx.json:
#   {"opener_claps": true, "music_until": 16.1, "huss_after": "night", "almost_after": ["i", 1],
#    "events": [["word", n, offset_s, "sfx_name", variant, gain, max_len_s], ...]}
# Real recorded SFX only (lib/sfxlib.py). Writes <out>/music.wav, sfx_*.wav, events.json, then mix_final.wav (-14 LUFS).
# python3 episode_audio.py stories/<name> <outdir> <total_sec>
import sys, os, json, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', 'lib')); from sfxlib import sfx
st, out, total = sys.argv[1], sys.argv[2], float(sys.argv[3]); os.makedirs(out, exist_ok=True); SR = 48000; M = '/mnt/project-files/music'
spec = json.load(open(f'{st}/audio/words.json')); cfg = json.load(open(f'{st}/sfx.json')); W = spec['words']
def word(w, n=1):
    for x in W:
        if ''.join(c for c in x['w'].lower() if c.isalpha() or c == "'") .replace("'", '') == w.replace("'", ''):
            n -= 1
            if n == 0: return x['t']
    raise SystemExit(f'word not found: {w} #{n}')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f"{M}/{cfg.get('bed', 'mystery-bed-roblox-story-bg.mp3')}", '-af', 'loudnorm=I=-12:TP=-1.5', '-ar', '48000', '-ac', '1', f'{out}/music.wav'], check=True)
if cfg.get('music_until'):   # the bed stops dead here (for a held silence)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{out}/music.wav', '-af', f"afade=t=out:st={cfg['music_until']}:d=0.15", f'{out}/m2.wav'], check=True); os.replace(f'{out}/m2.wav', f'{out}/music.wav')
def save(name, y): p = f'{out}/sfx_{name}.wav'; sf.write(p, (y / (np.abs(y).max() + 1e-9) * .9).astype(np.float32), SR); return p
def cut(path, a, b):
    p = f'{out}/{os.path.basename(path)}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-to', str(b), '-i', path, '-ac', '1', '-ar', '48000', p], check=True); return p
ev = []
if cfg.get('opener_claps'):
    clap = sfx('clap', 1)[:int(.15 * SR)]; claps = np.zeros(int(1.9 * SR))
    for n in range(int(1.8 * 3.6)):
        i = int((n + .3) / 3.6 * SR); k = min(len(clap), len(claps) - i); claps[i:i + k] += clap[:k]
    ev.append([0, save('claps', claps), .18])
if cfg.get('huss_after'): ev.append([word(cfg['huss_after']) + .2, cut(f'{M}/huss-huss-huss.mp3', 0, 2.0), .9])
if cfg.get('almost_after'): w, n = cfg['almost_after']; ev.append([word(w, n) + .25, cut(f'{M}/almost-almost.mp3', .7, 4.95), 1.0])
for k, (w, n, off, name, var, g, mx) in enumerate(cfg.get('events', [])):
    y = sfx(name, var); y = y[:int(mx * SR)] if mx else y
    ev.append([max(0, word(w, n) + off), save(f'{k}_{name}', y), g])
json.dump(ev, open(f'{out}/events.json', 'w'))
here = os.path.dirname(os.path.abspath(__file__))
subprocess.run(['python3', f'{here}/mix.py', f'{st}/audio/narration.wav', f'{out}/music.wav', f'{out}/mix.wav', str(total), f'{out}/events.json', 'room'], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{out}/mix.wav', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', f'{out}/mix_final.wav'], check=True)
print('ok', out, [(round(e[0], 2), os.path.basename(e[1])) for e in ev])
