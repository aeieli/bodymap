// Shared by the offline renderers in scripts/clips and scripts/og: run a command, and serve dist/ with astro preview.
import { spawn, spawnSync } from 'node:child_process';
import { stat } from 'node:fs/promises';
import { resolve } from 'node:path';

export const ROOT = resolve(import.meta.dirname, '../..');

export function run(command, argv) {
  const result = spawnSync(command, argv, { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
  if (result.status !== 0) throw new Error(`${command} ${argv.join(' ')} failed:\n${result.stderr || result.stdout}`);
  return result.stdout;
}

// Astro 7 runs one preview server per project as a background process and refuses a second one, so a start first stops
// any server left from an earlier run, and stop() goes through astro rather than killing the npx wrapper.
const stopPreview = () => spawnSync('npx', ['astro', 'preview', 'stop'], { cwd: ROOT, stdio: 'ignore' });

/** Starts astro preview on `port` and resolves once `readyPath` answers; call stop() when done. */
export async function startPreview(port, readyPath) {
  const origin = `http://127.0.0.1:${port}`;
  stopPreview();
  const server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(port)], { cwd: ROOT, stdio: 'ignore' });
  const stop = () => {
    server.kill();
    stopPreview();
  };
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      if ((await fetch(`${origin}${readyPath}`)).ok) return { origin, stop };
    } catch {
      // Not listening yet.
    }
    await new Promise((done) => setTimeout(done, 200));
  }
  stop();
  throw new Error(`astro preview did not answer on ${origin}`);
}

/** Tries each quality in `ladder` and keeps the first whose file fits `budget` bytes. */
export async function fit(ladder, budget, encode) {
  for (const quality of ladder) {
    const bytes = await encode(quality);
    if (bytes <= budget) return { bytes, quality };
  }
  throw new Error(`Over budget (${budget} B) even at the last quality step ${ladder.at(-1)}`);
}

export const sizeOf = async (file) => (await stat(file)).size;
