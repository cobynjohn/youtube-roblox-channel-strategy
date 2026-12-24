# 3-second Blender test (Dec 21 2026): the current look (decorated summer street + Roblox-style kids)
# rebuilt in Blender/Cycles, to compare with the three.js version. Same beat as Number Above Your Head's
# opener: a kid doing frantic jumps on the sidewalk, other kids standing around, "300" above Ava.
# Run: python3 blender/rbx_town_test.py <outdir> [samples] [frame_start] [frame_end]
import sys, math, os, random
sys.path.insert(0, os.path.dirname(__file__))
import bpy, bmesh
from PIL import Image, ImageDraw
import kit
from kit import box, cyl, mat, empty

OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/bl_rbx'; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 16
F0 = int(sys.argv[3]) if len(sys.argv) > 3 else 1; F1 = int(sys.argv[4]) if len(sys.argv) > 4 else 90
os.makedirs(OUT, exist_ok=True); FPS = 30
kit.reset(); S = kit.render_setup(samples=SAMPLES, res=(810, 1440)); S.render.fps = FPS; S.frame_start, S.frame_end = 1, 90
S.cycles.max_bounces = 4; S.render.image_settings.file_format = 'JPEG'; S.render.image_settings.quality = 92
try: S.view_settings.look = 'AgX - Medium High Contrast'
except Exception: pass
kit.world((0.55, 0.78, 1.0), 0.9)
def hexc(h): h = h.lstrip('#'); return tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4))
def M(name, h, rough=.55, **k): return mat(name, hexc(h), rough, **k)
def glow(name, h, s=6): c = hexc(h); return mat(name, c, .4, emit=c, emit_strength=s)

# ---------- classic Roblox face (black oval eyes, thin smile) as a transparent PNG
def face_png(path, kind='smile'):
    s = 512; im = Image.new('RGBA', (s, s), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for cx in (190, 322): d.ellipse([cx - 24, 170, cx + 24, 250], fill=(20, 20, 20, 255))
    if kind == 'smile': d.arc([150, 230, 362, 380], 20, 160, fill=(20, 20, 20, 255), width=16)
    elif kind == 'grin': d.chord([170, 260, 342, 380], 0, 180, fill=(20, 20, 20, 255))
    else: d.ellipse([236, 300, 276, 350], fill=(20, 20, 20, 255))
    im.save(path); return path
FACES = {k: face_png(f'{OUT}/face_{k}.png', k) for k in ('smile', 'grin', 'o')}

# ---------- Roblox R6 kid: torso, 2 arms, 2 legs, round-edged head with face decal, hair/hat
def kid(name, loc, facing, shirt, pants, skin='#f5c79f', hair=None, hat=None, stripes=None, face='smile', scale=1.0):
    root = empty(name, loc); root.rotation_euler = (0, 0, math.radians(facing)); root.scale = (scale,) * 3
    mS = M(name + 'sk', skin, .6); mP = M(name + 'p', pants, .7)
    if stripes:
        mT = kit.mat_stripes(name + 't', hexc(shirt), hexc(stripes), scale=3, axis='Z')
    else: mT = M(name + 't', shirt, .7)
    body = empty(name + '_body', (0, 0, 0), root)
    legs = []
    for sx in (-.5, .5):
        hip = empty(name + '_hip', (sx, 0, 2.0), body); box(name + '_leg', (.98, 1.0, 2.0), (0, 0, -1.0), mP, bevel=.04, parent=hip); legs.append(hip)
    box(name + '_torso', (2.0, 1.0, 2.0), (0, 0, 3.0), mT, bevel=.05, parent=body)
    arms = []
    for sx in (-1.5, 1.5):
        sh = empty(name + '_sh', (sx, 0, 3.8), body); box(name + '_arm', (.98, 1.0, 2.0), (0, 0, -.8), mS if not stripes else mT, bevel=.04, parent=sh)
        box(name + '_hand', (.99, 1.01, .5), (0, 0, -1.6), mS, bevel=.04, parent=sh); arms.append(sh)
    neck = empty(name + '_neck', (0, 0, 4.0), body)
    h = cyl(name + '_head', .62, 1.15, (0, 0, .6), mS, verts=40, parent=neck); h.rotation_euler = (0, math.pi / 2, 0)
    h.scale = (1.0, 1.0, 1.0); bev = h.modifiers.new('b', 'BEVEL'); bev.width = .22; bev.segments = 6; bev.limit_method = 'ANGLE'
    h.rotation_euler = (0, 0, 0); h.scale = (1.0, .92, 1.0)
    fp = kit.plane(name + '_face', 1.0, 1.0, (0, -.585, .6), kit.mat_image(name + 'f', FACES[face]), rot=(math.pi / 2, 0, 0), parent=neck)
    fm = fp.data.materials[0]; fm.blend_method = 'BLEND' if hasattr(fm, 'blend_method') else None
    if hair: mH = M(name + 'h', hair, .6); box(name + '_hair', (1.28, 1.22, .36), (0, .05, 1.16), mH, bevel=.16, parent=neck); box(name + '_hairB', (1.26, .34, .8), (0, .46, .8), mH, bevel=.14, parent=neck)
    if hat:
        mA = M(name + 'a', hat, .6); cyl(name + '_hat', .68, .34, (0, 0, 1.28), mA, verts=32, parent=neck)
        box(name + '_brim', (1.2, .9, .1), (0, -.75, 1.12), mA, bevel=.04, parent=neck)
    return dict(root=root, body=body, legs=legs, arms=arms, neck=neck)

# ---------- set dressing
grass = M('grass', '#7cc95a', .95); road = M('road', '#5a5d68', .9); walk = M('walk', '#d8dce4', .85); yel = M('yel', '#ffd23f', .6); white = M('white', '#ffffff', .5)
box('ground', (240, 200, 1), (0, 0, -.5), grass, bevel=0)
box('road', (200, 9, 1), (0, 0, -.44), road, bevel=0)
for sd in (-1, 1): box('walk', (200, 3, 1), (0, sd * 6, -.3), walk, bevel=.05)
for x in range(-60, 60, 5): box('dash', (2.4, .3, .05), (x, 0, .08), yel, bevel=0)
BULBS = [glow('b%d' % i, c, 8) for i, c in enumerate(['#ff3b3b', '#3bff6a', '#ffd23f', '#3bb0ff', '#ff6bd6'])]
def bulbs(p0, p1, n, sag=.3):
    for i in range(n):
        u = i / (n - 1); p = [a + (b - a) * u for a, b in zip(p0, p1)]; p[2] -= sag * math.sin(math.pi * u)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.13, location=p, segments=10, ring_count=6); o = bpy.context.object; o.data.materials.append(BULBS[i % 5])
