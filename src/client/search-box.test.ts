import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SearchEntry } from '../domain/search';
import { STEPS } from '../domain/finder-flow';
import { loadBaseContent } from '../domain/schema';
import { localize, overlayFiles } from '../i18n/content';
import { gradeBloodPressure } from '../lib/blood-pressure';
import { mountBloodPressureForm } from './blood-pressure-form';
import { ui } from '../i18n/ui';

// Start with the elements the scripts wire up. Events use Node's EventTarget.
class ElementStub extends EventTarget {
  attributes = new Map<string, string>();
  children: ElementStub[] = [];
  dataset: Record<string, string> = {};
  href = '';
  id = '';
  hidden = true;
  textContent = '';
  value = '';
  style = { setProperty() {} };
  parentElement: ElementStub | null = null;
  scrollWidth = 0;
  clientWidth = 0;
  append(...children: ElementStub[]) {
    for (const child of children) child.parentElement = this;
    this.children.push(...children);
  }
  replaceChildren(...children: ElementStub[]) {
    this.children = [];
    this.append(...children);
  }
  contains(child: ElementStub | null): boolean {
    return child === this || this.children.some((element) => element.contains(child));
  }
  closest() { return this.parentElement; }
  setAttribute(name: string, value: string) { this.attributes.set(name, value); }
  removeAttribute(name: string) { this.attributes.delete(name); }
  toggleAttribute() {}
  querySelector(_selector: string) { return new ElementStub(); }
  querySelectorAll() { return []; }
}

// Deliberately fictional local bands. Reversing display order also catches accidental index matching.
const base = loadBaseContent();
const overlay = structuredClone(overlayFiles('en'));
const record = overlay.vitals['blood-pressure'] as Record<string, unknown>;
record.bands = ['upper', 'baseline'].map((id) => ({
  id, label: `Fixture ${id}`, range: id, severity: 'normal', feelings: [], regions: [],
}));
record.bpRule = { defaultBand: null, thresholds: [{ band: 'upper', match: 'any', systolic: { min: 130 }, diastolic: { min: 85 } }] };
record.devices = [];
const local = localize(base, 'en', overlay).vitals.find((v) => v.id === 'blood-pressure')!;
const guide = { rule: local.bpRule!, bandIds: local.bands.map((b) => b.id) };
const strings = {
  indexUrl: '/search-index/en.json',
  kinds: ui('en').site.search.kinds,
  empty: ui('en').site.search.empty,
  unavailable: ui('en').site.search.unavailable,
  bloodPressure: { label: '{reading} · {band}', kind: 'Reading', bands: local.bands.map((b) => b.label), actions: { upper: 'Call the fixture emergency service.' }, unclassified: '{reading} is unclassified. Contact your doctor if unwell.', invalid: ui('en').vital.page.check.invalid, href: '/vital/blood-pressure/' },
};
const entries = [
  { id: 'chest-pain', kind: 'symptom', label: 'Chest pain', hint: '', href: '/find/?s=chest-pain', terms: ['chestpain'] },
  { id: 'cough', kind: 'symptom', label: 'Cough', hint: '', href: '/find/?s=cough', terms: ['chestycough'] },
  { id: 'chest-tightness', kind: 'symptom', label: 'Chest tightness', hint: '', href: '/find/?s=chest-tightness', terms: ['tightnessinchest'] },
  { id: 'gout', kind: 'disease', label: 'Gout', hint: '', href: '/disease/gout/', terms: ['gout'] },
] satisfies SearchEntry[];

const indexResponse = () => new Response(JSON.stringify(entries));
const fetchIndex = vi.fn<typeof fetch>();
const assign = vi.fn();
const replace = vi.fn();

