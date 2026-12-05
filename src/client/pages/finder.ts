import { finderHref, needsEmergencyAction, parseFinderQuery, rankDiseases, type FinderDisease } from '../../domain/finder';
import { flowReducer, hasPicks, initialFlow, isStep, STEPS, stepStatus, type FlowAction, type FlowState, type Step } from '../../domain/finder-flow';
import { regionsForView, viewToShow, type Facing } from '../../domain/finder-regions';
import { COURSE_QUESTIONS, courseGlow, emergencyNotice, isDuration, isOnset, painLevelBand, type CourseQuestion, type PainLevelBand } from '../../domain/pain-course';
import { regionsFor } from '../../domain/models';
import { looksLikeBloodPressure } from '../../lib/blood-pressure';
import { finderSearchTarget } from '../finder-search';
import { PAIN_LEVEL_MAX, type Duration, type RegionId, type Urgency } from '../../domain/types';
import type { PosterPoint } from '../../lib/poster';
import { forSex, sexParam, type Sex } from '../../domain/sex';
import { currentSex, onSexChange } from '../sex';
import { whenViewer } from '../viewer-ready';
import type { BodyViewer } from '../viewer/body-viewer';
import { fill } from '../../i18n/format';
import type { Dict } from '../../i18n/ui/types';
import { href } from '../locale';
import { DURATION, EASE } from '../motion';
import { followSheet } from '../sheet';

interface FinderData {
  diseases: FinderDisease[];
  regions: Record<string, { name: string; poster: PosterPoint }>;
  painTypes: Record<string, string>;
  symptoms: Record<string, string>;
  symptomOrder: string[];
  departments: Record<string, string>;
  timeframes?: Record<string, string | null>;
  urgency: Record<Urgency, string>;
  painLevel: Record<PainLevelBand, string>;
  duration: Record<Duration, string>;
  facingHeading: Record<Facing, string>;
  otherHeading: Record<Facing, string>;
  strings: Dict['finder']['client'];
  searchUnavailable: string;
  invalidReading: string;
}

const SYMPTOMS_SHOWN = 12;
const REGION_DISEASES_SHOWN = 5;

const data = JSON.parse(document.getElementById('finder-data')!.textContent!) as FinderData;
const t = data.strings;
const known = { painTypes: new Set(Object.keys(data.painTypes)), symptoms: new Set(data.symptomOrder) };
const $ = <T extends Element>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector)!;
const $$ = <T extends Element>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)];

const main = $<HTMLElement>('.finder');
const figure = $<HTMLElement>('figure.finder-viewer');
const courseFigure = $<HTMLElement>('figure.course-viewer');
const slider = $<HTMLInputElement>('[data-level]');
const levelUnsure = $<HTMLButtonElement>('[data-level-unsure]');
const signAction = $<HTMLElement>('[data-sign-action]');
const emergencySign = $<HTMLInputElement>('[data-emergency-sign]');
const urgentBoxes = $$<HTMLElement>('[data-urgent]');
const picked = $<HTMLElement>('[data-picked]');
const tip = $<HTMLElement>('[data-hover-tip]');
const announce = $<HTMLElement>('[data-announce]');
const list = $<HTMLElement>('[data-results]');
const more = $<HTMLButtonElement>('[data-more]');
const morePains = $<HTMLButtonElement>('[data-more-pain]');
const panels = new Map($$<HTMLElement>('[data-panel]').map((el) => [el.dataset.panel as Step, el]));
const rails = new Map($$<HTMLElement>('[data-rail]').map((el) => [el.dataset.rail as Step, el]));
const articles = new Map($$<HTMLElement>('[data-disease]').map((el) => [el.dataset.disease!, el]));
const miniClips = $$<HTMLVideoElement>('[data-mini]');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const sheetLayout = matchMedia('(max-width: 820px)');
const regionList = $<HTMLElement>('[data-region-list]');
const regionPanel = $<HTMLElement>('[data-region-panel]');

