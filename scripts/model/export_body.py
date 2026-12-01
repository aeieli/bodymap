# Z-Anatomy Startup.blend -> public/models/{body-core,muscles}.glb in the domain's body space.
# Run through scripts/model/build.sh; Blender must be started with
#   --background --factory-startup --disable-autoexec <Startup.blend> --python export_body.py -- <out_dir> [--raw]
# --raw writes uncompressed GLBs (for inspecting compression choices).
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import za_scene

argv = sys.argv[sys.argv.index("--") + 1:]
OUT_DIR = argv[0]
COMPRESS = "--raw" not in argv

made, glb_of, report = za_scene.build()
for glb in ("body-core", "muscles"):
    za_scene.export([no for no in made if glb_of[no.name] == glb], os.path.join(OUT_DIR, glb + ".glb"), COMPRESS)

print("EXPORT_REPORT " + json.dumps(report))