beforeEach(() => {
  vi.resetModules();
  fetchIndex.mockReset();
  assign.mockClear();
  replace.mockClear();
  vi.stubGlobal('fetch', fetchIndex);
  vi.stubGlobal('location', { assign, replace, href: 'https://bodymap.test/', search: '' });
  vi.stubGlobal('document', {
    documentElement: { lang: 'en' },
    getElementById: (id: string) => id === 'search-strings' ? { textContent: JSON.stringify(strings) } : null,
    querySelectorAll: () => [],
    createElement: () => new ElementStub(),
  });
});

afterEach(() => vi.unstubAllGlobals());

async function searchBox() {
  const form = new ElementStub();
  const root = new ElementStub();
  const submit = new ElementStub();
  const input = new ElementStub();
  const list = new ElementStub();
  list.id = 'search-list';
  form.append(root, submit);
  root.append(input, list);
  root.querySelector = vi.fn((selector?: string) => selector === 'input' ? input : list);
  const { mountSearch } = await import('./search-box');
  mountSearch(root as unknown as HTMLElement, guide);
  return {
    input, list,
    type(value: string) {
      input.value = value;
      input.dispatchEvent(new Event('input'));
    },
    press(key: string) {
      const event = Object.assign(new Event('keydown', { cancelable: true }), { key });
      input.dispatchEvent(event);
      return event;
    },
    submit() {
      // Deliver focusout to both its search-root listener and its form listener as bubbling would.
      for (const element of [root, form]) {
        element.dispatchEvent(Object.assign(new Event('focusout'), { relatedTarget: submit }));
      }
      form.dispatchEvent(new Event('submit', { cancelable: true }));
    },
  };
}

function readingForm(search = '') {
  const form = new ElementStub();
  const top = new ElementStub();
  const bottom = new ElementStub();
  const result = new ElementStub();
  const copy = new ElementStub();
  copy.textContent = JSON.stringify({ ...ui('en').vital.page.check, ...strings.bloodPressure });
  const fields: Record<string, ElementStub> = { '[data-top]': top, '[data-bottom]': bottom, '[data-check-result]': result, '[data-check-strings]': copy };
  form.querySelector = (key) => fields[key!]!;
  const select = vi.fn();
  mountBloodPressureForm(form as unknown as HTMLFormElement, search, guide, select);
  return { top, bottom, result, select };
}

