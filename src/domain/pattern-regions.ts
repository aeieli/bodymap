import type { Pattern, RegionId } from './types';

/** Every region a pattern touches, in the order it names them, without repeats. */
export function patternRegions(pattern: Pattern): RegionId[] {
  const ids: RegionId[] = (() => {
    switch (pattern.kind) {
      case 'radiate':
      case 'lancinate':
        return [...pattern.path];
      case 'referred':
        return [pattern.source, ...pattern.targets];
      case 'migrate':
        return [pattern.from, pattern.to];
      default:
        return [pattern.region];
    }
  })();
  return [...new Set(ids)];
}

/** Where the person feels the pain: a referred pattern hurts at its targets, not at the organ it comes from. */
export function feltRegions(pattern: Pattern): RegionId[] {
  return pattern.kind === 'referred' ? [...new Set(pattern.targets)] : patternRegions(pattern);
}
