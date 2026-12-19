# Narration: Kokoro am_adam, read at normal speed, then played 1.35x faster so it also comes out higher
# ("tape speed", the trick used on ElevenLabs Adam in trend videos). The person picked this voice on Dec 19 2026.
# usage: python3 lib/voice.py stories/<name>
# reads <story>/lines.json: [{"say": "...", "show": "... (optional caption text)", "pause": 0.2, "speed": 1.0, "voice": "girl"}]
# "voice": a female character's line ("girl" = GIRL below) or any Kokoro voice id; default is the narrator.
# Standing rule (person, Dec 19 2026): when a girl is in the story, she speaks her own lines in her own voice.
# writes <story>/audio/narration.wav and <story>/audio/words.json
import json, sys, re, os, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

TTS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "tts") + "/"
VOICE, SPEED, TAPE = "am_adam", 1.0, 1.35   # TAPE: playback speed-up, raises pitch too
GIRL = "af_bella"   # female characters: same tape trick, so she matches the sped-up Adam narrator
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
    s, _ = k.create(ln["say"], voice={"girl": GIRL}.get(ln.get("voice"), ln.get("voice", VOICE)), speed=ln.get("speed", SPEED), lang="en-us")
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
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af",
                f"asetrate={SR}*{TAPE},aresample={SR}", f"{story}/audio/narration.wav"], check=True)
t = t / TAPE  # every time stamp shrinks with the speed-up
for w in words: w["t"] = round(w["t"] / TAPE, 3)
for sp in spans:
    for key in ("start", "say", "end", "shotEnd"): sp[key] = round(sp[key] / TAPE, 3)
json.dump({"duration": round(t, 3), "lines": spans, "words": words}, open(f"{story}/audio/words.json", "w"), indent=1)
print(f"narration {t:.2f}s, {len(lines)} lines, {len(words)} words")
