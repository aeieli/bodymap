#!/bin/sh
# Renders docs/img/female/*.png from the shipped female model: the whole body, the pelvis without skin, and the
# region anchors. Usage: npm run model:previews:female
set -eu

BLENDER=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}
OUT=docs/img/female
render() { "$BLENDER" --background --factory-startup --disable-autoexec --python-exit-code 1 --python scripts/model/render_previews.py -- "$@" > /dev/null; }

render "$OUT" body public/models/female/body-core.glb
render "$OUT" pelvis public/models/female/body-core.glb --focus 0,0.88,0,0.36 --hide skin,muscle,nerve \
  --only '^(hip_bone|sacrum|coccyx|vertebra_l|femur|uterus|ovary|uterine_tube|urinary_bladder|ureter|kidney|sigmoid_colon|descending_colon|ascending_colon|vermiform_appendix)' 
render "$OUT" anchors public/models/female/body-core.glb --anchors src/domain/region-anchors.female.json --hide muscle,nerve
render "$OUT" muscles public/models/female/body-core.glb public/models/female/muscles.glb --hide nerve
ls -la "$OUT"
