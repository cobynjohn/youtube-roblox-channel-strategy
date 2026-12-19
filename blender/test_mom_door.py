# Blender test: Mom at the front door, "don't open the door". Run: python3 blender/test_mom_door.py [frames]
import sys, os, math, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from kit import *
from face import draw_face

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out'); os.makedirs(OUT, exist_ok=True)
FRAMES = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 1

reset(); s = render_setup(samples=int(os.environ.get('SAMPLES', 20))); world((0.004, 0.006, 0.016), 1.0)

# ---------- hallway (interior is -Y, front wall at y = 0, Z up) ----------
floor = box('floor', (14, 12, 0.2), (0, -6, -0.1), mat_planks('wood', (0.36, 0.2, 0.1), (0.28, 0.15, 0.07), scale=(0.6, 0.6)), bevel=0)
wallp = mat_stripes('wallpaper', (0.33, 0.26, 0.38), (0.27, 0.2, 0.32), scale=14)
wains = mat('wainscot', (0.82, 0.8, 0.76), 0.5)
trim = mat('trim', (0.9, 0.88, 0.82), 0.45)
# front wall pieces around a door opening x -0.9..0.9, z 0..3.4
box('wallL', (6.1, 0.4, 6), (-3.95, 0, 3), wallp, bevel=0); box('wallR', (6.1, 0.4, 6), (3.95, 0, 3), wallp, bevel=0)
box('wallTop', (1.8, 0.4, 2.6), (0, 0, 4.7), wallp, bevel=0)
box('wallSide', (0.4, 12, 6), (-6.5, -6, 3), wallp, bevel=0)
for sx in (-1, 1):  # wainscoting and baseboard on the front wall
    box('wain', (6.0, 0.08, 1.3), (sx * 3.95, -0.22, 0.65), wains, bevel=0.01)
    box('wainCap', (6.0, 0.14, 0.08), (sx * 3.95, -0.24, 1.32), trim, bevel=0.01)
    for i in range(5): box('panel', (0.9, 0.04, 0.9), (sx * (1.6 + i * 1.15), -0.27, 0.65), wains, bevel=0.02)
# door frame + door
for sx in (-1, 1): box('jamb', (0.22, 0.55, 3.6), (sx * 1.01, 0, 1.8), trim, bevel=0.02)
box('head', (2.24, 0.55, 0.22), (0, 0, 3.5), trim, bevel=0.02)
door = mat('door', (0.25, 0.08, 0.05), 0.4)
box('door', (1.8, 0.22, 3.4), (0, 0, 1.7), door, bevel=0.015)
for z in (1.0, 2.5):
    for sx in (-1, 1): box('dpanel', (0.6, 0.06, 1.0 if z < 2 else 0.9), (sx * 0.4, -0.13, z), mat('doorPanel', (0.2, 0.06, 0.04), 0.4), bevel=0.03)
brass = mat('brass', (0.8, 0.6, 0.25), 0.25, metal=1.0)
cyl('knob', 0.09, 0.14, (0.62, -0.2, 1.6), brass, rot=(math.pi / 2, 0, 0))
box('bolt', (0.22, 0.08, 0.12), (0.62, -0.16, 2.0), brass, bevel=0.01)
cyl('peephole', 0.045, 0.08, (0, -0.14, 2.9), mat('black', (0.01, 0.01, 0.01), 0.2, metal=1), rot=(math.pi / 2, 0, 0))
# small window beside the door with moonlight outside
box('winFrame', (1.3, 0.3, 1.7), (-2.4, -0.05, 2.6), trim, bevel=0.02)
plane('winGlow', 1.05, 1.45, (-2.4, -0.1, 2.6), mat('moon', (0.1, 0.15, 0.4), emit=(0.25, 0.4, 1.0), emit_strength=3.0))
box('mullion', (0.06, 0.32, 1.45), (-2.4, -0.06, 2.6), trim, bevel=0); box('mullionH', (1.05, 0.32, 0.06), (-2.4, -0.06, 2.6), trim, bevel=0)
# side table + lamp on the right
wd = mat('table', (0.15, 0.08, 0.04), 0.5)
box('tableTop', (1.4, 0.7, 0.08), (2.3, -0.6, 1.45), wd, bevel=0.02)
for dx in (-0.6, 0.6):
    for dy in (-0.28, 0.28): box('tleg', (0.08, 0.08, 1.4), (2.3 + dx, -0.6 + dy, 0.72), wd, bevel=0.01)
