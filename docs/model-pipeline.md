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
| `src/domain/model-index.json` | `{nodeName: {system, zaName, centroid, bboxMin, bboxMax, triangles}}` for all 1,106 nodes in both GLBs. | | |
| `src/domain/region-anchors.json` | `{RegionId: {anchor, radius}}`, generated. | | |

`body-core.glb` holds 37,031 skin, 175,677 skeleton, 68,348 organ, and 181,037 nerve triangles.

`src/domain/region-binding.json` is the hand-maintained input: for each `RegionId`, the `skin` region nodes that cover it and the `deep` organ, muscle, bone, and nerve nodes under it. `regions.ts` reads `anchor` and `radius` from `region-anchors.json` and `skin` and `deep` from `region-binding.json`. Names and `side` stay in TypeScript.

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

`npm run check:model` exits with status 1 if any of these is true:

- A node name in `region-binding.json` is missing from `model-index.json`, or a `skin` entry is not a skin node.
- An anchor in `region-anchors.json` is more than 2 cm from the nearest skin vertex.
- `region-anchors.json` differs from what `derive_anchors.mjs` would write from the current binding.
- `model-index.json` lists a node that no GLB has, or misses one that a GLB has.
- `body-core.glb` is over 3,000,000 bytes, or `muscles.glb` is over 4,000,000 bytes.
- A shipped node has a `za_name` that matches `earPattern` in `scripts/model/exclusions.json`.
- `public/models/LICENSE.txt` is missing.

`scripts/model/check-model.test.ts` runs the checker on the real files and on two fixtures in `scripts/model/fixtures/` that must fail.

## How anchors are derived

For each region, `derive_anchors.mjs` takes the area-weighted centroid of the region's skin meshes. The anchor is the closest point on those meshes to the centroid, moved 5 mm out along that triangle's normal. The radius is the radius of a disc with the same area as the meshes.

Two regions need a rule of their own:

- `whole-body` has no skin meshes. Its anchor is the front skin point straight ahead of the centroid of all skin, at `y = 0.98`, 4 cm below the navel. Its radius is half the body height.
- `skin-dermatome` uses `lateral_region_of_thorax_L`: a thoracic dermatome band on the body's left, with `intercostal_nerves_L` as its deep node.

Regions without a side in their id bind to the body's left: `temple`, `face-jaw`, `eye`, `ear`, `elbow`, `buttock`, `thigh-back`, `knee`, `calf`, `ankle-foot`, `heel`, and `groin`.

Known limits of the current binding:

- `lower-back` covers `lumbar_region_L` and `lumbar_region_R`. Z-Anatomy separates them with a midline `vertebral_region` that runs the length of the spine, so the anchor lands on the medial edge of the left patch, 3 cm left of the spine.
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

## The dev page

`src/pages/dev/model.astro` is a pipeline check, not the site's viewer. It has `noindex, nofollow` and no links to it. When Stage 5 adds a sitemap, exclude `/dev/`.

The page loads `body-core.glb`. Pick a region and it turns the region's skin meshes blue over a translucent skin, shows the region's `deep` nodes, and loads `muscles.glb` the first time a region needs a muscle. A red dot marks the anchor and a wire sphere shows the radius. The status line counts bound nodes that the loaded GLBs lack.

Screenshots from Chrome, taken on `npm run preview`:

- `rlq`, front view: `inguinal_region_R` on the body's right, with the ascending colon and appendix. ![rlq](img/dev-model-rlq.jpg)
- `lower-back`, back view: both lumbar regions, L1 to L5, and the lumbar back muscles from `muscles.glb`. ![lower-back](img/dev-model-lower-back.jpg)
- `chest-l`, front-left view: `pectoral_region_L`, the left lung lobes, the left ventricle, and pectoralis major. ![chest-l](img/dev-model-chest-l.jpg)