def prism(name, w, d, h, loc, m):
    me = bpy.data.meshes.new(name); bm = bmesh.new(); hw, hd = w / 2, d / 2
    vs = [bm.verts.new(v) for v in [(-hw, -hd, 0), (hw, -hd, 0), (0, -hd, h), (-hw, hd, 0), (hw, hd, 0), (0, hd, h)]]
    for f in [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)]: bm.faces.new([vs[i] for i in f])
    bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.location = loc; o.data.materials.append(m)
    b = o.modifiers.new('b', 'BEVEL'); b.width = .06; b.segments = 2; return o
win = M('win', '#a9dcf7', .15); trim = M('trim', '#ffffff', .5)
def house(x, y, color, roofc, side):
    g = empty('house', (x, y, 0)); body = M('h' + color, color, .7); roof = M('r' + roofc, roofc, .6)
    f = -side   # front faces the street
    box('hb', (10, 9, 8), (x, y, 4), body, bevel=.08)
    for xx in (-4.4, 4.4): box('trimc', (.4, 9.1, 8), (x + xx, y, 4), trim, bevel=.05)
    r = prism('roof', 11.6, 10, 5, (x, y - 5, 8), roof); r.rotation_euler = (0, 0, 0); r.location = (x, y + 5 * 1 - 5 * 2 * 0 - 5, 8); r.location = (x, y - 5, 8); r.scale = (1, 1, 1)
    r.location = (x, y + 5, 8) if False else (x, y - 5, 8)
    # windows + door on the street-facing side
    fy = y + f * 4.55
    for xx in (-2.6, 2.6):
        for zz in (2.6, 6.0): box('w', (1.8, .1, 1.8), (x + xx, fy, zz), win, bevel=.02); box('wt', (2.2, .08, 2.2), (x + xx, fy - f * .02, zz), trim, bevel=.02)
    box('door', (1.8, .14, 3.4), (x, fy, 1.7), M('door', '#c8102e', .5), bevel=.03)
    box('fb', (1.8, .5, .4), (x - 2.6, fy + f * .3, 1.4), M('fbox', '#8a5a35', .7), bevel=.05)
    for i in range(5):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.18, location=(x - 3.3 + i * .35, fy + f * .3, 1.7), segments=10, ring_count=6); bpy.context.object.data.materials.append(M('fl%d' % (i % 4), ['#ff4f8b', '#ffd23f', '#ffffff', '#8d55ff'][i % 4], .5))
    bulbs((x - 5.6, fy, 8.1), (x, fy, 13.0), 9, 0); bulbs((x, fy, 13.0), (x + 5.6, fy, 8.1), 9, 0)
    return g