const name = (region: RegionId) => data.regions[region]?.name ?? region;
const params = new URLSearchParams(location.search);
const typed = params.get('q')?.trim();
const stepParam = params.get('step');
let state: FlowState = initialFlow(parseFinderQuery(typed ? new URLSearchParams() : params, known), isStep(stepParam) ? stepParam : null);
let showAllSymptoms = false;
let showAllPains = false;
let viewer: BodyViewer | null = null;
let courseViewer: BodyViewer | null = null;
let courseGlowKey = '';
let urgentShown = false;
let hovered: RegionId | null = null;
let facing: Facing = 'front';
// After a pick the tip stays away until the pointer reaches another region, so it never sits on the spot just chosen.
let tipHeldFor: RegionId | null = null;
// The step on screen and the region in the side panel, so render() can tell which way the flow moved and what changed.
let shownStep: Step | null = null;
let shownPanelRegion: RegionId | null = null;

function flowUrl(flow: FlowState): string {
  const base = href(finderHref(flow));
  const showStep = !(flow.step === 'results' && hasPicks(flow)) && !(flow.step === 'region' && !hasPicks(flow));
  const sex = currentSex();
  const extra = [showStep ? `step=${flow.step}` : '', sex ? `sex=${sexParam(sex)}` : ''].filter(Boolean).join('&');
  return extra ? `${base}${base.includes('?') ? '&' : '?'}${extra}` : base;
}

const symptomSex: Readonly<Partial<Record<string, Sex>>> = { 'testicle-pain': 'male', 'menstrual-pain': 'female' };
const symptomFitsBody = (id: string, sex: Sex | null) => !sex || !symptomSex[id] || symptomSex[id] === sex;
const diseasesForSex = () => forSex(data.diseases, currentSex());

// With a region, suggest the symptoms shared by the most conditions there.
function offeredSymptoms(region: RegionId | null): string[] {
  const sex = currentSex();
  const order = data.symptomOrder.filter((id) => symptomFitsBody(id, sex));
  if (!region) return order;
  const counts = new Map<string, number>();
  for (const d of diseasesForSex()) {
    if (!d.regions.includes(region)) continue;
    for (const s of d.symptoms) counts.set(s.symptom, (counts.get(s.symptom) ?? 0) + 1);
  }
  return order.filter((id) => counts.has(id)).sort((a, b) => counts.get(b)! - counts.get(a)!);
}

function lightBody() {
  viewer?.setHighlight([
    ...(state.region ? [{ region: state.region, level: 0.95 }] : []),
    ...(hovered && hovered !== state.region ? [{ region: hovered, level: 0.45 }] : []),
  ]);
}

function renderRail() {
  for (const step of STEPS) {
    const rail = rails.get(step)!;
    rail.dataset.status = stepStatus(state, step);
    rail.toggleAttribute('aria-current', step === state.step);
  }
  // On a phone the steps are one row that scrolls sideways; keep the open step in it.
  const active = rails.get(state.step)!;
  const row = active.parentElement!;
  if (row.scrollWidth > row.clientWidth) {
    const left = active.offsetLeft - row.offsetLeft;
    if (left < row.scrollLeft || left + active.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: left - 8, behavior: still.matches ? 'auto' : 'smooth' });
    }
  }
  const summarize = (step: Step, text: string) => {
    const summary = $<HTMLElement>('[data-summary]', rails.get(step)!);
    if (!summary) return;
    summary.hidden = stepStatus(state, step) !== 'done';
    $<HTMLElement>('[data-summary-text]', summary).textContent = text;
  };
  summarize('region', state.region ? name(state.region) : t.none.region);
  summarize('pain', state.painTypes.length ? state.painTypes.map((id) => data.painTypes[id]).join(t.painJoin) : t.none.pain);
  summarize('course', Object.values(courseWords()).filter(Boolean).join(t.courseJoin) || t.none.course);
  summarize('symptoms', [...state.symptoms.map((id) => data.symptoms[id]), ...(state.emergencySign ? [t.markEmergencySign] : [])].join(t.symptomJoin) || t.none.symptoms);

  const regionRail = rails.get('region')!;
  const dot = regionRail.querySelector<HTMLElement>('[data-thumb-dot]');
  const thumb = dot?.parentElement;
  if (dot && thumb) {
    const poster = state.region ? data.regions[state.region]?.poster : null;
    thumb.hidden = !poster;
    if (poster) {
      for (const img of $$<HTMLImageElement>('[data-thumb]', thumb)) img.hidden = img.dataset.thumb !== poster.view;
      dot.style.left = `${poster.left}%`;
      dot.style.top = `${poster.top}%`;
    }
  }

  const painDone = stepStatus(state, 'pain') === 'done';
  for (const clip of miniClips) clip.hidden = !painDone || !state.painTypes.includes(clip.dataset.mini!);
}

