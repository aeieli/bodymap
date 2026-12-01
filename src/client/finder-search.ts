import { searchTarget } from '../domain/search';
import { parseBloodPressure } from '../lib/blood-pressure';
import { loadSearchIndex } from './search-index';

/** Resolve the SearchAction query using the same index as the page's search box. */
export async function finderSearchTarget(params: URLSearchParams, href: (path: string) => string): Promise<string | null> {
  const query = params.get('q')?.trim();
  if (!query) return null;
  const reading = parseBloodPressure(query);
  if (reading) return href(`/vital/blood-pressure/?reading=${reading.systolic}/${reading.diastolic}`);
  return searchTarget(await loadSearchIndex(), query);
}
