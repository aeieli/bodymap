import { finderHref, parseFinderQuery, rankDiseases, type FinderDisease, type FinderQuery } from '../../domain/finder';
import type { RegionId } from '../../domain/types';
import { whenViewer } from '../viewer-ready';
import type { BodyViewer } from '../viewer/body-viewer';

interface FinderData {
  diseases: FinderDisease[];
  regionNames: Record<string, string>;
  painTypes: string[];
  symptoms: string[];
}

const SYMPTOMS_SHOWN = 10;

const data = JSON.parse(document.getElementById('finder-data')!.textContent!) as FinderData;
const known = { painTypes: new Set(data.painTypes), symptoms: new Set(data.symptoms) };
const $ = <T extends Element>(selector: string) => document.querySelector<T>(selector)!;
const $$ = <T extends Element>(selector: string) => [...document.querySelectorAll<T>(selector)];

const figure = $<HTMLElement>('figure.finder-viewer');
const picked = $<HTMLElement>('[data-picked]');
const tip = $<HTMLElement>('[data-hover-tip]');
const heading = $<HTMLElement>('[data-heading]');
const alarm = $<HTMLElement>('[data-alarm]');
const empty = $<HTMLElement>('[data-empty]');
const list = $<HTMLElement>('[data-results]');
const more = $<HTMLButtonElement>('[data-more]');
const clearRegion = $<HTMLButtonElement>('[data-clear-region]');
const allRegions = $<HTMLDetailsElement>('[data-all-regions]');
const articles = new Map($$<HTMLElement>('[data-disease]').map((el) => [el.dataset.disease!, el]));

let query: FinderQuery = parseFinderQuery(new URLSearchParams(location.search), known);
let showAllSymptoms = false;
let viewer: BodyViewer | null = null;
let hovered: RegionId | null = null;

const toggle = (items: readonly string[], id: string) => (items.includes(id) ? items.filter((x) => x !== id) : [...items, id]);
const name = (region: RegionId) => data.regionNames[region] ?? region;

function lightBody() {
  if (!viewer) return;
  const lights = [
    ...(query.region ? [{ region: query.region, level: 0.9 }] : []),
    ...(hovered && hovered !== query.region ? [{ region: hovered, level: 0.45 }] : []),
  ];
  viewer.setHighlight(lights);
}

// Symptoms people pick next: those of the diseases still in view, most shared first; every symptom when nothing narrows.
function symptomOrder(candidates: readonly FinderDisease[]): string[] {
  if (!query.region) return data.symptoms;
  const counts = new Map<string, number>();
  for (const d of candidates) for (const s of d.symptoms) counts.set(s.symptom, (counts.get(s.symptom) ?? 0) + 1);
  return data.symptoms.filter((id) => counts.has(id)).sort((a, b) => counts.get(b)! - counts.get(a)!);
}

