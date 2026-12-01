import type { Dict } from '../types';

const lower = (text: string) => (/^[A-Z](?![A-Z0-9])/.test(text) ? text[0]!.toLowerCase() + text.slice(1) : text);
const list = (items: readonly string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

export const vital: Dict['vital'] = {
  list,
  phrases: (items) => list(items.map((item, i) => (i === 0 ? item : lower(item)))),
  feelings: (items) => items.map((item, i) => (i === 0 ? item : lower(item))).join('; '),
  shortUnit: (unit) => unit.split(';')[0]!.replace(/\s*\([^()]*\)$/, ''),
  measuresDirectly: (devices) => `Measures it: ${devices}`,
  hintOnly: (devices) => `Hints only: ${devices}`,
  index: {
    title: 'Body readings: normal blood pressure, heart rate and SpO2',
    description:
      'What counts as normal for blood pressure, heart rate, blood oxygen, temperature and blood sugar, how it feels when they are off, and which devices measure them.',
    lede: 'Does high blood pressure feel like anything? Can a watch catch it?',
    bandCount: (count) => `${count} ranges`,
    bandTitle: (label, range) => `${label}: ${range}`,
    bandHidden: (label, severity) => `${label} (${lower(severity)})`,
  },
  page: {
    unit: (unit) => `Unit: ${unit}`,
    bands: 'Ranges, and how each one can feel',
    bandsLabel: 'Pick a range to see where on the body you feel it',
    devices: 'What measures it',
    device: 'Device',
    feature: 'What it does',
    reading: 'Reading',
    caution: 'Keep in mind',
    direct: 'Measures it',
    hint: 'Hint only',
    notes: 'Also good to know',
    related: 'Related conditions',
    viewerLabel: (name) => `3D body: where you feel it when ${lower(name)} is in the selected range`,
    feltIn: (where) => `Felt in: ${where}`,
    nothingFelt: 'Usually nothing you can feel in this range',
    check: {
      heading: 'Check your reading',
      top: 'Top number (systolic)',
      bottom: 'Bottom number (diastolic)',
      result: '{reading} is in: {band}',
      split: 'The two numbers fall in different bands; the higher band counts.',
      invalid: 'Check the numbers: whole numbers, the top one larger, as a home monitor shows them.',
    },
  },
};
