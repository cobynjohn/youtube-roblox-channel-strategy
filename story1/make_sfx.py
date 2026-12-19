# Builds music bed + sound effects and mixes with narration -> audio/mix.wav
import json, numpy as np, soundfile as sf
SR = 48000
W = json.load(open('audio/words.json')); words = W['words']; DUR = W['duration']
n = int(SR * DUR); t = np.arange(n) / SR
rng = np.random.default_rng(1)
def lp(x, a):  # one-pole lowpass
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc += a * (x[i] - acc); y[i] = acc
    return y
def env(length, att, rel):
    e = np.ones(length); a = int(att * SR); r = int(rel * SR)
    e[:a] = np.linspace(0, 1, a); e[-r:] *= np.linspace(1, 0, r); return e
def at(buf, sig, sec, gain=1.0):
    i = int(sec * SR); j = min(len(buf), i + len(sig)); buf[i:j] += gain * sig[:j - i]
wt = lambda w: next(x['t'] for x in words if x['w'] == w)
CUT = wt('Except') - 0.2

mix = np.zeros(n)
# --- drone: low detuned tones + filtered wind, swelling toward the cut
drone = sum(np.sin(2 * np.pi * f * t + np.sin(t * 0.3 + f)) for f in (55, 55.4, 82.4, 110.3)) / 4
drone *= 0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * t) ** 2
wind = lp(rng.standard_normal(n), 0.02) * 3
swell = np.clip(t / CUT, 0, 1) ** 2
mix += (0.10 + 0.08 * swell) * drone * (t < CUT) + 0.05 * drone * (t >= CUT)
mix += 0.06 * wind
# high eerie tone after the cut
mix += 0.025 * np.sin(2 * np.pi * 880 * t + 3 * np.sin(2 * np.pi * 5 * t)) * (t >= CUT) * np.clip((t - CUT) / 1.5, 0, 1)

# --- lamp clicks
def click(gain):
    L = int(0.6 * SR); tt = np.arange(L) / SR
    snap = rng.standard_normal(L) * np.exp(-tt * 300)
    thump = np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 25)
    buzz = np.sign(np.sin(2 * np.pi * 120 * tt)) * 0.15 * np.exp(-tt * 8) * (np.sin(tt * 300) > -0.3)
    return gain * (0.6 * snap + 0.8 * thump + 0.4 * lp(buzz, 0.2))
offT = next(x['t'] for x in words if x['w'].startswith('off'))
for i in range(15): at(mix, click(0.12), offT - 0.9 + i * (1.2 / 15))
ones = [x['t'] for x in words if x['w'] == 'One.']
for s in (ones[0], wt('By.'), ones[1]): at(mix, click(0.7), s)

# --- whoosh into the cut + boom on it
L = int(0.8 * SR); tt = np.arange(L) / SR
wh = lp(rng.standard_normal(L), 0.05) * (tt / 0.8) ** 3 * 2.5
at(mix, wh, CUT - 0.8, 0.6)
L = int(2.5 * SR); tt = np.arange(L) / SR
boom = np.sin(2 * np.pi * (45 + 30 * np.exp(-tt * 6)) * tt) * np.exp(-tt * 1.6)
at(mix, boom, CUT, 0.9)
# sting on "house"
hs = next(x['t'] for x in words if x['w'].startswith('house'))
L = int(1.6 * SR); tt = np.arange(L) / SR
sting = sum(np.sin(2 * np.pi * f * tt) for f in (233, 247, 466, 494)) / 4 * np.exp(-tt * 1.8) * np.clip(tt / 0.02, 0, 1)
at(mix, sting, hs - 0.1, 0.25)

# --- narration on top
v, vsr = sf.read('audio/narration.wav')
vi = np.interp(np.arange(int(len(v) * SR / vsr)) / SR, np.arange(len(v)) / vsr, v)
voice = np.zeros(n); voice[:min(n, len(vi))] = vi[:n]
mix = mix * 0.9 + voice * 1.0
mix *= env(n, 0.3, 0.8)
mix /= max(1e-9, np.abs(mix).max()) / 0.89
sf.write('audio/mix.wav', np.stack([mix, mix], 1), SR)
print('mix ok', round(DUR, 2))