function renderRegion() {
  for (const chip of $$<HTMLElement>('[data-region]')) chip.setAttribute('aria-current', String(chip.dataset.region === state.region));
  picked.textContent = state.region ? fill(t.picked, { name: name(state.region) }) : t.pickPrompt;
  picked.dataset.on = String(Boolean(state.region));
  const showPanel = state.region !== null && state.regionList === 'closed';
  // A chip picked from the keyboard is about to be hidden with its list; focus goes to the panel that replaces it.
  const focusPanel = showPanel && regionList.contains(document.activeElement);
  regionList.hidden = showPanel;
  regionPanel.hidden = !showPanel;
  $<HTMLElement>('[data-region-actions]').hidden = showPanel;
  main.dataset.regionSheet = String(showPanel && state.step === 'region');
  if (showPanel) {
    // Another place picked while the panel is open: its list of conditions changes in place, so that list fades up,
    // continuing from wherever a previous fade had got to.
    if (shownPanelRegion && shownPanelRegion !== state.region && !still.matches) {
      const changed = $<HTMLElement>('.rp-diseases', regionPanel);
      const running = changed.getAnimations();
      const from = running.length ? Number(getComputedStyle(changed).opacity) : 0.4;
      for (const animation of running) animation.cancel();
      changed.animate([{ opacity: from }, { opacity: 1 }], { duration: DURATION.fast, easing: EASE.out });
    }
    fillRegionPanel(state.region!);
    if (focusPanel) $<HTMLElement>('[data-rp-name]').focus({ preventScroll: true });
  }
  shownPanelRegion = showPanel ? state.region : null;
  lightBody();
}

function fillRegionPanel(region: RegionId) {
  $<HTMLElement>('[data-rp-name]').textContent = name(region);
  const found = rankDiseases(diseasesForSex(), { region, painTypes: [], symptoms: [] });
  $<HTMLElement>('[data-rp-count]').textContent = found.length ? fill(t.regionCount, { n: found.length }) : '';
  const all = $<HTMLButtonElement>('[data-show-results]');
  all.hidden = found.length <= REGION_DISEASES_SHOWN || state.furthest === 'results';
  all.textContent = fill(t.allConditions, { n: found.length });
  $<HTMLButtonElement>('[data-rp-next]').textContent = state.furthest === 'results' ? t.seeResults : t.nextPain;
  $<HTMLElement>('[data-rp-list]').replaceChildren(
    ...found.slice(0, REGION_DISEASES_SHOWN).map(({ disease }) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = href(`/disease/${disease.id}/`);
      link.textContent = disease.name;
      const pill = document.createElement('span');
      pill.className = 'pill';
      pill.dataset.urgency = disease.urgency;
      const timeframe = data.timeframes?.[disease.id];
      pill.hidden = timeframe === null;
      pill.textContent = timeframe ?? data.urgency[disease.urgency];
      const dept = document.createElement('span');
      dept.className = 'rp-dept';
      dept.textContent = data.departments[disease.id] ?? '';
      item.append(link, pill, dept);
      return item;
    }),
  );
}

