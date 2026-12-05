import { interpretReading, parseBloodPressure, type BloodPressureGuide, type ReadingCopy } from '../lib/blood-pressure';

/** The reading page uses the same update for typing and for arrivals from search and the finder. */
export function mountBloodPressureForm(check: HTMLFormElement, search: string, guide: BloodPressureGuide, select: (index: number) => void) {
  const text = JSON.parse(check.querySelector('[data-check-strings]')!.textContent!) as ReadingCopy & {
    result: string;
    split: string;
    invalid: string;
  };
  const top = check.querySelector<HTMLInputElement>('[data-top]')!;
  const bottom = check.querySelector<HTMLInputElement>('[data-bottom]')!;
  const result = check.querySelector<HTMLElement>('[data-check-result]')!;
  const invalid = () => {
    result.textContent = text.invalid;
    result.dataset.invalid = 'true';
    result.hidden = false;
    select(-1);
  };
  // While a number is still being typed (the 9 on the way to 95, or a box cleared to retype it) it is not wrong yet:
  // the line keeps its last answer, and says the reading is invalid only once the field is left. It goes when both
  // boxes are empty.
  const update = (committed: boolean) => {
    if (!top.value && !bottom.value) {
      result.hidden = true;
      return;
    }
    const typed = parseBloodPressure(`${top.value}/${bottom.value}`);
    if (!typed) {
      if (committed) invalid();
      return;
    }
    const { index, label, action, split } = interpretReading(typed, guide, text, text.result);
    result.textContent = [label, action, split ? text.split : ''].filter(Boolean).join(' ');
    result.dataset.invalid = 'false';
    result.hidden = false;
    select(index);
  };
  check.addEventListener('submit', (event) => {
    event.preventDefault();
    update(true);
  });
  for (const field of [top, bottom]) {
    field.addEventListener('input', () => update(false));
    field.addEventListener('change', () => update(true));
  }
  // A reading typed into the site search arrives as ?reading=150/95.
  const query = new URLSearchParams(search).get('reading');
  if (query === null) return;
  const arrived = parseBloodPressure(query);
  if (arrived) {
    const [systolic, diastolic] = arrived.pair.split('/');
    top.value = systolic!;
    bottom.value = diastolic!;
    update(true);
  } else invalid();
}
