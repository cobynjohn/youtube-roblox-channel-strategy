# Full mix for any 2D cartoon episode: voice + default bed + REAL sound effects from lib/sfxlib.py. No synthesized sounds.
# python3 animation/tools/toon_audio.py <story folder> <words.json> out.wav      (needs the project music/ and sfx/ folders)
# <story>/sfx.json: {"town": true, "quiet": [["L7", "L8"]], "bed": 1, "fx": [["L3+.2", "whoosh", 1, .4, 1.2], ...]}
#   an event is [when, sound, variant, loudness, max seconds]. when = "12.3", "L4" (line 4's first word), "E4" (its end), "W:beep:2" (2nd "beep"), plus an optional +/- offset.
#   "music": another file in the music folder instead of the default bed (e.g. "sad-piano-cc0.mp3" for sad stories).
#   "pad": extra seconds after the voice ends, for a sound that rings out over the cut.
#   "town": the squats opener (soft claps) and the huss sound after line 0.   "quiet": the bed drops almost to nothing there.
import sys, os, re, json, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../lib')); from sfxlib import sfx
MUS = os.environ.get('MUSIC_DIR', '/mnt/project-files/music'); SR = 48000
story, words, out = sys.argv[1:4]; W = json.load(open(words)); C = json.load(open(f'{story}/sfx.json'))
def load(p, af='anull'): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', af, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
def when(s):
    m = re.match(r'^(L\d+|E\d+|W:[a-z0-9]+(?::\d+)?|[\d.]+)([+-][\d.]+)?$', str(s)); assert m, s; a, off = m[1], float(m[2] or 0)
    if a[0] == 'L': return W['lines'][int(a[1:])]['say'] + off
    if a[0] == 'E': return W['lines'][int(a[1:])]['end'] + off
    if a[0] == 'W': _, w, *n = a.split(':'); hit = [t for x, t, *_ in W['words'] if re.sub(r'[^a-z0-9]', '', x.lower()) == w]; return hit[int(n[0]) - 1 if n else 0] + off
    return float(a) + off
vo = load(f'{story}/audio/narration.wav', 'loudnorm=I=-16:TP=-2'); vo = np.concatenate([vo, np.zeros(int(C.get('pad', 0) * SR), np.float32)]); N = len(vo); t = np.arange(N) / SR; fx = np.zeros(N)
def put(at, y, g, dur=None):
    y = y.copy() if dur is None else y[:int(dur * SR)].copy(); f = min(len(y), int(.12 * SR)); y[-f:] *= np.linspace(1, 0, f)
    i = max(0, int(at * SR)); j = min(N, i + len(y)); fx[i:j] += g * y[:j - i]
if C.get('town'):
    clap = sfx('clap', 1); e0 = W['lines'][0]['end']
    for n in range(int((e0 + .8) * 3.6)): put((n + .5) / 3.6, clap, .07, .15)
    h = load(f'{MUS}/huss-huss-huss.mp3')[int(.27 * SR):int(1.0 * SR)]; put(e0 + .07, h / np.abs(h).max(), .6)
for e in C['fx']: put(when(e[0]), sfx(e[1], e[2]), e[3], e[4] if len(e) > 4 else None)
bed = load(f'{MUS}/' + C.get('music', 'mystery-bed-roblox-story-bg.mp3'), 'loudnorm=I=-23:TP=-3'); bed = np.tile(bed, N // len(bed) + 1)[:N] * C.get('bed', 1); duck = np.ones(N)
for a, b in C.get('quiet', []): a, b = when(a), when(b); duck = np.minimum(duck, np.interp(t, [a - .1, a, b, b + .3], [1, .08, .08, 1]))
mix = vo + fx + bed * duck; mix = np.tanh(mix * 1.1) / 1.1; mix[-int(.15 * SR):] *= np.linspace(1, 0, int(.15 * SR))
sf.write(out, mix, SR); print('mix', round(N / SR, 2), 'peak', round(float(np.abs(mix).max()), 2))