# houses on both sides (street runs along X; houses at y = +-15, fronts face the road)
for x, c, r in [(-22, '#f2d27a', '#8c3b3b'), (-4, '#e8a0a0', '#5a2a2a'), (14, '#a0c8e8', '#3a4a7a'), (32, '#c8b4e8', '#4a3a6a')]: house(x, 15, c, r, 1)
for x, c, r in [(-13, '#b4e0a0', '#2f5a3a'), (5, '#f4f4f4', '#8c3b3b'), (23, '#ffd9a8', '#7a4a2a'), (41, '#9fd8d2', '#2a4a5a')]: house(x, -15, c, r, -1)
for xx in range(-30, 50, 12):
    for sd in (-1, 1):
        for i in range(6): box('post', (.25, .25, 1.6), (xx - 3.5 + i * 1.4, sd * 9.6, .8), white, bevel=.04)
        box('rail', (8, .12, .2), (xx, sd * 9.6, 1.2), white, bevel=.02)
pole = M('pole', '#2b2f3d', .5)
for x, sd in [(-8, 1), (10, -1), (26, 1), (-20, -1)]:
    cyl('lamp', .14, 8, (x, sd * 8.4, 4), pole, verts=16); bpy.ops.mesh.primitive_uv_sphere_add(radius=.42, location=(x, sd * 8.4, 8.2)); bpy.context.object.data.materials.append(glow('lampg', '#ffd08a', 3))
    box('banner', (.7, .1, 1.2), (x, sd * 8.4 + .3 * sd, 7.1), M('ban', '#ff8fb5', .6), bevel=.03)
trunk = M('trunk', '#7a4a2a', .8); leaf = M('leaf', '#3fb65a', .7)
for x, y, s in [(-30, 24, 1.5), (20, 26, 1.4), (0, -26, 1.3), (36, -24, 1.5)]:
    cyl('trunk', .5 * s, 4 * s, (x, y, 2 * s), trunk, verts=12)
    for dx, dy, dz, r in [(0, 0, 5, 2.4), (1.2, .4, 4.2, 1.8), (-1.1, -.3, 4.3, 1.8)]:
        bpy.ops.mesh.primitive_ico_sphere_add(radius=r * s, location=(x + dx * s, y + dy * s, dz * s), subdivisions=2); bpy.context.object.data.materials.append(leaf)
cols = ['#ff4f8b', '#ffd23f', '#3bb0ff', '#3fb65a', '#8d55ff']
for xx in (-14, 40):
    for i in range(16):
        y = -8.4 + i * 16.8 / 15; z = 7.2 - 1.2 * math.sin(math.pi * i / 15)
        bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=.32, depth=.6, location=(xx, y, z - .3), rotation=(math.pi, 0, 0)); bpy.context.object.data.materials.append(M('flag%d' % (i % 5), cols[i % 5], .6))

# ---------- cast (positions mirror the three.js opener: me jumping by the curb, Ava with 300, kids in line)
me = kid('me', (5.6, 6.8, 0), 10, '#3fb65a', '#2e3f66', skin='#c98e62', hat='#1e1e24', stripes='#1e1e24', face='grin')
ava = kid('ava', (10.2, 6.6, 0), -15, '#8d55ff', '#2b2b35', skin='#f5c79f', hair='#1e1410', face='smile')
line = [kid('k%d' % i, (14.6 + i * 4.3, 6.4 + (i % 2) * .6, 0), -10 + (i % 3 - 1) * 15, c, p, skin=s, hair=h, hat=a, stripes=st, face=f)
        for i, (c, p, s, h, a, st, f) in enumerate([('#ffc627', '#3a3f55', '#e8b48a', '#6b3a1f', None, '#e0262b', 'smile'), ('#2f7be0', '#1e1e24', '#7a4f33', None, '#e0262b', None, 'grin'),
                                                    ('#ff6fa5', '#6d8fbf', '#ffd9b8', '#e8c36a', None, '#ffffff', 'smile'), ('#16a3a3', '#5a4632', '#a8714a', '#111111', None, None, 'o')])]
