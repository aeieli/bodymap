#!/bin/sh
# Rebuilds public/models/*.glb and the JSON files derived from them. Usage: npm run model:build -- <Z-Anatomy.zip>
set -eu

ZIP=${1:?usage: npm run model:build -- path/to/Z-Anatomy.zip}
BLENDER=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}
WORK=assets-src/z-anatomy

mkdir -p "$WORK" public/models
# Extract only the .blend: the zip also carries Python add-on files that must not run.
unzip -o -q "$ZIP" "Z-Anatomy/Startup.blend" -d "$WORK"

"$BLENDER" --background --factory-startup --disable-autoexec "$WORK/Z-Anatomy/Startup.blend" \
  --python-exit-code 1 --python scripts/model/export_body.py -- public/models

node scripts/model/build_index.mjs
node scripts/model/derive_anchors.mjs
node scripts/model/check-model.mjs