cyl('lampBase', 0.12, 0.5, (2.0, -0.6, 1.74), mat('ceramic', (0.85, 0.82, 0.75), 0.25))
cyl('lampShade', 0.32, 0.45, (2.0, -0.6, 2.2), mat('shade', (1.0, 0.85, 0.6), 0.9, emit=(1.0, 0.7, 0.4), emit_strength=6.0), verts=24)
cyl('bowl', 0.2, 0.1, (2.65, -0.6, 1.54), mat('bowl', (0.2, 0.35, 0.5), 0.3))
# picture frames
for i, (x, z, c) in enumerate([(3.4, 3.4, (0.6, 0.35, 0.2)), (4.6, 3.0, (0.25, 0.4, 0.3)), (-4.2, 3.3, (0.5, 0.45, 0.35))]):
    box('frame', (0.8, 0.06, 1.0), (x, -0.23, z), mat('frameWood', (0.08, 0.05, 0.03), 0.5), bevel=0.01)
    box('pic', (0.62, 0.02, 0.8), (x, -0.27, z), mat('pic%d' % i, c, 0.6), bevel=0)
# coat hooks with a jacket
box('hookRail', (1.2, 0.08, 0.14), (-4.3, -0.24, 4.2), wd, bevel=0.01)
box('jacket', (0.7, 0.25, 1.1), (-4.5, -0.36, 3.6), mat('jacket', (0.15, 0.22, 0.12), 0.9, bump=0.2, bump_scale=100), bevel=0.08)
box('rug', (2.4, 3.2, 0.03), (0, -2.6, 0.015), mat('rug', (0.38, 0.08, 0.09), 1.0, bump=0.3, bump_scale=200), bevel=0.01)

# ---------- Mom ----------
FACE = OUT + '/mom_face.png'
draw_face(FACE, brow=-0.45, open=0.95, lookY=0.15)
mom = character('mom', (-0.1, -1.4, 0), facing=0.12, skin=(0.55, 0.32, 0.17), shirt=(0.32, 0.12, 0.42),
                pants=(0.05, 0.06, 0.09), hair=(0.035, 0.02, 0.012), long_hair=True, face_png=FACE)
# raise one hand, finger up (warning)
R = mom['arms'][0]; R.rotation_euler = (math.radians(-115), 0, math.radians(-12))
box('finger', (0.12, 0.12, 0.3), (0, 0, -1.25), mom['mats']['skin'], bevel=0.03, parent=R)
mom['arms'][1].rotation_euler = (math.radians(4), 0, math.radians(3))
mom['neck'].rotation_euler = (math.radians(-4), 0, math.radians(-3))
# purse on the other shoulder
box('purse', (0.5, 0.25, 0.55), (0.95, 0.05, 1.15), mat('purse', (0.07, 0.05, 0.05), 0.35), bevel=0.06, parent=mom['root'])

# ---------- lights ----------
point('lampLight', (2.0, -0.75, 2.2), 70, (1.0, 0.68, 0.38), radius=0.3)
area('key', (1.8, -4.2, 3.6), (-0.1, -1.4, 2.6), 70, (1.0, 0.75, 0.55), size=1.5)
area('rim', (-2.4, -0.5, 3.2), (-0.1, -1.4, 2.7), 160, (0.45, 0.6, 1.0), size=1.2)
area('fillCeil', (0, -4, 5.8), (0, -3, 0), 25, (1.0, 0.8, 0.6), size=3)

# ---------- camera: slow push-in on Mom ----------
cam = camera((0.6, -7.2, 2.9), (-0.1, -1.4, 2.25), lens=30, focus=5.8, fstop=2.0)
s.frame_start, s.frame_end = 1, FRAMES
if FRAMES > 1:
    cam.location = (0.6, -7.2, 2.9); cam.keyframe_insert('location', frame=1)
    cam.location = (0.4, -6.4, 2.85); cam.keyframe_insert('location', frame=FRAMES)
s.render.filepath = OUT + ('/mom_####' if FRAMES > 1 else '/mom_still.png')
t = time.time()
bpy.ops.render.render(write_still=FRAMES == 1, animation=FRAMES > 1)
print('RENDER_TIME', round(time.time() - t, 1), 's for', FRAMES, 'frame(s)')
