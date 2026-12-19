# Blender building kit for blocky story videos (Cycles, CPU).
import bpy, bmesh, math
from mathutils import Vector

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def render_setup(samples=64, res=(1080, 1920)):
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'; s.cycles.samples = samples
    s.cycles.use_denoising = True; s.cycles.denoiser = 'OPENIMAGEDENOISE'
    s.cycles.max_bounces = 6; s.cycles.diffuse_bounces = 3; s.cycles.glossy_bounces = 2
    s.render.resolution_x, s.render.resolution_y = res
    s.render.film_transparent = False
    s.view_settings.view_transform = 'AgX'
    try: s.view_settings.look = 'AgX - Medium High Contrast'
    except Exception: pass
    s.render.image_settings.file_format = 'PNG'
    return s

def world(color=(0.01, 0.012, 0.03), strength=1.0):
    w = bpy.data.worlds.new('W'); bpy.context.scene.world = w
    w.use_nodes = True; bg = w.node_tree.nodes['Background']
    bg.inputs[0].default_value = (*color, 1); bg.inputs[1].default_value = strength

# ---------- materials ----------
def mat(name, color, rough=0.7, metal=0.0, emit=None, emit_strength=0.0, bump=0.0, bump_scale=60):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; p = nt.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (*color, 1)
    p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal
    if emit:
        p.inputs['Emission Color'].default_value = (*emit, 1); p.inputs['Emission Strength'].default_value = emit_strength
    if bump:
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = bump_scale; n.inputs['Detail'].default_value = 8
        b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump
        nt.links.new(n.outputs['Fac'], b.inputs['Height']); nt.links.new(b.outputs['Normal'], p.inputs['Normal'])
    return m

def mat_planks(name, c1, c2, scale=(1, 6), rough=0.45):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; p = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (scale[0], scale[1], 1)
    br = nt.nodes.new('ShaderNodeTexBrick'); br.inputs['Color1'].default_value = (*c1, 1); br.inputs['Color2'].default_value = (*c2, 1)
    br.inputs['Mortar'].default_value = (c2[0] * 0.5, c2[1] * 0.5, c2[2] * 0.5, 1); br.inputs['Mortar Size'].default_value = 0.008
    br.inputs['Scale'].default_value = 2.0; br.inputs['Brick Width'].default_value = 2.5; br.inputs['Row Height'].default_value = 0.25
    nz = nt.nodes.new('ShaderNodeTexWave'); nz.inputs['Scale'].default_value = 3; nz.inputs['Distortion'].default_value = 8
    mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'; mix.inputs['Factor'].default_value = 0.25
    nt.links.new(tc.outputs['Object'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], br.inputs['Vector']); nt.links.new(mp.outputs['Vector'], nz.inputs['Vector'])
    nt.links.new(br.outputs['Color'], mix.inputs['A']); nt.links.new(nz.outputs['Color'], mix.inputs['B'])
    nt.links.new(mix.outputs['Result'], p.inputs['Base Color']); p.inputs['Roughness'].default_value = rough
    return m

def mat_stripes(name, c1, c2, scale=12, axis='X'):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; p = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); wv = nt.nodes.new('ShaderNodeTexWave')
    wv.wave_type = 'BANDS'; wv.bands_direction = axis; wv.inputs['Scale'].default_value = scale
    cr = nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.interpolation = 'CONSTANT'
    cr.color_ramp.elements[0].color = (*c1, 1); cr.color_ramp.elements[1].position = 0.5; cr.color_ramp.elements[1].color = (*c2, 1)
    nt.links.new(tc.outputs['Object'], wv.inputs['Vector']); nt.links.new(wv.outputs['Fac'], cr.inputs['Fac'])
    nt.links.new(cr.outputs['Color'], p.inputs['Base Color']); p.inputs['Roughness'].default_value = 0.85
    return m

def mat_image(name, path, rough=0.6):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; p = nt.nodes['Principled BSDF']
    img = bpy.data.images.load(path); tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = img; tx.interpolation = 'Cubic'
    nt.links.new(tx.outputs['Color'], p.inputs['Base Color']); nt.links.new(tx.outputs['Alpha'], p.inputs['Alpha'])
    nt.links.new(tx.outputs['Color'], p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = 0.0
    p.inputs['Roughness'].default_value = rough
    return m

def set_image(material, path, emit=None):
    nt = material.node_tree; tx = next(n for n in nt.nodes if n.type == 'TEX_IMAGE')
    tx.image = bpy.data.images.load(path, check_existing=False)
    if emit is not None: nt.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = emit

def show(ob, visible):
    ob.hide_render = not visible
    for c in ob.children_recursive: c.hide_render = not visible

# ---------- geometry ----------
def box(name, dims, loc, material, bevel=0.035, parent=None, rot=(0, 0, 0)):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = Vector((v.co.x * dims[0], v.co.y * dims[1], v.co.z * dims[2]))
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    ob.location = loc; ob.rotation_euler = rot
    if parent: ob.parent = parent
    me.materials.append(material)
    if bevel:
        md = ob.modifiers.new('bev', 'BEVEL'); md.width = bevel; md.segments = 3; md.limit_method = 'ANGLE'
    for p in me.polygons: p.use_smooth = True
    return ob

def plane(name, w, h, loc, material, rot=(math.pi / 2, 0, 0), parent=None):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=0.5)
    for v in bm.verts: v.co = Vector((v.co.x * w, v.co.y * h, 0))
    bm.to_mesh(me); bm.free()
    uv = me.uv_layers.new()
    for loop in me.loops:
        co = me.vertices[loop.vertex_index].co; uv.data[loop.index].uv = (co.x / w + 0.5, co.y / h + 0.5)
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    ob.location = loc; ob.rotation_euler = rot; me.materials.append(material)
    if parent: ob.parent = parent
    return ob

