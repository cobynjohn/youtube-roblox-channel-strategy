# Music bed + sound effects + narration -> <story>/audio/mix.wav
# usage: python3 lib/sfx.py stories/<name>
# Each line in lines.json may have "sfx": [["name", offset_seconds_from_line_start], ...]
# names: click, boom, whoosh, sting, doorbell, buzz, steps, heartbeat, lock, knock, slam, creak
import json, sys, numpy as np, soundfile as sf
from scipy.signal import lfilter

story = sys.argv[1].rstrip("/")
SR = 48000
W = json.load(open(f"{story}/audio/words.json")); lines = json.load(open(f"{story}/lines.json"))
DUR = W["duration"]; n = int(SR * DUR); t = np.arange(n) / SR
rng = np.random.default_rng(1)
lp = lambda x, a: lfilter([a], [1, a - 1], x)

def at(buf, sig, sec, gain=1.0):
    i = max(0, int(sec * SR)); j = min(len(buf), i + len(sig))
    if j > i: buf[i:j] += gain * sig[:j - i]

def tt(sec): return np.arange(int(sec * SR)) / SR

def click():
    x = tt(0.6)
    return 0.6 * rng.standard_normal(len(x)) * np.exp(-x * 300) + 0.8 * np.sin(2 * np.pi * 70 * x) * np.exp(-x * 25)
def boom():
    x = tt(2.5); return np.sin(2 * np.pi * (45 + 30 * np.exp(-x * 6)) * x) * np.exp(-x * 1.6)
def whoosh():
    x = tt(0.7); return lp(rng.standard_normal(len(x)), 0.05) * (x / 0.7) ** 3 * 2.5
def sting():
    x = tt(1.6); return sum(np.sin(2 * np.pi * f * x) for f in (233, 247, 466, 494)) / 4 * np.exp(-x * 1.8) * np.clip(x / 0.02, 0, 1)
def doorbell():
    out = np.zeros(int(1.6 * SR))
    for f, off in ((659.3, 0.0), (523.3, 0.45)):
        x = tt(1.1); tone = (np.sin(2 * np.pi * f * x) + 0.3 * np.sin(2 * np.pi * 2 * f * x)) * np.exp(-x * 3.5)
        at(out, tone, off)
    return out * 0.8
def buzz():
    out = np.zeros(int(1.0 * SR))
    for off in (0, 0.45):
        x = tt(0.3); at(out, np.sign(np.sin(2 * np.pi * 160 * x)) * 0.25 * lp(np.ones(len(x)), 0.01) * np.exp(-x * 2), off)
    return lp(out, 0.3)
def steps():
    out = np.zeros(int(2.0 * SR))
    for i in range(4):
        x = tt(0.25); at(out, (np.sin(2 * np.pi * 90 * x) + 0.5 * rng.standard_normal(len(x)) * 0.3) * np.exp(-x * 30), i * 0.45)
    return lp(out, 0.15) * 2
def heartbeat():
    out = np.zeros(int(2.4 * SR))
    for i in range(3):
        for o in (0, 0.22):
            x = tt(0.25); at(out, np.sin(2 * np.pi * 55 * x) * np.exp(-x * 22), i * 0.8 + o)
    return out
def lock():
    x = tt(0.3); return rng.standard_normal(len(x)) * np.exp(-x * 120) * 0.7 + np.sin(2 * np.pi * 1800 * x) * np.exp(-x * 60) * 0.3

def knock():
    out = np.zeros(int(1.2 * SR))
    for off in (0.0, 0.42):
        x = tt(0.3); at(out, (np.sin(2 * np.pi * 120 * x) + 0.4 * rng.standard_normal(len(x))) * np.exp(-x * 35), off)
    return lp(out, 0.2) * 2.2
def slam():
    x = tt(1.2); return lp(rng.standard_normal(len(x)), 0.1) * np.exp(-x * 18) * 2 + np.sin(2 * np.pi * 60 * x) * np.exp(-x * 8)
def creak():
    x = tt(1.4); f = 300 + 180 * np.sin(2 * np.pi * 0.6 * x)
    saw = (np.cumsum(f) / SR) % 1.0 * 2 - 1
    return saw * (0.5 + 0.5 * np.sin(2 * np.pi * 23 * x)) * np.clip(x / 0.1, 0, 1) * np.clip((1.4 - x) / 0.3, 0, 1) * 0.35

FX = dict(knock=(knock, 0.9), slam=(slam, 0.9), creak=(creak, 0.5), click=(click, 0.7), boom=(boom, 0.9), whoosh=(whoosh, 0.6), sting=(sting, 0.3), doorbell=(doorbell, 0.8),
          buzz=(buzz, 0.5), steps=(steps, 0.6), heartbeat=(heartbeat, 0.9), lock=(lock, 0.6))

mix = np.zeros(n)
# creepy bed: low detuned drone + wind + faint high tone
drone = sum(np.sin(2 * np.pi * f * t + np.sin(t * 0.3 + f)) for f in (55, 55.4, 82.4, 110.3)) / 4
drone *= 0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * t) ** 2
mix += 0.12 * drone + 0.18 * lp(rng.standard_normal(n), 0.02)
mix += 0.012 * np.sin(2 * np.pi * 880 * t + 3 * np.sin(2 * np.pi * 5 * t))
for sp, ln in zip(W["lines"], lines):
    for name, off in ln.get("sfx", []):
        f, g = FX[name]; at(mix, f(), sp["say"] + off, g)
v, vsr = sf.read(f"{story}/audio/narration.wav")
if v.ndim > 1: v = v.mean(1)
vi = np.interp(np.arange(int(len(v) * SR / vsr)) / SR, np.arange(len(v)) / vsr, v)
voice = np.zeros(n); voice[:min(n, len(vi))] = vi[:n]
mix = 0.8 * mix + voice
fade = np.ones(n); a, r = int(0.2 * SR), int(0.8 * SR); fade[:a] = np.linspace(0, 1, a); fade[-r:] *= np.linspace(1, 0, r)
mix *= fade; mix /= np.abs(mix).max() / 0.89
sf.write(f"{story}/audio/mix.wav", np.stack([mix, mix], 1), SR)
print("mix ok", DUR)