// The chips follow the side of the body the 3D view shows; regions on the other side stay one tap away below.
function renderRegionList() {
  const list = regionsForView(facing, currentSex() ?? 'male');
  const chips = new Map($$<HTMLElement>('[data-region]', regionList).map((chip) => [chip.dataset.region as RegionId, chip]));
  $<HTMLElement>('[data-list-heading]').textContent = data.facingHeading[list.facing];
  for (const group of $$<HTMLElement>('[data-group]', regionList)) {
    const regions = list.groups.find((g) => g.id === group.dataset.group)?.regions ?? [];
    $<HTMLElement>('.chip-row', group).replaceChildren(...regions.map((id) => chips.get(id)!));
    group.hidden = regions.length === 0;
  }
  const other = $<HTMLElement>('[data-other]', regionList);
  $<HTMLElement>('[data-other-heading]', other).textContent = data.otherHeading[list.facing];
  $<HTMLElement>('.chip-row', other).replaceChildren(...list.other.map((id) => chips.get(id)!));
  other.hidden = list.other.length === 0;
}

function turnList(next: Facing) {
  if (next === facing) return;
  facing = next;
  if (still.matches || regionList.hidden) {
    renderRegionList();
    return;
  }
  for (const animation of regionList.getAnimations()) animation.cancel();
  const out = regionList.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DURATION.fast, easing: EASE.out, fill: 'forwards' });
  out.onfinish = () => {
    renderRegionList();
    out.cancel();
    regionList.animate([{ opacity: 0 }, { opacity: 1 }], { duration: DURATION.base, easing: EASE.out });
  };
}

/** Picks a region and confirms it on the body: one swell of light, then a steady glow; turns the body if it faces away. */
function pickRegion(region: RegionId | null) {
  dispatch({ type: 'pickRegion', region, offered: offeredSymptoms(region) });
  tip.hidden = true;
  tipHeldFor = region;
  if (!region) return;
  // On a phone the sheet's title names the place and the label over the body hides, so say it here instead.
  if (sheetLayout.matches) announce.textContent = fill(t.picked, { name: name(region) });
  // On a phone the chips sit below the body; bring the body back up so the sheet opens over it.
  if (sheetLayout.matches && figure.getBoundingClientRect().top < 0) figure.scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' });
  if (!viewer) return;
  const view = viewToShow(regionsFor(currentSex() ?? 'male')[region], viewer.facing);
  if (view) viewer.setView(view);
  viewer.pulse(region);
}

// Moving a node drops its focus, so the cards move only when their order really changed.
function reorder(parent: Element, nodes: readonly Element[]) {
  const current = [...parent.children].filter((child) => nodes.includes(child));
  if (current.every((child, i) => child === nodes[i])) return;
  parent.append(...nodes);
}

