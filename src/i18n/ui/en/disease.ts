import type { Dict } from '../types';

const lower = (text: string) => (/^[A-Z](?![A-Z0-9])/.test(text) ? text[0]!.toLowerCase() + text.slice(1) : text);
const list = (items: readonly string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

export const disease: Dict['disease'] = {
  places: (names) => list(names.map((name, i) => (i === 0 ? name : lower(name)))),
  alsoCalled: (alias) => `Also called ${alias}`,
  viewerPain: (name, card, where) => `3D body: ${name}. The pain: ${lower(card)}. Where: ${lower(where)}`,
  viewerRegions: (name, where) => `3D body: ${name}. Parts of the body often involved: ${lower(where)}`,
  painLine: (card, term) => `${card}. Doctors call it “${lower(term)}”.`,
  switchPains: 'Switch between the kinds of pain this condition causes',
  regionsTag: 'Parts of the body often involved',
  regionsLine: (where) => `${where}. Pain is usually not the main sign of this condition.`,
  symptoms: 'Common symptoms',
  findBySymptom: 'Look up this symptom →',
  signs: 'Also good to know',
  painKinds: 'What the pain feels like',
  devices: 'What watches and home devices can show',
  measuresDirectly: (devices) => `Measures it: ${devices}`,
  hintsOnly: (devices) => `Hints only, can't diagnose: ${devices}`,
  vitalBands: 'See how the readings are graded →',
  noDevice: 'No home device can detect this condition directly. A diagnosis needs a doctor’s examination.',
  reading: 'Further reading',
  msdConsumer: 'MSD Manual · Consumer Version',
  msdConsumerNote: 'Written for everyone',
  msdProfessional: 'MSD Manual · Professional Version',
  msdProfessionalNote: 'Diagnosis, telling it apart from similar conditions, treatment',
  hospital: 'Which doctor to see',
  departments: 'Departments',
  severePain: (department) => `If the pain is severe · ${department}`,
  exams: 'Tests doctors usually order',
  redFlags: 'Call emergency services or go to the ER now if you notice any of these',
  seeDoctorSoon: 'See a doctor today or tomorrow if you notice any of these',
  related: 'Other conditions in the same area',
};
