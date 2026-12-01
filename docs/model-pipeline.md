# Model pipeline

The site's 3D body comes from the Z-Anatomy Blender file. One command turns that file into two GLBs and three JSON files that the site reads. The GLB coordinates are the domain's body-space coordinates, so `src/domain/regions.ts` and the 3D viewer share one coordinate system.

## Rebuild the model from the zip

You need Blender 5.2 at `/Applications/Blender.app` (set `BLENDER` to use another path) and Node.js 24 (see `.nvmrc`).

1. Download the source, about 87 MB. Keep it outside the repository or under the gitignored `research/samples/`.

	```sh
	mkdir -p research/samples/z-anatomy-official
	curl -L -o research/samples/z-anatomy-official/Z-Anatomy.zip \
		https://github.com/Z-Anatomy/Models-of-human-anatomy/raw/master/Z-Anatomy.zip
	```

2. Install dependencies and run the pipeline.

	```sh
	npm ci
	npm run model:build -- research/samples/z-anatomy-official/Z-Anatomy.zip
	```

	The run takes about 35 seconds and ends with a line that starts with `check:model ok`.

3. Run the site checks.

	```sh
	npm test
	npm run check
	npm run build
	```

4. To look at the result, run `npm run preview` and open `http://localhost:4321/dev/model/`. Add `?region=rlq` (or any `RegionId`) to open one region.

`scripts/model/build.sh` runs these steps in order:

1. `unzip` extracts only `Z-Anatomy/Startup.blend` into the gitignored `assets-src/z-anatomy/`. The zip also holds Python add-on files, and the pipeline never extracts them.
2. Blender runs `scripts/model/export_body.py` with `--background --factory-startup --disable-autoexec`. The `.blend` contains a `z-anatomy.py` text block. Autoexec stays off so that script never runs.
3. `scripts/model/build_index.mjs` reads both GLBs and writes `src/domain/model-index.json`.
4. `scripts/model/derive_anchors.mjs` reads the skin meshes in `body-core.glb` and `src/domain/region-binding.json`, and writes `src/domain/region-anchors.json`.
5. `scripts/model/check-model.mjs` checks the result. `npm run check:model` runs the same check alone.

The pipeline is deterministic. A second run on the same zip leaves `git status` clean.

## Outputs

| File | Contents | Size | Triangles |
|---|---|---|---|
| `public/models/body-core.glb` | Skin regions, skeleton, organs, nerves. The page loads it first. | 1.88 MB (budget 3 MB) | 462,093 |
| `public/models/muscles.glb` | Muscles. Load it when a region needs a muscle. | 2.04 MB (budget 4 MB) | 433,227 |
| `public/models/LICENSE.txt` | The license and the full upstream credits. | | |
| `src/domain/model-index.json` | `{nodeName: {system, source, sourceName, centroid, bboxMin, bboxMax, triangles}}` for all 1,106 nodes in both GLBs. `sourceName` is the Z-Anatomy name. | | |
| `src/domain/region-anchors.json` | `{RegionId: {anchor, radius}}`, generated. | | |

`body-core.glb` holds 37,031 skin, 175,677 skeleton, 68,348 organ, and 181,037 nerve triangles.

`src/domain/region-binding.json` is the hand-maintained input: for each `RegionId`, the `skin` region nodes that cover it and the `deep` organ, muscle, bone, and nerve nodes under it. A region can also list `pick` nodes: skin strips it shares with other regions. A click on a `pick` strip chooses the nearest anchor among the regions that list it. `pick` nodes are not part of the region's patch, so they change neither its anchor nor its radius, and the female binding has none. `regions.ts` reads `anchor` and `radius` from `region-anchors.json` and `skin` and `deep` from `region-binding.json`. Names and `side` stay in TypeScript.

Both GLBs use Draco compression. Blender's glTF exporter writes Draco directly. Meshopt from the same meshes measured 3.27 MB for `body-core.glb`, over its budget. three's `DRACOLoader` finds its decoder through `import.meta.url`, so Vite copies the decoder from `node_modules/three` into `/_astro/`. The site loads it from its own origin with no CDN and no files under `public/`.

## Coordinate convention

The GLB space is the domain's body space:

- Units are metres. The model keeps its real scale.
- `y` is up. The lowest skin vertex (the sole) is at `y = 0`. The highest skin vertex is at `y = 1.7095`, so the measured height without hair is 1.71 m.
- `+z` is the front of the body.
- `+x` is the body's left. In a front view, the body's left is on the viewer's right.
- `x = 0` is the midline and `z = 0` is the source file's coronal origin, both unchanged from Z-Anatomy.

`export_body.py` bakes each object's world matrix into its vertices and adds a lift of 0.38 mm so the soles sit at `y = 0`. The glTF exporter's y-up conversion maps Blender `(x, y, z)` to `(x, z, -y)`. Every node has an identity transform, so a vertex position in the GLB is a body-space position.

## What the export keeps

| System | Source | Kept | Decimate ratio |
|---|---|---|---|
| `skin` | collection `9:` | All region meshes except hair, eyelashes, and eyebrows. The `SOLIDIFY` modifier is off, so each region is one surface. | 0.6 |
| `skeleton` | collection `1:` | All bones. | 0.3 |
| `organ` | collections `5:`, `6:`, `8:` | Liver, gallbladder, stomach, duodenum, jejunum, oesophagus, pancreas, spleen, four colon parts, appendix, kidneys, ureters, bladder, trachea, five lung lobes, and the four heart chambers. | 0.6 |
| `nerve` | collection `7:` | Sciatic, tibial, fibular, sural, saphenous, and the lumbar-plexus branches. Brachial plexus, median, ulnar, radial, musculocutaneous, axillary, and the medial cutaneous nerves of the arm. Intercostal nerves, spinal nerve roots, and the trigeminal nerve with its ophthalmic, maxillary, and inferior alveolar branches. | 0.5 |
| `muscle` | collection `4:` | All muscles except bursae, fasciae, sheaths, retinacula, aponeuroses, ligaments, and septa. | 0.3 for rectus abdominis, the obliques, transversus abdominis, and the back muscles. 0.2 for all others. |

Text labels and muscle insertion markers are never exported. Subdivision modifiers are off. Each node carries `extras.za_name` (the Z-Anatomy name, for example `Kidney.l`) and `extras.system`. Node names are lowercase ASCII with `_L` and `_R` side suffixes, for example `kidney_L`.

## What check:model enforces

`npm run check:model` checks the male and the female model. `MODEL_SETS` in `scripts/model/glb.mjs` lists each model's files, budgets, index, binding, anchors, and license. It exits with status 1 if any of these is true for either model:

- A node name in the binding is missing from that model's index, or a `skin` entry is not a skin node.
- An anchor is more than 2 cm from the nearest skin vertex of that model.
- The anchors differ from what `derive_anchors.mjs` (male) or `derive_female.mjs` (female) would write. For the female model the binding is checked the same way.
- The index lists a node that no GLB has, or misses one that a GLB has.
- A GLB is over its budget: male `body-core.glb` 3,000,000 bytes, female `body-core.glb` 3,500,000 bytes, `muscles.glb` 4,000,000 bytes.
- A shipped node's source name matches `earPattern` in `scripts/model/exclusions.json`.
- A female node's source name matches `externalGenitalPattern`.
- The model's `LICENSE.txt` is missing.

`scripts/model/check-model.test.ts` runs the checker on the real files and on four fixtures in `scripts/model/fixtures/` that must fail, two for each sex.

## How anchors are derived

For each region, `derive_anchors.mjs` takes the area-weighted centroid of the region's skin meshes. The anchor is the closest point on those meshes to the centroid, moved 5 mm out along that triangle's normal. The radius is the radius of a disc with the same area as the meshes.

Two regions need a rule of their own:

- `whole-body` has no skin meshes. Its anchor is the front skin point straight ahead of the centroid of all skin, at `y = 0.98`, 4 cm below the navel. Its radius is half the body height.
- `skin-dermatome` uses `lateral_region_of_thorax_L`: a thoracic dermatome band on the body's left, with `intercostal_nerves_L` as its deep node.

Regions without a side in their id bind to the body's left: `temple`, `face-jaw`, `eye`, `ear`, `breast`, `scapula`, `elbow`, `forearm`, `buttock`, `hip`, `thigh-front`, `thigh-back`, `knee`, `knee-back`, `shin`, `calf`, `ankle-foot`, `heel`, and `groin`.

