# 3D pain viewer

`src/client/viewer/` draws the body from `public/models/*.glb` and paints the `HotSpot[]` that `evaluate()` returns. The viewer knows which regions a pattern names and whether a press drives it (`playback.ts`). It holds no other pain logic.

## Use it on a page

```astro
---
import BodyViewer from '../components/BodyViewer.astro';
---
<BodyViewer pattern={painType.pattern} label="放射痛的三维演示" />
```

Props: `pattern`, `focus` (extra regions to frame), `layers` (`{skin, skeleton, organs, nerves, muscles}`), `view` (`front`, `back` or `side`), `height` (CSS length), `label` (canvas text alternative, required), `pickable` (a click on the skin dispatches `bodyviewer:pick` with a `RegionId` or `null`, and pointer movement dispatches `bodyviewer:hover`), `controls` (`full` or `views`), `sexToggle` (the 男 / 女 switch, shared across pages through `src/client/sex.ts`: URL `sex=m|f`, then localStorage; a viewer with the switch shows the chosen body, the others show the male body). Children render over the canvas, for captions and cards.

The component waits for first paint and an idle moment, then loads three.js and `body-core.glb` once the viewer comes within 400 px of the viewport. Until then it shows the Stage 4c body poster from `public/clips/manifest.json`, or a silhouette when there is no manifest. Without WebGL 2 the poster stays and a status line says the model cannot show. The toolbar holds pause, press (for tender and rebound patterns), the three views and the layers popover. The © button opens the page's single attribution popover (`CreditsPopover.astro`).

The figure also dispatches `bodyviewer:facing` with the side of the body the camera looks at (`front`, `back`, `left` or `right`) whenever it changes: from the view buttons, from an orbit past about 55 degrees, or from a reframe. A programmatic turn reports where it is heading, so a turn from front to back never reports a side on the way. `facingFor()` in `framing.ts` holds the current facing 10 degrees past each diagonal so an orbit near one does not flicker. The view buttons follow the facing too.

Page scripts get the viewer with `whenViewer(figure)` from `src/client/viewer-ready.ts`. A page that calls `setPattern` dispatches `bodyviewer:changed` on the figure afterwards, so the view buttons and the press button follow the new pattern.

## The BodyViewer class

```ts
const viewer = new BodyViewer();
await viewer.mount(canvas, { pattern, focus, layers, view, theme, sex, onPressChange, onPick, onHover });
viewer.setPattern(pattern | null);
viewer.focus(regionIds);
viewer.setLayers({ nerves: true });
viewer.setView('back');
viewer.press(); viewer.release();   // the keyboard path for tender and rebound
viewer.setHighlight([{ region: 'rlq', level: 0.6 }]);  // steady light on top of the pattern; each light fades in and out
viewer.pulse('rlq');             // one swell of light on a region, to confirm a pick
viewer.setPaused(true);
await viewer.setSex('female');   // resolves once the female body replaced the male one
viewer.dispose();
```

Read-only: `view`, `facing`, `pressed`, `pressable`, `paused`, `currentSpots`, `getLayers()`.

`onPick` fires when a pointer goes down and up within 6 px and 600 ms; the viewer raycasts the visible skin and maps the hit to a region with `regionAtPoint` in `src/domain/region-pick.ts`.

## How it renders

