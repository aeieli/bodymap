# Renders front, back and side PNGs of a body GLB with a see-through skin, for checking proportions and organ placement
# without a browser. Run:
#   Blender --background --factory-startup --disable-autoexec --python render_previews.py -- <out_dir> <prefix> <glb>... [--anchors anchors.json] [--focus x,y,z,size] [--hide skin,muscle] [--only node-name-regex]
import bpy, json, math, os, re, sys
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
anchors_path = argv[argv.index("--anchors") + 1] if "--anchors" in argv else None
focus = argv[argv.index("--focus") + 1] if "--focus" in argv else None
hidden = set(argv[argv.index("--hide") + 1].split(",")) if "--hide" in argv else {"muscle"}
only = re.compile(argv[argv.index("--only") + 1]) if "--only" in argv else None
args = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] not in ("--anchors", "--focus", "--hide", "--only"))]
out_dir, prefix, files = args[0], args[1], args[2:]

COLORS = {"skin": (0.85, 0.72, 0.66, 1), "skeleton": (0.80, 0.78, 0.70, 1), "organ": (0.80, 0.30, 0.30, 1),
          "nerve": (0.95, 0.80, 0.10, 1), "muscle": (0.60, 0.20, 0.20, 1), "anchor": (0.05, 0.35, 0.95, 1)}
REPRO = ("uterus", "ovary", "uterine_tube")

bpy.ops.wm.read_factory_settings(use_empty=True)
for f in files:
    bpy.ops.import_scene.gltf(filepath=f)
mats = {}
for name, rgba in COLORS.items():
    m = bpy.data.materials.new(name)
    m.diffuse_color = rgba
    mats[name] = m
mats["repro"] = bpy.data.materials.new("repro")
mats["repro"].diffuse_color = (0.75, 0.15, 0.75, 1)

skin_objects = []
for o in bpy.data.objects:
    if o.type != "MESH":
        continue
    system = o.get("system", "organ")
    o.data.materials.clear()
    o.data.materials.append(mats["repro" if o.name.startswith(REPRO) else system])
    if system == "skin":
        skin_objects.append(o)
    if system in hidden or (only and not only.search(o.name)):
        o.hide_render = True

if anchors_path:
    for region, a in json.load(open(anchors_path)).items():
        x, y, z = a["anchor"]
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.012, location=(x, -z, y))
        bpy.context.object.data.materials.append(mats["anchor"])

lo, hi = Vector((1e9,) * 3), Vector((-1e9,) * 3)
for o in skin_objects or [o for o in bpy.data.objects if o.type == "MESH" and not o.hide_render]:
    for c in o.bound_box:
        w = o.matrix_world @ Vector(c)
        lo, hi = Vector(map(min, lo, w)), Vector(map(max, hi, w))
centre, size = (lo + hi) / 2, max(hi.x - lo.x, hi.z - lo.z) * 1.04
if focus:
    # x,y,z,size in domain axes (y up, +z front)
    fx, fy, fz, size = map(float, focus.split(","))
    centre = Vector((fx, -fz, fy))

scene = bpy.context.scene
scene.render.engine = "BLENDER_WORKBENCH"
shading = scene.display.shading
shading.light = "STUDIO"
shading.color_type = "MATERIAL"
shading.show_xray = True
shading.xray_alpha = 0.55
scene.render.resolution_x, scene.render.resolution_y = (600, 600) if focus else (560, 800)
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGB"
scene.render.image_settings.color_depth = "8"
scene.render.image_settings.compression = 100
scene.render.dither_intensity = 0
shading.background_type = "VIEWPORT"
shading.background_color = (1, 1, 1)
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
scene.collection.objects.link(cam)
scene.camera = cam
cam.data.type = "ORTHO"
cam.data.ortho_scale = size
views = {"front": ((0, -1, 0), (math.pi / 2, 0, 0)), "back": ((0, 1, 0), (math.pi / 2, 0, math.pi)),
         "side": ((1, 0, 0), (math.pi / 2, 0, math.pi / 2))}
os.makedirs(out_dir, exist_ok=True)
for view, (direction, rotation) in views.items():
    cam.location = centre + Vector(direction) * 5
    cam.rotation_euler = rotation
    scene.render.filepath = os.path.join(out_dir, f"{prefix}-{view}.png")
    bpy.ops.render.render(write_still=True)
