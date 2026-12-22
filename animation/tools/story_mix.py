# Story sound from stories/<name>/sfx.json: narration + mystery bed + real recorded effects.
# python3 story_mix.py stories/<name> <out.wav>
#   {"quiet": [[from, to], ...], "fx": [[when, sound, variant, gain, max_seconds], ...]}   the bed fades out during "quiet"
#   "music": a file in the project music/ folder instead of the mystery bed, "bed": its level (.16)
#   "cues": [[when, music file, offset in it, seconds, gain], ...]   another track that comes in at full level (a drop)
#   when/from/to: seconds, L3 (line 3's shot starts), E3 (line 3's voice ends), W:word or W:word#2 (that word is said), each with +/- seconds, e.g. "W:chair+.1"
import json, os, re, subprocess, sys, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib')); from sfxlib import sfx
st, out = sys.argv[1:3]; SR = 48000; J = json.load(open(f'{st}/audio/words.json')); C = json.load(open(f'{st}/sfx.json')); L = J['lines']; N = int(J['duration'] * SR)
def at(k):
    m = re.fullmatch(r"(?:(L|E)(\d+)|W:([a-z']+)(?:#(\d+))?)?([+-]?[\d.]+)?", str(k)); kind, i, w, n, off = m.groups(); off = float(off or 0)
    if kind: return (L[int(i)]['start'] if kind == 'L' else L[int(i)]['end']) + off
    if w: return [x['t'] for x in J['words'] if re.sub(r"[^a-z']", '', x['w'].lower()) == w][int(n or 1) - 1] + off
    return off
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', 'aresample=48000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
v = load(f'{st}/audio/narration.wav')[:N]; y = np.zeros(N, np.float32); y[:len(v)] += v / np.abs(v).max() * .9
bed = load('/mnt/project-files/music/' + C.get('music', 'mystery-bed-roblox-story-bg.mp3'))[:N]; env = np.ones(N)
for a, b in C.get('quiet', []): i, j = int(at(a) * SR), int(at(b) * SR); env[max(0, i - SR // 4):j + SR // 4] = 0
q = SR // 4; cs = np.cumsum(np.pad(env, (q // 2 + 1, q - q // 2 - 1), 'edge')); cs = np.r_[0, cs]; env = (cs[q:] - cs[:-q])[1:N + 1] / q; y[:len(bed)] += C.get('bed', .16) * bed / np.abs(bed).max() * env[:len(bed)]
if C.get('claps', True):                                                  # a soft clap on every opener squat
    cl = sfx('clap', 1)[:int(.15 * SR)]
    for k in range(int(L[1]['start'] * 3.6)): i = int((k + .5) / 3.6 * SR); y[i:i + len(cl)] += .1 * cl[:N - i]
for k, f, off, d, g in C.get('cues', []):
    s = load('/mnt/project-files/music/' + f)[int(off * SR):int((off + d) * SR)].copy(); q = SR // 12; s[-q:] *= np.linspace(1, 0, q); i = int(at(k) * SR); s = s[:max(0, N - i)]; y[i:i + len(s)] += g * s / np.abs(s).max()
for k, name, var, g, *mx in C['fx']:
    s = sfx(name, var); s = s[:int(mx[0] * SR)].copy() if mx else s.copy(); q = min(len(s), SR // 20); s[-q:] *= np.linspace(1, 0, q); i = max(0, int(at(k) * SR)); s = s[:max(0, N - i)]; y[i:i + len(s)] += g * s
sf.write(out, np.clip(y / max(1, np.abs(y).max() / .97), -1, 1).astype(np.float32), SR); print('ok', out, round(N / SR, 2))