describe('site search', () => {
  it.each([[130, 85], [118, 85]])('agrees with the reading form and finder for %i/%i', async (top, bottom) => {
    const pair = `${top}/${bottom}`;
    const zh = base.vitals.find((v) => v.id === 'blood-pressure')!;
    expect(zh.bands.length).not.toBe(local.bands.length);
    expect(gradeBloodPressure({ systolic: top, diastolic: bottom }, zh.bpRule!).band).toBe('high-normal');
    const box = await searchBox();
    box.type(pair);
    const link = box.list.children[0]!.children[0]!;
    expect(link.children[0]!.children[0]!.textContent).toBe(`${pair} · Fixture upper Call the fixture emergency service.`);
    const { finderSearchTarget } = await import('./finder-search');
    expect(await finderSearchTarget(new URLSearchParams({ q: pair }), (path) => path)).toBe(link.href);

    const form = readingForm(new URL(link.href, 'https://bodymap.test').search);
    expect(guide.bandIds[form.select.mock.lastCall![0]]).toBe('upper');
    expect(form.result.textContent).toContain('Fixture upper. Call the fixture emergency service.');
    form.top.value = '80';
    form.bottom.value = '45';
    form.bottom.dispatchEvent(new Event('input'));
    expect(form.select).toHaveBeenLastCalledWith(-1);
    box.type('80/45');
    const neutral = '80/45 is unclassified. Contact your doctor if unwell.';
    expect(form.result.textContent).toBe(neutral);
    expect(box.list.children[0]!.children[0]!.children[0]!.children[0]!.textContent).toBe(neutral);
  });

  it.each(['120,75/60', '140/110,5', '90/140', '120.0/80', '1e2/80'])('shows the invalid reading message for %s in search and the form', async (pair) => {
    const box = await searchBox();
    box.type(pair);
    expect(box.list.children[0]?.textContent).toBe(strings.bloodPressure.invalid);
    expect(box.input.attributes.has('aria-activedescendant')).toBe(false);
    const { finderSearchTarget } = await import('./finder-search');
    expect(await finderSearchTarget(new URLSearchParams({ q: pair }), (path) => path)).toBeNull();
    expect(fetchIndex).not.toHaveBeenCalled();

    const form = readingForm();
    [form.top.value, form.bottom.value] = pair.split('/') as [string, string];
    form.bottom.dispatchEvent(new Event('change'));
    expect(form.result.textContent).toBe(strings.bloodPressure.invalid);
    expect(form.select).toHaveBeenLastCalledWith(-1);
    expect(readingForm(`?reading=${encodeURIComponent(pair)}`).result.textContent).toBe(strings.bloodPressure.invalid);
  });

  it('keeps the typed digits in search, the reading URL and the form result', async () => {
    const box = await searchBox();
    box.type('１５０／０９５');
    const link = box.list.children[0]!.children[0]!;
    expect(link.children[0]!.children[0]!.textContent).toContain('１５０/０９５');
    const form = readingForm(new URL(link.href, 'https://bodymap.test').search);
    expect([form.top.value, form.bottom.value]).toEqual(['１５０', '０９５']);
    expect(form.result.textContent).toContain('１５０/０９５');
  });

  it('answers blood pressure locally and clears the previous hit before a failing text lookup', async () => {
    const box = await searchBox();
    box.type('150/95');
    expect(fetchIndex).not.toHaveBeenCalled();
    expect(box.input.attributes.get('aria-activedescendant')).toBe('search-list-0');

    const request = Promise.withResolvers<Response>();
    fetchIndex.mockReturnValueOnce(request.promise);
    box.type('gout');
    expect(box.list.hidden).toBe(true);
    expect(box.list.children).toHaveLength(0);
    expect(box.input.attributes.has('aria-activedescendant')).toBe(false);
    box.submit();
    request.reject(new Error('offline'));
    await vi.waitFor(() => expect(box.list.children[0]?.textContent).toBe(strings.unavailable));
    expect(assign).not.toHaveBeenCalled();

    fetchIndex.mockResolvedValueOnce(indexResponse());
    box.submit();
    await vi.waitFor(() => expect(assign).toHaveBeenCalledWith('/disease/gout/'));
  });

  it.each([['ArrowDown', 1], ['ArrowUp', 2]])('applies %s pressed during the first fetch', async (key, position) => {
    const request = Promise.withResolvers<Response>();
    fetchIndex.mockReturnValueOnce(request.promise);
    const box = await searchBox();
    box.type('chest');
    expect(box.press(key).defaultPrevented).toBe(true);
    request.resolve(indexResponse());
    await vi.waitFor(() => expect(box.input.attributes.get('aria-activedescendant')).toBe(`search-list-${position}`));
    expect(fetchIndex).toHaveBeenCalledTimes(1);
  });

  it('keeps the selected result when focus goes to the form submit button', async () => {
    fetchIndex.mockResolvedValueOnce(indexResponse());
    const box = await searchBox();
    box.type('chest');
    await vi.waitFor(() => expect(box.list.children).toHaveLength(3));
    box.press('ArrowDown');
    box.submit();
    await vi.waitFor(() => expect(assign).toHaveBeenCalledWith('/find/?s=cough'));
  });
});