function render() {
  const results = rankDiseases(data.diseases, query);
  const picks = query.painTypes.length + query.symptoms.length;

  for (const article of articles.values()) article.hidden = true;
  for (const { disease, painTypes, symptoms, matches } of results) {
    const article = articles.get(disease.id)!;
    article.hidden = false;
    list.append(article);
    article.querySelector('[data-match]')!.textContent = picks ? `符合你选的 ${matches} 项` : '';
    for (const tag of article.querySelectorAll<HTMLElement>('[data-tag-pain]')) tag.dataset.on = String(painTypes.includes(tag.dataset.tagPain!));
    for (const tag of article.querySelectorAll<HTMLElement>('[data-tag-symptom]')) tag.dataset.on = String(symptoms.includes(tag.dataset.tagSymptom!));
  }

  const nothing = !query.region && picks === 0;
  empty.hidden = !nothing && results.length > 0;
  if (!nothing && results.length === 0) {
    empty.querySelector('.empty-title')!.textContent = '没有找到对得上的常见病';
    empty.querySelector('p:last-child')!.textContent = '这里收录的是家庭常见病，你选的组合不在其中。少选几项再看看；不舒服持续或加重，请去看医生。';
  }
  alarm.hidden = !results.some((r) => r.disease.urgency === 'emergency');
  heading.textContent = query.region
    ? `${name(query.region)}不舒服，可能和这些有关`
    : nothing
      ? '按症状查'
      : '和你选的情况有关的病';

  for (const chip of $$<HTMLButtonElement>('[data-region]')) chip.setAttribute('aria-pressed', String(chip.dataset.region === query.region));
  // A region picked on the body that has no quick chip shows its chip in the full list.
  const quick = $$<HTMLButtonElement>('.regions > .chip-row [data-region]').some((chip) => chip.dataset.region === query.region);
  if (query.region && !quick) allRegions.open = true;
  for (const card of $$<HTMLButtonElement>('[data-pain]')) card.setAttribute('aria-pressed', String(query.painTypes.includes(card.dataset.pain!)));
  picked.textContent = query.region ? `已选：${name(query.region)}` : '点身体上的部位';
  picked.dataset.on = String(Boolean(query.region));
  clearRegion.hidden = !query.region;

  const order = symptomOrder(query.region ? results.map((r) => r.disease) : data.diseases);
  const chips = new Map($$<HTMLButtonElement>('[data-symptom]').map((chip) => [chip.dataset.symptom!, chip]));
  const group = chips.values().next().value?.parentElement;
  const visible = new Set(showAllSymptoms ? order : order.slice(0, SYMPTOMS_SHOWN));
  for (const id of query.symptoms) visible.add(id);
  for (const id of [...order, ...data.symptoms.filter((id) => !order.includes(id))]) {
    const chip = chips.get(id)!;
    group?.append(chip);
    chip.setAttribute('aria-pressed', String(query.symptoms.includes(id)));
    chip.dataset.hidden = String(!visible.has(id));
  }
  more.hidden = order.length <= SYMPTOMS_SHOWN;
  more.textContent = showAllSymptoms ? '收起' : `更多情况（${order.length - SYMPTOMS_SHOWN}）`;
  more.setAttribute('aria-expanded', String(showAllSymptoms));

  lightBody();
}

function update(next: FinderQuery) {
  query = next;
  history.replaceState(null, '', finderHref(query) + location.hash);
  render();
}

for (const chip of $$<HTMLButtonElement>('[data-region]')) {
  chip.addEventListener('click', () => update({ ...query, region: chip.dataset.region === query.region ? null : (chip.dataset.region as RegionId) }));
}
for (const card of $$<HTMLButtonElement>('[data-pain]')) {
  card.addEventListener('click', () => update({ ...query, painTypes: toggle(query.painTypes, card.dataset.pain!) }));
}
for (const chip of $$<HTMLButtonElement>('[data-symptom]')) {
  chip.addEventListener('click', () => update({ ...query, symptoms: toggle(query.symptoms, chip.dataset.symptom!) }));
}
more.addEventListener('click', () => {
  showAllSymptoms = !showAllSymptoms;
  render();
});
clearRegion.addEventListener('click', () => update({ ...query, region: null }));

figure.addEventListener('bodyviewer:pick', (event) => {
  const region = (event as CustomEvent<RegionId | null>).detail;
  if (region) update({ ...query, region });
  else {
    picked.textContent = '这里还没有收录，换个位置点，或用下面的部位列表';
    picked.dataset.on = 'false';
  }
});

figure.addEventListener('bodyviewer:hover', (event) => {
  const { region, x, y } = (event as CustomEvent<{ region: RegionId | null; x: number; y: number }>).detail;
  if (region !== hovered) {
    hovered = region;
    lightBody();
  }
  if (!region) {
    tip.hidden = true;
    return;
  }
  const box = figure.querySelector('.stage')!.getBoundingClientRect();
  tip.textContent = name(region);
  tip.style.transform = `translate(${x - box.left + 14}px, ${y - box.top + 14}px)`;
  tip.hidden = false;
});

void whenViewer(figure).then((ready) => {
  viewer = ready;
  lightBody();
});

render();
