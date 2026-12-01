import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CARD_SIZE, clipPlan, STILL_SIZE } from '../../src/client/viewer/clip-plan';
import { CLIP_BUDGET, clipManifestSchema } from '../../src/domain/clips';
import { REGIONS } from '../../src/domain/regions';
import { loadContent } from '../../src/i18n/content';

const PUBLIC = resolve(import.meta.dirname, '../../public');
const manifest = clipManifestSchema.parse(JSON.parse(readFileSync(join(PUBLIC, 'clips/manifest.json'), 'utf8')));
const { painTypes } = loadContent('zh');
const size = (url: string) => statSync(join(PUBLIC, url)).size;

describe('public/clips/manifest.json', () => {
  it('has a clip for every pain type and none for a pain type that is gone', () => {
    expect(Object.keys(manifest.pain).sort()).toEqual(painTypes.map((p) => p.id).sort());
  });

  it('matches the current loop of each pain type; rerun npm run clips:build when a pattern changes', () => {
    for (const { id, pattern } of painTypes) {
      expect(manifest.pain[id]?.durationSec, id).toBeCloseTo(clipPlan(pattern, REGIONS).durationSec, 5);
    }
  });

  it('points at files that exist, within budget', () => {
    for (const [id, clip] of Object.entries(manifest.pain)) {
      for (const url of [clip.webm, clip.mp4]) expect(size(url), `${id} ${url}`).toBeLessThanOrEqual(CLIP_BUDGET.clip);
      expect(size(clip.poster), id).toBeLessThanOrEqual(CLIP_BUDGET.poster);
      expect({ width: clip.width, height: clip.height }).toEqual(CARD_SIZE);
    }
    for (const still of Object.values(manifest.body)) {
      expect(size(still.webp), still.webp).toBeLessThanOrEqual(CLIP_BUDGET.still);
      expect({ width: still.width, height: still.height }).toEqual(STILL_SIZE);
    }
  });

  it('keeps the whole folder within budget, with no files the manifest does not name', () => {
    const dir = join(PUBLIC, 'clips');
    const files = readdirSync(dir, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile());
    const named = new Set([
      '/clips/manifest.json',
      ...Object.values(manifest.pain).flatMap((clip) => [clip.webm, clip.mp4, clip.poster]),
      ...Object.values(manifest.body).map((still) => still.webp),
    ]);
    const paths = files.map((entry) => `/${join(entry.parentPath, entry.name).slice(PUBLIC.length + 1)}`);
    expect(paths.filter((path) => !named.has(path))).toEqual([]);
    expect([...named].filter((url) => !existsSync(join(PUBLIC, url)))).toEqual([]);
    expect(paths.reduce((sum, path) => sum + size(path), 0)).toBeLessThanOrEqual(CLIP_BUDGET.total);
  });
});
