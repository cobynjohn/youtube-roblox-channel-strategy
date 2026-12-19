# python3 mix.py <vo.wav> <music.wav> <out.wav> <total_sec> events.json   events: [[t, file, gain], ...]
import sys, json, numpy as np, soundfile as sf, subprocess
vo, mus, out, total, ev = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), json.load(open(sys.argv[5]))
SR = 48000
def load(f):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-ac', '1', '-ar', str(SR), '/tmp/_m.wav'], check=True)
    return sf.read('/tmp/_m.wav')[0]
N = int(total*SR); mix = np.zeros(N)
v = load(vo); mix[:min(N, len(v))] += v[:N]
m = load(mus); m = np.tile(m, int(np.ceil(N/len(m))))[:N]; mix += 0.22*m
for t, f, g in ev:
    s = load(f); i = int(t*SR); j = min(N, i+len(s)); mix[i:j] += g*s[:j-i]
# simple duck of nothing; normalise peak
mix /= max(1.0, np.abs(mix).max()/0.95)
sf.write(out, mix.astype(np.float32), SR); print('mix', out, total)
