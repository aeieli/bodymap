import type { Dict } from '../types';

const and = new Intl.ListFormat('en-GB', { type: 'conjunction' });
const or = new Intl.ListFormat('en-GB', { type: 'disjunction' });
// "Dizziness" reads as "dizziness" mid-sentence; "GERD" and "Bell's palsy" keep their capitals.
const inSentence = (word: string) => (/^[A-Z][a-z]*\b(?!['’])/.test(word) ? word[0]!.toLowerCase() + word.slice(1) : word);

export const home: Dict['home'] = {
  title: 'Where does it hurt? Find possible causes on a 3D body',
  description:
    'Tap where it hurts on a 3D body or type a symptom like dizziness. See which common conditions it may point to, which doctor to see and what tests to expect.',
  heading: { first: 'Where does it hurt?', rest: 'See what your body is telling you' },
  lede: 'Tap a spot on the body or type a symptom. See what it may be linked to, where to get care and which tests are common.',
  search: { placeholder: 'Try: belly pain, dizziness', label: 'Type a symptom', button: 'Search' },
  popular: 'Common starting points',
  viewerLabel: '3D body model. Tap a spot to see common problems there',
  regionLine: (names) => `Common causes here: ${or.format(names.map(inSentence))}`,
  regionGo: 'See possible causes →',
  hint: 'Tap the body to see common problems in that spot',
  tip: '{name} · tap to look up',
  missing: 'We don’t cover this spot yet. Tap somewhere else, or type a symptom above.',
  symptomsHeading: 'Common symptoms',
  allSymptoms: 'All symptoms →',
  painCount: (n) => `All ${n} kinds of pain →`,
  vitalsLede: 'What does high blood pressure feel like? Can a watch catch it?',
  offReading: (label, feelings) => `${label}: ${and.format(feelings.map(inSentence))}.`,
  device: (name, measurement) => `${name}: ${measurement === 'estimate' ? 'Estimated reading' : measurement === 'direct' ? 'measures it directly' : 'alerts only, no number'}`,
  emergencyHeading: 'Call 911 now for any of these signs. Do not drive yourself.',
};
