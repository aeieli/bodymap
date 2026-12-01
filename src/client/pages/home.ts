import type { RegionId } from '../../domain/types';
import { fill } from '../../i18n/format';
import type { Sex } from '../../domain/sex';
import { currentSex, onSexChange } from '../sex';
import { whenViewer } from '../viewer-ready';

interface RegionCard {
  name: string;
  line: string;
  lines: Record<Sex, string>;
  href: string;
}

interface HeroData {
  regions: Record<string, RegionCard>;
  /** {name} is the region's name. */
  tip: string;
  missing: string;
}

const EXAMPLE: RegionId = 'rlq';

const figure = document.querySelector<HTMLElement>('figure.hero-viewer');
const hero = JSON.parse(document.getElementById('hero-data')?.textContent ?? 'null') as HeroData | null;

if (figure && hero) {
  const cards = hero.regions;
  const card = figure.querySelector<HTMLAnchorElement>('[data-region-card]')!;
  const tip = figure.querySelector<HTMLElement>('[data-hover-tip]')!;
  const hint = figure.querySelector<HTMLElement>('[data-hint]')!;
  const defaultHint = hint.textContent ?? '';

  let shown: RegionId = EXAMPLE;
  const show = (region: RegionId) => {
    const info = cards[region];
    if (!info) return;
    shown = region;
    const sex = currentSex();
    card.href = info.href;
    card.querySelector('[data-name]')!.textContent = info.name;
    card.querySelector('[data-line]')!.textContent = (sex && info.lines[sex]) || info.line;
  };
  onSexChange(() => show(shown));

  void whenViewer(figure).then((viewer) => {
    // One example region lit at rest; it changes only when the pointer moves to another region.
    viewer.setHighlight([{ region: EXAMPLE, level: 1 }]);

    figure.addEventListener('bodyviewer:hover', (event) => {
      const { region, x, y } = (event as CustomEvent<{ region: RegionId | null; x: number; y: number }>).detail;
      if (!region || !cards[region]) {
        tip.hidden = true;
        return;
      }
      viewer.setHighlight([{ region, level: 1 }]);
      show(region);
      const box = figure.querySelector('.stage')!.getBoundingClientRect();
      tip.textContent = fill(hero.tip, { name: cards[region].name });
      tip.style.transform = `translate(${x - box.left + 14}px, ${y - box.top + 14}px)`;
      tip.hidden = false;
    });

    figure.addEventListener('bodyviewer:pick', (event) => {
      const region = (event as CustomEvent<RegionId | null>).detail;
      if (region && cards[region]) {
        location.assign(cards[region].href);
        return;
      }
      hint.textContent = hero.missing;
      window.setTimeout(() => (hint.textContent = defaultHint), 2600);
    });
  });
}

// The hero has its own search box; while it is on screen the header's copy stays out of sight.
const heroSearch = document.querySelector('.hero-search');
if (heroSearch) {
  new IntersectionObserver(([entry]) => {
    document.documentElement.toggleAttribute('data-hero-search', entry!.isIntersecting);
  }).observe(heroSearch);
}
