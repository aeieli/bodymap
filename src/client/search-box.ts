import { search, type SearchEntry, type SearchKind } from '../domain/search';
import { guideForLocale } from './blood-pressure-guide';
import { pageLocale } from './locale';
import { loadSearchIndex } from './search-index';
import { fill } from '../i18n/format';
import { interpretReading, looksLikeBloodPressure, parseBloodPressure, type BloodPressureGuide, type ReadingCopy } from '../lib/blood-pressure';

// Layout writes the search box's strings for the page's language into #search-strings.
interface SearchStrings {
  kinds: Record<SearchKind, string>;
  empty: string;
  unavailable: string;
  /** label is a template with {reading} and {band}; the guide comes from the edition’s BP record. */
  bloodPressure: ReadingCopy & { label: string; kind: string; href: string; invalid: string };
}

/** One row of the result list. */
interface Hit {
  label: string;
  kind: string;
  hint: string;
  href: string;
}
const strings = JSON.parse(document.getElementById('search-strings')?.textContent ?? '{}') as SearchStrings;

const hitOf = (entry: SearchEntry): Hit => ({ label: entry.label, kind: strings.kinds[entry.kind], hint: entry.hint, href: entry.href });

// A typed reading like 150/95 is answered on the spot: which band it falls in, opening the blood pressure page on it.
function readingHit(text: string, guide: BloodPressureGuide): Hit | null {
  const reading = parseBloodPressure(text);
  if (!reading) return null;
  const bp = strings.bloodPressure;
  const { label, action } = interpretReading(reading, guide, bp, bp.label);
  return { label: [label, action].filter(Boolean).join(' '), kind: bp.kind, hint: '', href: `${bp.href}?reading=${reading.pair}` };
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
export function mountSearch(root: HTMLElement, guide = guideForLocale(pageLocale)): void {
  const input = root.querySelector('input')!;
  const list = root.querySelector<HTMLUListElement>('[role="listbox"]')!;
  const form = root.closest('form');
  let results: Hit[] = [];
  let active = -1;
  let query = '';
  let pending: Promise<void> | null = null;
  let movement = 0;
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
    query = '';
    pending = null;
    movement = 0;
    results = [];
    list.replaceChildren();
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    setActive(-1);
  };

  const show = (hits: Hit[], message?: string) => {
    results = hits;
    list.replaceChildren();
    if (message) {
      const empty = document.createElement('li');
      empty.className = 'empty';
      empty.role = 'presentation';
      empty.textContent = message;
      list.append(empty);
    } else {
      results.forEach((entry, i) => list.append(option(entry, `${list.id}-${i}`)));
    }
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    setActive(results.length ? (movement % results.length + results.length) % results.length : -1);
    movement = 0;
  };

  const render = (text: string) => {
    close();
    if (!text) return;
    query = text;
    const reading = readingHit(text, guide);
    if (reading) {
      show([reading]);
      return;
    }
    if (looksLikeBloodPressure(text)) {
      show([], strings.bloodPressure.invalid);
      return;
    }

    const current = revision;
    pending = loadSearchIndex().then(
      (index) => {
        if (current !== revision) return;
        pending = null;
        const hits = search(index, text).map(hitOf);
        show(hits, hits.length ? undefined : fill(strings.empty, { text }));
      },
      () => {
        if (current !== revision) return;
        pending = null;
        query = ''; // Let the next input, focus or submit retry.
        show([], strings.unavailable);
      },
    );
  };

  const ensureCurrent = () => {
    const text = input.value.trim();
    if (text !== query) render(text);
  };

  const go = async () => {
    ensureCurrent();
    const submitted = revision;
    const request = pending;
    if (request) await request;
    if (revision !== submitted || query !== input.value.trim() || pending) return;
    const target = results[active];
    if (target) location.assign(target.href);
  };

  input.addEventListener('input', ensureCurrent);
  input.addEventListener('focus', ensureCurrent);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!input.value.trim()) return;
      ensureCurrent();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      if (pending) {
        event.preventDefault();
        movement += step;
      } else if (results.length) {
        event.preventDefault();
        setActive((active + step + results.length) % results.length);
      }
    } else if (event.key === 'Escape') {
      if (!list.hidden || pending) event.preventDefault();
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
  const scope = form ?? root;
  scope.addEventListener('focusout', (event) => {
    if (!scope.contains(event.relatedTarget as Node | null)) close();
  });
}

for (const root of document.querySelectorAll<HTMLElement>('[data-search]')) mountSearch(root);
