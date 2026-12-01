import { parseSex, sexParam, type Sex } from '../domain/sex';

const KEY = 'bodymap.sex';
const EVENT = 'bodymap:sex';

function stored(): Sex | null {
  try {
    return parseSex(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

/** The visitor's choice: the URL's `sex` wins over the one remembered from an earlier page. */
export function currentSex(): Sex | null {
  return parseSex(new URLSearchParams(location.search).get('sex')) ?? stored();
}

/** Records the choice in the URL and this browser, and tells every viewer and list on the page. */
export function chooseSex(sex: Sex | null): void {
  try {
    if (sex) localStorage.setItem(KEY, sex);
    else localStorage.removeItem(KEY);
  } catch {
    // Private windows can refuse storage; the URL still carries the choice.
  }
  const url = new URL(location.href);
  if (sex) url.searchParams.set('sex', sexParam(sex));
  else url.searchParams.delete('sex');
  history.replaceState(history.state, '', url);
  dispatchEvent(new CustomEvent<Sex | null>(EVENT, { detail: sex }));
}

export function onSexChange(listener: (sex: Sex | null) => void): void {
  addEventListener(EVENT, (event) => listener((event as CustomEvent<Sex | null>).detail));
}
