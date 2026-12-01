// Names carry an alias in a trailing bracket, full-width in Chinese and ASCII elsewhere: 肾结石（肾绞痛）, Kidney stones (renal colic).
const TRAILING = /\s*[（(]([^（）()]*)[）)]$/;

/** A name without its bracketed alias: 肾结石（肾绞痛） -> 肾结石. */
export function shortName(name: string): string {
  return name.replace(TRAILING, '');
}

/** The bracketed alias of a name, if any: 肾结石（肾绞痛） -> 肾绞痛. */
export function aliasName(name: string): string | null {
  return TRAILING.exec(name)?.[1] ?? null;
}

/** A content sentence without a trailing bracketed aside, for compact lists. */
export function withoutAside(text: string): string {
  return text.replace(TRAILING, '');
}

/** Lowercase an English label in running text, preserving initialisms and proper names. */
export function inSentence(text: string): string {
  return /^[A-Z](?:[a-z]| )/.test(text) && !/^(?:Achilles|Apple Watch|Baker's|Bell's|FeNO|Crohn's|Dix-Hallpike|HUAWEI)\b/.test(text)
    ? text[0]!.toLowerCase() + text.slice(1)
    : text;
}