The regions added in Stage 8 use skin patches that no region used before:

| Region | `skin` |
|---|---|
| `breast` | `mammary_region_L` |
| `scapula` | `scapular_region_L` |
| `mid-back` | `infrascapular_region_L`, `infrascapular_region_R` |
| `forearm` | `anterior_region_of_forearm_L`, `posterior_region_of_forearm_L`, `medial_border_of_forearm_L`, `lateral_border_of_forearm_L` |
| `sacrum` | `sacral_region_L`, `sacral_region_R` |
| `hip` | `hip_region_L` |
| `thigh-front` | `anterior_region_of_thigh_L` |
| `knee-back` | `posterior_region_of_knee_L`, `popliteal_fossa_L` |
| `shin` | `anterior_region_of_leg_L` |

The spine has no region of its own. Z-Anatomy's `vertebral_region_L` and `vertebral_region_R` form a strip about 3 cm wide on each side of the midline, from the top of the shoulder blades (`y = 1.436`) to the top of the sacrum (`y = 0.971`). A region has one anchor and one radius, so a spine region would glow at mid-back height for a neck, chest-level or low-back problem. The strip is instead a `pick` strip of `upper-back`, `mid-back`, and `lower-back`: a click on it chooses the one of those three at the height of the click. Without it, clicks at the top of the strip went to `neck` and clicks at the bottom to `sacrum`.

Known limits of the current binding:

- `upper-back`, `mid-back`, and `lower-back` each cover a left and a right patch with the midline `vertebral_region` strip between them, so each anchor lands on the medial edge of one patch, about 3 cm from the spine.
- `shin` uses `anterior_region_of_leg_L`, which wraps round to the inner side of the leg. Its anchor is on the inner front of the shin, where the tibia lies under the skin, and its `z` is just below 0, because the lower leg stands behind the body's `z = 0` plane.
- `flank-l` and `flank-r` combine `lateral_region_of_abdomen_*` with `lumbar_region_*`. Z-Anatomy has no posterolateral flank region, and the lateral abdomen alone sits in front of the kidney.
- `heel` uses `heel_region_L`. Its closest point to the centroid is on the sole, so the anchor sits under the heel at `y = -0.0006`.
- `arm-l-inner` uses `medial_bicipital_groove_L`. The model's arms hang with that groove facing the trunk, so its `side` is `both`.
- The export has no eyeball and no brain. `eye` shows the orbicularis oculi and the ophthalmic nerve, and `head` shows the skull bones.

## Licensing

The GLBs are adapted from Z-Anatomy and released under CC BY-SA 4.0. `public/models/LICENSE.txt` holds the license, both upstream attribution strings, and the list of changes. Show both attribution strings wherever the models or renderings of them appear. `/dev/model/` shows them in its footer.

The site's code and text are separate works and are not under CC BY-SA. Keep that separation:

- Serve the model as the separate files `body-core.glb` and `muscles.glb`. Do not inline model data into JavaScript bundles.
- Keep the GLBs downloadable at their URLs. Draco is not a technical restriction, because the decoder is public.

The export leaves out these parts of Z-Anatomy:

- The inner ear, which is CC BY-NC-SA 4.0 (University of Dundee). The middle ear (ossicles and tympanic membrane) goes with it, because the `.blend` does not say which ear parts came from that source. `earPattern` in `scripts/model/exclusions.json` lists the names, and `check:model` fails if one ships.
- The brain ("Brainder" and "White matter", no stated license). No brain structure matches the organ and nerve allowlists in `export_body.py`.
- Kidney internals. Only `Kidney.l` and `Kidney.r` are exported. The model research report (`research/3d-models.md`, section 3.1) found their geometry matches BodyParts3D, not the CC BY-NC kidney model in the Z-Anatomy credits.
- Wikipedia definition texts.

Do not commit `Z-Anatomy.zip` or `Startup.blend`. `research/samples/` and `assets-src/` are gitignored.

## External genitalia

Whether the site shows external genitalia is an open question. `externalGenitalPattern` in `scripts/model/exclusions.json` names them. The female export never ships a matching node, and `check:model` enforces that. The male export is unchanged and still ships the skin regions `urogenital_region_L` and `urogenital_region_R`, which hold the male external genitalia. A viewer can hide them by matching node source names (`sourceName` in the index, `za_name` in the GLB extras) against the pattern.

