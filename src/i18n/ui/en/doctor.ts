import type { Dict } from '../types';

export const doctor: Dict['doctor'] = {
  emergencyTitle: 'When to get emergency care now',
  soonTitle: 'See a doctor today or tomorrow if you notice',
  emergencyEmpty:
    'None of these conditions on this site lists a sign that means calling emergency services right away. If it suddenly gets much worse, or something feels wrong, you can still go straight to the emergency department.',
  general: {
    note: 'This site does not yet cover a condition where this is the main kind of pain. These signs apply to any pain.',
    emergency: [
      'Sudden, severe pain that reaches its worst within minutes',
      'Pain with a heavy or tight chest, trouble breathing, a cold sweat, or fainting',
      'Pain with a drooping face, weakness in an arm or leg, slurred speech, or sudden confusion',
      'Pain with sudden numbness or weakness in the legs',
      'Pain with numbness around your genitals or bottom, new trouble starting to pee or not being able to pee, or losing control of your bladder or bowels',
      'Pain with a high fever and shaking chills',
      'Bad pain after a fall or a blow, with the area out of shape or unable to move',
    ],
    soon: [
      'Pain that has not improved after a few days, or keeps getting worse',
      'Pain with a fever',
      'Pain that wakes you at night',
      'If your skin is red, hot, swollen and painful, see a doctor today. If the redness spreads or you have a fever, get medical help right away.',
    ],
  },
};
