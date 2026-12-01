import { describe, expect, it } from 'vitest';
import { regionsFor, type ModelSex } from './models';
import { PICKABLE_REGIONS, regionAtPoint } from './region-pick';
import { REGIONS } from './regions';
import type { RegionId, Vec3 } from './types';

const at = (id: keyof typeof REGIONS): Vec3 => REGIONS[id].anchor;
const mirror = ([x, y, z]: Vec3): Vec3 => [-x, y, z];
const pick = (point: Vec3, mesh: string | null) => regionAtPoint(point, mesh, REGIONS, PICKABLE_REGIONS);

describe('regionAtPoint', () => {
  it('picks the right lower belly from its own skin', () => {
    expect(pick(at('rlq'), 'inguinal_region_R')).toBe('rlq');
  });

  it('keeps sided regions apart: the mirror of the right lower belly is the left lower belly', () => {
    expect(pick(mirror(at('rlq')), 'inguinal_region_L')).toBe('llq');
    expect(pick(mirror(at('rlq')), null)).toBe('llq');
  });

  it('maps the right temple and right knee onto regions modelled on the left', () => {
    expect(pick(mirror(at('temple')), 'temporal_region_R')).toBe('temple');
    expect(pick(mirror(at('knee')), 'anterior_region_of_knee_R')).toBe('knee');
  });

  it('splits skin bound to two regions by the nearer anchor', () => {
    expect(pick(at('flank-l'), 'lumbar_region_L')).toBe('flank-l');
    expect(pick(at('lower-back'), 'lumbar_region_L')).toBe('lower-back');
  });

  it('lets the skin that was hit win over a nearer anchor', () => {
    const [g, l] = [at('groin'), at('llq')];
    const nearLlq: Vec3 = [g[0] + 0.6 * (l[0] - g[0]), g[1] + 0.6 * (l[1] - g[1]), g[2] + 0.6 * (l[2] - g[2])];
    expect(pick(nearLlq, null)).toBe('llq');
    expect(pick(nearLlq, 'femoral_triangle_L')).toBe('groin');
  });

  it('never picks the whole body or the dermatome band', () => {
    expect(PICKABLE_REGIONS).not.toContain('whole-body');
    expect(pick(at('skin-dermatome'), 'lateral_region_of_thorax_L')).not.toBe('skin-dermatome');
  });

  it('never gives a back region for a click on the front of the body', () => {
    const [x, y] = at('thigh-back');
    expect(pick([x, y, 0.06], 'anterior_region_of_thigh_L')).not.toBe('thigh-back');
    expect(pick([x, y, -0.09], 'unbound_region_L')).toBe('thigh-back');
  });

  it('picks nothing far from every region on unbound skin', () => {
    expect(pick([0.6, 0.5, 0.5], 'unbound_region_L')).toBeNull();
  });

  it('splits the spine midline strip by height into the upper, middle and lower back', () => {
    const midline = (id: RegionId): Vec3 => [0, at(id)[1], at(id)[2]];
    for (const id of ['upper-back', 'mid-back', 'lower-back'] as const) {
      expect(pick(midline(id), 'vertebral_region_L'), id).toBe(id);
      expect(pick(midline(id), 'vertebral_region_R'), id).toBe(id);
    }
  });

  // Without the shared strip, the ends of the spine would go to the nearer neck and tailbone anchors.
  it('keeps both ends of the spine midline strip on the back regions beside them', () => {
    expect(pick([0, 1.43, -0.11], 'vertebral_region_L')).toBe('upper-back');
    expect(pick([0, 0.975, -0.11], 'vertebral_region_R')).toBe('lower-back');
  });

  it('keeps the shared midline strip out of the patch the anchor and radius come from', () => {
    for (const id of ['upper-back', 'mid-back', 'lower-back'] as const) {
      expect(REGIONS[id].pick).toEqual(['vertebral_region_L', 'vertebral_region_R']);
      expect(REGIONS[id].skin).not.toContain('vertebral_region_L');
    }
  });
});

// The female skin is one mesh named "skin"; the male skin is split into patches, so a click names the patch it hit.
const NEW_REGIONS: readonly RegionId[] = ['breast', 'scapula', 'mid-back', 'forearm', 'sacrum', 'hip', 'thigh-front', 'knee-back', 'shin'];
const SEXES: readonly ModelSex[] = ['male', 'female'];
const hitMesh = (sex: ModelSex, id: RegionId) => (sex === 'female' ? 'skin' : REGIONS[id].skin[0]!);

describe('regionAtPoint on both bodies', () => {
  it('picks every region from a click on its own anchor, on either body', () => {
    for (const sex of SEXES) {
      const regions = regionsFor(sex);
      for (const id of PICKABLE_REGIONS) expect(regionAtPoint(regions[id].anchor, hitMesh(sex, id), regions, PICKABLE_REGIONS), `${sex} ${id}`).toBe(id);
    }
  });

  it('picks the new regions on the right side of the body by mirroring, on either body', () => {
    for (const sex of SEXES) {
      const regions = regionsFor(sex);
      for (const id of NEW_REGIONS) {
        const mesh = sex === 'female' ? 'skin' : REGIONS[id].skin.at(-1)!.replace(/_L$/, '_R');
        expect(regionAtPoint(mirror(regions[id].anchor), mesh, regions, PICKABLE_REGIONS), `${sex} ${id}`).toBe(id);
      }
    }
  });
});