// Kinds of pain the conditions at the chosen region have, most shared first; every kind before a region is picked.
function offeredPains(region: RegionId | null): string[] {
  const order = Object.keys(data.painTypes);
  if (!region) return order;
  const counts = new Map<string, number>();
  for (const d of diseasesForSex()) {
    if (!d.regions.includes(region)) continue;
    for (const id of new Set(d.pain.map((p) => p.painType))) counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return order.filter((id) => counts.has(id)).sort((a, b) => counts.get(b)! - counts.get(a)!);
}

function renderPain() {
  const cards = new Map($$<HTMLButtonElement>('[data-pain]').map((card) => [card.dataset.pain!, card]));
  const offered = offeredPains(state.region);
  const rest = [...cards.keys()].filter((id) => !offered.includes(id));
  const grid = cards.values().next().value?.parentElement;
  if (grid) reorder(grid, [...offered, ...rest].map((id) => cards.get(id)!));
  for (const [id, card] of cards) {
    card.setAttribute('aria-pressed', String(state.painTypes.includes(id)));
    card.hidden = !showAllPains && rest.includes(id) && !state.painTypes.includes(id);
  }
  const folded = rest.filter((id) => !state.painTypes.includes(id)).length;
  morePains.hidden = rest.length === 0 || (!showAllPains && folded === 0);
  morePains.textContent = showAllPains ? t.less : fill(t.otherPains, { n: folded });
  morePains.setAttribute('aria-expanded', String(showAllPains));
}

function renderSymptoms() {
  const order = offeredSymptoms(state.region);
  const chips = new Map($$<HTMLButtonElement>('[data-symptom]').map((chip) => [chip.dataset.symptom!, chip]));
  const group = chips.values().next().value?.parentElement;
  const visible = new Set(showAllSymptoms ? order : order.slice(0, SYMPTOMS_SHOWN));
  for (const id of state.symptoms) visible.add(id);
  if (group) reorder(group, order.map((id) => chips.get(id)!));
  for (const [id, chip] of chips) {
    chip.setAttribute('aria-pressed', String(state.symptoms.includes(id)));
    chip.dataset.hidden = String(!visible.has(id));
  }
  more.hidden = order.length <= SYMPTOMS_SHOWN;
  more.textContent = showAllSymptoms ? t.less : fill(t.more, { n: order.length - SYMPTOMS_SHOWN });
  more.setAttribute('aria-expanded', String(showAllSymptoms));
  $<HTMLElement>('[data-symptom-note]').textContent = state.region ? fill(t.symptomNoteAt, { name: name(state.region) }) : t.symptomNote;
}

/** Each course answer in everyday words, empty when skipped. */
function courseWords(): Record<CourseQuestion, string> {
  return {
    level: state.level !== undefined ? fill(t.level, { n: state.level }) : '',
    onset: state.onset ? t.onsetShort[state.onset] : '',
    duration: state.duration ? data.duration[state.duration] : '',
  };
}

function renderCourse() {
  const { level } = state;
  const set = level !== undefined;
  // 说不清 keeps the thumb hidden at the middle, so the first drag, tap or arrow key starts from there.
  if (set) slider.valueAsNumber = level;
  else if (document.activeElement !== slider) slider.valueAsNumber = PAIN_LEVEL_MAX / 2;
  slider.dataset.unset = String(!set);
  slider.style.setProperty('--fill', `calc(14px + (100% - 28px) * ${slider.valueAsNumber / PAIN_LEVEL_MAX})`);
  const band = set ? painLevelBand(level) : null;
  const words = band ? `${courseWords().level} · ${data.painLevel[band]}` : t.levelUnset;
  slider.setAttribute('aria-valuetext', band ? words : levelUnsure.textContent!.trim());
  const readout = $<HTMLElement>('[data-level-readout]');
  readout.textContent = words;
  readout.dataset.on = String(set);
  for (const item of $$<HTMLElement>('[data-band]')) item.dataset.on = String(item.dataset.band === band);
  levelUnsure.setAttribute('aria-pressed', String(!set));
  for (const button of $$<HTMLButtonElement>('[data-onset]')) button.setAttribute('aria-pressed', String((button.dataset.onset || undefined) === state.onset));
  for (const button of $$<HTMLButtonElement>('[data-duration]')) button.setAttribute('aria-pressed', String((button.dataset.duration || undefined) === state.duration));
  $<HTMLElement>('[data-course-layout]').dataset.viewer = String(state.region !== null);
  glowCourse();
}

// The picked region glows brighter and breathes faster as the level rises; only while this step is open.
function glowCourse() {
  if (!courseViewer || !state.region || state.step !== 'course') return;
  const key = `${state.region}:${state.level ?? ''}`;
  if (key === courseGlowKey) return;
  courseGlowKey = key;
  courseViewer.setPattern(courseGlow(state.region, state.level));
}

// Sudden pain of 7 or more in the head, chest, back or belly names the emergencies there, above the questions' button
// and above the results, whatever the order says.
function renderUrgent() {
  const notice = emergencyNotice(state, diseasesForSex());
  emergencySign.checked = Boolean(state.emergencySign);
  const pickedWarning = needsEmergencyAction(state, data.diseases);
  signAction.hidden = !pickedWarning || (notice !== null && (state.step === 'course' || state.step === 'results'));
  for (const box of urgentBoxes) {
    box.hidden = !notice;
    if (!notice) continue;
    $<HTMLElement>('[data-urgent-text]', box).textContent = notice.area ? fill(t.urgentAt, { area: t.urgentArea[notice.area] }) : t.urgentAnywhere;
    const list = $<HTMLElement>('[data-urgent-list]', box);
    list.hidden = notice.diseases.length === 0;
    list.replaceChildren(
      ...notice.diseases.map((disease) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = href(`/disease/${disease.id}/`);
        link.textContent = disease.name;
        item.append(link);
        return item;
      }),
    );
  }
  const urgent = pickedWarning || notice !== null;
  if (urgent && !urgentShown) announce.textContent = t.urgentAction;
  urgentShown = urgent;
}