def empty(name, loc, parent=None):
    e = bpy.data.objects.new(name, None); bpy.context.collection.objects.link(e); e.location = loc
    if parent: e.parent = parent
    return e

def cyl(name, r, depth, loc, material, rot=(0, 0, 0), verts=32, parent=None):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, location=loc, rotation=rot, vertices=verts)
    ob = bpy.context.active_object; ob.name = name; ob.data.materials.append(material)
    if parent: ob.parent = parent
    return ob

# ---------- lights / camera ----------
def area(name, loc, target, power, color=(1, 1, 1), size=1.0):
    l = bpy.data.lights.new(name, 'AREA'); l.energy = power; l.color = color; l.size = size
    ob = bpy.data.objects.new(name, l); bpy.context.collection.objects.link(ob); ob.location = loc
    look_at(ob, target); return ob

def point(name, loc, power, color=(1, 1, 1), radius=0.1):
    l = bpy.data.lights.new(name, 'POINT'); l.energy = power; l.color = color; l.shadow_soft_size = radius
    ob = bpy.data.objects.new(name, l); bpy.context.collection.objects.link(ob); ob.location = loc; return ob

def look_at(ob, target):
    d = Vector(target) - ob.location
    ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

def camera(loc, target, lens=50, focus=None, fstop=2.8):
    c = bpy.data.cameras.new('Cam'); c.lens = lens; c.sensor_fit = 'VERTICAL'; c.sensor_height = 24
    ob = bpy.data.objects.new('Cam', c); bpy.context.collection.objects.link(ob)
    ob.location = loc; look_at(ob, target); bpy.context.scene.camera = ob
    if focus is not None:
        c.dof.use_dof = True; c.dof.focus_distance = focus; c.dof.aperture_fstop = fstop
    return ob

# ---------- characters ----------
def character(name, loc, facing=0.0, skin=(0.78, 0.52, 0.3), shirt=(0.35, 0.12, 0.42), pants=(0.08, 0.09, 0.13),
              hair=(0.06, 0.035, 0.02), long_hair=False, face_png=None):
    """Blocky character, feet at loc, facing -Y rotated by `facing` radians. Returns dict of parts."""
    root = empty(name, loc); root.rotation_euler = (0, 0, facing)
    mS = mat(name + '_skin', skin, 0.55); mT = mat(name + '_shirt', shirt, 0.9, bump=0.15, bump_scale=120)
    mP = mat(name + '_pants', pants, 0.9, bump=0.15, bump_scale=120); mH = mat(name + '_hair', hair, 0.6, bump=0.3, bump_scale=40)
    legs = []
    for sx in (-0.27, 0.27):
        hip = empty(name + '_hip', (sx, 0, 1.0), root); box(name + '_leg', (0.5, 0.5, 1.0), (0, 0, -0.5), mP, parent=hip); legs.append(hip)
        box(name + '_shoe', (0.52, 0.56, 0.16), (0, -0.02, -0.92), mat('shoe', (0.03, 0.03, 0.035), 0.5), parent=hip)
    box(name + '_torso', (1.1, 0.56, 1.05), (0, 0, 1.55), mT, parent=root)
    arms = []
    for sx in (-0.8, 0.8):
        sh = empty(name + '_shoulder', (sx, 0, 2.0), root)
        box(name + '_arm', (0.48, 0.5, 1.0), (0, 0, -0.45), mT, parent=sh)
        box(name + '_hand', (0.46, 0.48, 0.22), (0, 0, -1.02), mS, parent=sh); arms.append(sh)
    neck = empty(name + '_neck', (0, 0, 2.1), root)
    box(name + '_head', (0.95, 0.9, 0.9), (0, 0, 0.45), mS, bevel=0.06, parent=neck)
    face = None
    if face_png:
        face = plane(name + '_face', 0.92, 0.88, (0, -0.452, 0.45), mat_image(name + '_facem', face_png), rot=(math.pi / 2, 0, 0), parent=neck)
    box(name + '_hairTop', (1.02, 0.98, 0.28), (0, 0.02, 0.98), mH, bevel=0.05, parent=neck)
    box(name + '_hairBack', (1.02, 0.2, 0.6), (0, 0.42, 0.62), mH, parent=neck)
    if long_hair:
        box(name + '_hairLong', (1.08, 0.26, 1.35), (0, 0.42, 0.3), mH, parent=neck)
        for sx in (-0.54, 0.54): box(name + '_hairSide', (0.15, 0.8, 1.1), (sx, 0.05, 0.4), mH, parent=neck)
        box(name + '_fringe', (1.02, 0.2, 0.18), (0, -0.42, 0.9), mH, parent=neck)
    else:
        for i in range(5): box(name + '_tuft', (0.24, 0.24, 0.2), (-0.38 + i * 0.19, -0.3 + (i % 2) * 0.1, 1.14), mH, parent=neck)
    return dict(root=root, legs=legs, arms=arms, neck=neck, face=face, face_mat=face.data.materials[0] if face else None, mats=dict(skin=mS, shirt=mT))
