import numpy as np, soundfile as sf
SR = 48000; T = 6.0; t = np.arange(int(SR*T))/SR; f0 = 98.0
parts = [(0.5, 1.0, 0.35), (1.0, 0.9, 0.6), (1.183, 0.55, 0.9), (1.506, 0.45, 1.1), (2.0, 0.5, 1.4), (2.514, 0.3, 1.9), (2.662, 0.25, 2.1), (3.011, 0.2, 2.6), (4.166, 0.12, 3.4)]
y = np.zeros_like(t)
for r, a, d in parts:
    beat = 1 + 0.08*np.sin(2*np.pi*(0.7+r*0.3)*t)
    y += a*np.exp(-d*t)*np.sin(2*np.pi*f0*r*t)*beat
strike = np.exp(-60*t)*np.random.default_rng(1).normal(0, .5, len(t))
y = y + strike*0.4
y *= np.minimum(1, t/0.004)
# room reverb: a few delayed copies
out = y.copy()
for dl, g in [(0.031, .35), (0.067, .25), (0.11, .2), (0.17, .14), (0.26, .1)]:
    n = int(dl*SR); out[n:] += g*y[:-n]
out /= np.abs(out).max()*1.1
sf.write('/tmp/anim/sfx/bell.wav', out.astype(np.float32), SR); print('bell ok')
