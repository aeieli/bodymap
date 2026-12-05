import type { Dict } from '../types';

const lower = (text: string) => (/^[A-Z](?![A-Z0-9])/.test(text) ? text[0]!.toLowerCase() + text.slice(1) : text);
const list = (items: readonly string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

export const disease: Dict['disease'] = {
  places: (names) => list(names.map((name, i) => (i === 0 ? name : lower(name)))),
  alsoCalled: (alias) => `Also called ${alias}`,
  viewerPain: (name, card, where) => `3D body: ${name}. The pain: ${lower(card)}. Where: ${lower(where)}`,
  viewerRegions: (name, where) => `3D body: ${name}. Parts of the body often involved: ${lower(where)}`,
  switchPains: 'Switch between the kinds of pain this condition causes',
  regionsTag: 'Parts of the body often involved',
  regionsLine: (where) => `${where}. Pain is usually not the main sign of this condition.`,
  symptoms: 'Common symptoms',
  signs: 'Also good to know',
  devices: 'What watches and home devices can show',
  measuresDirectly: (devices) => `Measures it: ${devices}`,
  hintsOnly: (devices) => `Hints only, can't diagnose: ${devices}`,
  vitalBands: 'See what the readings mean →',
  reading: 'Further reading',
  msdConsumer: 'MSD Manual · Consumer Version',
  msdConsumerNote: 'Written for everyone',
  msdProfessional: 'MSD Manual · Professional Version',
  msdProfessionalNote: 'Diagnosis, telling it apart from similar conditions, treatment',
  hospital: 'Where to get care',
  departments: 'Care services and specialists',
  severePain: (department) => `If the pain is severe · ${department}`,
  exams: 'Tests doctors usually order',
  ambulanceWarning: 'Call {emergencyNumber} now for any of these signs',
  redFlags: 'Get emergency care now for any of these signs. Call 911 for life-threatening symptoms, including signs of a heart attack or stroke, or if you cannot get to the emergency room safely.',
  seeDoctorSoon: 'Contact a health care provider promptly for any of these signs',
  related: 'Other conditions in the same area',
};
