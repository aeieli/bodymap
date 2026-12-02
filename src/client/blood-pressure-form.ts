import { fill } from '../i18n/format';
import { interpretReading, parseBloodPressure, readingOf, type BloodPressureGuide } from '../lib/blood-pressure';

/** The reading page uses the same update for typing and for arrivals from search and the finder. */
export function mountBloodPressureForm(check: HTMLFormElement, search: string, guide: BloodPressureGuide, select: (index: number) => void) {
  const text = JSON.parse(check.querySelector('[data-check-strings]')!.textContent!) as {
    result: string;
    split: string;
    invalid: string;
    bands: string[];
  };
  const top = check.querySelector<HTMLInputElement>('[data-top]')!;
  const bottom = check.querySelector<HTMLInputElement>('[data-bottom]')!;
  const result = check.querySelector<HTMLElement>('[data-check-result]')!;
  // While a number is still being typed (the 9 on the way to 95, or a box cleared to retype it) it is not wrong yet:
  // the line keeps its last answer, and says the reading is invalid only once the field is left. It goes when both
  // boxes are empty.
  const update = (committed: boolean) => {
    if (!top.value && !bottom.value) {
      result.hidden = true;
      return;
    }
    if (!top.value || !bottom.value) return;
    const typed = readingOf(Number(top.value), Number(bottom.value));
    if (!typed) {
      if (!committed) return;
      result.textContent = text.invalid;
      result.dataset.invalid = 'true';
      result.hidden = false;
      return;
    }
    const { index, label, split } = interpretReading(typed, guide, text.bands);
    result.textContent = `${fill(text.result, { reading: `${typed.systolic}/${typed.diastolic}`, band: label })}${split ? ` ${text.split}` : ''}`;
    result.dataset.invalid = 'false';
    result.hidden = false;
    select(index);
  };
  check.addEventListener('submit', (event) => event.preventDefault());
  for (const field of [top, bottom]) {
    field.addEventListener('input', () => update(false));
    field.addEventListener('change', () => update(true));
  }
  // A reading typed into the site search arrives as ?reading=150/95.
  const arrived = parseBloodPressure(new URLSearchParams(search).get('reading') ?? '');
  if (arrived) {
    top.value = String(arrived.systolic);
    bottom.value = String(arrived.diastolic);
    update(true);
  }
}
