import type { Source } from '../domain/types';

/** Publisher names for a one-line sources note: the part of each title before its first colon, once each. */
export function publishers(sources: readonly Source[]): string[] {
  const names = sources.map(({ title }) => {
    const head = title.split(/[:：]/)[0]!.trim();
    return head.replace(/^默沙东诊疗手册.*$/, '默沙东诊疗手册').replace(/^MSD Manual .*$/, 'MSD Manuals');
  });
  return [...new Set(names)];
}
