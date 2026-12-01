import { describe, expect, it } from 'vitest';
import { loadContent } from '../i18n/content';
import { ENABLED_LOCALES } from '../i18n/locales';

// Presentations that need emergency care now. A disease's "see a doctor today or tomorrow" list must never carry one;
// they belong in its redFlags. A rule scoped to diseases holds a sign that is urgent only in that disease (a fever with
// a blocked kidney, not with a cold).
const EMERGENCY: { why: string; diseases?: readonly string[]; pattern: RegExp }[] = [
  { why: 'heart attack', pattern: /heart attack|心梗|心肌梗死|心脏病发作/i },
  { why: 'chest pain with nausea, vomiting or an odd heartbeat', pattern: /chest pain with (nausea|vomiting|a heartbeat)|胸痛同时(恶心|呕吐|感到心跳)/i },
  { why: 'trouble breathing', pattern: /trouble breathing|difficulty breathing|呼吸困难/i },
  { why: 'vomiting blood', pattern: /vomiting blood|呕血/i },
  { why: 'sudden confusion', pattern: /sudden confusion|突然糊涂/i },
  { why: 'stroke signs with a headache', pattern: /numbness or weakness in (the|an) arms? or legs?|手脚发麻或?无力/i },
  { why: 'an infected, blocked kidney', diseases: ['kidney-stone'], pattern: /fever|temperature|shiver|chills|发热|发烧|发抖|寒战/i },
  { why: 'a stuck hernia', diseases: ['inguinal-hernia'], pattern: /bloated|sick|vomit|poo|fever|temperature|stuck|no longer goes back|肚子胀|恶心|呕吐|大便|发热|卡住|推不回去/i },
  { why: 'a torn Achilles tendon or a broken heel', diseases: ['achilles-tendinopathy'], pattern: /snap|cannot walk|啪|走不了路/i },
  { why: 'an infected joint', diseases: ['knee-osteoarthritis', 'gout', 'hip-osteoarthritis', 'greater-trochanteric-pain'], pattern: /fever|temperature|shiver|chills|infection|发热|发烧|发抖|寒战|感染/i },
  { why: 'sudden severe belly pain in acute pancreatitis', diseases: ['acute-pancreatitis'], pattern: /sudden severe|突然剧烈/i },
  { why: 'suspected appendicitis', diseases: ['appendicitis'], pattern: /belly pain|腹痛/i },
  { why: 'unstable angina', diseases: ['angina'], pattern: /resting|休息时/i },
  { why: 'a stiff neck with fever, drooling or breathing trouble', diseases: ['torticollis'], pattern: /fever|drool|breathing|发热|流口水|呼吸/i },
];

describe('see-a-doctor-soon lists', () => {
  it('hold no sign that needs emergency care now', () => {
    const misfiled: string[] = [];
    for (const locale of ENABLED_LOCALES) {
      for (const disease of loadContent(locale).diseases) {
        for (const text of disease.seeDoctorSoon) {
          for (const rule of EMERGENCY) {
            if ((!rule.diseases || rule.diseases.includes(disease.id)) && rule.pattern.test(text)) misfiled.push(`${locale} ${disease.id} (${rule.why}): ${text}`);
          }
        }
      }
    }
    expect(misfiled).toEqual([]);
  });

  it('would catch the signs that were misfiled before', () => {
    const caught = (id: string, text: string) => EMERGENCY.some((r) => (!r.diseases || r.diseases.includes(id)) && r.pattern.test(text));
    expect(caught('kidney-stone', 'A fever, or feeling hot and cold with shivering')).toBe(true);
    expect(caught('kidney-stone', '发热，或一阵冷一阵热、发抖')).toBe(true);
    expect(caught('myocardial-infarction', 'Chest pain with nausea or vomiting')).toBe(true);
    expect(caught('inguinal-hernia', 'Feeling or being sick')).toBe(true);
    expect(caught('achilles-tendinopathy', 'You heard a snap or pop when you were injured')).toBe(true);
    expect(caught('common-cold', 'A fever that lasts more than 3 days')).toBe(false);
  });
});
