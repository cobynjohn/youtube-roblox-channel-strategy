# Narration: Kokoro am_adam, ~2x speed, pitched up 2 semitones (channel voice).
# usage: python3 lib/voice.py stories/<name>
# reads <story>/lines.json: [{"say": "...", "show": "... (optional caption text)", "pause": 0.2, "speed": 1.9}]
# writes <story>/audio/narration.wav and <story>/audio/words.json
import json, sys, re, os, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

TTS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "tts") + "/"
VOICE, SPEED, PITCH_SEMITONES = "am_adam", 1.9, 2
story = sys.argv[1].rstrip("/")
os.makedirs(f"{story}/audio", exist_ok=True)
k = Kokoro(TTS + "kokoro-v1.0.onnx", TTS + "voices-v1.0.bin")
lines = json.load(open(f"{story}/lines.json"))
SR = 24000
audio, words, spans, t = [], [], [], 0.0

def weight(w):
    return max(1, len(re.sub(r"[^a-zA-Z0-9]", "", w))) + 2

for i, ln in enumerate(lines):
    pause = ln.get("pause", 0.12)
    audio.append(np.zeros(int(SR * pause))); t += pause
    s, _ = k.create(ln["say"], voice=VOICE, speed=ln.get("speed", SPEED), lang="en-us")
    idx = np.where(np.abs(s) > 0.01)[0]
    s = s[max(0, idx[0] - 240): idx[-1] + 1200]
    dur = len(s) / SR
    ws = ln.get("show", ln["say"]).split()
    tot = sum(weight(w) for w in ws); acc = 0
    for w in ws:
        words.append({"w": w, "t": round(t + dur * acc / tot, 3), "line": i}); acc += weight(w)
    spans.append({"line": i, "start": round(t - pause, 3), "say": round(t, 3), "end": round(t + dur, 3)})
    audio.append(s); t += dur

tail = lines[-1].get("tail", 1.5)
audio.append(np.zeros(int(SR * tail))); t += tail
for i, sp in enumerate(spans):  # a shot lasts until the next line's pause starts
    sp["shotEnd"] = spans[i + 1]["start"] if i + 1 < len(spans) else round(t, 3)
raw = f"{story}/audio/narration-raw.wav"
sf.write(raw, np.concatenate(audio), SR)
r = 2 ** (PITCH_SEMITONES / 12)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af",
                f"asetrate={SR}*{r:.5f},aresample={SR},atempo={1 / r:.5f}", f"{story}/audio/narration.wav"], check=True)
json.dump({"duration": round(t, 3), "lines": spans, "words": words}, open(f"{story}/audio/words.json", "w"), indent=1)
print(f"narration {t:.2f}s, {len(lines)} lines, {len(words)} words")
