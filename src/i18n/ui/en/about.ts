import care from '../../../content/i18n/en/care.json' with { type: 'json' };
import type { Dict } from '../types';
import type { AboutCounts } from '../zh/about';

export const about: Dict['about'] = {
  title: 'About BodyMap: who makes it, how we write it, disclaimer',
  description:
    'BodyMap is health information from Safafish, not a diagnosis. Our sources, how we write and check pages, doctor review status, and how to report a mistake.',
  heading: 'About BodyMap',
  intro:
    'BodyMap shows pain and other discomfort on a 3D body to help you understand which common conditions it may be linked to, where to start getting care, which tests doctors usually order and when to get emergency care right away. It is health information and does not replace a diagnosis from a doctor.',
  who: {
    heading: 'Who makes it',
    before: 'BodyMap is made and maintained by ',
    after: (c: AboutCounts) =>
      ` at bodymap.safafish.com. It currently covers ${c.diseases} common conditions, ${c.symptoms} symptoms, ${c.departments} care services and specialties, ${c.exams} tests, ${c.painTypes} pain terms and ${c.vitals} body readings.`,
  },
  method: {
    heading: 'How we write the content',
    sources: {
      lead: 'We start from sources. ',
      before:
        'U.S. care guidance draws on sources such as MedlinePlus, the CDC, the NIH and U.S. clinical guidelines. Each page lists its sources at the bottom, and ',
      link: 'the full list of sources',
      after: ' is on one page.',
    },
    steps: [
      {
        lead: 'We write in our own words. ',
        text: 'We use everyday English and include medical terms you may see on a lab report or hear from a provider.',
      },
      care.copy.organization,
      {
        lead: 'Symptom, department and test pages are built from the condition pages. ',
        text: 'Pages such as "What causes chest pain?" summarize possible causes, care options, tests and warning signs. Some symptom pages include additional emergency warnings with their own sources.',
      },
      {
        lead: 'The date changes only when the content does. ',
        text: 'The "Last updated" date on each page is the last time the content it uses changed. Layout changes do not count.',
      },
    ],
  },
  review: {
    heading: 'Doctor review',
    checklist:
      'All content is gathered into a review checklist for doctors. For each condition it covers symptoms, care routes, tests, urgency, emergency warning signs and when to contact a provider, each to be ticked off or corrected. Points we were unsure about while writing are also on the checklist for doctors to check closely.',
    none: (notice: string) =>
      `No doctor has finished a review yet, so every page says "${notice}". Reviewed pages will name the doctor, their title and the review date.`,
    some: (n: number, notice: string) =>
      `${n === 1 ? '1 page has' : `${n} pages have`} been reviewed by a doctor and name the doctor, their title and the review date. Other pages say "${notice}".`,
  },
  disclaimer: {
    heading: 'Disclaimer',
    items: [
      'This site offers health information to help you understand common conditions in general. Do not use it to diagnose yourself; it does not replace seeing a doctor.',
      'The same symptom can come from many conditions, and this site covers only some common ones. A condition you cannot find here is not ruled out.',
      'Call 911 for life-threatening symptoms or if you cannot get to the emergency room safely. For other emergency warning signs, go to the emergency room now.',
      "Follow your doctor's advice on medicines, tests and treatment. Readings from home blood pressure monitors, pulse oximeters and watches are only a guide.",
    ],
  },
  contact: {
    heading: 'Contact us',
    before: 'If you find a mistake, or something is hard to understand, email ',
    after: ' with the page address and what you noticed. For questions about your own health, contact your primary care provider.',
  },
  model: {
    before: 'The 3D body on these pages is adapted from the open anatomy models Z-Anatomy and BodyParts3D. For licenses and credits, see ',
    after: '.',
  },
};
