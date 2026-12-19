# "Don't Answer the Doorbell" in Blender: builds the house once, renders one still per shot state.
# usage: python3 blender/textfromme.py [preview] [only=s03a,s04b]
import sys, os, math, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from kit import *
from face import draw_face
from PIL import Image, ImageDraw, ImageFont

PREVIEW = 'preview' in sys.argv
ONLY = next((a[5:].split(',') for a in sys.argv if a.startswith('only=')), None)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'stories/text-from-me/stills' + ('_preview' if PREVIEW else ''))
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
def phone_png(path, lines, when='12:01 AM', who='Mom'):
    im = Image.new('RGBA', (360, 660), (14, 18, 34, 255)); d = ImageDraw.Draw(im)
    f1, f2, f3 = ImageFont.truetype(FONT, 34), ImageFont.truetype(FONT, 22), ImageFont.truetype(FONT, 30)
    d.text((180, 70), who, font=f1, fill='white', anchor='mm'); d.text((180, 110), when, font=f2, fill=(130, 140, 180), anchor='mm')
    if lines:
        d.rounded_rectangle([24, 160, 330, 160 + 40 + 44 * len(lines)], radius=28, fill=(58, 63, 82))
        for i, line in enumerate(lines): d.text((48, 185 + i * 44), line, font=f3, fill='white')
    im.save(path)
PHONES = {'p0': ([], '12:01 AM', 'Mom'),
          'm1': (['Turn off the TV.', 'Right now.'], '12:00 AM', 'Me'),
          'm2': (['Please.', 'It can see', 'the light.'], '12:02 AM', 'Me'),
          'm3': (["Don't move.", "It's in the", 'kitchen.'], '12:06 AM', 'Me'),
          'm4': (["It's behind the", 'couch now.', "Don't answer it."], '12:09 AM', 'Me'),
          'm5': (['You did good.', "It's gone."], '6:00 AM', 'Me')}
for k, v in PHONES.items(): phone_png(f'{TMP}/{k}.png', *v)
phone_png(TMP + '/phone0.png', [])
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

# ======================= shots =======================
def s00():  # Mom leaves for her night shift (wide)
    vis(kid=1, mom=1); lights(lamp=1, ceil=1, moon=0.5); set_clock(9, 30)
    pose(mom, (-0.1, -1.3, 0), 0.15, arms=((0, 150, 0), (5, 0, 0)), head=(0, 0, -5)); expr(mom, 'mom_a', smile=0.6, lookX=-0.2)
    pose(kid, (2.4, -4.6, 0), rad(160), arms=((0, -20, 0), (0, 20, 0))); expr(kid, 'kid_a', smile=0.3)
    cam((-1.8, -9.6, 3.4), (0.4, -2.2, 2.0), lens=26, focus=8.2)
def s01():  # warning close-up
    vis(mom=1); lights(lamp=1, ceil=0.5, moon=0.6, key=((1.8, -4.2, 3.6), (-0.1, -1.3, 2.6), 70), rim=((-2.4, -0.5, 3.2), (-0.1, -1.3, 2.7), 160))
    pose(mom, (-0.1, -1.3, 0), 0.1, arms=((-160, 0, -8), (4, 0, 3)), head=(-4, 0, -3)); expr(mom, 'mom_b', brow=-0.45, open=0.95, lookY=0.15)
    cam((0.5, -6.6, 2.95), (-0.1, -1.3, 2.45), lens=34, focus=5.3, fstop=2.0)
def s02():  # on the couch, TV glow
    vis(kid=1); lights(lamp=0.3, tv=1, moon=0.3, ceil=0.1)
    pose(kid, (5, -3.6, 0.2), 0, sitting=True, arms=((-70, 0, -5), (-70, 0, 5))); expr(kid, 'kid_b', smile=0.45, lookY=0.3)
    box_ctrl = None
    cam((5.9, -9.0, 3.3), (5, -3.6, 2.1), lens=26, focus=5.5)
def s03(m):
    def f():
        vis(); lights(lamp=0.2, tv=0.6, moon=0.4, key=((-3.5, -3, 4.4), (-6.27, -3, 3.8), 30)); set_clock(11, m)
        cam((-1.4, -3.0, 3.8), (-6.27, -3.0, 3.8), lens=36)
    return f
def s04(pressed):
    def f():
        vis(pressArm=1); lights(porch=0.6, moon=0.2, bell=1.6 if pressed else 1.0, key=((2.6, 2.5, 3.0), (1.45, 0.3, 2.0), 25))
        pressArm.location = (1.45 + (1.33 if pressed else 1.9), 0.45, 2.0); pressArm.rotation_euler = (0, rad(90), 0)
        cam((1.9, 4.2, 2.3), (1.75, 0.3, 2.05), lens=55, focus=3.9, fstop=2.8)
    return f
def s05():  # froze
    vis(kid=1); lights(tv=1, moon=0.2, under=0.4)
    pose(kid, (5, -3.6, 0.2), 0, sitting=True, arms=((-70, 0, -5), (-70, 0, 5))); expr(kid, 'kid_c', open=1.35, pupil=0.55, brow=1, mouth=0.5, lookX=0.6)
    cam((5.05, -7.0, 2.8), (5, -3.6, 2.6), lens=40, focus=3.0, fstop=2.0)
