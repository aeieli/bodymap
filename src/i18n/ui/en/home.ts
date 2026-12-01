import type { Dict } from '../types';

const and = new Intl.ListFormat('en-GB', { type: 'conjunction' });
const or = new Intl.ListFormat('en-GB', { type: 'disjunction' });
// "Dizziness" reads as "dizziness" mid-sentence; "GERD" and "Bell's palsy" keep their capitals.
const inSentence = (word: string) => (/^[A-Z][a-z]*\b(?!['’])/.test(word) ? word[0]!.toLowerCase() + word.slice(1) : word);

export const home: Dict['home'] = {
  title: 'Where does it hurt? Find possible causes on a 3D body',
  description:
    'Tap where it hurts on a 3D body or type a symptom like dizziness. See which common conditions it may point to, which doctor to see and what tests to expect.',
  kicker: 'Health basics · Pain you can see',
  heading: { first: 'Where does it hurt?', rest: 'See what your body is telling you' },
  lede: 'Tap a spot on the body or type a symptom to see which conditions it may be linked to, which doctor to see and what tests are usual. You can also start from a condition and see how it usually shows up.',
  search: { placeholder: 'Try: belly pain, dizziness', label: 'Type a symptom', button: 'Search' },
  popular: 'Often looked up',
  viewerLabel: '3D body model. Tap a spot to see common problems there',
  regionLine: (names) => `Common causes here: ${or.format(names.map(inSentence))}`,
  regionGo: 'See possible causes →',
  hint: 'Tap the body to see common problems in that spot',
  tip: '{name} · tap to look up',
  missing: 'We don’t cover this spot yet. Tap somewhere else, or type a symptom above.',
  waysHeading: 'Four ways to look things up',
  ways: {
    region: 'Tap a spot on the body model to see common problems there and what causes them',
    symptom: 'Combine where it hurts, how it feels and other symptoms to narrow things down and find the right doctor',
    disease: (n) => `Browse ${n} common conditions by body system, specialty or urgency, and see how each one usually shows up`,
    pain: (n) => `Radiating, referred, colicky… ${n} kinds of pain, with 3D animations that show how they differ`,
  },
  symptomsHeading: 'Common symptoms',
  allSymptoms: 'All symptoms →',
  painCount: (n) => `All ${n} kinds of pain →`,
  vitalsLede: 'What does high blood pressure feel like? Can a watch catch it?',
  offReading: (label, feelings) => `${label}: ${and.format(feelings.map(inSentence))}.`,
  device: (name, direct) => `${name}: ${direct ? 'measures it directly' : 'alerts only, no number'}`,
  emergencyHeading: 'Skip the lookup. Go to the emergency room or call emergency services now',
};
