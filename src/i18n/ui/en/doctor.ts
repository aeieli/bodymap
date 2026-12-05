import type { Dict } from '../types';

export const doctor: Dict['doctor'] = {
  hospitalTeam: 'Hospital team',
  emergencyTitle: 'When to get emergency care now',
  soonTitle: 'Contact a health care provider promptly if you notice',
  emergencyEmpty:
    'Get emergency care if your symptoms suddenly become severe. Call 911 for life-threatening symptoms or if you cannot get to the emergency room safely.',
  general: {
    note: 'This site does not yet cover a condition where this is the main kind of pain. These signs apply to any pain.',
    emergency: [
      'Sudden, severe pain that reaches its worst within minutes',
      'Pain with a heavy or tight chest, trouble breathing, a cold sweat, or fainting. Call 911.',
      'Pain with a drooping face, weakness in an arm or leg, slurred speech, or sudden confusion. Call 911.',
      'Pain with sudden numbness or weakness in the legs',
      'Pain with numbness around your genitals or bottom, new trouble starting to pee or not being able to pee, or losing control of your bladder or bowels',
      'Pain with a high fever and shaking chills',
      'Bad pain after a fall or a blow, with the area out of shape or unable to move',
    ],
    soon: [
      'Pain that has not improved after a few days, or keeps getting worse',
      'Pain with a fever',
      'Pain that wakes you at night',
      'If your skin is red, hot, swollen and painful, contact your provider or urgent care today. If the redness spreads or you have a fever, get medical help right away.',
    ],
  },
};