stop = [kid('s%d' % i, (.4 - i * 4.4, 7.0, 0), 15, c, p, skin=s, hair=h, hat=a, face='smile') for i, (c, p, s, h, a) in enumerate([('#e0262b', '#2e3f66', '#f5c79f', '#3a2214', None), ('#7a4a2a', '#1e1e24', '#c98e62', None, '#ffc627')])]
# "300" above Ava, a number above everyone (the episode's rule)
def label(txt, k, color='#ffffff', size=1.3):
    bpy.ops.object.text_add(location=(0, 0, 0)); t = bpy.context.object; t.data.body = txt; t.data.align_x = 'CENTER'; t.data.size = size; t.data.extrude = .06
    t.data.materials.append(glow('num' + color, color, .35)); t.parent = k['root']; t.location = (0, 0, 6.6); t.rotation_euler = (math.pi / 2, 0, 0)
    t.data.bevel_depth = .03; return t
label('300', ava, '#ffd23f'); label('0', me, '#c8ccd6')
for k, n in zip(line, ['12', '7', '41', '3']): label(n, k)
for k, n in zip(stop, ['5', '19']): label(n, k)

# ---------- animation
def key(ob, path, f, v): setattr(ob, path, v); ob.keyframe_insert(path, frame=f)
for f in range(1, 91):
    t = (f - 1) / FPS; ph = t * 3.6 * 2 * math.pi; b = (1 - math.cos(ph)) / 2   # 3.6 jumps a second
    key(me['body'], 'location', f, (0, 0, 1.4 * math.sin(ph / 2) ** 2))
    for i, a in enumerate(me['arms']): key(a, 'rotation_euler', f, (math.radians(-170 * b), 0, math.radians((1 if i else -1) * 20 * b)))
    for i, l in enumerate(me['legs']): key(l, 'rotation_euler', f, (math.radians((1 if i else -1) * 25 * b), 0, math.radians((1 if i else -1) * 12 * b)))
    key(me['neck'], 'rotation_euler', f, (math.radians(-8 * b), 0, math.radians(6 * math.sin(ph))))
    for j, k in enumerate([ava] + line + stop):          # moving hold: small sway, a wave from Ava
        s = math.sin(t * 3 + j); key(k['body'], 'rotation_euler', f, (math.radians(1.2 * s), 0, math.radians(1.5 * math.sin(t * 2 + j))))
        key(k['neck'], 'rotation_euler', f, (0, 0, math.radians(6 * math.sin(t * 1.3 + j))))
    key(ava['arms'][1], 'rotation_euler', f, (math.radians(-160 - 18 * math.sin(t * 10)), 0, math.radians(-10)))
for ob in bpy.data.objects:
    if ob.animation_data and ob.animation_data.action:
        try:
            for fc in ob.animation_data.action.fcurves:
                for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
        except Exception: pass

# ---------- light + camera (same framing idea as the three.js opener; slow push)
bpy.ops.object.light_add(type='SUN', location=(0, 0, 30)); sun = bpy.context.object; sun.data.energy = 4.2; sun.data.color = hexc('#ffe4c0'); sun.data.angle = math.radians(3)
sun.rotation_euler = (math.radians(42), math.radians(18), math.radians(150))
cam = kit.camera((8.4, -9.5, 6.2), (9.0, 6.6, 4.4), lens=21)
for f, loc in [(1, (8.4, -9.5, 6.2)), (90, (8.8, -8.0, 6.0))]: key(cam, 'location', f, loc)
tgt = empty('tgt', (9.6, 6.6, 3.6)); c = cam.constraints.new('TRACK_TO'); c.target = tgt; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
S.render.filepath = OUT + '/f'
for f in range(F0, F1 + 1):
    S.frame_set(f); S.render.filepath = f'{OUT}/f{f:04d}.jpg'; bpy.ops.render.render(write_still=True)
print('done', OUT)
