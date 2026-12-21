# Real recorded sound effects (CC0, from Freesound) kept in the project folder sfx/. Use these instead of synthesizing sounds.
# from sfxlib import sfx, names   ->   y = sfx('whistle', sr=48000)  (mono float32, peak-normalized), names() lists what's there.
# Each name has variants _1, _2 (pick with n=). Add more with: python3 lib/fetch_sfx.py /mnt/project-files/sfx 2 (edit its query list first).
import os, subprocess, numpy as np
DIR = os.environ.get('SFX_DIR', '/mnt/project-files/sfx')
def names(): return sorted({f.rsplit('_', 1)[0] for f in os.listdir(DIR) if f.endswith('.mp3')})
def sfx(name, n=1, sr=48000, trim=True):
    p = f'{DIR}/{name}_{n}.mp3'
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    y = np.frombuffer(raw, np.float32).copy()
    if trim:  # drop leading/trailing silence
        on = np.nonzero(np.abs(y) > .02 * np.abs(y).max())[0]
        if len(on): y = y[max(0, on[0] - int(.01 * sr)):on[-1] + int(.05 * sr)]
    return y / (np.abs(y).max() + 1e-9)
