import type { zh } from './zh';

// Chinese is the source dictionary; every other language must have the same shape, so a missing string fails
// `npm run check`, and src/i18n/ui.test.ts fails on any key the type system cannot see.
export type Dict = typeof zh;
