// Korean postposition (조사) helpers based on whether the last pronounced character has a final consonant (받침).
// Strips trailing parentheses/quotes/punctuation when checking, and handles Hangul, ASCII digits, and common endings.

const DIGIT_BATCHIM = new Set(['0', '1', '3', '6', '7', '8']);
const DIGIT_RIEUL = new Set(['1', '7', '8']);
const LATIN_BATCHIM = new Set(['l', 'm', 'n', 'r']);

function lastCoreChar(text: string): string {
  const cleaned = text
    .replace(/\s*[（(][^（）()]*[）)]\s*$/g, '')
    .replace(/[\s"'“”‘’.,!?·]+$/g, '');
  return cleaned.at(-1) ?? '';
}

export function hasBatchim(text: string): boolean {
  const ch = lastCoreChar(text);
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 !== 0;
  if (DIGIT_BATCHIM.has(ch)) return true;
  if (/[0-9]/.test(ch)) return false;
  if (LATIN_BATCHIM.has(ch.toLowerCase())) return true;
  return false;
}

function hasRieulBatchim(text: string): boolean {
  const ch = lastCoreChar(text);
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 === 8;
  if (DIGIT_RIEUL.has(ch)) return true;
  return ch.toLowerCase() === 'l' || ch.toLowerCase() === 'r';
}

export const eunNeun = (text: string) => `${text}${hasBatchim(text) ? '은' : '는'}`;
export const iGa = (text: string) => `${text}${hasBatchim(text) ? '이' : '가'}`;
export const eulReul = (text: string) => `${text}${hasBatchim(text) ? '을' : '를'}`;
export const gwaWa = (text: string) => `${text}${hasBatchim(text) ? '과' : '와'}`;
export const euro = (text: string) => `${text}${hasBatchim(text) && !hasRieulBatchim(text) ? '으로' : '로'}`;
export const iNa = (text: string) => `${text}${hasBatchim(text) ? '이나' : '나'}`;

/** Join Korean items cleanly with commas: "A, B, C". */
export const joinComma = (items: readonly string[]) => items.join(', ');

/** Join Korean items with 과/와 for two items or commas for 3+: "A과 B" / "A, B, C". */
export const joinAnd = (items: readonly string[]) =>
  items.length === 2 ? `${gwaWa(items[0]!)} ${items[1]}` : items.join(', ');
