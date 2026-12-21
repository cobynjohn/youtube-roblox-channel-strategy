# Full mix for "I Knocked Back" (flat 2D): voice + default bed + REAL sound effects (lib/sfxlib.py), no synthesized sounds.
# python3 animation/tools/knock_audio.py stories/i-knocked-back/audio/narration.wav out.wav   (needs the project music/ and sfx/ folders)
# Knock times K1/K2/K3, BAM and HAM must match animation/flat/knock1_scene.js.
import sys, os, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../lib')); from sfxlib import sfx
MUS = os.environ.get('MUSIC_DIR', '/mnt/project-files/music'); SR = 48000
def load(p, af='anull'): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', af, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
vo = load(sys.argv[1], 'loudnorm=I=-16:TP=-2'); N = len(vo); t = np.arange(N) / SR; fx = np.zeros(N)
def put(at, y, g, dur=None):
    y = y.copy() if dur is None else y[:int(dur * SR)].copy(); f = min(len(y), int(.03 * SR)); y[-f:] *= np.linspace(1, 0, f)
    i = int(at * SR); j = min(N, i + len(y)); fx[i:j] += g * y[:j - i]
kn = sfx('knock', 2); one = kn[:int(.19 * SR)]; one = one / np.abs(one).max()
K1, K2, K3, BAM, HAM = [12.15, 12.47, 12.79], [14.62, 14.9, 15.18], [25.45, 25.85, 26.25], [5.2, 5.55], [19.6, 19.92, 20.24, 20.56, 20.88, 21.2]
clap = sfx('clap', 1)
for n in range(9): put((n + .5) / 3.6, clap, .07, .15)          # soft squat claps
for k in (.75, 1.05, 1.35): put(k, one, .22)
for k in (3.62, 3.86, 4.1): put(k, one, .3)
for k in K1: put(k, one, .75)
for k in K2: put(k, one, .85)
for k in K3: put(k, one, .95); put(k, sfx('thud', 2), .35)
for k in BAM: put(k, one, .8); put(k, sfx('thud', 1), .6)
for k in HAM: put(k, sfx('thud', 2), .5); put(k, one, .22)
huss = load(f'{MUS}/huss-huss-huss.mp3')[int(.27 * SR):int(1.0 * SR)]; put(2.63, huss / np.abs(huss).max(), .6)
put(4.4, sfx('door_creak', 1), .22, .4); put(4.5, sfx('ding', 2), .22, .6); put(5.6, sfx('gasp', 1), .3)
put(6.0, sfx('steps_run', 2), .35, 1.1); put(6.1, sfx('whoosh', 1), .3)
for k in (7.12, 7.3, 7.67, 7.83, 7.92): put(k, sfx('pop', 1), .22)
put(10.1, sfx('sneeze', 2), .3, .75); put(15.45, sfx('horror_hit', 2), .4); put(16.0, sfx('steps_run', 2), .4, 1.0); put(16.0, sfx('swoosh_fast', 1), .3)
put(21.5, sfx('heartbeat', 1), .45, 2.1); put(24.5, sfx('horror_hit', 1), .3, 1.0); put(26.7, sfx('door_creak', 2), .5, 1.6)
bed = load(f'{MUS}/mystery-bed-roblox-story-bg.mp3', 'loudnorm=I=-23:TP=-3'); bed = np.tile(bed, N // len(bed) + 1)[:N]
bed *= np.interp(t, [15.35, 15.45, 16.0, 16.1, 25.2, 25.4, 26.5, 27.0], [1, .05, .05, 1, 1, .15, .15, .8])   # near silence after I knock back, and under the last knocks
mix = vo + fx + bed; mix = np.tanh(mix * 1.1) / 1.1; mix[-int(.15 * SR):] *= np.linspace(1, 0, int(.15 * SR))
sf.write(sys.argv[2], mix, SR); print('mix', round(N / SR, 2), 'peak', round(float(np.abs(mix).max()), 2))
