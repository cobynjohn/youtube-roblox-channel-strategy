# "Don't Answer the Doorbell" Part 3 (finale) in Blender: reuses the Part 2 sets and adds a car, the porch at night and a wider bed.
# usage: python3 blender/doorbell3.py [preview] [only=s03a,s04b]
import sys, os, math, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from kit import *
from face import draw_face
from PIL import Image, ImageDraw, ImageFont

PREVIEW = 'preview' in sys.argv
ONLY = next((a[5:].split(',') for a in sys.argv if a.startswith('only=')), None)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'stories/doorbell3/stills' + ('_preview' if PREVIEW else ''))
TMP = os.path.join(ROOT, 'blender/tmp')
os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
FONT = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'

reset()
S = render_setup(samples=6 if PREVIEW else 28, res=(270, 480) if PREVIEW else (1215, 2160))
world((0.003, 0.005, 0.014), 1.0)
rad = math.radians

# ======================= house =======================
wood = mat_planks('wood', (0.36, 0.2, 0.1), (0.28, 0.15, 0.07), scale=(0.6, 0.6))
box('floor', (18, 12, 0.2), (2, -6, -0.1), wood, bevel=0)
box('ceiling', (18, 12, 0.2), (2, -6, 6.1), mat('ceil', (0.7, 0.68, 0.64), 0.9), bevel=0)
wallp = mat_stripes('wallpaper', (0.24, 0.19, 0.29), (0.2, 0.15, 0.24), scale=14)
wallp2 = mat_stripes('wallpaper2', (0.2, 0.26, 0.24), (0.17, 0.22, 0.2), scale=10)
wains = mat('wainscot', (0.75, 0.73, 0.69), 0.5); trim = mat('trim', (0.85, 0.83, 0.78), 0.45)
box('wallL', (6.1, 0.4, 6), (-3.95, 0, 3), wallp, bevel=0); box('wallR', (10.1, 0.4, 6), (5.95, 0, 3), wallp, bevel=0)
box('wallTop', (1.8, 0.4, 2.6), (0, 0, 4.7), wallp, bevel=0)
box('wallSide', (0.4, 12, 6), (-6.5, -6, 3), wallp, bevel=0)
box('wallBack', (18, 0.4, 6), (2, -10.2, 3), wallp2, bevel=0)
box('wallRight', (0.4, 12, 6), (11, -6, 3), wallp2, bevel=0)
for sx, w, cx in ((-1, 6.0, -3.95), (1, 10.0, 5.95)):
    box('wain', (w, 0.08, 1.3), (cx, -0.22, 0.65), wains, bevel=0.01)
    box('wainCap', (w, 0.14, 0.08), (cx, -0.24, 1.32), trim, bevel=0.01)
for sx in (-1, 1): box('jamb', (0.22, 0.55, 3.62), (sx * 1.01, 0, 1.81), trim, bevel=0.02)
box('dhead', (1.8, 0.56, 0.22), (0, 0, 3.51), trim, bevel=0.02)
doorM = mat('door', (0.25, 0.08, 0.05), 0.4)
box('door', (1.8, 0.22, 3.4), (0, 0, 1.7), doorM, bevel=0.015)
for z in (1.0, 2.5):
    for sx in (-1, 1):
        for y in (-0.13, 0.13): box('dpanel', (0.6, 0.06, 1.0 if z < 2 else 0.9), (sx * 0.4, y, z), mat('doorPanel', (0.2, 0.06, 0.04), 0.4), bevel=0.03)
brass = mat('brass', (0.8, 0.6, 0.25), 0.25, metal=1.0)
cyl('knob', 0.09, 0.14, (0.62, -0.2, 1.6), brass, rot=(rad(90), 0, 0))
box('boltPlate', (0.24, 0.05, 0.3), (0.62, -0.13, 2.0), brass, bevel=0.01)
box('boltTurn', (0.08, 0.1, 0.22), (0.62, -0.19, 2.0), brass, bevel=0.01)
cyl('peephole', 0.045, 0.3, (0, 0, 2.9), mat('black', (0.01, 0.01, 0.01), 0.2, metal=1), rot=(rad(90), 0, 0))
# window beside door (moonlight)
box('winFrame', (1.3, 0.3, 1.7), (-2.4, -0.05, 2.6), trim, bevel=0.02)
moonM = mat('moon', (0.05, 0.08, 0.2), emit=(0.25, 0.4, 1.0), emit_strength=1.5)
plane('winGlow', 1.05, 1.45, (-2.4, -0.1, 2.6), moonM)
box('mull', (0.06, 0.32, 1.45), (-2.4, -0.06, 2.6), trim, bevel=0); box('mullH', (1.05, 0.32, 0.06), (-2.4, -0.06, 2.6), trim, bevel=0)
# hall table + lamp
wd = mat('table', (0.15, 0.08, 0.04), 0.5)
box('tableTop', (1.4, 0.7, 0.08), (2.3, -0.6, 1.45), wd, bevel=0.02)
for dx in (-0.6, 0.6):
    for dy in (-0.28, 0.28): box('tleg', (0.08, 0.08, 1.4), (2.3 + dx, -0.6 + dy, 0.72), wd, bevel=0.01)
cyl('lampBase', 0.12, 0.5, (2.0, -0.6, 1.74), mat('ceramic', (0.85, 0.82, 0.75), 0.25))
shadeM = mat('shade', (1.0, 0.85, 0.6), 0.9, emit=(1.0, 0.7, 0.4), emit_strength=5.0)
cyl('lampShade', 0.32, 0.45, (2.0, -0.6, 2.2), shadeM, verts=24)
for i, (x, z, c) in enumerate([(3.4, 3.4, (0.6, 0.35, 0.2)), (4.6, 3.0, (0.25, 0.4, 0.3)), (-4.2, 3.3, (0.5, 0.45, 0.35))]):
    box('frame', (0.8, 0.06, 1.0), (x, -0.23, z), mat('frameWood', (0.08, 0.05, 0.03), 0.5), bevel=0.01)
    box('pic', (0.62, 0.02, 0.8), (x, -0.27, z), mat('pic%d' % i, c, 0.6), bevel=0)
