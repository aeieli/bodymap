# Builds public/models/female/{body-core,muscles}.glb and scripts/model/female-warp.json. Run through
# scripts/model/build_female.sh; Blender must be started with
#   --background --factory-startup --disable-autoexec <Startup.blend> --python export_female.py -- <hra_dir> <out_dir> <warp.json> [--dump arrays.npz]
#
# The female skin, hip bones, sacrum, coccyx, uterus, ovaries, uterine tubes, kidneys, ureters and bladder are HRA
# reference organs, which HRA placed in one body (the Visible Human female). Everything else is Z-Anatomy, moved into
# that body by the spline in female_fit.py. --dump saves the measured points so female_fit.py can be iterated on
# without Blender.
import bmesh, bpy, json, os, re, sys
import numpy as np
from mathutils.bvhtree import BVHTree

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import female_fit
import za_scene

argv = sys.argv[sys.argv.index("--") + 1:]
HRA_DIR, OUT_DIR, WARP_OUT = argv[0], argv[1], argv[2]
COMPRESS = "--raw" not in argv
DUMP = argv[argv.index("--dump") + 1] if "--dump" in argv else None

GENITAL = re.compile(za_scene.EXCLUSIONS["externalGenitalPattern"], re.I)
# Z-Anatomy parts whose female counterparts come from HRA. They serve as landmarks, then are dropped.
REPLACED = re.compile(r"^(Hip bone\.[lr]|Sacrum|Coccyx|Kidney\.[lr]|Ureter\.[lr]|Urinary bladder)$")
GROUPS = za_scene.GROUPS + [("landmark", "3:", lambda n: n.startswith(female_fit.DISC), lambda n: 1, None)]

# HRA file -> [(node name, system, decimate ratio, source node pattern)]
HRA_PARTS = {
    "3d-vh-f-skin.glb": [("skin", "skin", 0.15, r"^VH_F_skin$")],
    "3d-vh-f-pelvis.glb": [
        ("hip_bone_L", "skeleton", 0.3, r"^VH_F_(ilium|ischium|pubis)_compact_bone_L$"),
        ("hip_bone_R", "skeleton", 0.3, r"^VH_F_(ilium|ischium|pubis)_compact_bone_R$"),
        ("sacrum", "skeleton", 0.3, r"^VH_F_sacrum$"),
        ("coccyx", "skeleton", 0.5, r"^VH_F_coccyx$"),
    ],
    "3d-vh-f-uterus.glb": [("uterus", "organ", 0.15, r"^VH_F_(anterior|posterior)_wall_of_uterus$|^VH_F_fundus_of_uterus$|^VH_F_cervix$")],
    "3d-vh-f-ovary-l.glb": [("ovary_L", "organ", 1, r"^VH_F_left_ovary$")],
    "3d-vh-f-ovary-r.glb": [("ovary_R", "organ", 1, r"^VH_F_right_ovary$")],
    "3d-vh-f-fallopian-tube-l.glb": [("uterine_tube_L", "organ", 0.12, r"^VH_F_.*_L$")],
    "3d-vh-f-fallopian-tube-r.glb": [("uterine_tube_R", "organ", 0.12, r"^VH_F_.*_R$")],
    "3d-vh-f-urinary-bladder.glb": [("urinary_bladder", "organ", 0.12, r"^VH_F_fundus_of_urinary_bladder_(base|dome)$")],
    "3d-vh-f-kidney-l.glb": [("kidney_L", "organ", 0.35, r"^VH_F_kidney_capsule_L$")],
    "3d-vh-f-kidney-r.glb": [("kidney_R", "organ", 0.35, r"^VH_F_kidney_capsule_R$")],
    "3d-vh-f-ureter-l.glb": [("ureter_L", "organ", 0.15, r"^VH_F_left_ureter$")],
    "3d-vh-f-ureter-r.glb": [("ureter_R", "organ", 0.15, r"^VH_F_right_ureter$")],
}
HRA_LANDMARK_FILES = ["3d-vh-f-intervertebral-disk.glb", "3d-vh-f-knee-l.glb", "3d-vh-f-knee-r.glb", "3d-vh-f-lung.glb",
                      "3d-vh-f-heart.glb", "3d-vh-f-liver.glb", "3d-vh-f-sternum.glb", "3d-vh-f-manubrium.glb",
                      "3d-vh-f-spleen.glb", "3d-vh-f-trachea.glb"]


# Blender is z-up with the front at -y; the domain is y-up with the front at +z.
def to_gl(p):
    return np.stack([p[:, 0], p[:, 2], -p[:, 1]], axis=1)


def from_gl(p):
    return np.stack([p[:, 0], -p[:, 2], p[:, 1]], axis=1)


def mesh_arrays(me, matrix=None):
    co = np.empty(len(me.vertices) * 3, dtype=np.float64)
    me.vertices.foreach_get("co", co)
    co = co.reshape(-1, 3)
    if matrix is not None:
        m = np.array(matrix)
        co = co @ m[:3, :3].T + m[:3, 3]
    me.calc_loop_triangles()
    tris = np.empty(len(me.loop_triangles) * 3, dtype=np.int64)
    me.loop_triangles.foreach_get("vertices", tris)
    return co, tris.reshape(-1, 3)


made, glb_of, _ = za_scene.build(GROUPS, skip=lambda name: bool(GENITAL.search(name)))
za = {no["za_name"]: to_gl(mesh_arrays(no.data)[0]) for no in made}
male_skin = np.concatenate([za[no["za_name"]] for no in made if no["system"] == "skin"])

