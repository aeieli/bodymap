import care from '../../../content/i18n/de/care.json' with { type: 'json' };
import { shortName } from '../../../lib/names';
import type { Dict } from '../types';

const conjunction = new Intl.ListFormat('de');
const list = (items: readonly string[]) => conjunction.format(items);
const labels = (items: readonly string[]) => items.join(', ');
const names = (items: readonly string[]) => list(items.map(shortName));

export const landing: Dict['landing'] = {
  list,
  labels,
  linkSep: (i, n) => i === 0 ? '' : i === n - 1 ? ' und ' : ', ',
  count: (n) => n === 1 ? '1 Erkrankung' : `${n} Erkrankungen`,
  signs: {
    more: (n) => `${n} weitere`,
    from: (items) => ` (${list(items)})`,
  },
  derived: {
    before: (n) => n === 1 ? 'Diese Seite beruht auf einer Erkrankungsseite: ' : `Diese Seite beruht auf ${n} Erkrankungsseiten: `,
    link: (name) => `Quellen zu „${shortName(name)}“`,
    after: (publishers) => `. Zu den Quellen zählen ${list(publishers)}.`,
  },
  usedFor: (items) => `Zur Abklärung: ${names(items)}`,
  symptomsTitle: 'Häufige Symptome dieser Erkrankungen',
  symptom: {
    crumb: 'Symptome',
    aliases: (aliases) => `Andere Suchbegriffe: ${labels(aliases)}`,
    answerOne: (symptom, items) => `„${shortName(symptom)}“ tritt unter den hier beschriebenen Erkrankungen vor allem bei folgender auf: ${names(items)}.`,
    answerMany: (symptom, shown, total) =>
      `„${shortName(symptom)}“ kann bei verschiedenen Erkrankungen auftreten, etwa bei ${names(shown)}${total > shown.length ? ` und ${total - shown.length} weiteren` : ''}.`,
    answerUrgent: (items) => ` Bei diesen Erkrankungen kann sofortige Notfallhilfe nötig sein: ${names(items)}.`,
    viewer: (symptom, where) => `3D-Körper mit betroffenen Stellen bei „${shortName(symptom)}“: ${where}`,
    where: 'Wo am Körper?',
    diseasesTitle: 'Mögliche Erkrankungen',
    introOne: (total, symptom, items) =>
      `Von den ${total} häufigen Erkrankungen auf dieser Website ist „${shortName(symptom)}“ nur hier ein häufiges Anzeichen: ${names(items)}. Auch Erkrankungen, die wir noch nicht aufgeführt haben, können dahinterstecken.`,
    introMany: (total, symptom, n) =>
      `„${shortName(symptom)}“ kann bei ${n} der ${total} häufigen Erkrankungen auf dieser Website vorkommen. Mögliche Notfälle stehen zuerst. Bei gleicher Dringlichkeit sind die Erkrankungen nach Namen sortiert.`,
    departments: (items) => `Anlaufstellen und Fachrichtungen: ${labels(items)}`,
    exams: (items) => `Übliche Untersuchungen: ${labels(items)}`,
    examsTitle: 'Übliche Untersuchungen',
    examsOne: (items) => `Hier stehen die üblichen Untersuchungen für „${names(items)}“. Die ersten in der Liste finden meistens zuerst statt.`,
    examsMany: 'Oben stehen die Untersuchungen, die für die meisten dieser Erkrankungen üblich sind. Bei jeder steht, zur Abklärung welcher Erkrankung sie dient. Welche Untersuchungen Sie brauchen, entscheidet die Ärztin oder der Arzt nach der Untersuchung.',
    examMeta: (items, plain) => `Zur Abklärung von „${names(items)}“. ${plain}`,
    painChip: (card, name) => `${card.join(', ')} (${name})`,
    feelTitle: (symptom) => `${shortName(symptom)}: So kann es sich anfühlen`,
    feelIntro: (symptom) => `Schmerzen können sich bei „${shortName(symptom)}“ unterschiedlich anfühlen. Je nachdem kommen verschiedene Ursachen infrage. Die Gruppen beruhen auf den Beschreibungen der Erkrankungen auf dieser Website. Eine Erkrankung kann in mehreren Gruppen stehen. Die Art der Schmerzen ist ein Hinweis. Klarheit bringt die ärztliche Untersuchung.`,
    painTitle: 'So können sich die Schmerzen anfühlen',
    painIntro: 'Öffnen Sie eine 3D-Animation und schauen Sie, welche Ihren Schmerzen am nächsten kommt.',
    nearbyTitle: 'Häufige Begleitbeschwerden',
    nearbyIntro: (symptom) => `Zu „${shortName(symptom)}“ kommen bei diesen Erkrankungen oft weitere Beschwerden. Die häufigsten stehen zuerst.`,
    emergencyTitle: 'Wann Sie sofort den Notruf 112 wählen oder in die Notaufnahme müssen',
    emergencyEmpty: () => 'Bei einer plötzlichen schweren Verschlechterung wählen Sie 112 oder gehen Sie sofort in die Notaufnahme. Bei dringenden Beschwerden außerhalb der Sprechzeiten hilft 116117.',
    departmentsTitle: 'An welche Praxis können Sie sich wenden?',
    departmentsMany: 'Die Erkrankungsseiten zeigen, welche Praxis zuerst infrage kommt und wann eine Überweisung sinnvoll ist.',
    departmentsOne: (items) => `Übliche Reihenfolge bei „${names(items)}“`,
    ctaTitle: 'Im Symptom-Check genauer nachsehen',
    ctaNote: 'Geben Sie an, wie sich die Schmerzen anfühlen und was Sie sonst noch stört. So können Sie mögliche Ursachen eingrenzen.',
    soonTitle: 'Lassen Sie diese Anzeichen rasch ärztlich abklären. Wenn es außerhalb der Sprechzeiten nicht warten kann, wählen Sie 116117.',
    safetySources: 'Notfallzeichen ohne Erkrankungsnamen beziehen sich auf Ursachen, die hier noch fehlen. Quellen: ',
  },
  department: {
    noConditions: 'Diesem Fachbereich ({department}) ist im Verzeichnis derzeit keine Erkrankung zugeordnet.',
    role: {
      first: 'Erste Anlaufstelle',
      'after-emergency': 'Fachabteilung nach der Notfallversorgung',
      alternative: 'Weitere Anlaufstelle',
      'when-severe': 'Bei starken Schmerzen hierher',
    },
    ledeOne: (total, items, department) => `Unter den ${total} Erkrankungen auf dieser Website ist „${names(items)}“ dieser Fachrichtung zugeordnet: ${department}. In der Liste steht, wann Sie sich dorthin wenden können.`,
    ledeMany: (total, n, firsts, department) => `Bei ${n} der ${total} Erkrankungen auf dieser Website kann ${department} an der Versorgung beteiligt sein. Bei ${firsts} davon ist diese Fachrichtung die erste Anlaufstelle.`,
    order: (departments) => `Übliche Reihenfolge: ${departments.join(' → ')}`,
    diseasesTitle: (department) => `${department}: häufige Erkrankungen`,
    examsTitle: 'Häufige Untersuchungen',
    emergencyTitle: `Rufen Sie sofort ${care.emergencyNumber} an, wenn Sie mindestens eines dieser Anzeichen bemerken`,
    skipClinicTitle: 'Bei diesen Warnzeichen sofort 112 wählen oder in die Notaufnahme gehen',
    emergencyEmpty: 'Bei einer plötzlichen schweren Verschlechterung wählen Sie 112 oder gehen Sie sofort in die Notaufnahme. Bei dringenden Beschwerden außerhalb der Sprechzeiten hilft 116117.',
    alongsideTitle: 'Weitere beteiligte Fachrichtungen',
    emergencyLink: 'Was in der Notaufnahme behandelt wird',
  },
  exam: {
    crumb: 'Untersuchungen',
    invasive: {
      label: 'Instrument im Körper',
      text: 'Ein Instrument wird in Ihren Körper eingeführt, etwa ein Endoskop, ein Katheter oder eine Nadel. Die Ärztin oder der Arzt erklärt Ihnen vorher die Vorbereitung und mögliche Risiken.',
    },
    noninvasive: {
      label: 'Ohne Instrument im Körper',
      text: 'Bei der Untersuchung wird kein Instrument in den Körper eingeführt. Blutabnehmen, das Aufkleben von Elektroden und Gel auf der Haut zählen hier nicht dazu.',
    },
    radiation: {
      label: 'Geringe Strahlendosis',
      text: 'Sie sind einer geringen Strahlendosis ausgesetzt. Sagen Sie vor der Untersuchung Bescheid, wenn Sie schwanger sind oder sein könnten.',
    },
    noRadiation: {
      label: 'Ohne Strahlenbelastung',
      text: 'Bei dieser Untersuchung kommen weder Röntgenstrahlen noch CT oder radioaktive Markierstoffe zum Einsatz.',
    },
    coverageOne: (total, items) => `Von den ${total} häufigen Erkrankungen auf dieser Website ist diese Untersuchung nur hier als üblich aufgeführt: ${names(items)}. Sie kommt auch bei anderen Erkrankungen zum Einsatz, die hier noch fehlen.`,
    coverageMany: (total, n, firsts) => `Diese Untersuchung ist bei ${n} der ${total} häufigen Erkrankungen auf dieser Website üblich${firsts ? `. Bei ${firsts} davon findet sie meistens zuerst statt` : ''}.`,
    first: 'Meist die erste Untersuchung',
    others: (items) => `Weitere übliche Untersuchungen: ${labels(items) || 'keine'}`,
    alongsideMeta: (items) => `Kombination bei der Abklärung von „${names(items)}“`,
    diseasesTitle: 'Welche Erkrankungen lassen sich damit abklären?',
    symptomsIntro: 'Wenn Sie diese Symptome haben und eine der Erkrankungen oben vermutet wird, kann die Ärztin oder der Arzt diese Untersuchung veranlassen.',
    departmentsTitle: 'Welche Praxen veranlassen die Untersuchung?',
    departmentsNote: 'In der gesetzlichen Krankenversicherung brauchen Sie für Radiologie, Nuklearmedizin und reine Laborpraxen in der Regel eine Überweisung.',
    alongsideTitle: 'Untersuchungen, die oft dazukommen',
  },
};
