#!/bin/sh
# Rebuilds public/models/female/*.glb, scripts/model/female-warp.json and the female index, anchors and binding.
# Needs the male model built first (the female anchors start from the male ones).
# Usage: npm run model:build:female -- <Z-Anatomy.zip> [hra_dir]
set -eu

ZIP=${1:?usage: npm run model:build:female -- path/to/Z-Anatomy.zip [hra_dir]}
HRA=${2:-research/samples/hra}
BLENDER=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}
WORK=assets-src/z-anatomy

sh scripts/model/fetch_hra.sh "$HRA"
mkdir -p "$WORK" public/models/female
# Extract only the .blend: the zip also carries Python add-on files that must not run.
unzip -o -q "$ZIP" "Z-Anatomy/Startup.blend" -d "$WORK"

"$BLENDER" --background --factory-startup --disable-autoexec "$WORK/Z-Anatomy/Startup.blend" \
  --python-exit-code 1 --python scripts/model/export_female.py -- "$HRA" public/models/female scripts/model/female-warp.json

node scripts/model/build_index.mjs --sex female
node scripts/model/derive_female.mjs
node scripts/model/check-model.mjs
