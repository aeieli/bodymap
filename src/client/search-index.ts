import type { SearchEntry } from '../domain/search';

let index: Promise<SearchEntry[]> | undefined;

/** Share the localized index across the page, and allow another attempt after a failed request. */
export function loadSearchIndex(): Promise<SearchEntry[]> {
  const { indexUrl } = JSON.parse(document.getElementById('search-strings')!.textContent!) as { indexUrl: string };
  return index ??= fetch(indexUrl)
    .then(async (response) => {
      if (!response.ok) throw new Error(`Search index returned ${response.status}`);
      return (await response.json()) as SearchEntry[];
    })
    .catch((error: unknown) => {
      index = undefined;
      throw error;
    });
}
