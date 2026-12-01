# Shared by export_body.py and export_female.py: turns the open Z-Anatomy Startup.blend into named, decimated meshes
# in the male body space (metres, feet at height 0). Blender must have been started with
#   --background --factory-startup --disable-autoexec <Startup.blend>
import bpy, json, os, re
from mathutils import Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
EXCLUSIONS = json.load(open(os.path.join(HERE, "exclusions.json")))
EAR = re.compile(EXCLUSIONS["earPattern"], re.I)

LABEL = re.compile(r"\.(j|g|i|s|t|st|e\d*[lr]?|o\d*[lr]?)$")  # text labels and muscle insertion markers
DROP_MUSCLE = re.compile(r"bursa|fascia|sheath|retinacul|aponeuros|tendinous|synovial|ligament|septum", re.I)
DROP_SKIN = re.compile(r"hair|eyelash|eyebrow", re.I)
TRUNK_MUSCLE = re.compile(
    r"rectus abdominis|abdominal oblique|transversus abdominis|latissimus dorsi|trapezius|rhomboid|"
    r"serratus posterior|iliocostalis|longissimus|spinalis|multifidus|rotatores|interspinales|"
    r"intertransversarii|quadratus lumborum|splenius|levator scapulae", re.I)
ORGANS = re.compile(
    r"^(Liver|Gallbladder|Stomach|Duodenum|Jejunum|Oesophagus|Pancreas|Spleen|"
    r"Ascending colon|Transverse colon|Descending colon|Sigmoid colon|"
    r"Vermiform appendix|Kidney\.[lr]|Ureter\.[lr]|Urinary bladder|Trachea|"
    r"(Superior|Middle|Inferior) lobe of (left|right) lung|"
    r"(Left|Right) (atrium|ventricle))$")
NERVES = re.compile(
    r"^(Sciatic|Femoral|Tibial|Common fibular|Superficial fibular|Deep fibular|Sural|Saphenous|"
    r"Obturator|Genitofemoral|Ilio-inguinal|Iliohypogastric|Lateral femoral cutaneous|"
    r"Posterior femoral cutaneous|Pudendal|Superior gluteal|Median|Ulnar|Radial|Musculocutaneous|"
    r"Axillary|Medial brachial cutaneous|Medial antebrachial cutaneous|Intercostal|"
    r"Ophthalmic|Maxillary|Inferior alveolar) nerves?\.[lr]$"
    r"|^Trigeminal nerve \(V\)\.[lr]$"
    r"|^(Anterior|Posterior) root of spinal nerve\.[lr]$"
    r"|brachial plexus\.[lr]$")

# (system, numbered collection, keep(name), decimate ratio(name), glb)
GROUPS = [
    ("skin", "9:", lambda n: not DROP_SKIN.search(n), lambda n: 0.6, "body-core"),
    ("skeleton", "1:", lambda n: True, lambda n: 0.3, "body-core"),
    ("organ", "8:", lambda n: bool(ORGANS.match(n)), lambda n: 0.6, "body-core"),
    ("organ", "5:", lambda n: bool(ORGANS.match(n)), lambda n: 0.6, "body-core"),
    ("organ", "6:", lambda n: bool(ORGANS.match(n)), lambda n: 0.6, "body-core"),
    ("nerve", "7:", lambda n: bool(NERVES.search(n)), lambda n: 0.5, "body-core"),
    ("muscle", "4:", lambda n: not DROP_MUSCLE.search(n), lambda n: 0.3 if TRUNK_MUSCLE.search(n) else 0.2, "muscles"),
]
COLORS = {"skin": (0.93, 0.80, 0.72, 1), "skeleton": (0.92, 0.89, 0.80, 1),
          "muscle": (0.72, 0.23, 0.20, 1), "organ": (0.78, 0.45, 0.40, 1), "nerve": (0.95, 0.85, 0.30, 1)}


