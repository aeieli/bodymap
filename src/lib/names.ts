/** A disease name without its bracketed alias: 肾结石（肾绞痛） -> 肾结石. */
export function shortName(zh: string): string {
  return zh.replace(/（.*）$/, '');
}

/** The bracketed alias of a disease name, if any: 肾结石（肾绞痛） -> 肾绞痛. */
export function aliasName(zh: string): string | null {
  return /（(.*)）$/.exec(zh)?.[1] ?? null;
}

/** A content sentence without a trailing bracketed aside, for compact lists. */
export function withoutAside(text: string): string {
  return text.replace(/（[^）]*）$/, '');
}