hra = {}  # node name -> (file, points in domain axes, triangles)
for file in list(HRA_PARTS) + HRA_LANDMARK_FILES:
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(HRA_DIR, file))
    new = set(bpy.data.objects) - before
    for o in sorted(new, key=lambda o: o.name):
        if o.type == "MESH":
            co, tris = mesh_arrays(o.data, o.matrix_world)
            hra[o.name] = (file, to_gl(co), tris)
    bpy.data.batch_remove(list(new))

# Feet on the floor, and the sacrum on the midline at the depth of the male sacrum, so both bodies share an origin.
raw_skin = hra["VH_F_skin"][1]
sacrum = hra["VH_F_sacrum"][1].mean(axis=0)
shift = np.array([-sacrum[0], -raw_skin[:, 1].min(), za["Sacrum"].mean(axis=0)[2] - sacrum[2]])
hra = {n: (f, co + shift, tris) for n, (f, co, tris) in hra.items()}
female_skin = hra["VH_F_skin"][1]

if DUMP:
    np.savez_compressed(DUMP, **{"za/" + n: p for n, p in za.items()}, **{f"hra/{f}/{n}": co for n, (f, co, _) in hra.items()},
                        male_skin=male_skin)

pairs = female_fit.landmark_pairs(za, male_skin, {n: (f, co) for n, (f, co, _) in hra.items()}, female_skin)
spline = female_fit.solve(pairs)
residual = np.linalg.norm(female_fit.warp(spline, np.array([m for _, m, _ in pairs])) - np.array([f for _, _, f in pairs]), axis=1)

keep = []
for no in made:
    if no["system"] in ("skin", "landmark") or REPLACED.match(no["za_name"]):
        continue
    co = from_gl(female_fit.warp(spline, za[no["za_name"]]))
    no.data.vertices.foreach_set("co", co.astype(np.float32).ravel())
    no.data.update()
    no["source"] = "Z-Anatomy"
    keep.append(no)
bpy.data.batch_remove([no for no in made if no not in keep])

coll = bpy.data.collections["WEB_EXPORT"]
for file, parts in HRA_PARTS.items():
    for node, system, ratio, pattern in parts:
        rx = re.compile(pattern)
        chosen = sorted(n for n, (f, _, _) in hra.items() if f == file and rx.search(n))
        if not chosen:
            raise RuntimeError(f"{file}: no node matches {pattern}")
        offsets = np.cumsum([0] + [len(hra[n][1]) for n in chosen])
        co = from_gl(np.concatenate([hra[n][1] for n in chosen]))
        tris = np.concatenate([hra[n][2] + offsets[i] for i, n in enumerate(chosen)])
        me = bpy.data.meshes.new(node)
        me.from_pydata(co.tolist(), [], tris.tolist())
        # glTF splits vertices along normal and UV seams; weld them so decimation sees one closed surface.
        bm = bmesh.new()
        bm.from_mesh(me)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
        bm.to_mesh(me)
        bm.free()
        me.materials.append(bpy.data.materials["mat_" + system])
        no = bpy.data.objects.new(node, me)
        no["system"] = system
        no["source"] = "HRA"
        no["source_name"] = ", ".join(chosen)
        if ratio < 1:
            no.modifiers.new("dec", "DECIMATE").ratio = ratio
        coll.objects.link(no)
        keep.append(no)
        glb_of[node] = "body-core"

# The spline leaves some parts slightly outside the female skin where her outline differs most from the male one
# (waist, fingers, lateral thigh). Pull those vertices, and any closer than INSET to the skin, to INSET under the
# nearest skin face. A vertex is outside when it lies on the outer side of that face. HRA parts are only measured.
# Anything further out than PULL_LIMIT means the fit itself is wrong, and the export stops.
INSET, PULL_LIMIT = 0.003, 0.03
dg = bpy.context.evaluated_depsgraph_get()
tree = BVHTree.FromObject(bpy.data.objects["skin"].evaluated_get(dg), dg)
outside = {}
for no in keep:
    if no["system"] == "skin":
        continue
    worst, count = 0.0, 0
    for v in no.data.vertices:
        hit, normal, _, dist = tree.find_nearest(v.co)
        if hit is None:
            continue
        out = (v.co - hit).dot(normal) > 0
        if out:
            count += 1
            worst = max(worst, dist)
        if no["source"] == "Z-Anatomy" and (out or dist < INSET):
            if out and dist > PULL_LIMIT:
                raise RuntimeError(f"{no.name} sticks {dist * 1000:.0f} mm out of the female skin; the fit needs landmarks there")
            v.co = hit - normal * INSET
    if worst > 0.002:
        outside[no.name] = [count, round(worst * 1000, 1)]
    no.data.update()

os.makedirs(OUT_DIR, exist_ok=True)
for glb in ("body-core", "muscles"):
    za_scene.export([no for no in keep if glb_of[no.name] == glb], os.path.join(OUT_DIR, glb + ".glb"), COMPRESS)

rows = lambda a, digits: [[round(float(x), digits) + 0 for x in row] for row in a]
with open(WARP_OUT, "w") as f:
    json.dump({"kernel": "|r|", "smoothing": female_fit.SMOOTHING, "labels": [l for l, _, _ in pairs],
               "centres": rows(spline["centres"], 6), "weights": rows(spline["weights"], 9),
               "affine": rows(spline["affine"], 9)}, f, separators=(",", ":"))
    f.write("\n")

worst = sorted(zip(residual, [l for l, _, _ in pairs]), reverse=True)[:5]
print("EXPORT_REPORT " + json.dumps({
    "landmarks": len(pairs), "maxResidualMm": round(float(residual.max()) * 1000, 1),
    "worst": [[l, round(float(r) * 1000, 1)] for r, l in worst],
    "femaleHeightM": round(float(female_skin[:, 1].max()), 4), "nodes": len(keep),
    "outsideSkinBeforePull": dict(sorted(outside.items(), key=lambda kv: -kv[1][1]))}))
