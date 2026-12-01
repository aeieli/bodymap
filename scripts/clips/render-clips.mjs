// Renders every pain type's loop and the body stills with the live 3D viewer, through /dev/clip/ in headless Chrome,
// and writes public/clips/ and its manifest.json. Usage: npm run clips:build [-- --only id,id --out dir]
import { spawn, spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright-core';
import { CLIP_BUDGET as BUDGET, clipManifestSchema } from '../../src/domain/clips.ts';

const ROOT = resolve(import.meta.dirname, '../..');
const PUBLIC = join(ROOT, 'public');
const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const CWEBP = '/opt/homebrew/bin/cwebp';
const PORT = 4329;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const PAGES = 3;
const KB = 1024;

// Quality ladders: the first setting whose file fits the budget wins.
const VP9_CRF = [30, 34, 38, 42, 46, 50];
const X264_CRF = [21, 24, 27, 30, 33, 36];
const POSTER_Q = [80, 72, 64, 56];
const STILL_Q = [84, 78, 72, 66, 60];

const { values: args } = parseArgs({ options: { only: { type: 'string' }, out: { type: 'string' } } });
const only = args.only?.split(',');
if (only && !args.out) throw new Error('--only renders a subset and needs --out <dir>; the manifest always covers every pain type.');

function run(command, argv) {
  const result = spawnSync(command, argv, { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
  if (result.status !== 0) throw new Error(`${command} ${argv.join(' ')} failed:\n${result.stderr || result.stdout}`);
  return result.stdout;
}

async function startPreview() {
  const server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(PORT)], {
    cwd: ROOT,
    stdio: 'ignore',
  });
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      if ((await fetch(`${ORIGIN}/dev/clip/`)).ok) return server;
    } catch {
      // Not listening yet.
    }
    await new Promise((done) => setTimeout(done, 200));
  }
  server.kill();
  throw new Error(`astro preview did not answer on ${ORIGIN}`);
}

async function open(browser, query) {
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1200, height: 1600 }, reducedMotion: 'no-preference' });
  await page.goto(`${ORIGIN}/dev/clip/?${query}`);
  await page.waitForFunction(() => document.body.dataset.ready || document.body.dataset.error, null, { timeout: 60_000 });
  const error = await page.evaluate(() => document.body.dataset.error);
  if (error) throw new Error(`/dev/clip/?${query}: ${error}`);
  return page;
}

