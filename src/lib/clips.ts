import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { clipManifestSchema, type ClipManifest } from '../domain/clips';

let cached: ClipManifest | null | undefined;

/**
 * The pre-rendered clip manifest from Stage 4c, read at build time. Pages built before the clips exist get null and
 * fall back to their CSS frames, so no page ever points at missing media.
 */
export function loadClipManifest(): ClipManifest | null {
  if (cached !== undefined) return cached;
  const file = join(process.cwd(), 'public', 'clips', 'manifest.json');
  if (!existsSync(file)) return (cached = null);
  const manifest = clipManifestSchema.parse(JSON.parse(readFileSync(file, 'utf8')));
  const files = [
    ...Object.values(manifest.pain).flatMap((clip) => [clip.webm, clip.mp4, clip.poster]),
    ...Object.values(manifest.body).map((still) => still.webp),
  ];
  const missing = files.filter((url) => !existsSync(join(process.cwd(), 'public', url)));
  if (missing.length > 0) throw new Error(`public/clips/manifest.json names missing files: ${missing.join(', ')}`);
  return (cached = manifest);
}
