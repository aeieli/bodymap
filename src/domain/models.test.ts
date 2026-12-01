import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MODELS, regionsFor, type ModelSex } from './models';
import { PICKABLE_REGIONS, regionAtPoint } from './region-pick';
import { REGIONS } from './regions';
import { REGION_IDS } from './types';

const SEXES: readonly ModelSex[] = ['male', 'female'];
const publicFile = (url: string) => `public${url}`;

describe('MODELS', () => {
  it('ships every file a model names, with its license next to it', () => {
    for (const sex of SEXES) {
      const { core, muscles, license } = MODELS[sex];
      for (const url of [core, muscles, license]) if (url) expect(existsSync(publicFile(url)), url).toBe(true);
      expect(license.replace(/LICENSE\.txt$/, '')).toBe(core.replace(/body-core\.glb$/, ''));
    }
  });

  it('places and binds every region on both bodies', () => {
    for (const sex of SEXES) {
      expect(Object.keys(MODELS[sex].anchors).sort()).toEqual([...REGION_IDS].sort());
      expect(Object.keys(MODELS[sex].binding).sort()).toEqual([...REGION_IDS].sort());
    }
  });

  it('gives the male body exactly the regions the rest of the site uses', () => {
    expect(regionsFor('male')).toEqual(REGIONS);
  });

  it('binds only nodes the female model has, and shows the uterus and ovaries under the lower abdomen', () => {
    const index = JSON.parse(readFileSync('src/domain/model-index.female.json', 'utf8')) as Record<string, unknown>;
    const female = regionsFor('female');
    for (const region of Object.values(female)) for (const name of [...region.skin, ...region.deep]) expect(index, name).toHaveProperty([name]);
    expect(female.suprapubic.deep).toContain('uterus');
    expect(female.llq.deep).toContain('ovary_L');
    expect(female.rlq.deep).toContain('ovary_R');
    expect(regionsFor('male').suprapubic.deep).not.toContain('uterus');
  });

  // A mirrored or flipped fit would move left anchors to the right or front anchors to the back.
  it('keeps the female anchors on the same sides of the body as the region says', () => {
    const female = regionsFor('female');
    for (const r of Object.values(female)) {
      if (r.side === 'front') expect(r.anchor[2], r.id).toBeGreaterThan(0);
      if (r.side === 'back') expect(r.anchor[2], r.id).toBeLessThan(0);
    }
    expect(female['shoulder-l'].anchor[0]).toBeGreaterThan(0);
    expect(female['shoulder-r'].anchor[0]).toBeLessThan(0);
    expect(female.ruq.anchor[0]).toBeLessThan(0);
    expect(female.llq.anchor[0]).toBeGreaterThan(0);
    const y = (id: keyof typeof female) => female[id].anchor[1];
    expect(y('head')).toBeGreaterThan(y('chest-center'));
    expect(y('chest-center')).toBeGreaterThan(y('periumbilical'));
    expect(y('periumbilical')).toBeGreaterThan(y('suprapubic'));
    expect(y('knee')).toBeGreaterThan(y('ankle-foot'));
  });

  // The female body is 5 cm shorter with a lower, wider pelvis; male anchors there would glow and frame beside her body.
  it('places the pelvic regions on the female body, not where the male anchors are', () => {
    const female = regionsFor('female');
    const male = regionsFor('male');
    for (const id of ['suprapubic', 'rlq', 'llq', 'groin', 'buttock'] as const) {
      const [a, b] = [female[id].anchor, male[id].anchor];
      expect(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), id).toBeGreaterThan(0.03);
    }
  });

  it('picks the lower belly regions from clicks on the one-piece female skin', () => {
    const female = regionsFor('female');
    for (const id of ['rlq', 'llq', 'suprapubic', 'periumbilical', 'groin'] as const) {
      expect(regionAtPoint(female[id].anchor, 'skin', female, PICKABLE_REGIONS)).toBe(id);
    }
  });
});
