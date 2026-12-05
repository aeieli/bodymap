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
      'Learn the U.S. ranges for blood pressure, pulse, blood oxygen, temperature in °F, and blood sugar in mg/dL. See how to measure them and when to get care.',
    lede: 'Does high blood pressure feel like anything? Can a watch catch it?',
    bandCount: (count) => `${count} ranges`,
    bandTitle: (label, range) => `${label}: ${range}`,
    bandHidden: (label, severity) => `${label} (${lower(severity)})`,
  },
  unclassified: 'This reading ({reading}) is outside what this guideline classifies. Contact a doctor if you feel dizzy, faint or feel unwell. Call {emergencyNumber} for emergency signs.',
  page: {
    unit: (unit) => {
      const [primary, secondary] = unit.split(' / ');
      return secondary ? `Units · ${primary} (${secondary})` : `Unit · ${primary}`;
    },
    bands: 'Ranges, and how each one can feel',
    bandsLabel: 'Pick a range to see where on the body you feel it',
    devices: 'What measures it',
    device: 'Device',
    feature: 'What it does',
    reading: 'Reading',
    caution: 'Keep in mind',
    estimate: 'Estimated reading',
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
      result: 'This reading ({reading}) falls in {band}.',
      split: 'When the two numbers differ in category, use the higher blood pressure category.',
      invalid: 'Enter whole numbers, with 60–300 on top and 30–200 on the bottom. The top number must be larger.',
    },
  },
};