function renderResults() {
  const sex = currentSex();
  const mismatched = state.symptoms.filter((id) => !symptomFitsBody(id, sex));
  const compatibleSymptoms = state.symptoms.filter((id) => symptomFitsBody(id, sex));
  const results = rankDiseases(diseasesForSex(), { ...state, symptoms: compatibleSymptoms });
  for (const article of articles.values()) article.hidden = true;
  const answerWords = courseWords();
  for (const { disease, painTypes, symptoms, matches, course } of results) {
    const article = articles.get(disease.id)!;
    article.hidden = false;
    list.append(article);
    const fitting = COURSE_QUESTIONS.filter((q) => course[q] === 'match');
    const fits = matches + fitting.length;
    $<HTMLElement>('[data-match]', article).textContent = fits > 0 ? fill(t.matches, { n: fits }) : '';
    for (const tag of $$<HTMLElement>('[data-tag-pain]', article)) tag.dataset.on = String(painTypes.includes(tag.dataset.tagPain!));
    for (const tag of $$<HTMLElement>('[data-tag-symptom]', article)) {
      const id = tag.dataset.tagSymptom!;
      tag.hidden = !symptomFitsBody(id, sex);
      tag.dataset.on = String(symptoms.includes(id));
    }
    for (const tag of $$<HTMLElement>('[data-tag-course]', article)) {
      const question = tag.dataset.tagCourse as CourseQuestion;
      tag.hidden = !fitting.includes(question);
      tag.textContent = answerWords[question];
    }
  }
  const notice = $<HTMLElement>('[data-notice]');
  notice.hidden = results.length > 0 || mismatched.length > 0;
  $<HTMLElement>('[data-notice-text]').textContent = hasPicks(state) ? t.noMatch : t.noPicks;
  $<HTMLElement>('[data-model-mismatch]').hidden = mismatched.length === 0;
  $<HTMLElement>('[data-model-mismatch-text]').textContent = mismatched.length
    ? fill(t.modelMismatch, { symptoms: mismatched.map((id) => data.symptoms[id]).join(t.symptomJoin) })
    : '';
  // The emergency notice already says to go now; the general warning would repeat it.
  $<HTMLElement>('[data-alarm]').hidden = urgentShown;
  $<HTMLElement>('[data-heading]').textContent = state.region ? fill(t.headingAt, { name: name(state.region) }) : t.headingPicked;
}

// One forward button per step: it skips while nothing is picked there and moves on with the picks once something is.
function renderActions() {
  const backToResults = state.furthest === 'results' && state.step !== 'results';
  const picked: Record<Step, boolean> = {
    region: state.region !== null,
    pain: state.painTypes.length > 0,
    course: COURSE_QUESTIONS.some((q) => state[q] !== undefined),
    symptoms: state.symptoms.length > 0 || Boolean(state.emergencySign),
    results: false,
  };
  for (const [step, panel] of panels) {
    const next = panel.querySelector<HTMLButtonElement>('[data-next]');
    if (!next || step === 'results') continue;
    next.textContent = !picked[step] ? t.skip[step] : backToResults || step === 'symptoms' ? t.seeResults : t.next;
    next.className = picked[step] ? 'primary' : 'secondary';
  }
}

