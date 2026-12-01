import type { Dict } from '../types';
import type { AboutCounts } from '../zh/about';

export const about: Dict['about'] = {
  title: 'About BodyMap: who makes it, how we write it, disclaimer',
  description:
    'BodyMap is health information from Safafish, not a diagnosis. Our sources, how we write and check pages, doctor review status, and how to report a mistake.',
  heading: 'About BodyMap',
  intro:
    'BodyMap shows pain and other discomfort on a 3D body to help you understand which common conditions it may be linked to, which department to see, which tests doctors usually order and when to get emergency care right away. It is health information and does not replace a diagnosis from a doctor.',
  who: {
    heading: 'Who makes it',
    before: 'BodyMap is made and maintained by ',
    after: (c: AboutCounts) =>
      ` at bodymap.safafish.com. It currently covers ${c.diseases} common conditions, ${c.symptoms} symptoms, ${c.departments} hospital departments, ${c.exams} tests, ${c.painTypes} pain terms and ${c.vitals} body readings.`,
  },
  method: {
    heading: 'How we write the content',
    sources: {
      lead: 'We start from sources. ',
      before:
        'Every condition, pain term and body reading is based on published medical sources, mainly the health pages of the UK National Health Service (NHS) and the MSD Manual Consumer Version, with a few from the American Heart Association and MedlinePlus. Each page lists the sources it used at the bottom, and ',
      link: 'the full list of sources',
      after: ' is on one page.',
    },
    steps: [
      {
        lead: 'We write in our own words. ',
        text: 'We rewrite the text from the sources in everyday words and add medical terms only afterwards, as extra detail. A script compares our Chinese text sentence by sentence with the Chinese-language sources it cites, and any sentence that shares 16 or more characters in a row with a source is flagged and rewritten.',
      },
      {
        lead: 'We organize it the way hospitals in mainland China work. ',
        text: 'The departments follow how hospitals in mainland China organize their outpatient clinics, listed in the order to try them. Usual tests are listed in the order doctors usually do them. Each condition is marked with how urgent it is: may need emergency care now, see a doctor within a day or two, or a routine appointment.',
      },
      {
        lead: 'Symptom, department and test pages are built from the condition pages. ',
        text: 'Pages such as "What causes chest pain?" list conditions, departments, tests and emergency signs taken from our condition pages, and say which condition each item comes from. Nothing on them is written separately.',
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
      'All content is gathered into a review checklist for doctors. For each condition it covers the symptoms, departments, test order, urgency, the signs that mean calling emergency services right away and the signs that mean seeing a doctor soon, each to be ticked off or corrected. Points we were unsure about while writing are also on the checklist for doctors to check closely.',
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
      'If you have emergency signs, or feel things are serious, call emergency services or go to the nearest emergency department right away. Do not look things up online first.',
      "Follow your doctor's advice on medicines, tests and treatment. Readings from home blood pressure monitors, pulse oximeters and watches are only a guide.",
    ],
  },
  contact: {
    heading: 'Contact us',
    before: 'If you find a mistake, or something is hard to understand, email ',
    after: ' with the page address and what you noticed. We cannot answer questions about your own health; if you feel unwell, please go to a hospital.',
  },
  model: {
    before: 'The 3D body on these pages is adapted from the open anatomy models Z-Anatomy and BodyParts3D. For licenses and credits, see ',
    after: '.',
  },
};