describe('finder search', () => {
  function openFinder(lang: string, path: string, indexUrl: string | null = null, rememberedSex: string | null = null) {
    const page = new URL(path, 'https://bodymap.test');
    vi.stubGlobal('location', { href: page.href, search: page.search, replace });
    const replaceState = vi.fn();
    vi.stubGlobal('history', { replaceState });
    vi.stubGlobal('localStorage', { getItem: () => rememberedSex });
    vi.stubGlobal('addEventListener', vi.fn());
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const rails = STEPS.map((step) => {
      const rail = new ElementStub();
      rail.dataset.rail = step;
      new ElementStub().append(rail);
      return rail;
    });
    const symptoms = { 'testicle-pain': 'Testicle pain', 'menstrual-pain': 'Period pain' };
    const diseases = [{ id: 'fixture', name: 'Emergency condition', sex: 'male', urgency: 'emergency', symptoms: [{ symptom: 'testicle-pain' }], regions: [], pain: [] }];
    const finderData = { diseases, painLevel: ui('en').terms.painLevel, regions: {}, painTypes: {}, symptoms, symptomOrder: Object.keys(symptoms), strings: ui('en').finder.client };
    const signAction = new ElementStub();
    const mismatch = new ElementStub();
    const mismatchText = new ElementStub();
    vi.stubGlobal('document', {
      documentElement: { lang },
      getElementById: (id: string) => {
        if (id === 'finder-data') return { textContent: JSON.stringify(finderData) };
        if (id === 'search-strings') return { textContent: JSON.stringify({ ...strings, indexUrl }) };
        return null;
      },
      querySelector: (selector: string) =>
        selector === '[data-sign-action]' ? signAction :
        selector === '[data-model-mismatch]' ? mismatch :
        selector === '[data-model-mismatch-text]' ? mismatchText : new ElementStub(),
      querySelectorAll: (selector: string) => selector === '[data-rail]' ? rails : [],
    });
    return { page, replaceState, mismatch, mismatchText, symptoms, signAction };
  }

  it.each([
    ['en', '/find/?q=gout', '/search-index/en.json', '/disease/gout/'],
    ['zh-CN', '/zh/find/?q=胸痛&sex=f', '/search-index/zh.json', '/zh/find/?s=chest-pain&sex=f'],
    ['en', '/find/?q=150%2F95', null, '/vital/blood-pressure/?reading=150/95'],
    ['en', '/find/?q=', null, null],
  ])('initializes %s at %s with the index used by site search', async (lang, path, indexUrl, target) => {
    const { page, replaceState } = openFinder(lang, path, indexUrl);
    fetchIndex.mockResolvedValueOnce(lang === 'zh-CN'
      ? new Response(JSON.stringify([{ ...entries[0], href: '/zh/find/?s=chest-pain', terms: ['胸痛'] }]))
      : indexResponse());

    await import('./pages/finder');
    if (target) await vi.waitFor(() => expect(replace).toHaveBeenCalledWith(new URL(target, page).href));
    else expect(replaceState).toHaveBeenCalledWith(expect.objectContaining({ flow: expect.any(Object) }), '', '/find/');
    if (indexUrl) expect(fetchIndex).toHaveBeenCalledExactlyOnceWith(indexUrl);
    else expect(fetchIndex).not.toHaveBeenCalled();
  });

  it.each(['?warning=1', '?s=testicle-pain&sex=f&level=1'])('shows the emergency action independently of the results at %s', async (query) => {
    const { signAction } = openFinder('en', `/find/${query}`);
    signAction.hidden = true;
    await import('./pages/finder');
    expect(signAction.hidden).toBe(false);
  });

  it.each([
    ['?s=testicle-pain&sex=f', null, 'testicle-pain', 'f'],
    ['?s=testicle-pain', 'female', 'testicle-pain', 'f'],
    ['?s=menstrual-pain&sex=m', null, 'menstrual-pain', 'm'],
  ] as const)('keeps the explicit symptom at %s with a mismatched model', async (query, rememberedSex, symptom, sex) => {
    const { replaceState, mismatch, mismatchText, symptoms } = openFinder('en', `/find/${query}`, null, rememberedSex);
    await import('./pages/finder');
    expect(replaceState).toHaveBeenCalledWith(
      { flow: expect.objectContaining({ step: 'results', symptoms: [symptom] }) },
      '',
      `/find/?s=${symptom}&sex=${sex}`,
    );
    expect(mismatch.hidden).toBe(false);
    expect(mismatchText.textContent).toContain(symptoms[symptom]);
  });
});
