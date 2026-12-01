import type { RegionId } from '../../domain/types';
import type { Sex } from '../../domain/sex';
import { currentSex, onSexChange } from '../sex';
import { whenViewer } from '../viewer-ready';

interface RegionCard {
  name: string;
  line: string;
  lines: Record<Sex, string>;
  href: string;
}

const DEMO: readonly RegionId[] = ['rlq', 'chest-center', 'head', 'lower-back'];
const DEMO_MS = 4200;

const figure = document.querySelector<HTMLElement>('figure.hero-viewer');
const cards = JSON.parse(document.getElementById('hero-regions')?.textContent ?? '{}') as Record<string, RegionCard>;

if (figure) {
  const card = figure.querySelector<HTMLAnchorElement>('[data-region-card]')!;
  const tip = figure.querySelector<HTMLElement>('[data-hover-tip]')!;
  const hint = figure.querySelector<HTMLElement>('[data-hint]')!;
  const defaultHint = hint.textContent ?? '';

  let shown: RegionId = 'rlq';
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
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let step = 0;
    let timer = 0;
    const demo = () => {
      const region = DEMO[step % DEMO.length]!;
      viewer.setHighlight([{ region, level: 1 }]);
      show(region);
      step++;
    };
    const stopDemo = () => window.clearInterval(timer);
    demo();
    if (!still) timer = window.setInterval(demo, DEMO_MS);

    figure.addEventListener('bodyviewer:hover', (event) => {
      const { region, x, y } = (event as CustomEvent<{ region: RegionId | null; x: number; y: number }>).detail;
      if (!region || !cards[region]) {
        tip.hidden = true;
        return;
      }
      stopDemo();
      viewer.setHighlight([{ region, level: 1 }]);
      show(region);
      const box = figure.querySelector('.stage')!.getBoundingClientRect();
      tip.textContent = `${cards[region].name} · 点一下查`;
      tip.style.transform = `translate(${x - box.left + 14}px, ${y - box.top + 14}px)`;
      tip.hidden = false;
    });

    figure.addEventListener('bodyviewer:pick', (event) => {
      const region = (event as CustomEvent<RegionId | null>).detail;
      stopDemo();
      if (region && cards[region]) {
        location.assign(cards[region].href);
        return;
      }
      hint.textContent = '这个位置还没有收录，换个地方点，或者在上面输入症状';
      window.setTimeout(() => (hint.textContent = defaultHint), 2600);
    });
  });
}
