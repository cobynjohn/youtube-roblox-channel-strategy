import sys, re, soundfile as sf, os, numpy as np
from kokoro_onnx import Kokoro
d = sys.argv[1]
k = Kokoro(os.path.expanduser("~/.cache/kokoro/kokoro-v1.0.onnx"), os.path.expanduser("~/.cache/kokoro/voices-v1.0.bin"))
text = open(os.path.join(d, "script.txt")).read()
SR=24000; out=[]
for s in [x.strip() for x in re.findall(r"[^.!?]+[.!?]*", text) if x.strip()]:
    a, _ = k.create(s, voice="am_adam", speed=1.0, lang="en-us")
    idx = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, idx[0]-240): idx[-1]+1200]
    out += [np.zeros(int(SR*0.3)), a]
out.append(np.zeros(int(SR*1.0)))
y=np.concatenate(out); sf.write(os.path.join(d, "audio", "raw_untaped.wav"), y, SR); print(len(y)/SR)