## Female model

The female body is a second, separate build. Its sources, licensing analysis, and the options that were rejected are in `research/female-model.md`.

### Rebuild it

Build the male model first, because the female anchors start from the male anchors.

```sh
npm run model:build -- research/samples/z-anatomy-official/Z-Anatomy.zip
npm run model:build:female -- research/samples/z-anatomy-official/Z-Anatomy.zip
npm run model:previews:female
```

`scripts/model/build_female.sh` runs these steps:

1. `fetch_hra.sh` downloads the 22 HRA female reference organs listed in `scripts/model/hra-files.txt` into the gitignored `research/samples/hra/`, one request a second. Each file must match its pinned SHA-256. Files already there are not downloaded again. The largest is 48 MB, and the total is about 101 MB.
2. Blender runs `scripts/model/export_female.py` on `Startup.blend`, with the same flags as the male export. The script builds the Z-Anatomy parts with `za_scene.py`, imports the HRA files, fits the Z-Anatomy parts into the female body, and writes `public/models/female/body-core.glb`, `public/models/female/muscles.glb`, and `scripts/model/female-warp.json`.
3. `build_index.mjs --sex female` writes `src/domain/model-index.female.json`.
4. `derive_female.mjs` writes `src/domain/region-anchors.female.json` and `src/domain/region-binding.female.json`.
5. `check-model.mjs` checks both models.

The run takes about a minute. A second run leaves `git status` clean.

`npm run model:previews:female` renders `docs/img/female/*.png` with Blender's workbench renderer. Look at them after a change to the fit. The PNGs are not byte-identical between runs, so commit them only when the model changed.

### Outputs

| File | Contents | Size | Triangles |
|---|---|---|---|
| `public/models/female/body-core.glb` | Skin, skeleton, organs, nerves. | 2.59 MB (budget 3.5 MB) | 497,740 |
| `public/models/female/muscles.glb` | Muscles. | 2.06 MB (budget 4 MB) | 433,226 |
| `public/models/female/LICENSE.txt` | The license and the attribution for HRA, NLM, Z-Anatomy, and BodyParts3D. | | |
| `scripts/model/female-warp.json` | The spline's landmark labels, centres, weights, and affine part. | 58 KB | |

`body-core.glb` holds 40,004 skin, 189,836 skeleton, 86,863 organ, and 181,037 nerve triangles. The coordinate convention is the male one: metres, `y` up, soles at `y = 0`, `+z` front, `+x` the body's left. The female body is 1.658 m tall. Its sacrum is on `x = 0` at the depth of the male sacrum. The arms hang about 45 degrees from the body, against about 15 degrees in the male model.

These 15 nodes come from HRA. Their extras hold `source: "HRA"` and `source_name`, the HRA nodes they were merged from:

| Node | HRA source |
|---|---|
| `skin` | `VH_F_skin`, decimated to 15 % |
| `hip_bone_L`, `hip_bone_R` | the compact bone of the ilium, ischium, and pubis on that side |
| `sacrum`, `coccyx` | `VH_F_sacrum`, `VH_F_coccyx` |
| `uterus` | the anterior and posterior walls, fundus, and cervix |
| `ovary_L`, `ovary_R` | `VH_F_left_ovary`, `VH_F_right_ovary` |
| `uterine_tube_L`, `uterine_tube_R` | all segments of each fallopian tube |
| `urinary_bladder` | the base and dome of the bladder |
| `kidney_L`, `kidney_R` | the kidney capsule |
| `ureter_L`, `ureter_R` | the ureter |

They keep the Z-Anatomy node names where Z-Anatomy has the same part, so a binding that names `kidney_L` or `sacrum` works on both bodies. The other 849 nodes are Z-Anatomy parts with their usual names and `source: "Z-Anatomy"`.

### How the Z-Anatomy parts are fitted

