# Draws a blocky character face as a transparent PNG (eyes, brows, mouth) with PIL.
from PIL import Image, ImageDraw
import math

def draw_face(path, open=1.0, pupil=1.0, brow=0.0, mouth=0.0, smile=0.0, lookX=0.0, lookY=0.0, creepy=0.0, size=512):
    S = size / 256
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if creepy > 0: d.rectangle([0, 0, size, size], fill=(0, 0, 0, int(200 * creepy)))
    def ell(cx, cy, rx, ry, fill):
        d.ellipse([(cx - rx) * S, (cy - ry) * S, (cx + rx) * S, (cy + ry) * S], fill=fill)
    for s in (-1, 1):
        cx, cy, eh = 128 + s * 52, 118, 44 * open
        if creepy > 0.5:
            ell(cx, cy, 26, max(3, eh / 2 + 4), (0, 0, 0, 255))
            ell(cx, cy, 12, max(2, min(14, eh / 2)), (255, 32, 32, 255))
        else:
            ell(cx, cy, 24, max(2, eh / 2 + 4), (255, 255, 255, 255))
            pr = 13 * pupil
            ell(cx + lookX * 8, cy + lookY * 6, pr, min(pr, max(1, eh / 2)), (17, 17, 17, 255))
            ell(cx + lookX * 8 + 4, cy + lookY * 6 - 5, 3.5 * pupil, 3.5 * pupil, (255, 255, 255, 255))
        # brow: rotated rectangle
        bx, by = cx, cy - 40 - open * 6 - max(0, brow) * 6
        ang = s * brow * 0.35
        pts = [(-26, -7), (26, -7), (26, 6), (-26, 6)]
        rot = [((bx + x * math.cos(ang) - y * math.sin(ang)) * S, (by + x * math.sin(ang) + y * math.cos(ang)) * S) for x, y in pts]
        d.polygon(rot, fill=(0, 0, 0, 255) if creepy > 0.5 else (42, 26, 16, 255))
    mc = (58, 20, 16, 255)
    if smile > 0.05:
        w, dep = 26 + smile * 30, 10 + smile * 22
        pts = []
        for i in range(21):
            u = i / 20; x = 128 - w + 2 * w * u
            pts.append((x * S, (186 + dep * 2 * 4 * u * (1 - u) * 0.5) * S))
        for i in range(20, -1, -1):
            u = i / 20; x = 128 - w + 2 * w * u
            pts.append((x * S, (186 + dep * 0.6 * 4 * u * (1 - u) * 0.5) * S))
        d.polygon(pts, fill=mc)
    elif mouth > 0.08:
        ell(128, 196, 14 + mouth * 6, 6 + mouth * 20, mc)
    else:
        d.rounded_rectangle([106 * S, 192 * S, 150 * S, 199 * S], radius=3 * S, fill=mc)
    img.save(path)