function render() {
  // A new step comes in from the side of the stepper it sits on: after the old one going forward, before it going back.
  if (shownStep && shownStep !== state.step) main.dataset.dir = STEPS.indexOf(state.step) > STEPS.indexOf(shownStep) ? 'forward' : 'back';
  shownStep = state.step;
  main.dataset.step = state.step;
  for (const [step, panel] of panels) panel.hidden = step !== state.step;
  renderRail();
  renderRegion();
  renderPain();
  renderCourse();
  renderUrgent();
  renderSymptoms();
  renderResults();
  renderActions();
}

function dispatch(action: FlowAction) {
  const before = state.step;
  state = flowReducer(state, action);
  if (state.step !== before) {
    history.pushState({ flow: state }, '', flowUrl(state));
    render();
    arrive();
  } else {
    history.replaceState({ flow: state }, '', flowUrl(state));
    render();
  }
}

// A new step takes focus at its heading, so keyboard and screen-reader users land where the content changed.
function arrive() {
  const heading = $<HTMLElement>('h2', panels.get(state.step)!);
  heading.focus({ preventScroll: true });
  // scroll-margin-top clears the sticky header (and the stepper on phones); scroll only when the heading is hidden.
  const top = heading.getBoundingClientRect().top;
  if (top < parseFloat(getComputedStyle(heading).scrollMarginTop) || top > innerHeight * 0.6) {
    heading.scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' });
  }
  announce.textContent = t.stepTitle[state.step];
}

for (const chip of $$<HTMLAnchorElement>('[data-region]')) {
  chip.addEventListener('click', (event) => {
    event.preventDefault();
    // Tapping the picked place again takes the pick back.
    const region = chip.dataset.region as RegionId;
    pickRegion(region === state.region ? null : region);
  });
}
$<HTMLButtonElement>('[data-browse]').addEventListener('click', () => {
  dispatch({ type: 'browseRegions' });
  $<HTMLElement>('[data-region].region-chip[aria-current="true"]', regionList)?.focus({ preventScroll: true });
});
$<HTMLButtonElement>('[data-rp-next]').addEventListener('click', () => dispatch({ type: 'next' }));
$<HTMLButtonElement>('[data-show-results]').addEventListener('click', () => dispatch({ type: 'showResults' }));
figure.addEventListener('bodyviewer:facing', (event) => turnList((event as CustomEvent<Facing>).detail));
for (const card of $$<HTMLButtonElement>('[data-pain]')) card.addEventListener('click', () => dispatch({ type: 'togglePain', id: card.dataset.pain! }));
emergencySign.addEventListener('change', () => dispatch({ type: 'setEmergencySign', marked: emergencySign.checked }));
for (const chip of $$<HTMLButtonElement>('[data-symptom]')) chip.addEventListener('click', () => dispatch({ type: 'toggleSymptom', id: chip.dataset.symptom! }));
slider.addEventListener('input', () => dispatch({ type: 'setLevel', level: slider.valueAsNumber }));
// A tap on the track where the hidden thumb already sits changes no value, so it fires no input event.
slider.addEventListener('pointerup', () => {
  if (state.level === undefined) dispatch({ type: 'setLevel', level: slider.valueAsNumber });
});
levelUnsure.addEventListener('click', () => dispatch({ type: 'setLevel', level: null }));
for (const button of $$<HTMLButtonElement>('[data-onset]')) {
  const onset = button.dataset.onset!;
  button.addEventListener('click', () => dispatch({ type: 'pickOnset', onset: isOnset(onset) ? onset : null }));
}
for (const button of $$<HTMLButtonElement>('[data-duration]')) {
  const duration = button.dataset.duration!;
  button.addEventListener('click', () => dispatch({ type: 'pickDuration', duration: isDuration(duration) ? duration : null }));
}
for (const button of $$<HTMLButtonElement>('[data-next]')) button.addEventListener('click', () => dispatch({ type: 'next' }));
for (const button of $$<HTMLButtonElement>('[data-edit]')) button.addEventListener('click', () => dispatch({ type: 'edit', step: button.dataset.edit as Step }));
$<HTMLButtonElement>('[data-restart]').addEventListener('click', () => {
  state = initialFlow({ region: null, painTypes: [], symptoms: [] });
  history.pushState({ flow: state }, '', flowUrl(state));
  render();
  arrive();
});
morePains.addEventListener('click', () => {
  showAllPains = !showAllPains;
  renderPain();
});
more.addEventListener('click', () => {
  showAllSymptoms = !showAllSymptoms;
  renderSymptoms();
});

