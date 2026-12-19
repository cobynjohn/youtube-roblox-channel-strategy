# python3 mix.py <vo.wav> <music.wav> <out.wav> <total_sec> events.json [ambience]
#   events: [[t, file, gain], ...]
#   ambience: room (default), wind, rain, crickets, or none. A steady background bed about 30 dB under the voice,
#   so there is never total silence between lines (person asked Dec 19 2026, "like other shorts you see online").
import sys, json, numpy as np, soundfile as sf, subprocess
vo, mus, out, total, ev = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), json.load(open(sys.argv[5]))
amb = sys.argv[6] if len(sys.argv) > 6 else 'room'
SR = 48000
def load(f):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-ac', '1', '-ar', str(SR), '/tmp/_m.wav'], check=True)
    return sf.read('/tmp/_m.wav')[0]

def lowpass(x, a):  # one-pole low-pass, a in 0..1 (smaller = darker)
    y = np.empty_like(x); s = 0.0
    for i in range(0, len(x), SR):  # chunked to keep python loops short
        c = x[i:i+SR]; z = np.empty_like(c)
        for j in range(len(c)): s += a*(c[j]-s); z[j] = s
        y[i:i+SR] = z
    return y

def ambience(kind, n):
    r = np.random.default_rng(7); t = np.arange(n)/SR
    if kind == 'none': return np.zeros(n)
    if kind == 'room':      # dark hum + air
        b = np.cumsum(r.normal(0, 1, n)); b -= np.convolve(b, np.ones(4800)/4800, 'same'); b /= np.abs(b).max() + 1e-9
        return 0.7*b + 0.15*np.sin(2*np.pi*60*t) + 0.08*np.sin(2*np.pi*120*t)
    if kind == 'wind':      # slow swells of filtered noise
        w = lowpass(r.normal(0, 1, n), 0.02); w /= np.abs(w).max() + 1e-9
        return w*(0.55 + 0.45*np.sin(2*np.pi*t/7.3)*np.sin(2*np.pi*t/3.1 + 1))
    if kind == 'rain':      # bright hiss + random drops
        h = r.normal(0, 1, n); h -= lowpass(h, 0.3); h *= 0.35
        drops = np.zeros(n); idx = r.integers(0, n, int(total*40)); drops[idx] = r.uniform(.3, 1, len(idx))
        return h + np.convolve(drops, np.exp(-np.arange(400)/60)*np.sin(np.arange(400)*.9), 'same')
    if kind == 'crickets':  # chirp trains over room tone
        c = np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*30*t) > .3)*(np.sin(2*np.pi*.9*t) > .2)
        return 0.4*c + 0.6*ambience('room', n)
    raise SystemExit('unknown ambience ' + kind)

N = int(total*SR); mix = np.zeros(N)
v = load(vo); mix[:min(N, len(v))] += v[:N]
m = load(mus); m = np.tile(m, int(np.ceil(N/len(m))))[:N]; mix += 0.22*m
a = ambience(amb, N); mix += 0.03*a/(np.abs(a).max() + 1e-9)   # about -30 dB
for t, f, g in ev:
    s = load(f); i = int(t*SR); j = min(N, i+len(s)); mix[i:j] += g*s[:j-i]
mix /= max(1.0, np.abs(mix).max()/0.95)
sf.write(out, mix.astype(np.float32), SR); print('mix', out, total, 'ambience', amb)