- **One WebGL context per page.** `hub.ts` owns one offscreen `WebGLRenderer` and the loaded geometry. Each viewer renders into it and copies the result onto its own 2D canvas. The viewer under the pointer, else the last-used viewer that is at least half visible, else the most visible viewer animates. The other viewers keep their strongest still frame (`stillSpots()`), which is also the reduced-motion frame.
- **Glow.** `glow-shader.ts` adds 16 spot uniforms to the skin, nerve and organ materials through `onBeforeCompile`. Each fragment tints toward the spot's hue by world-space distance: a Gaussian for `glow`, a thin band at the radius for `ring`. Because the glow uses distance, a spot on the back of the thigh also lights the sciatic nerve under it.
- **Referred pain.** The `sourceMesh` organ is drawn after the see-through layers, opaque, and its colour follows the strongest `source` spot.
- **Camera.** `framing.ts` picks the view from the regions' sides and fits their anchors and radii. Critically damped springs (`spring.ts`, response `SPRING.camera` = 0.45 s from `src/client/motion.ts`) move the camera. A new focus starts from the current camera position and velocity.
- **Dragging.** OrbitControls runs without damping, so the body turns exactly as far as the pointer moves. On release the camera keeps the drag's angular speed over its last 100 ms and slows by a factor of e every 0.18 s (at most 6 rad/s, so a fast flick carries on about 60 degrees). Grabbing the body stops the spin. A view button or a reframe during a spin takes over its speed, capped by `noOvershoot()` so the turn never swings past its view.
- **Light changes.** `setHighlight()` lights fade in and out on a critically damped spring (`SPRING.light`, 0.16 s); a viewer that is off screen, or reduced motion, sets them at once. A new pattern from `setPattern()` fades its light in the same way. A steady pattern on the same region (the finder's step-3 glow) is retuned in place: it keeps its place in the breath and glides to the new level. Layers that appear or disappear crossfade from the previous frame over 200 ms.
- **Two bodies.** `sex` picks the body at mount and `setSex()` switches it. The viewer takes that body's files from `MODELS[sex]` and its anchors, radii and bound nodes from `regionsFor(sex)` (`src/domain/models.ts`), so hot spots, framing, the press target and click-to-region all follow the body on screen. A switch keeps the pattern, the view side and the layers. The old body stays until the new one is loaded, then its last frame fades out over the new one for 320 ms; the crossfade stays with reduced motion, because it does not move anything. If the download takes longer than 300 ms, the status line says the body is loading, and if it fails, that the model did not load (`onLoadStateChange` reports what the reader last asked for: the body shown and the muscles layer). Grabbing the body during a layer crossfade ends the crossfade, and `renderAt()` settles every light first, so captures never show a fade in progress. The hub counts the viewers showing each body; when none shows one, its geometry leaves the GPU and the parsed arrays stay cached, so switching back costs an upload, not a download.
- **Pausing.** The loop stops when nothing changed for 30 frames, when the tab is hidden, and for viewers outside the viewport.

## Palette

The test in `palette.test.ts` holds every hue to 3:1 against the background, the floor and the translucent skin of its theme.

| Hue | Light base | Light core | Dark base | Dark core |
|---|---|---|---|---|
| ache | `#D9541A` | `#F08A3C` | `#F07A3A` | `#FFB27A` |
| sharp | `#E0283C` | `#FF9A8C` | `#FF4F5E` | `#FFC2B8` |
| source | `#8A4FD8` | `#C9A8F5` | `#A97CF0` | `#DCC8FA` |

Light theme: background `#FFFFFF`, floor `#EAF4FB`, skin `#DCE6EE` at 30 % opacity, skeleton `#EFE8D8`, nerves `#E9D27C`. Dark theme applies only on pages whose `color-scheme` allows dark.

## The gallery

`/dev/pain-gallery/` (noindex) shows one viewer per pattern kind. Screenshots from Chrome on `npm run preview`, two frames per moving kind:

![gallery](img/viewer/gallery.jpg)

| Kind | Frames |
|---|---|
| radiate | ![](img/viewer/radiate-a.jpg) ![](img/viewer/radiate-b.jpg) |
| referred | ![](img/viewer/referred-a.jpg) ![](img/viewer/referred-b.jpg) |
| rebound (idle, pressed, released, later) | ![](img/viewer/rebound-idle.jpg) ![](img/viewer/rebound-pressed.jpg) ![](img/viewer/rebound-released.jpg) ![](img/viewer/rebound-later.jpg) |

The other kinds are in `docs/img/viewer/`. `radiate.gif` and `rebound.gif` there are made from the viewer canvas at 80 ms per frame.

## Pre-rendered clips

Cards and thumbnails use looping videos that this viewer renders offline through `frameNow()` and `renderAt()`. See [Pre-rendered pain clips](clips.md).