// Pulling the phone sheet down by its handle closes it, as "Pick another place" does; the place stays picked.
followSheet(regionPanel, $<HTMLElement>('.sheet-grab', regionPanel), {
  active: () => sheetLayout.matches && main.dataset.regionSheet === 'true',
  dismiss: () => dispatch({ type: 'browseRegions' }),
});

figure.addEventListener('bodyviewer:pick', (event) => {
  const region = (event as CustomEvent<RegionId | null>).detail;
  // Tapping the picked spot again takes the pick back, as a chip does.
  if (region) pickRegion(region === state.region ? null : region);
  else {
    picked.textContent = t.pickMissing;
    picked.dataset.on = 'false';
  }
});

figure.addEventListener('bodyviewer:hover', (event) => {
  const { region, x, y } = (event as CustomEvent<{ region: RegionId | null; x: number; y: number }>).detail;
  if (region !== hovered) {
    hovered = region;
    lightBody();
  }
  if (region !== tipHeldFor) tipHeldFor = null;
  if (!region || tipHeldFor) {
    tip.hidden = true;
    return;
  }
  // Above and left of the pointer, clear of the glow under it.
  const box = $<HTMLElement>('.stage', figure).getBoundingClientRect();
  tip.textContent = fill(t.tip, { name: name(region) });
  tip.hidden = false;
  tip.style.transform = `translate(${Math.max(8, x - box.left - tip.offsetWidth / 2)}px, ${y - box.top - tip.offsetHeight - 26}px)`;
});

addEventListener('popstate', (event) => {
  const saved = (event.state as { flow?: FlowState } | null)?.flow;
  const next = new URLSearchParams(location.search);
  const step = next.get('step');
  state = saved ?? initialFlow(parseFinderQuery(next, known), isStep(step) ? step : null);
  render();
  arrive();
});

void whenViewer(figure).then((ready) => {
  viewer = ready;
  lightBody();
  turnList(viewer.facing);
});

void whenViewer(courseFigure).then((ready) => {
  courseViewer = ready;
  void courseViewer.setSex(currentSex() ?? 'male');
  glowCourse();
});

onSexChange((sex) => {
  void courseViewer?.setSex(sex ?? 'male');
  renderRegionList();
  render();
  history.replaceState({ flow: state }, '', flowUrl(state));
});

render();
if (typed) {
  const start = state;
  const url = location.href;
  const finishSearch = (target: string | null, message?: string) => {
    if (state !== start || location.href !== url) return;
    if (target) {
      const next = new URL(target, url);
      if (next.pathname === href('/find/')) {
        const sex = currentSex();
        if (sex) next.searchParams.set('sex', sexParam(sex));
      }
      location.replace(next.href);
    } else {
      history.replaceState({ flow: state }, '', flowUrl(state));
      picked.textContent = message ?? (looksLikeBloodPressure(typed) ? data.invalidReading : fill(t.notFound, { text: typed }));
    }
  };
  void finderSearchTarget(params, href).then(
    (target) => finishSearch(target),
    () => finishSearch(null, data.searchUnavailable),
  );
} else {
  history.replaceState({ flow: state }, '', flowUrl(state));
}