box('hookRail', (1.2, 0.08, 0.14), (-4.3, -0.24, 4.2), wd, bevel=0.01)
box('jacket', (0.7, 0.25, 1.1), (-4.5, -0.36, 3.6), mat('jacket', (0.15, 0.22, 0.12), 0.9, bump=0.2, bump_scale=100), bevel=0.08)
box('rug', (2.4, 3.2, 0.03), (0, -2.6, 0.015), mat('rug', (0.38, 0.08, 0.09), 1.0, bump=0.3, bump_scale=200), bevel=0.01)
# living room: couch, TV, shelf, plant, floor lamp
couch = mat('couch', (0.12, 0.17, 0.3), 0.85, bump=0.2, bump_scale=150)
box('seat', (3.4, 1.5, 0.9), (5, -3.5, 0.45), couch, bevel=0.1); box('back', (3.4, 0.45, 1.5), (5, -2.75, 1.2), couch, bevel=0.1)
for dx in (-1.8, 1.8): box('armrest', (0.4, 1.5, 1.25), (5 + dx, -3.5, 0.62), couch, bevel=0.1)
for dx in (-0.85, 0.85): box('cushion', (1.6, 1.3, 0.25), (5 + dx, -3.55, 1.0), couch, bevel=0.1)
box('pillow', (0.7, 0.3, 0.6), (3.8, -2.95, 1.45), mat('pillow', (0.55, 0.4, 0.15), 0.9), bevel=0.12, rot=(rad(-10), 0, rad(10)))
box('tvStand', (3.8, 0.9, 0.8), (5, -9.5, 0.4), mat('stand', (0.08, 0.05, 0.03), 0.5), bevel=0.02)
box('tvBody', (3.4, 0.12, 2.0), (5, -9.55, 2.0), mat('tvBlack', (0.01, 0.01, 0.01), 0.3), bevel=0.02)
tvimg = TMP + '/tv.png'
im = Image.new('RGB', (512, 288)); d = ImageDraw.Draw(im)
for y in range(288): d.line([(0, y), (512, y)], fill=(40 + y // 6, 120 + y // 8, 255 - y // 3))
d.rectangle([0, 220, 512, 288], fill=(90, 200, 90)); d.rectangle([220, 160, 280, 220], fill=(255, 210, 60))
d.rectangle([60, 120, 160, 220], fill=(120, 80, 60)); d.rectangle([360, 100, 470, 220], fill=(160, 100, 200)); im.save(tvimg)
tvM = mat_image('tvScreen', tvimg); tvM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 3.0
plane('tvScreen', 3.2, 1.8, (5, -9.48, 2.0), tvM, rot=(rad(90), 0, rad(180)))
shelf = mat('shelf', (0.2, 0.12, 0.07), 0.6)
box('shelf', (2.2, 0.6, 4.2), (9.2, -9.6, 2.1), shelf, bevel=0.02)
for zi in range(4): box('shelfB', (2.0, 0.5, 0.06), (9.2, -9.55, 0.6 + zi * 1.0), shelf, bevel=0)
cols = [(0.6, 0.1, 0.1), (0.1, 0.3, 0.6), (0.8, 0.6, 0.1), (0.2, 0.5, 0.2), (0.5, 0.2, 0.5)]
for zi in range(4):
    for bi in range(6): box('book', (0.22, 0.4, 0.62 + (bi % 3) * 0.08), (8.4 + bi * 0.27, -9.5, 0.95 + zi * 1.0 + (bi % 3) * 0.04), mat('book%d' % ((zi + bi) % 5), cols[(zi + bi) % 5], 0.7), bevel=0.01)
cyl('pot', 0.35, 0.7, (1.0, -9.3, 0.35), mat('pot', (0.6, 0.3, 0.2), 0.7))
for i in range(7): box('leaf', (0.25, 0.7, 0.08), (1.0, -9.3, 1.1 + i * 0.12), mat('leafM', (0.08, 0.25, 0.07), 0.6), bevel=0.03, rot=(rad(35), 0, rad(i * 52)))
# back window with curtains
box('bwin', (2.4, 0.3, 2.0), (-2.5, -10.0, 3.2), trim, bevel=0.02); plane('bwinGlow', 2.1, 1.7, (-2.5, -9.84, 3.2), moonM, rot=(rad(90), 0, rad(180)))
for dx in (-1.5, 1.5): box('curtain', (0.6, 0.15, 3.0), (-2.5 + dx, -9.75, 3.0), mat('curtain', (0.35, 0.08, 0.1), 0.95, bump=0.3, bump_scale=30), bevel=0.06)
# wall clock on the side wall
clockimg = TMP + '/clock.png'
im = Image.new('RGBA', (512, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
d.ellipse([4, 4, 508, 508], fill=(240, 234, 220, 255))
for i in range(12):
    a = i * math.pi / 6; r1, r2 = (200, 240) if i % 3 == 0 else (215, 240)
    d.line([(256 + r1 * math.sin(a), 256 - r1 * math.cos(a)), (256 + r2 * math.sin(a), 256 - r2 * math.cos(a))], fill=(30, 30, 30, 255), width=14 if i % 3 == 0 else 8)
im.save(clockimg)
clock = empty('clock', (-6.27, -3.0, 3.8)); clock.rotation_euler = (rad(90), 0, rad(90))
plane('clockFace', 1.7, 1.7, (0, 0, 0), mat_image('clockM', clockimg, 0.4), rot=(0, 0, 0), parent=clock)
bpy.ops.mesh.primitive_torus_add(major_radius=0.88, minor_radius=0.07, location=(0, 0, 0)); rim = bpy.context.active_object
rim.parent = clock; rim.data.materials.append(mat('clockRim', (0.03, 0.03, 0.03), 0.3, metal=0.6))
hourP = empty('hourP', (0, 0, 0.02), clock); minP = empty('minP', (0, 0, 0.04), clock)
box('hourHand', (0.08, 0.45, 0.03), (0, 0.2, 0), mat('hand', (0.02, 0.02, 0.02), 0.4), bevel=0, parent=hourP)
box('minHand', (0.05, 0.7, 0.03), (0, 0.32, 0), mat('hand', (0.02, 0.02, 0.02), 0.4), bevel=0, parent=minP)
def set_clock(h, m):
    minP.rotation_euler = (0, 0, -m / 60 * 2 * math.pi); hourP.rotation_euler = (0, 0, -((h % 12) + m / 60) / 12 * 2 * math.pi)

# ======================= porch (exterior, +Y) =======================
siding = mat_stripes('siding', (0.2, 0.21, 0.27), (0.14, 0.15, 0.2), scale=18, axis='Z')
box('extL', (6.1, 0.05, 6), (-3.95, 0.23, 3), siding, bevel=0); box('extR', (10.1, 0.05, 6), (5.95, 0.23, 3), siding, bevel=0)
box('extTop', (1.8, 0.05, 2.6), (0, 0.23, 4.7), siding, bevel=0)
box('porchFloor', (8, 5, 0.3), (0, 2.7, -0.05), mat_planks('porchWood', (0.2, 0.15, 0.12), (0.15, 0.11, 0.09), scale=(0.5, 0.5)), bevel=0)
for dx in (-3.5, 3.5): box('post', (0.3, 0.3, 4.6), (dx, 4.8, 2.3), trim, bevel=0.03)
box('mat', (1.8, 1.0, 0.04), (0, 1.0, 0.12), mat('doormat', (0.3, 0.2, 0.1), 1.0, bump=0.5, bump_scale=300), bevel=0.02)
box('bellPlate', (0.3, 0.06, 0.48), (1.45, 0.27, 2.0), mat('plate', (0.05, 0.05, 0.05), 0.4), bevel=0.02)
bellM = mat('bell', (1.0, 0.2, 0.15), 0.3, emit=(1.0, 0.1, 0.05), emit_strength=8.0)
cyl('bell', 0.08, 0.06, (1.45, 0.31, 2.0), bellM, rot=(rad(90), 0, 0))
porchLampM = mat('porchLamp', (1.0, 0.7, 0.4), 0.4, emit=(1.0, 0.6, 0.3), emit_strength=10.0)
box('porchLampBox', (0.35, 0.3, 0.55), (-1.5, 0.42, 3.6), porchLampM, bevel=0.03)
treeM = mat('tree', (0.02, 0.05, 0.03), 0.9); trunkM = mat('trunk', (0.05, 0.03, 0.02), 0.9)
for i in range(7):
    x = -7 + i * 2.4; y = 9 + (i % 2) * 2
    box('trunk', (0.5, 0.5, 4), (x, y, 2), trunkM, bevel=0.02); box('crown', (2.6, 2.6, 3), (x, y, 5), treeM, bevel=0.2)

# ======================= props =======================
phone = empty('phone', (0, 0, 0))
box('phoneBody', (0.55, 0.06, 1.0), (0, 0, 0), mat('phoneB', (0.02, 0.02, 0.025), 0.25, metal=0.5), bevel=0.05, parent=phone)
def phone_png(path, msg):
    im = Image.new('RGBA', (360, 660), (14, 18, 34, 255)); d = ImageDraw.Draw(im)
    f1, f2, f3 = ImageFont.truetype(FONT, 34), ImageFont.truetype(FONT, 22), ImageFont.truetype(FONT, 30)
    d.text((180, 70), 'Mom', font=f1, fill='white', anchor='mm'); d.text((180, 110), '12:01 AM', font=f2, fill=(130, 140, 180), anchor='mm')
    if msg:
        d.rounded_rectangle([24, 160, 330, 330], radius=28, fill=(58, 63, 82))
        for i, line in enumerate(['Still at work.', 'Did you lock', 'the door?']): d.text((48, 185 + i * 44), line, font=f3, fill='white')
    im.save(path)
phone_png(TMP + '/phone0.png', False); phone_png(TMP + '/phone1.png', True)
phoneM = mat_image('phoneScreen', TMP + '/phone0.png'); phoneM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 2.5
plane('phoneScreen', 0.5, 0.92, (0, -0.032, 0), phoneM, parent=phone)

# ======================= characters =======================
def face(name, **kw):
    p = f'{TMP}/{name}.png'; draw_face(p, **kw); return p
kid = character('kid', (0, 0, 0), skin=(0.78, 0.55, 0.36), shirt=(0.75, 0.25, 0.08), pants=(0.12, 0.14, 0.22), hair=(0.08, 0.04, 0.02), face_png=face('kid0'))
momC = dict(skin=(0.55, 0.32, 0.17), shirt=(0.32, 0.12, 0.42), pants=(0.05, 0.06, 0.09), hair=(0.035, 0.02, 0.012), long_hair=True)
mom = character('mom', (0, 0, 0), face_png=face('mom0'), **momC)
box('purse', (0.5, 0.25, 0.55), (0.95, 0.05, 1.15), mat('purse', (0.07, 0.05, 0.05), 0.35), bevel=0.06, parent=mom['root'])
box('finger', (0.12, 0.12, 0.3), (0, 0, -1.25), mom['mats']['skin'], bevel=0.03, parent=mom['arms'][0])
mom2 = character('mom2', (0, 0, 0), face_png=face('mom2_0'), **momC)
pressArm = empty('pressArm', (0, 0, 0))
box('pa', (0.48, 0.5, 1.0), (0, 0, -0.45), mom2['mats']['shirt'], parent=pressArm)
box('ph', (0.46, 0.48, 0.22), (0, 0, -1.02), mom2['mats']['skin'], parent=pressArm)
box('pf', (0.12, 0.12, 0.25), (0, 0, -1.2), mom2['mats']['skin'], bevel=0.03, parent=pressArm)
kidArm = empty('kidArm', (0, 0, 0))
box('ka', (0.48, 0.5, 1.0), (0, 0, -0.45), kid['mats']['shirt'], parent=kidArm)
box('kh', (0.46, 0.48, 0.22), (0, 0, -1.02), kid['mats']['skin'], parent=kidArm)

def pose(ch, loc, facing=0.0, sitting=False, arms=((0, 0, 0), (0, 0, 0)), legs=(0, 0), head=(0, 0, 0)):
    ch['root'].location = loc; ch['root'].rotation_euler = (0, 0, facing)
    for a, r in zip(ch['arms'], arms): a.rotation_euler = tuple(rad(v) for v in r)
    for l, r in zip(ch['legs'], legs): l.rotation_euler = (rad(-90 if sitting else r), 0, 0)
    ch['neck'].rotation_euler = tuple(rad(v) for v in head)
def expr(ch, name, emit=0.0, **kw):
    set_image(ch['face_mat'], face(name, **kw), emit)

# ======================= lights =======================
L = {}
L['lamp'] = point('lampL', (2.0, -0.8, 2.2), 70, (1.0, 0.68, 0.38), 0.3)
L['ceil'] = area('ceilL', (2, -5, 5.8), (2, -5, 0), 60, (1.0, 0.8, 0.6), 4)
L['tv'] = area('tvL', (5, -9.0, 2.0), (5, -3.5, 2.2), 0, (0.35, 0.55, 1.0), 3)
L['moon'] = area('moonL', (-2.4, -0.6, 2.8), (0, -3, 1.5), 40, (0.4, 0.55, 1.0), 1.5)
L['under'] = area('underL', (0, -0.3, 0.08), (0, -2.5, 1.8), 0, (1.0, 0.5, 0.2), 1.6)
L['porch'] = point('porchL', (-1.4, 0.9, 3.4), 0, (1.0, 0.6, 0.3), 0.2)
L['phone'] = area('phoneL', (0, 0, 0), (0, -1, 0), 0, (0.75, 0.85, 1.0), 0.4)
L['key'] = area('keyL', (0, -5, 3), (0, 0, 2.5), 0, (1.0, 0.8, 0.65), 1.5)
L['rim'] = area('rimL', (0, 0, 4), (0, 0, 2.5), 0, (0.45, 0.6, 1.0), 1.2)
L['bell'] = point('bellL', (1.45, 0.5, 2.0), 0, (1.0, 0.1, 0.05), 0.05)
WARM, RED = (1.0, 0.6, 0.3), (1.0, 0.07, 0.04)
def lights(lamp=0, ceil=0, tv=0, moon=0.5, under=0, porch=0, phone=0, bell=1.0, evil=False, key=None, rim=None):
    L['lamp'].data.energy = 70 * lamp; shadeM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 5 * lamp + 0.05
    L['ceil'].data.energy = 60 * ceil; L['tv'].data.energy = 110 * tv
    tvM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 3 * tv + 0.02
    L['moon'].data.energy = 40 * moon; moonM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 1.5 * max(moon, 0.3)
    c = RED if evil else WARM
    L['under'].data.energy = 30 * under; L['under'].data.color = c
    L['porch'].data.energy = 120 * porch; L['porch'].data.color = c
    pl = porchLampM.node_tree.nodes['Principled BSDF']; pl.inputs['Emission Color'].default_value = (*c, 1); pl.inputs['Base Color'].default_value = (*c, 1)
    L['phone'].data.energy = 8 * phone
    bellM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 8 * bell
    L['bell'].data.energy = 3 * bell
    for k, v in (('key', key), ('rim', rim)):
        if v: L[k].location = v[0]; look_at(L[k], v[1]); L[k].data.energy = v[2]
        else: L[k].data.energy = 0
def vis(**o):
    for name, ob in (('kid', kid['root']), ('mom', mom['root']), ('mom2', mom2['root']), ('pressArm', pressArm), ('kidArm', kidArm), ('phone', phone)):
        show(ob, bool(o.get(name)))

CAM = camera((0, -5, 3), (0, 0, 2), lens=30)
def cam(loc, target, lens=30, focus=None, fstop=2.4, fisheye=False):
    CAM.location = loc; look_at(CAM, target); c = CAM.data
    if fisheye:
        c.type = 'PANO'; c.panorama_type = 'FISHEYE_EQUIDISTANT'; c.fisheye_fov = rad(150); c.dof.use_dof = False
    else:
        c.type = 'PERSP'; c.lens = lens
        c.dof.use_dof = focus is not None
        if focus: c.dof.focus_distance = focus; c.dof.aperture_fstop = fstop

# ======================= Part 2: phone screens =======================
def chat_png(path, bubbles, time_txt='12:03 AM', typing=False):
    """bubbles: list of (who, [lines]) with who 'mom' (left, gray) or 'me' (right, blue)."""
    im = Image.new('RGBA', (360, 660), (14, 18, 34, 255)); d = ImageDraw.Draw(im)
    f1, f2, f3 = ImageFont.truetype(FONT, 34), ImageFont.truetype(FONT, 22), ImageFont.truetype(FONT, 24)
    d.text((180, 70), 'Mom', font=f1, fill='white', anchor='mm'); d.text((180, 110), time_txt, font=f2, fill=(130, 140, 180), anchor='mm')
    y = 150
    for who, ls in bubbles:
        h = 28 + 34 * len(ls); wmax = max(d.textlength(s, font=f3) for s in ls) + 40
        x0 = 34 if who == 'mom' else 326 - wmax
        d.rounded_rectangle([x0, y, x0 + wmax, y + h], radius=24, fill=(58, 63, 82) if who == 'mom' else (40, 110, 240))
        for i, s in enumerate(ls): d.text((x0 + 20, y + 14 + i * 34), s, font=f3, fill='white')
        y += h + 16
    if typing:
        d.rounded_rectangle([20, y, 120, y + 56], radius=24, fill=(58, 63, 82))
        for i in range(3): d.ellipse([42 + i * 22, y + 20, 58 + i * 22, y + 36], fill=(170, 175, 195))
    im.save(path)
MY = ('me', ["Someone's at the", "door. They sound", "like you"])
MOM1 = ('mom', ["DON'T open it.", "Go to your room.", "Lock your door."])
MOM2 = ('mom', ["Pulling into the", "driveway now 🚗".replace(' 🚗', '')])
chat_png(TMP + '/chat0.png', [('mom', ['Still at work.', 'Did you lock', 'the door?'])], '12:01 AM')
chat_png(TMP + '/chat1.png', [MY], typing=True)
chat_png(TMP + '/chat2.png', [MY, MOM1])
chat_png(TMP + '/chat3.png', [MY, MOM1, MOM2], '12:09 AM')

# ======================= Part 2: upstairs set (far from the house, x=40) =======================
X0 = 40.0
wallp3 = mat_stripes('wallpaper3', (0.16, 0.2, 0.32), (0.13, 0.16, 0.27), scale=12)
box('bFloor', (12, 10, 0.2), (X0, -5, -0.1), mat('carpetB', (0.15, 0.13, 0.2), 1.0, bump=0.3, bump_scale=300), bevel=0)
box('bCeil', (12, 10, 0.2), (X0, -5, 5.0), mat('ceil', (0.7, 0.68, 0.64), 0.9), bevel=0)
box('bWallL', (5.1, 0.4, 5), (X0 - 3.45, 0, 2.5), wallp3, bevel=0); box('bWallR', (5.1, 0.4, 5), (X0 + 3.45, 0, 2.5), wallp3, bevel=0)
box('bWallTop', (1.8, 0.4, 1.4), (X0, 0, 4.3), wallp3, bevel=0)
box('bWallSide', (0.4, 10, 5), (X0 - 6, -5, 2.5), wallp3, bevel=0); box('bWallSide2', (0.4, 10, 5), (X0 + 6, -5, 2.5), wallp3, bevel=0)
box('bWallBack', (12, 0.4, 5), (X0, -10, 2.5), wallp3, bevel=0)
for sx in (-1, 1): box('bJamb', (0.22, 0.55, 3.62), (X0 + sx * 1.01, 0, 1.81), trim, bevel=0.02)
box('bHead', (1.8, 0.56, 0.22), (X0, 0, 3.51), trim, bevel=0.02)
bdoorM = mat('bdoor', (0.75, 0.73, 0.69), 0.5)
box('bDoor', (1.8, 0.16, 3.25), (X0, 0, 1.775), bdoorM, bevel=0.015)   # 0.15 gap at the floor for light
for z in (1.1, 2.6):
    box('bdpanel', (1.3, 0.04, 1.1 if z < 2 else 0.9), (X0, -0.09, z), mat('bdoorPanel', (0.68, 0.66, 0.62), 0.5), bevel=0.03)
leverP = empty('leverP', (X0 + 0.62, -0.17, 1.6)); leverP.rotation_euler = (rad(90), 0, 0)
cyl('bKnobBase', 0.1, 0.05, (0, 0, 0), brass, parent=leverP)
lever = empty('lever', (0, 0, -0.06), leverP)
box('leverBar', (0.38, 0.08, 0.06), (-0.17, 0, 0), brass, bevel=0.02, parent=lever)
# bed, desk, posters, window
box('bedFrame', (2.2, 3.6, 0.6), (X0 - 3.6, -6.5, 0.3), mat('bedwood', (0.15, 0.08, 0.04), 0.5), bevel=0.03)
box('mattress', (2.1, 3.5, 0.4), (X0 - 3.6, -6.5, 0.8), mat('sheet', (0.18, 0.28, 0.55), 0.95, bump=0.2, bump_scale=120), bevel=0.12)
box('bPillow', (1.5, 0.6, 0.3), (X0 - 3.6, -8.0, 1.15), mat('bpillow', (0.8, 0.8, 0.85), 0.95), bevel=0.12)
box('headboard', (2.2, 0.2, 1.8), (X0 - 3.6, -8.35, 0.9), mat('bedwood', (0.15, 0.08, 0.04), 0.5), bevel=0.03)
for i, (x, c) in enumerate(((-2.3, (0.7, 0.2, 0.2)), (2.4, (0.2, 0.5, 0.7)))):
    box('poster', (1.0, 0.04, 1.4), (X0 + x, -0.24, 3.0), mat('poster%d' % i, c, 0.7), bevel=0.0)
box('bWin', (1.6, 0.3, 1.6), (X0 - 5.8, -5.0, 2.7), trim, bevel=0.02, rot=(0, 0, rad(90)))
plane('bWinGlow', 1.35, 1.35, (X0 - 5.75, -5.0, 2.7), moonM, rot=(rad(90), 0, rad(-90)))
# hallway beyond the bedroom door (+y), lit red when "she" is inside
box('hFloor', (6, 4, 0.2), (X0, 2.2, -0.1), wood, bevel=0)
box('hWall', (6, 0.3, 5), (X0, 4.0, 2.5), wallp, bevel=0)
B = {}
B['moon'] = area('bMoon', (X0 - 5.3, -5.0, 2.8), (X0, -3, 1.5), 0, (0.4, 0.55, 1.0), 1.4)
B['hall'] = point('bHall', (X0 + 0.3, 1.6, 0.4), 0, RED, 0.3)
B['key'] = area('bKey', (X0, -6, 3), (X0, 0, 2), 0, (0.45, 0.6, 1.0), 1.5)
feet = empty('feet', (X0, 0.55, 0))
for sx in (-0.27, 0.27): box('foot', (0.5, 0.56, 0.5), (sx, 0, 0.25), mat('shadowfoot', (0.01, 0.0, 0.0), 0.9), parent=feet)

# staircase set at x=60: steps rise toward -Y, top landing at y=-9
X1 = 60.0
stepM = mat_planks('stairWood', (0.3, 0.17, 0.09), (0.24, 0.13, 0.06), scale=(0.6, 0.6)); runner = mat('runner', (0.4, 0.07, 0.08), 1.0, bump=0.3, bump_scale=200)
for i in range(12):
    box('step', (2.6, 0.8, 0.45 * (i + 1)), (X1, -0.4 - i * 0.8, 0.225 * (i + 1)), stepM, bevel=0.02)
    box('runnerS', (1.5, 0.82, 0.03), (X1, -0.4 - i * 0.8, 0.45 * (i + 1) + 0.015), runner, bevel=0)
box('landing', (6, 4, 0.3), (X1, -11.6, 5.25), stepM, bevel=0)
box('sWallL', (0.3, 16, 12), (X1 - 1.45, -6, 4), wallp3, bevel=0)
for i in range(12):
    box('baluster', (0.08, 0.08, 1.5), (X1 + 1.2, -0.4 - i * 0.8, 0.45 * (i + 1) + 0.75), trim, bevel=0)
ang = math.atan2(0.45, 0.8)
box('rail', (0.16, 10.9, 0.14), (X1 + 1.2, -4.8, 4.0), mat('railw', (0.2, 0.1, 0.05), 0.4), bevel=0.03, rot=(-ang, 0, 0))
box('sFloor', (8, 6, 0.2), (X1, 3, -0.1), wood, bevel=0)
box('sWallTop', (6, 0.3, 6), (X1, -13.5, 8), wallp3, bevel=0)
SL = {}
SL['moon'] = area('sMoon', (X1 + 3, -5, 7), (X1, -5, 2), 0, (0.4, 0.55, 1.0), 3)
SL['red'] = point('sRed', (X1 + 0.3, 2.5, 1.5), 0, RED, 0.3)
SL['key'] = area('sKey', (X1, -12, 7.5), (X1, -6, 4), 0, (0.45, 0.6, 1.0), 2)

def setl(b=None, s=None):
    for k in B: B[k].data.energy = 0
    for k in SL: SL[k].data.energy = 0
    for k, v in (b or {}).items(): B[k].data.energy = v
    for k, v in (s or {}).items(): SL[k].data.energy = v
    show(feet, False)
def house_off():
    lights(moon=0, bell=0)

# ======================= shots =======================
def p00():  # Mom's text from Part 1, on the phone in the kid's hands
    vis(kid=1, phone=1); setl(); lights(moon=0.3, under=1.0, phone=1.0)
    set_image(phoneM, TMP + '/chat0.png', 2.5)
    pose(kid, (0.4, -1.9, 0), rad(180), arms=((-80, 0, -18), (-80, 0, 18)))
    phone.location = (0.4, -0.6, 2.1); phone.rotation_euler = (rad(20), 0, 0)
    L['phone'].location = (0.4, -1.0, 2.3); look_at(L['phone'], (0.4, -1.9, 2.6))
    cam((0.4, -1.45, 2.75), (0.4, -0.6, 2.1), lens=24, focus=1.05, fstop=4)
def p01(on):  # the doorbell glowing on the porch
    def f():
        vis(); setl(); lights(porch=1.0, moon=0.05, evil=True, bell=1.8 if on else 0.2)
        cam((2.6, 3.4, 2.4), (1.2, 0.3, 2.2), lens=35, focus=3.4)
    return f
def p02():  # backing away from the door, face visible
    vis(kid=1); setl(); lights(moon=0.4, under=1.0, evil=True)
    pose(kid, (0.4, -2.8, 0), rad(180) + rad(10), arms=((-30, 0, -25), (-30, 0, 25)), legs=(20, -15), head=(-5, 0, 0))
    expr(kid, 'kid_p02', open=1.35, pupil=0.55, brow=1, mouth=0.5)
    cam((1.2, -0.5, 1.7), (0.4, -2.8, 2.5), lens=24, focus=2.6)
def p03():  # the front door from inside, red light underneath
    vis(); setl(); lights(moon=0.4, under=1.4, evil=True, porch=0.6)
    cam((0.7, -4.6, 1.4), (0, 0, 1.9), lens=30, focus=4.6)
def p04():  # peephole: "Mom" smiling too wide
    vis(mom2=1); setl(); lights(porch=0.8, moon=0.2, evil=True, key=((0, 1.0, 3.2), (0, 1.8, 2.6), 15))
    pose(mom2, (0, 1.45, 0), 0, head=(0, 6, 0)); expr(mom2, 'mom2_p04', smile=1.4, open=1.15, pupil=0.7)
    cam((0, 0.2, 2.9), (0, 3, 2.55), fisheye=True)
def p05():  # kid's scared face close
    vis(kid=1); setl(); lights(moon=0.4, under=1.2, evil=True, key=((1.0, -0.8, 2.8), (0.4, -2.8, 2.6), 10))
    pose(kid, (0.4, -2.8, 0), rad(180) + rad(10), arms=((-30, 0, -25), (-30, 0, 25)))
    expr(kid, 'kid_p05', open=1.2, pupil=0.7, brow=1, mouth=0.15, lookX=-0.3)
    cam((0.7, -0.3, 2.7), (0.4, -2.8, 2.45), lens=34, focus=2.5, fstop=2.0)
def phone_shot(png):
    def f():
        vis(kid=1, phone=1); setl(); lights(moon=0.3, under=1.0, phone=1.0, evil=True)
        set_image(phoneM, TMP + '/' + png, 2.5)
        pose(kid, (0.4, -1.9, 0), rad(180), arms=((-80, 0, -18), (-80, 0, 18)))
        phone.location = (0.4, -0.6, 2.1); phone.rotation_euler = (rad(20), 0, 0)
        L['phone'].location = (0.4, -1.0, 2.3); look_at(L['phone'], (0.4, -1.9, 2.6))
        cam((0.4, -1.45, 2.75), (0.4, -0.6, 2.1), lens=24, focus=1.05, fstop=4)
    return f
def p09():  # running up the stairs toward the camera
    vis(kid=1); house_off(); setl(s=dict(moon=120, red=150, key=60))
    pose(kid, (X1, -4.4, 0.45 * 6), 0, arms=((-50, 0, 0), (45, 0, 0)), legs=(-55, 30), head=(-8, 0, 0))
    expr(kid, 'kid_p09', open=1.3, pupil=0.6, brow=1, mouth=0.6)
    cam((X1 + 0.6, -10.5, 6.6), (X1, -4.4, 3.8), lens=30, focus=6.6)
def p10():  # back against the bedroom door
    vis(kid=1); house_off(); setl(b=dict(moon=45, key=25))
    pose(kid, (X0, -0.55, 0), 0, arms=((10, 0, -25), (10, 0, 25)), head=(-5, 0, 0))
    expr(kid, 'kid_p10', open=1.3, pupil=0.6, brow=1, mouth=0.4)
    cam((X0 + 0.7, -4.6, 2.2), (X0, -0.55, 2.0), lens=30, focus=4.1)
def p12():  # silence: face close, sweating it out
    vis(kid=1); house_off(); setl(b=dict(moon=45, key=30))
    pose(kid, (X0, -0.55, 0), 0, arms=((10, 0, -25), (10, 0, 25)), head=(0, 0, 12))
    expr(kid, 'kid_p12', open=1.1, pupil=0.5, brow=1, mouth=0.0, lookX=0.8)
    cam((X0 + 0.4, -3.9, 2.75), (X0, -0.55, 2.45), lens=40, focus=3.35, fstop=2.0)
def p13():  # the front door swings open, red light pours in, a figure outside
    vis(mom2=1); setl(); lights(porch=1.2, moon=0.2, evil=True, under=0.5)
    door_objs = [o for o in bpy.data.objects if o.name.startswith(('door', 'dpanel', 'knob', 'bolt', 'peephole'))]
    for o in door_objs: o.hide_render = True
    pose(mom2, (0, 1.6, 0), rad(0)); expr(mom2, 'mom2_p13', emit=7.0, creepy=1, open=1.2)
    cam((1.4, -5.2, 1.3), (0, 0, 2.0), lens=28, focus=6.6)
def p13_restore():
    for o in bpy.data.objects:
        if o.name.startswith(('door', 'dpanel', 'knob', 'bolt', 'peephole')): o.hide_render = False
def p14():  # the lock, never turned
    vis(); setl(); lights(moon=0.6, under=1.2, evil=True, key=((1.6, -1.6, 2.6), (0.62, -0.2, 2.0), 12))
    cam((-0.2, -1.6, 2.2), (0.62, -0.2, 2.0), lens=40, focus=1.6, fstop=2.0)
def p15():  # a figure at the bottom of the stairs
    vis(mom2=1); house_off(); setl(s=dict(moon=80, red=600, key=30))
    pose(mom2, (X1, 1.6, 0), 0); expr(mom2, 'mom2_p15', emit=7.0, creepy=1, open=1.2)
    cam((X1 + 0.6, -10.5, 6.6), (X1, 0.5, 1.6), lens=42, focus=12)
def p16():  # shadow of feet under the door
    vis(); house_off(); setl(b=dict(moon=15, hall=900)); show(feet, True)
    cam((X0 + 0.25, -2.3, 1.1), (X0, -0.1, 0.05), lens=40, focus=2.4, fstop=2.4)
def p17():  # knock knock: the bedroom door
    vis(); house_off(); setl(b=dict(moon=40, hall=300, key=10)); show(feet, True)
    cam((X0 + 0.6, -5.0, 2.0), (X0, 0, 1.8), lens=28, focus=5.0)
def p18():  # kid on the bed, terrified, door in the back
    vis(kid=1); house_off(); setl(b=dict(moon=50, hall=60, key=20)); show(feet, True)
    pose(kid, (X0 - 3.3, -5.6, 0.6), rad(200), sitting=True, arms=((-40, 0, -10), (-40, 0, 10)))
    expr(kid, 'kid_p18', open=1.35, pupil=0.5, brow=1, mouth=0.55)
    cam((X0 - 2.4, -2.6, 3.0), (X0 - 3.3, -5.6, 2.4), lens=34, focus=3.2)
def p19(png):  # phone in the bedroom
    def f():
        vis(kid=1, phone=1); house_off(); setl(b=dict(moon=30, hall=40))
        set_image(phoneM, TMP + '/' + png, 2.5)
        pose(kid, (X0 - 3.3, -5.6, 0.6), rad(200), sitting=True, arms=((-80, 0, -18), (-80, 0, 18)))
        # phone in front of the kid, toward -y relative to facing
        fx, fy = math.sin(rad(200)) * -1.3, math.cos(rad(200)) * -1.3
        phone.location = (X0 - 3.3 + fx, -5.6 + fy, 2.4); phone.rotation_euler = (rad(20), 0, rad(200) - rad(180))
        L['phone'].location = (X0 - 3.3 + fx * 0.7, -5.6 + fy * 0.7, 2.6); look_at(L['phone'], (X0 - 3.3, -5.6, 3.0)); L['phone'].data.energy = 8
        cx, cy = X0 - 3.3 + fx * 0.45, -5.6 + fy * 0.45
        cam((cx, cy, 2.95), phone.location, lens=24, focus=0.95, fstop=4)
    return f
def p21():  # who's in the house? face close
    vis(kid=1); house_off(); setl(b=dict(moon=50, hall=40, key=25))
    pose(kid, (X0 - 3.3, -5.6, 0.6), rad(200), sitting=True, arms=((-40, 0, -10), (-40, 0, 10)))
    expr(kid, 'kid_p21', open=1.4, pupil=0.45, brow=1, mouth=0.7)
    fx, fy = math.sin(rad(200)) * 3.3, -math.cos(rad(200)) * 3.3
    cam((X0 - 3.3 + fx, -5.6 + fy, 3.3), (X0 - 3.3, -5.6, 3.1), lens=40, focus=3.3, fstop=2.0)
def p22(deg):  # the lever handle turning
    def f():
        vis(); house_off(); setl(b=dict(moon=30, hall=200, key=40)); show(feet, True)
        lever.rotation_euler = (0, 0, rad(deg))
        cam((X0 - 0.2, -2.0, 1.9), (X0 + 0.45, -0.15, 1.5), lens=45, focus=1.95, fstop=2.4)
    return f
def p23():  # her face, red, in the dark
    vis(mom2=1); setl(); lights(porch=1.2, moon=0.0, evil=True, bell=0)
    door_objs = [o for o in bpy.data.objects if o.name.startswith(('door', 'dpanel', 'knob', 'bolt', 'peephole'))]
    for o in door_objs: o.hide_render = True
    L['key'].location=(1.2,-0.5,3.4); look_at(L['key'],(0,1.2,2.6)); L['key'].data.energy=25; L['key'].data.color=RED
    pose(mom2, (0, 1.2, 0), 0, head=(0, 10, 0)); expr(mom2, 'mom2_p23', emit=7.0, creepy=1, open=1.3)
    cam((0, -1.0, 2.7), (0, 1.2, 2.55), lens=32, focus=2.2, fstop=2.0)

# ======================= Part 3 additions =======================
chat_png(TMP + '/chat4.png', [('mom', ['Honey, open', 'the door.'])], '12:01 AM')
# clear trees in front of the driveway
for o in list(bpy.data.objects):
    if o.name.startswith(('trunk', 'crown')): bpy.data.objects.remove(o)
# wider bed so Mom fits (grandma's guest room reuses the bedroom set)
for n, dx in (('bedFrame', 4.3), ('mattress', 4.2), ('bPillow', 3.4), ('headboard', 4.3)):
    o = bpy.data.objects[n]; o.scale.x = dx / {'bedFrame': 2.2, 'mattress': 2.1, 'bPillow': 1.5, 'headboard': 2.2}[n]; o.location.x = X0 - 3.6 + 0.2 + 0.0
    o.location.x = X0 - 3.5
# car in the driveway, nose toward the house
car = empty('car', (4.6, 8.4, 0))
carM = mat('carPaint', (0.08, 0.12, 0.2), 0.3, metal=0.4)
box('carBody', (2.2, 4.4, 0.9), (0, 0, 0.75), carM, bevel=0.12, parent=car)
box('carCab', (2.0, 2.2, 0.8), (0, 0.4, 1.55), mat('carGlass', (0.02, 0.03, 0.05), 0.1, metal=0.3), bevel=0.12, parent=car)
for sx in (-1.05, 1.05):
    for sy in (-1.4, 1.4): cyl('wheel', 0.42, 0.35, (sx, sy, 0.42), mat('tire', (0.02, 0.02, 0.02), 0.8), rot=(0, rad(90), 0), parent=car)
headM = mat('headlight', (1, 1, 0.9), 0.2, emit=(1, 0.95, 0.8), emit_strength=0)
for sx in (-0.7, 0.7): box('headlight', (0.45, 0.06, 0.2), (sx, -2.21, 0.9), headM, bevel=0.03, parent=car)
HL = []
for sx in (-0.7, 0.7):
    l = bpy.data.lights.new('beam', 'SPOT'); l.energy = 0; l.color = (1, 0.93, 0.8); l.spot_size = rad(50); l.shadow_soft_size = 0.1
    ob = bpy.data.objects.new('beam', l); bpy.context.collection.objects.link(ob); ob.location = (4.6 + sx, 6.1, 0.9); look_at(ob, (4.6 + sx, 0, 0.6)); HL.append(ob)
B['headlights'] = area('bHeadlights', (X0 - 5.5, -5.0, 2.7), (X0 + 2, -2.5, 0.5), 0, (1, 0.93, 0.8), 1.3)
EXT = area('extMoon', (0, 12, 14), (2, 5, 0), 0, (0.4, 0.55, 1.0), 12)
blanket = box('blanket', (4.2, 4.5, 0.8), (X0 - 3.5, -4.75, 1.35), mat('blanketM', (0.3, 0.15, 0.4), 0.95, bump=0.2, bump_scale=80), bevel=0.15); show(blanket, False)
def car_on(on):
    show(car, True); headM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 12 if on else 0
    for h in HL: h.data.energy = 900 if on else 0
def doorhide(hide):
    for o in bpy.data.objects:
        if o.name.startswith(('door', 'dpanel', 'knob', 'bolt', 'peephole')): o.hide_render = hide

def f04():  # headlights flash through the bedroom window
    vis(); house_off(); car_on(False); setl(b=dict(moon=20, headlights=400, key=10))
    moonM.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, 0.95, 0.85, 1)
    moonM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 40
    cam((X0 + 1.5, -1.5, 2.6), (X0 - 5.8, -5.0, 2.2), lens=26, focus=7.5)
def moon_reset():
    moonM.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (0.25, 0.4, 1.0, 1)
def f05():  # the real Mom gets out of the car
    vis(mom=1); setl(); car_on(True); lights(porch=0.8, moon=0.6, bell=0.2); EXT.data.energy = 2500
    pose(mom, (2.8, 7.4, 0), rad(200), arms=((0, 0, 0), (-20, 0, 0)), head=(0, 0, 0)); expr(mom, 'mom_f05', open=1.0, brow=0.3, lookX=0.2)
    cam((-0.8, 14.5, 2.4), (3.4, 7.6, 1.6), lens=30, focus=7.9)
def f06():  # no shadow under the door, red light gone
    vis(); house_off(); car_on(False); setl(b=dict(moon=60, hall=0, key=15))
    cam((X0 + 0.25, -2.3, 1.1), (X0, -0.1, 0.05), lens=40, focus=2.4, fstop=2.4)
def f07():  # empty stairs, red light fading down at the bottom
    vis(); house_off(); car_on(False); setl(s=dict(moon=80, red=250, key=30))
    cam((X1 + 0.6, -10.5, 6.6), (X1, 0.5, 1.6), lens=34, focus=12)
def f08():  # screaming at the window, lit by headlights
    vis(kid=1); house_off(); car_on(False); setl(b=dict(moon=10, headlights=170, key=15))
    pose(kid, (X0 - 3.6, -3.3, 0), rad(-75), arms=((-120, 0, -10), (-120, 0, 10)), head=(-8, 0, 0))
    expr(kid, 'kid_f08', open=1.4, pupil=0.5, brow=1, mouth=1.0)
    cam((X0 - 5.55, -3.9, 2.7), (X0 - 3.6, -3.3, 2.4), lens=22, focus=2.0)
def f09(evil):  # Mom on the porch looking up at the window
    def f():
        vis(mom=1); setl(); car_on(True); lights(porch=1.0, moon=0.4, bell=0.3, evil=evil)
        pose(mom, (0.6, 3.4, 0), rad(10), head=(-28, 0, 0)); expr(mom, 'mom_f09' + ('e' if evil else ''), open=1.25, pupil=0.7, brow=1, mouth=0.5 if evil else 0.2, lookY=-0.6)
        cam((0.4, 0.5, 5.6), (0.6, 3.4, 2.4), lens=32, focus=4.2)
    return f
def f11(wide):  # front door wide open from the porch, nobody inside
    def f():
        vis(); setl(); car_on(not wide); lights(porch=0.7, moon=0.3, bell=0.2, under=0)
        doorhide(True)
        if wide: EXT.data.energy = 2500; cam((-1.0, 14.0, 2.4), (0, 0.5, 2.4), lens=30, focus=13.5)
        else: cam((0.7, 4.6, 1.7), (0, 0, 1.8), lens=30, focus=4.6)
    return f
def f12():  # safe: Mom hugging the kid under the warm lamp
    vis(kid=1, mom=1); setl(); car_on(False); lights(lamp=1, ceil=0.6, moon=0.4)
    pose(mom, (-0.1, -3.0, 0), rad(-10), arms=((0, 0, 0), (0, -38, 0))); expr(mom, 'mom_f12', open=1.0, brow=0.6, smile=0.15, lookX=0.4)
    pose(kid, (1.1, -3.3, 0), rad(10)); expr(kid, 'kid_f12', open=1.0, brow=0.7, mouth=0.15, lookX=-0.4)
    cam((0.5, -9.6, 2.7), (0.5, -3.1, 2.0), lens=30, focus=6.5)
def f16():  # Mom asleep next to him; he's wide awake
    vis(kid=1, mom=1); house_off(); car_on(False); setl(b=dict(moon=60, key=25)); show(blanket, True)
    for ch, x in ((mom, X0 - 4.3), (kid, X0 - 2.7)):
        ch['root'].location = (x, -5.05, 1.28); ch['root'].rotation_euler = (rad(-90), 0, rad(180))
        for a in ch['arms']: a.rotation_euler = (0, 0, 0)
        for l in ch['legs']: l.rotation_euler = (0, 0, 0)
        ch['neck'].rotation_euler = (0, 0, 0)
    expr(mom, 'mom_f16', open=0.06, brow=0); expr(kid, 'kid_f16', open=1.4, pupil=0.45, brow=1, mouth=0.4, lookX=-0.8)
    B['key'].location = (X0 - 3.5, -6.2, 4.6); look_at(B['key'], (X0 - 3.5, -7.6, 1.4)); B['key'].data.energy = 70
    cam((X0 - 3.5, -5.9, 4.6), (X0 - 3.5, -7.6, 1.4), lens=21, focus=3.6)

SHOTS = [('f04', f04), ('f05', f05), ('f06', f06), ('f07', f07), ('f08', f08), ('f09', f09(False)), ('f10', f09(True)),
         ('f11', f11(False)), ('f13', f11(True)), ('f12', f12), ('f15', phone_shot('chat4.png')), ('f16', f16)]
T0 = time.time()
for name, fn in SHOTS:
    if ONLY and name not in ONLY: continue
    t = time.time(); EXT.data.energy = 0; show(blanket, False); doorhide(False); moon_reset(); show(car, False); car_on(False); show(car, False)
    show(car, True)  # the car stays parked; car_on() turns the lights on per shot
    fn(); S.render.filepath = f'{OUT}/{name}.png'; bpy.ops.render.render(write_still=True)
    print('STILL', name, round(time.time() - t, 1), 's', flush=True)
print('ALL_DONE', round(time.time() - T0, 1), 's')
