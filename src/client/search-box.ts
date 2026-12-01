import { search, type SearchEntry, type SearchKind } from '../domain/search';
import { fill } from '../i18n/format';
import { gradeBloodPressure, parseBloodPressure } from '../lib/blood-pressure';

// Layout writes the search box's strings for the page's language into #search-strings.
interface SearchStrings {
  indexUrl: string;
  kinds: Record<SearchKind, string>;
  empty: string;
  /** label is a template with {reading} and {band}; bands are the blood pressure page's band labels in order. */
  bloodPressure: { label: string; kind: string; bands: string[]; href: string };
}

/** One row of the result list. */
interface Hit {
  label: string;
  kind: string;
  hint: string;
  href: string;
}
const strings = JSON.parse(document.getElementById('search-strings')?.textContent ?? '{}') as SearchStrings;

let entries: SearchEntry[] | null = null;
let pendingIndex: Promise<SearchEntry[]> | null = null;

function loadIndex(): Promise<SearchEntry[]> {
  return pendingIndex ??= fetch(strings.indexUrl)
    .then(async (response) => {
      if (!response.ok) throw new Error(`Search index returned ${response.status}`);
      entries = (await response.json()) as SearchEntry[];
      return entries;
    })
    .finally(() => { pendingIndex = null; });
}

const hitOf = (entry: SearchEntry): Hit => ({ label: entry.label, kind: strings.kinds[entry.kind], hint: entry.hint, href: entry.href });

// A typed reading like 150/95 is answered on the spot: which band it falls in, opening the blood pressure page on it.
function readingHit(text: string): Hit | null {
  const reading = parseBloodPressure(text);
  if (!reading) return null;
  const { band } = gradeBloodPressure(reading);
  const shown = `${reading.systolic}/${reading.diastolic}`;
  const bp = strings.bloodPressure;
  return { label: fill(bp.label, { reading: shown, band: bp.bands[band] ?? '' }), kind: bp.kind, hint: '', href: `${bp.href}?reading=${shown}` };
}

function option(entry: Hit, id: string): HTMLLIElement {
  const item = document.createElement('li');
  item.role = 'option';
  item.id = id;
  item.ariaSelected = 'false';
  const link = document.createElement('a');
  link.href = entry.href;
  link.tabIndex = -1;
  const main = document.createElement('span');
  main.className = 'main';
  const label = document.createElement('span');
  label.className = 'label';
  label.textContent = entry.label;
  const kind = document.createElement('span');
  kind.className = 'kind';
  kind.textContent = entry.kind;
  main.append(label, kind);
  link.append(main);
  if (entry.hint) {
    const hint = document.createElement('span');
    hint.className = 'hint';
    hint.textContent = entry.hint;
    link.append(hint);
  }
  item.append(link);
  return item;
}

/** Wires one search box: a combobox input and its listbox of results. */
export function mountSearch(root: HTMLElement): void {
  const input = root.querySelector('input')!;
  const list = root.querySelector<HTMLUListElement>('[role="listbox"]')!;
  const form = root.closest('form');
  let results: Hit[] = [];
  let active = -1;
  let revision = 0;

  const setActive = (next: number) => {
    active = next;
    [...list.children].forEach((child, i) => child.setAttribute('aria-selected', String(i === active)));
    const current = list.children[active];
    if (current) input.setAttribute('aria-activedescendant', current.id);
    else input.removeAttribute('aria-activedescendant');
  };

  const close = () => {
    revision++;
    results = [];
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    setActive(-1);
  };

  const render = async () => {
    const text = input.value.trim();
    if (!text) {
      close();
      return;
    }
    const current = ++revision;
    const index = entries ?? await loadIndex().catch(() => null);
    if (current !== revision) return;

    const reading = readingHit(text);
    if (!index && !reading) return;
    results = [...(reading ? [reading] : []), ...search(index ?? [], text).map(hitOf)];
    list.replaceChildren();
    if (results.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'empty';
      empty.role = 'presentation';
      empty.textContent = fill(strings.empty, { text });
      list.append(empty);
    } else {
      results.forEach((entry, i) => list.append(option(entry, `${list.id}-${i}`)));
    }
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    setActive(results.length ? 0 : -1);
  };

  const go = async () => {
    if (!results.length) {
      const next = revision + 1;
      await render();
      if (next !== revision) return;
    }
    const target = results[Math.max(active, 0)];
    if (target) location.assign(target.href);
  };

  input.addEventListener('input', () => void render());
  input.addEventListener('focus', () => { if (input.value.trim()) void render(); });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (list.hidden) void render();
      if (!results.length) return;
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((active + step + results.length) % results.length);
    } else if (event.key === 'Escape') {
      if (!list.hidden) event.preventDefault();
      close();
    } else if (event.key === 'Enter' && !form) {
      event.preventDefault();
      void go();
    }
  });
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    void go();
  });
  list.addEventListener('pointerdown', (event) => event.preventDefault());
  root.addEventListener('focusout', (event) => {
    if (!root.contains(event.relatedTarget as Node | null)) close();
  });
}

for (const root of document.querySelectorAll<HTMLElement>('[data-search]')) mountSearch(root);
