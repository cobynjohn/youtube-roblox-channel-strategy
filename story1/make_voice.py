# Generates narration phrase by phrase so caption timing is exact.
# usage: python3 make_voice.py lines.json out_dir
import json, sys, re, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
TTS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "tts") + "/"
k = Kokoro(TTS + "kokoro-v1.0.onnx", TTS + "voices-v1.0.bin")
lines = json.load(open(sys.argv[1])); out = sys.argv[2]
SR = 24000; audio = []; words = []; t = 0.0
def weight(w): return max(1, len(re.sub(r"[^a-zA-Z0-9]", "", w))) + 2
for ln in lines:
    pause_before = ln.get("pause", 0.25)
    audio.append(np.zeros(int(SR * pause_before))); t += pause_before
    s, sr = k.create(ln["say"], voice="am_adam", speed=ln.get("speed", 0.95), lang="en-us")
    # trim silence at the ends
    idx = np.where(np.abs(s) > 0.01)[0]; s = s[max(0, idx[0] - 240): idx[-1] + 2400]
    dur = len(s) / SR
    ws = ln.get("show", ln["say"]).split()
    tot = sum(weight(w) for w in ws); acc = 0
    for w in ws:
        st = t + dur * acc / tot; acc += weight(w)
        words.append({"w": w, "t": round(st, 3), "line": len(audio)})
    audio.append(s); t += dur
audio.append(np.zeros(int(SR * 1.0))); t += 1.0
sf.write(f"{out}/narration.wav", np.concatenate(audio), SR)
json.dump({"duration": round(t, 3), "words": words}, open(f"{out}/words.json", "w"), indent=1)
print("duration", round(t, 2), "words", len(words))