async function capture(page, t, file) {
  const url = await page.evaluate((time) => window.clipCapture.render(time), t);
  await writeFile(file, Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'));
}

async function fit(ladder, budget, encode) {
  for (const quality of ladder) {
    const bytes = await encode(quality);
    if (bytes <= budget) return { bytes, quality };
  }
  throw new Error(`Over budget (${budget} B) even at the last quality step ${ladder.at(-1)}`);
}

// bitexact keeps the WebM muxer from writing random track and segment ids, so a rebuild with no change changes no file.
const COLOR = ['-fflags', '+bitexact', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
const TO_YUV = ['-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p'];

async function encodeClip(frames, fps, base) {
  const input = ['-y', '-loglevel', 'error', '-framerate', fps.toFixed(6), '-i', join(frames, '%04d.png'), ...TO_YUV, ...COLOR, '-an'];
  const webm = await fit(VP9_CRF, BUDGET.clip, async (crf) => {
    run(FFMPEG, [...input, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', String(crf), '-deadline', 'good', '-cpu-used', '1', '-row-mt', '1', `${base}.webm`]);
    return (await stat(`${base}.webm`)).size;
  });
  const mp4 = await fit(X264_CRF, BUDGET.clip, async (crf) => {
    run(FFMPEG, [...input, '-c:v', 'libx264', '-preset', 'veryslow', '-crf', String(crf), '-profile:v', 'high', '-movflags', '+faststart', `${base}.mp4`]);
    return (await stat(`${base}.mp4`)).size;
  });
  return { webm, mp4 };
}

async function encodeWebp(png, file, ladder, budget) {
  return fit(ladder, budget, async (q) => {
    run(CWEBP, ['-quiet', '-q', String(q), '-m', '6', '-sharp_yuv', png, '-o', file]);
    return (await stat(file)).size;
  });
}

async function renderPain(browser, id, out, scratch) {
  const page = await open(browser, `pain=${encodeURIComponent(id)}`);
  const { plan, pixelWidth, pixelHeight } = await page.evaluate(() => window.clipCapture);
  const frames = join(scratch, id);
  await mkdir(frames);
  for (let i = 0; i < plan.frameCount; i++) {
    await capture(page, (i * plan.durationSec) / plan.frameCount, join(frames, `${String(i).padStart(4, '0')}.png`));
  }
  const posterPng = join(frames, 'poster.png');
  await capture(page, plan.posterSec, posterPng);
  await page.close();

  const base = join(out, 'pain', id);
  const { webm, mp4 } = await encodeClip(frames, plan.frameCount / plan.durationSec, base);
  const poster = await encodeWebp(posterPng, `${base}.webp`, POSTER_Q, BUDGET.poster);
  console.log(
    `${id.padEnd(26)} ${plan.durationSec.toFixed(2).padStart(5)} s ${String(plan.frameCount).padStart(3)} fr  ` +
      `webm ${(webm.bytes / KB).toFixed(0).padStart(3)} KB (crf ${webm.quality})  mp4 ${(mp4.bytes / KB).toFixed(0).padStart(3)} KB (crf ${mp4.quality})  ` +
      `poster ${(poster.bytes / KB).toFixed(0).padStart(2)} KB`,
  );
  return {
    webm: `/clips/pain/${id}.webm`,
    mp4: `/clips/pain/${id}.mp4`,
    poster: `/clips/pain/${id}.webp`,
    width: pixelWidth / 2,
    height: pixelHeight / 2,
    durationSec: Number(plan.durationSec.toFixed(6)),
  };
}

async function renderStill(browser, view, out, scratch) {
  const page = await open(browser, `body=${view}`);
  const { pixelWidth, pixelHeight } = await page.evaluate(() => window.clipCapture);
  const png = join(scratch, `body-${view}.png`);
  await capture(page, 0, png);
  await page.close();
  const { bytes, quality } = await encodeWebp(png, join(out, 'body', `${view}.webp`), STILL_Q, BUDGET.still);
  console.log(`body ${view.padEnd(21)} webp ${(bytes / KB).toFixed(0)} KB (q ${quality})`);
  return { webp: `/clips/body/${view}.webp`, width: pixelWidth / 2, height: pixelHeight / 2 };
}

/** Runs `work` over `items` on `width` workers, keeping the results in item order. */
async function pool(items, width, work) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: width }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await work(items[i]);
      }
    }),
  );
  return results;
}

async function sizeOf(dir) {
  let total = 0;
  for (const entry of await readdir(dir, { withFileTypes: true, recursive: true })) {
    if (entry.isFile()) total += (await stat(join(entry.parentPath, entry.name))).size;
  }
  return total;
}

async function main() {
  console.log('Building the site…');
  run('npx', ['astro', 'build']);
  const server = await startPreview();
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const scratch = await mkdtemp(join(tmpdir(), 'bodymap-clips-'));
  const out = args.out ? resolve(args.out) : join(PUBLIC, 'clips.next');
  try {
    await rm(out, { recursive: true, force: true });
    await mkdir(join(out, 'pain'), { recursive: true });
    await mkdir(join(out, 'body'), { recursive: true });

    const index = await open(browser, '');
    const { ids, body } = await index.evaluate(() => window.clipCapture);
    await index.close();
    const wanted = only ?? ids;
    const unknown = wanted.filter((id) => !ids.includes(id));
    if (unknown.length > 0) throw new Error(`Unknown pain types: ${unknown.join(', ')}`);

    const clips = await pool(wanted, PAGES, (id) => renderPain(browser, id, out, scratch));
    const stills = await pool(body, PAGES, (view) => renderStill(browser, view, out, scratch));
    if (only) return;

    const manifest = clipManifestSchema.parse({
      pain: Object.fromEntries(wanted.map((id, i) => [id, clips[i]])),
      body: Object.fromEntries(body.map((view, i) => [view, stills[i]])),
    });
    await writeFile(join(out, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
    const total = await sizeOf(out);
    console.log(`Total ${(total / KB / KB).toFixed(2)} MB`);
    if (total > BUDGET.total) throw new Error(`public/clips would be ${total} B, over the ${BUDGET.total} B budget`);

    const live = join(PUBLIC, 'clips');
    await rm(live, { recursive: true, force: true });
    await rename(out, live);
  } finally {
    await browser.close();
    server.kill();
    await rm(scratch, { recursive: true, force: true });
    if (!args.out) await rm(join(PUBLIC, 'clips.next'), { recursive: true, force: true });
  }
}

await main();