def s06():  # creeping toward the door, face visible
    vis(kid=1); lights(moon=0.5, under=1.0)
    pose(kid, (0.5, -3.4, 0), rad(180) + rad(15), arms=((25, 0, 0), (-25, 0, 0)), legs=(-25, 25)); expr(kid, 'kid_d', open=1.2, brow=1, lookX=-0.3)
    cam((1.6, -0.6, 1.5), (0.5, -3.4, 2.6), lens=22, focus=3.0)
def s07():  # peephole: Mom smiling, waving
    vis(mom2=1); lights(porch=0.7, moon=0.3, key=((0, 1.0, 3.2), (0, 2.2, 2.6), 15))
    pose(mom2, (0, 1.75, 0), 0, arms=((0, 150, 0), (0, 0, 0))); expr(mom2, 'mom2_a', smile=0.8, lookY=-0.1)
    cam((0, 0.2, 2.9), (0, 3, 2.55), fisheye=True)
def s08():
    vis(mom2=1); lights(porch=0.7, moon=0.3, key=((0, 1.0, 3.2), (0, 1.8, 2.6), 15))
    pose(mom2, (0, 1.4, 0), 0, head=(0, 12, 0)); expr(mom2, 'mom2_b', smile=1.5, open=1.1)
    cam((0, 0.2, 2.9), (0, 3, 2.55), fisheye=True)
def s09():  # hand on the lock
    vis(kidArm=1); lights(moon=0.6, under=1.0, phone=0, key=((1.6, -1.6, 2.6), (0.62, -0.2, 2.0), 12))
    kidArm.location = (0.62 + 1.12, -0.42, 2.0); kidArm.rotation_euler = (0, rad(90), 0)
    cam((-0.7, -2.5, 2.45), (0.75, -0.25, 2.0), lens=36, focus=2.7, fstop=2.0)
def s10(msg):
    def f():
        vis(kid=1, phone=1); lights(moon=0.3, under=1.0, phone=1.0)
        set_image(phoneM, f'{TMP}/{msg}.png', 2.5)
        pose(kid, (0.4, -1.9, 0), rad(180), arms=((-80, 0, -18), (-80, 0, 18)))
        phone.location = (0.4, -0.6, 2.1); phone.rotation_euler = (rad(20), 0, 0)
        L['phone'].location = (0.4, -1.0, 2.3); look_at(L['phone'], (0.4, -1.9, 2.6))
        cam((0.4, -1.3, 2.65), (0.4, -0.6, 2.1), lens=24, focus=0.9, fstop=4)
    return f
def s11():  # kid's face lit by phone
    vis(kid=1, phone=1); lights(moon=0.2, under=1.0, phone=0.8)
    pose(kid, (0.3, -2.4, 0), rad(180), arms=((-60, 0, -10), (-60, 0, 10))); expr(kid, 'kid_e', open=1.3, pupil=0.6, brow=1, mouth=0.25, lookY=-0.2)
    phone.location = (0.3, -1.75, 1.75); phone.rotation_euler = (rad(-60), 0, rad(180))
    L['phone'].location = (0.3, -1.6, 1.9); look_at(L['phone'], (0.3, -2.4, 2.6))
    cam((0.5, -0.35, 2.75), (0.3, -2.4, 2.55), lens=32, focus=1.75, fstop=2.0)
def s12():  # not smiling anymore
    vis(mom2=1); lights(porch=1.0, moon=0.1, evil=True)
    pose(mom2, (0, 1.2, 0), 0, head=(0, 8, 0)); expr(mom2, 'mom2_c', emit=7.0, creepy=1, open=1.2)
    cam((0, 0.2, 2.9), (0, 3, 2.55), fisheye=True)
def s13(on):
    def f():
        vis(); lights(porch=1.0, moon=0.05, evil=True, bell=1.8 if on else 0.15)
        cam((2.6, 3.4, 2.4), (1.2, 0.3, 2.2), lens=35, focus=3.4)
    return f

def s02b():  # couch, TV off, dark
    vis(kid=1); lights(lamp=0, tv=0, moon=0.5, ceil=0, key=((5.6, -6.2, 3.4), (5, -3.6, 2.5), 18), rim=((4.0, -1.5, 3.4), (5, -3.6, 2.6), 40))
    pose(kid, (5, -3.6, 0.2), 0, sitting=True, arms=((-70, 0, -5), (-70, 0, 5))); expr(kid, 'kid_c2', open=1.3, pupil=0.55, brow=1, mouth=0.3, lookX=-0.5)
    cam((5.9, -9.0, 3.3), (5, -3.6, 2.1), lens=26, focus=5.5)
SHOTS = [('s00', s00), ('s01', s01), ('s02', s02), ('s02b', s02b), ('s03a', s03(59)), ('s03b', s03(60)), ('s05', s05), ('s11', s11),
         ('p0', s10('p0')), ('m1', s10('m1')), ('m2', s10('m2')), ('m3', s10('m3')), ('m4', s10('m4')), ('m5', s10('m5'))]
T0 = time.time()
for name, fn in SHOTS:
    if ONLY and name not in ONLY: continue
    t = time.time(); fn(); S.render.filepath = f'{OUT}/{name}.png'; bpy.ops.render.render(write_still=True)
    print('STILL', name, round(time.time() - t, 1), 's', flush=True)
print('ALL_DONE', round(time.time() - T0, 1), 's')