def slug(name):
    side = ""
    m = re.search(r"\.([lr])$", name)
    if m:
        side, name = "_" + m.group(1).upper(), name[:-2]
    return re.sub(r"[^a-z0-9]+", "_", name.lower()).strip("_") + side


def materials():
    mats = {}
    for sysname, rgba in COLORS.items():
        m = bpy.data.materials.new("mat_" + sysname)
        m.diffuse_color = rgba
        m.use_nodes = True
        m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = rgba
        mats[sysname] = m
    return mats


def build(groups=GROUPS, skip=lambda name: False):
    """Replaces the scene with one mesh object per kept Z-Anatomy part, lifted so the soles are at height 0.

    Returns (made, glb_of, report): made is the list of new objects, glb_of maps an object name to its GLB.
    """
    skin_modifiers_off = 0
    for o in bpy.data.objects:
        for md in getattr(o, "modifiers", []):
            if md.type == "SUBSURF":
                md.show_viewport = False
            # Skin patches are shells; one outward surface is enough for a translucent skin and keeps
            # the nearest-surface anchor search from landing on the inner face.
            if md.type == "SOLIDIFY" and any(c.name.startswith("9:") for c in o.users_collection):
                md.show_viewport = False
                skin_modifiers_off += 1
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()

    members = {}
    for c in bpy.data.collections:
        m = re.match(r"^(\d):", c.name)
        if m:
            members.setdefault(m.group(1) + ":", set()).update(o.name for o in c.all_objects)

    mats = materials()
    export_coll = bpy.data.collections.new("WEB_EXPORT")
    bpy.context.scene.collection.children.link(export_coll)
    originals = list(bpy.data.objects)
    made, glb_of, used_ids, excluded_ear = [], {}, set(), []
    for o in originals:
        if o.type not in ("MESH", "CURVE") or LABEL.search(o.name):
            continue
        if EAR.search(o.name):
            excluded_ear.append(o.name)
            continue
        if skip(o.name):
            continue
        for sysname, prefix, keep, ratio, glb in groups:
            if o.name not in members.get(prefix, ()) or not keep(o.name):
                continue
            me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
            if me is None or len(me.polygons) <= 1:
                break
            mw = o.matrix_world.copy()
            me.transform(mw)
            if mw.determinant() < 0:
                me.flip_normals()
            me.materials.clear()
            me.materials.append(mats.get(sysname, mats["organ"]))
            nid = slug(o.name)[:58]
            while nid in used_ids:
                nid += "_x"
            used_ids.add(nid)
            no = bpy.data.objects.new(nid, me)
            no["za_name"] = o.name
            no["system"] = sysname
            r = ratio(o.name)
            if r < 1 and len(me.polygons) > 200:
                no.modifiers.new("dec", "DECIMATE").ratio = r
            export_coll.objects.link(no)
            made.append(no)
            glb_of[no.name] = glb
            break

    bpy.data.batch_remove(originals)
    for c in list(bpy.data.collections):
        if c != export_coll:
            bpy.data.collections.remove(c)

    # Feet rest on the floor: shift so the lowest skin vertex is at height 0. Hair is already dropped.
    skin_z = [v.co.z for no in made if no["system"] == "skin" for v in no.data.vertices]
    floor, top = min(skin_z), max(skin_z)
    lift = Matrix.Translation((0, 0, -floor))
    for no in made:
        no.data.transform(lift)

    report = {"heightM": round(top - floor, 4), "floorShiftM": round(-floor, 5), "nodes": len(made),
              "solidifyDisabledOnSkin": skin_modifiers_off, "excludedEar": sorted(excluded_ear)}
    return made, glb_of, report


def export(objects, path, compress):
    bpy.ops.object.select_all(action="DESELECT")
    for no in objects:
        no.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=path, export_format="GLB", use_selection=True,
        export_apply=True, export_extras=True, export_texcoords=False, export_yup=True,
        export_materials="EXPORT",
        export_draco_mesh_compression_enable=compress, export_draco_mesh_compression_level=7,
        export_draco_position_quantization=14, export_draco_normal_quantization=10)
