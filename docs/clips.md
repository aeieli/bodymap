# Pre-rendered pain clips

`public/clips/` holds a short looping video of every pain type and three stills of the body. The live 3D viewer renders all of them offline, so a card looks like the viewer without running WebGL.

## Why the cards use video

A page such as the symptom finder shows ten pain cards at once, and the home page and the directory show more as thumbnails. The hub in `src/client/viewer/hub.ts` keeps one WebGL context per page and animates one viewer at a time. Ten live cards would show one moving card and nine still frames. A 30 KB video per card moves every card and costs no GPU time. The video comes from the same engine, with the same light, palette, and model, so a card and the live viewer on the next page match.

The body stills are first-paint placeholders for the hero viewer. They have the hero's size and the live viewer's whole-body framing, so the swap to live 3D does not move anything.

## Rebuild the clips

Rebuild after a pain type's `pattern` changes, after a change to `CLIP_SHOTS`, or after a change to the viewer's look. `scripts/clips/clips.test.ts` fails when a pain type has no clip or when a clip's length no longer matches its pattern.

1. Make sure Google Chrome is installed in `/Applications`, and `ffmpeg` and `cwebp` are in `/opt/homebrew/bin`.
2. Run `npm run clips:build`.
3. Look at a few posters and at the first, middle, and last frames of a few clips.
4. Run `npm test`, then commit `public/clips/`.

The script builds the site, starts `astro preview` on port 4329, and opens `/dev/clip/` in headless Chrome through `playwright-core`. For each pain type it renders every frame as a PNG at 2x, encodes the frames, and writes the poster. It writes into `public/clips.next/` and replaces `public/clips/` only after every file fits its budget and `manifest.json` passes `clipManifestSchema`. A failed run leaves the committed clips as they were. A full run takes about 40 seconds.

To try a framing, open the capture page on `npm run preview`:

```
/dev/clip/?pain=colic&regions=flank-l,periumbilical&view=front&zoom=1.2&t=3
```

`t` holds one clip time on screen. `regions`, `view`, `zoom`, and `nerves=1` override the shot. Write the result into `CLIP_SHOTS` in `src/client/viewer/clip-plan.ts`. To render a few clips without touching `public/clips/`, run `npm run clips:build -- --only colic,tenderness --out <dir>`.

## Files and budgets

| File | Format | Size | Budget |
|---|---|---|---|
| `pain/<id>.webm` | VP9, yuv420p, BT.709, no audio | 240×168 CSS, encoded at 480×336 | 200 KB |
| `pain/<id>.mp4` | H.264 High, yuv420p, BT.709, `faststart`, no audio | 240×168 CSS, encoded at 480×336 | 200 KB |
| `pain/<id>.webp` | poster, lossy WebP | 480×336 | 40 KB |
| `body/{front,back,side}.webp` | lossy WebP | 560×760 CSS, encoded at 1120×1520 | 120 KB |
| the whole folder | | | 8 MB |

`CLIP_BUDGET` in `src/domain/clips.ts` holds these numbers. The script tries a list of quality settings for each file and keeps the best one that fits. At the time of writing every clip fits at the best setting, and the folder is about 1.5 MB.

`manifest.json` follows `clipManifestSchema`. `width` and `height` are CSS pixels. `durationSec` is the loop length.

## How a clip loops

`src/client/viewer/clip-plan.ts` decides the loop. A clip is one period of the pattern, repeated until it is at least 2.4 s long, sampled at 24 frames per second. The frame after the last frame is the first frame again, and `clip-plan.test.ts` checks that for every pain type.

| Kind | Period |
|---|---|
| `steady` | `breatheSec` |
| `pulse` | one beat, `60 / bpm` |
| `colic`, `referred`, `squeeze`, `spread` | `periodSec` |
| `radiate` | `travelSec` |
| `burn` | 10 s, the shortest span in which the flicker's 7.3, 11.9, and 17.1 Hz terms all complete whole cycles |
| `lancinate` | two flash slots, `2 × meanGapSec`. A flash never crosses a slot edge, so both ends are dark. |
| `migrate` | `durationSec` plus the viewer's hold. The viewer fades the frame out and in across the restart. |
| `tender` | a scripted press: rest 0.6 s, press until 2.0 s, rest until 3.2 s |
| `rebound` | a scripted press: rest 0.6 s, press until 2.2 s, release, then two decay constants (3 s) |

The poster is the brightest frame. Four kinds use a set moment instead. `radiate` uses 70 % of the way along its path. `migrate` uses the middle of the move. `tender` uses the middle of the press, and `rebound` uses the moment of release.

Pain-type variants and the per-disease patterns have no clips. Pages that show them use the live viewer.

## Viewer API for capture

These `BodyViewer` methods exist for the capture page. Pages do not need them.

- `frameNow(regionIds, view?, zoom = 1)` frames exactly these regions at once, with no spring, and keeps the camera through resizes.
- `renderAt({ t, input, press })` draws the frame at viewer time `t` with this press input and press-marker depth. It ignores the wall clock and the hub's choice of which viewer animates.
- `loaded()` resolves when `muscles.glb` is in, for regions that need it.