`scripts/model/female_fit.py` measures about 690 landmark pairs, each measured the same way on both bodies, and solves a thin-plate spline through them. The landmarks are spine discs, the pelvis, long bones, the sternum, thoracic and abdominal organs, the head, the arms, hands and fingers, the feet, and rings of skin points around the limbs and the sides and back of the trunk. The front of the trunk has no landmarks, so breast and belly fat do not pull the ribs and organs forward. The spline moves every Z-Anatomy vertex. Z-Anatomy parts that HRA replaces (hip bones, sacrum, coccyx, kidneys, ureters, bladder) serve as landmarks and are not exported.

After the spline, a few parts still stick out of the female skin by up to 1.5 cm, mostly where the female outline differs most from the male one: the lateral thigh, the fingers, the forearm. `export_female.py` moves every Z-Anatomy vertex that is outside the skin, or less than 3 mm inside it, to 3 mm inside the nearest skin face. If a vertex is more than 3 cm outside, the fit is wrong and the export stops. The `EXPORT_REPORT` line lists the parts that were moved and how far they were outside.

`research/female-model.md` lists what this fit approximates.

### Female anchors and binding

`derive_female.mjs` moves each male anchor with the same spline, which it evaluates from `female-warp.json`. It snaps the anchor to the nearest point of the female skin and moves it 5 mm out along that triangle's normal. `breast` is the exception: the spline has no landmarks on the front of the trunk, and the nearest skin point to the moved male anchor lies on the outer edge of the breast, towards the armpit. Its anchor is the front-most female skin vertex within 6 cm sideways and 8 cm up or down of the moved anchor, on the same side of the body, which is the top of the breast. The radius is the radius of a disc with the area of the region's male skin patch after the spline. `whole-body` uses the male rule on the female skin.

The female skin is one mesh, so every region's `skin` list is empty. The viewer's glow is distance-based and does not need skin patches. Each region's `deep` list is the male list plus these female additions, from `FEMALE_DEEP` in `derive_female.mjs`:

| Region | Added |
|---|---|
| `suprapubic` | `uterus` |
| `llq` | `ovary_L`, `uterine_tube_L` |
| `rlq` | `ovary_R`, `uterine_tube_R` |

`derive_female.mjs` fails if a male deep node is missing from the female model.

### Using it from the site

`src/domain/models.ts` exports `MODELS`, keyed by `'male'` and `'female'`. Each entry has the URLs of `core`, `muscles`, and `license`, and the parsed `anchors` and `binding`. `muscles` is `null` for a body without a muscle layer. Both bodies currently have one. `regionsFor(sex)` returns `REGIONS` with that body's anchors, radii, and bound nodes. `regionsFor('male')` equals `REGIONS`.

The pre-rendered clips in `public/clips/` stay male. The capture page that renders them is under `src/pages/`, and the clip pipeline has no option to choose the body.

### Female licensing

The female GLBs combine HRA (CC BY 4.0) and Z-Anatomy (CC BY-SA 4.0), so they are released under CC BY-SA 4.0. `public/models/female/LICENSE.txt` holds the HRA attribution with the creators and the version URL of each reference organ, the NLM credit line ("Courtesy of the U.S. National Library of Medicine"), the Z-Anatomy and BodyParts3D attribution strings, and the list of changes. Show the female attribution wherever the female model or renderings of it appear. The rules for keeping the site's code separate from the model files are the same as for the male model.

## The dev page

`src/pages/dev/model.astro` is a pipeline check, not the site's viewer. It has `noindex, nofollow` and no links to it. When Stage 5 adds a sitemap, exclude `/dev/`.

The page loads `body-core.glb`. Pick a region and it turns the region's skin meshes blue over a translucent skin, shows the region's `deep` nodes, and loads `muscles.glb` the first time a region needs a muscle. A red dot marks the anchor and a wire sphere shows the radius. The status line counts bound nodes that the loaded GLBs lack.

Screenshots from Chrome, taken on `npm run preview`:

- `rlq`, front view: `inguinal_region_R` on the body's right, with the ascending colon and appendix. ![rlq](img/dev-model-rlq.jpg)
- `lower-back`, back view: both lumbar regions, L1 to L5, and the lumbar back muscles from `muscles.glb`. ![lower-back](img/dev-model-lower-back.jpg)
- `chest-l`, front-left view: `pectoral_region_L`, the left lung lobes, the left ventricle, and pectoralis major. ![chest-l](img/dev-model-chest-l.jpg)
