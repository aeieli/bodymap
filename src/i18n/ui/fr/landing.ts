import { shortName } from '../../../lib/names';
import type { Dict } from '../types';

const and = new Intl.ListFormat('fr');
const list = (items: readonly string[]) => and.format(items);
const labels = (items: readonly string[]) => items.join(', ');
const names = (items: readonly string[]) => list(items.map(shortName));
const conditions = (n: number) => n === 1 ? '1 maladie' : `${n} maladies`;
const emergencyEmpty = 'Si votre état s’aggrave brutalement ou si vous avez un doute sur la gravité, appelez le 15.';

export const landing: Dict['landing'] = {
  list,
  labels,
  linkSep: (i, n) => i === 0 ? '' : i === n - 1 ? ' et ' : ', ',
  count: conditions,
  signs: {
    more: (n) => `${n} de plus`,
    from: (items) => ` (${list(items)})`,
  },
  derived: {
    before: (n) => n === 1 ? 'Cette page s’appuie sur la fiche suivante : ' : `Cette page s’appuie sur les ${n} fiches suivantes : `,
    link: (name) => `Sources de la fiche « ${shortName(name)} »`,
    after: (publishers) => `. Parmi les sources, principalement en anglais : ${list(publishers)}.`,
  },
  usedFor: (items) => `Maladies que cet examen aide à rechercher : ${names(items)}`,
  symptomsTitle: 'Symptômes fréquents de ces maladies',
  symptom: {
    crumb: 'Symptômes',
    aliases: (aliases) => `Autres mots utilisés : ${labels(aliases)}`,
    answerOne: (symptom, items) => `Sur ce site, le symptôme « ${shortName(symptom)} » est surtout associé à cette maladie : ${names(items)}.`,
    answerMany: (symptom, shown, total) =>
      `Les causes possibles du symptôme « ${shortName(symptom)} » comprennent ${list([...shown.map(shortName), ...(total > shown.length ? [`${conditions(total - shown.length)} de plus`] : [])])}.`,
    answerUrgent: (items) => ` Parmi ces causes, les suivantes peuvent nécessiter des soins d’urgence sans attendre : ${names(items)}.`,
    viewer: (symptom, where) => `Corps en 3D : où peut se manifester le symptôme « ${shortName(symptom)} » ? ${where}`,
    where: 'Où sur le corps ?',
    diseasesTitle: 'Causes possibles',
    introOne: (total, symptom, items) =>
      `Parmi les ${total} maladies fréquentes du site, une seule mentionne « ${shortName(symptom)} » comme signe courant : ${names(items)}. D’autres maladies absentes du site peuvent aussi expliquer ce symptôme.`,
    introMany: (total, symptom, n) =>
      `${n} des ${total} maladies fréquentes du site peuvent provoquer le symptôme « ${shortName(symptom)} ». Les urgences possibles apparaissent d’abord. À urgence égale, les maladies sont classées par nom.`,
    departments: (items) => `Services : ${labels(items)}`,
    exams: (items) => `Examens fréquents : ${labels(items)}`,
    examsTitle: 'Examens habituels',
    examsOne: (items) => `Examens habituellement prescrits pour cette maladie, dans l’ordre où on les fait le plus souvent : ${names(items)}.`,
    examsMany: 'Les examens utilisés pour le plus de maladies apparaissent d’abord. Chaque examen indique quelles maladies il aide à rechercher. Le médecin décide des examens à faire après vous avoir examiné.',
    examMeta: (items, plain) => `Maladies recherchées : ${names(items)}. ${plain}`,
    painChip: (card, name) => `${card.join(', ')} (${name})`,
    feelTitle: (symptom) => `${shortName(symptom)} : les différentes sensations`,
    feelIntro: (symptom) =>
      `Le symptôme « ${shortName(symptom)} » peut se manifester de plusieurs façons. Chaque sensation oriente vers des causes différentes. Les groupes reprennent les descriptions des fiches et une maladie peut figurer dans plusieurs groupes. La sensation donne un indice. Le médecin tranche après vous avoir examiné.`,
    painTitle: 'Comment la douleur peut se manifester',
    painIntro: 'Ouvrez une fiche pour voir une animation en 3D et trouver ce qui ressemble le plus à votre douleur.',
    nearbyTitle: 'Symptômes souvent associés',
    nearbyIntro: (symptom) => `En plus du symptôme « ${shortName(symptom)} », ces maladies provoquent souvent les signes suivants, du plus fréquent au moins fréquent.`,
    emergencyTitle: 'Quand appeler immédiatement le 15 ou le 112 ?',
    emergencyEmpty: () => 'Si votre état s’aggrave brutalement ou si vous avez un doute sur la gravité, appelez le 15.',
    departmentsTitle: 'Qui contacter en France ?',
    departmentsMany: 'Commencez par votre médecin traitant pour les problèmes non urgents.',
    departmentsOne: (items) => `Ordre habituel pour cette maladie : ${names(items)}`,
    ctaTitle: 'Affinez votre recherche de symptômes',
    ctaNote: 'Indiquez le type de douleur et les autres gênes pour voir les causes qui correspondent le mieux',
    soonTitle: 'Contactez votre médecin traitant rapidement si vous remarquez l’un de ces signes',
    safetySources: 'Les signes d’urgence sans nom de maladie renvoient à des causes que le site ne couvre pas encore. Sources : ',
  },
  department: {
    noConditions: 'Aucune affection de ce répertoire n’est actuellement associée au service {department}.',
    role: {
      first: 'À consulter en premier',
      'after-emergency': 'Spécialité mobilisée après l’appel au SAMU',
      alternative: 'Spécialité qui peut intervenir',
      'when-severe': 'En cas de signe d’urgence, appelez le 15',
    },
    ledeOne: (total, items) =>
      `Sur les ${total} maladies fréquentes présentées ici, une seule fiche oriente vers ce service : ${names(items)}. Le service prend aussi en charge d’autres maladies qui ne figurent pas encore sur le site.`,
    ledeMany: (total, n, firsts) =>
      `Ce service peut intervenir pour ${n} des ${total} maladies du site.${firsts ? ` C’est le premier contact indiqué pour ${firsts}.` : ""}`,
    order: (departments) => `Ordre de consultation : ${departments.join(' → ')}`,
    diseasesTitle: (department) => `${department} : maladies fréquentes`,
    examsTitle: 'Examens fréquents',
    emergencyTitle: 'Appelez le 15 ou le 112 immédiatement si vous remarquez l’un de ces signes',
    skipClinicTitle: 'Appelez le 15 ou le 112 si vous remarquez l’un de ces signes',
    emergencyEmpty,
    alongsideTitle: 'Autres services qui peuvent intervenir',
    emergencyLink: 'Quand appeler le SAMU',
  },
  exam: {
    crumb: 'Examens',
    invasive: {
      label: 'Instrument introduit dans le corps',
      text: 'Un instrument entre dans le corps, par exemple un endoscope, un cathéter ou une aiguille. Votre médecin vous expliquera à l’avance comment vous préparer et quels sont les risques.',
    },
    noninvasive: {
      label: 'Pas d’instrument introduit dans le corps',
      text: 'Aucun instrument n’entre dans le corps au cours de cet examen. Les prises de sang, la pose d’électrodes et l’application de gel sur la peau ne comptent pas ici.',
    },
    radiation: {
      label: 'Faible dose de rayonnement',
      text: 'Vous recevez une faible dose de rayonnement. Si vous êtes enceinte ou pensez l’être, dites-le au médecin avant l’examen.',
    },
    noRadiation: {
      label: 'Sans rayonnement ionisant',
      text: 'Cet examen n’utilise pas de rayonnement ionisant, comme les rayons X, le scanner ou les traceurs radioactifs.',
    },
    coverageOne: (total, items) =>
      `Sur les ${total} maladies fréquentes du site, une seule fiche cite cet examen comme habituel : ${names(items)}. Il sert aussi pour d’autres maladies encore absentes du site.`,
    coverageMany: (total, n, firsts) =>
      `Cet examen est fréquent pour ${n} des ${total} maladies du site${firsts ? `. Pour ${firsts} d’entre elles, c’est habituellement le premier examen` : ''}.`,
    first: 'Habituellement le premier examen',
    others: (items) => `Autres examens habituels : ${labels(items) || 'aucun'}`,
    alongsideMeta: (items) => `Associé à cet examen pour rechercher les maladies suivantes : ${names(items)}`,
    diseasesTitle: 'Maladies recherchées',
    symptomsIntro: 'Si vous avez ces symptômes et que le médecin soupçonne l’une des maladies ci-dessus, il peut prescrire cet examen.',
    departmentsTitle: 'Services qui prescrivent cet examen',
    departmentsNote: 'Les services qui le prescrivent pour le plus de ces maladies apparaissent d’abord',
    alongsideTitle: 'Examens souvent associés',
  },
};
