import type { Dict } from '../types';

const and = new Intl.ListFormat('fr', { type: 'conjunction' });
const or = new Intl.ListFormat('fr', { type: 'disjunction' });

export const home: Dict['home'] = {
  title: 'Où avez-vous mal ? Les causes possibles sur un corps en 3D',
  description: 'Touchez une zone sur le corps en 3D ou tapez un symptôme. Explorez les causes possibles, qui contacter en France et quels examens sont courants.',
  heading: { first: 'Où avez-vous mal ?', rest: 'Comprenez les signes que vous envoie votre corps' },
  lede: 'Touchez une zone du corps ou tapez un symptôme. Voyez quelles peuvent en être les causes, qui consulter et quels examens sont courants.',
  search: { placeholder: 'Par exemple : mal au ventre, vertiges', label: 'Tapez un symptôme', button: 'Rechercher' },
  popular: 'Symptômes à explorer',
  viewerLabel: 'Corps en 3D. Touchez une zone pour voir les problèmes fréquents à cet endroit',
  regionLine: (names) => `Causes fréquentes à cet endroit : ${or.format(names)}`,
  regionGo: 'Voir les causes possibles →',
  hint: 'Touchez le corps pour voir les problèmes fréquents à cet endroit',
  tip: '{name} · Touchez pour rechercher',
  missing: 'Cette zone n’est pas encore couverte. Touchez une autre zone ou tapez un symptôme ci-dessus.',
  symptomsHeading: 'Symptômes fréquents',
  allSymptoms: 'Tous les symptômes →',
  painCount: (n) => `Les ${n} types de douleur →`,
  vitalsLede: 'Peut-on sentir que sa tension est trop élevée ? Une montre peut-elle le détecter ?',
  offReading: (label, feelings) => `${label} : ${and.format(feelings)}.`,
  device: (name, measurement) => `${name} : ${measurement === 'estimate' ? 'Valeur estimée' : measurement === 'direct' ? 'mesure directement' : 'alerte sans donner de valeur'}`,
  emergencyHeading: 'Appelez le 15 ou le 112 sans attendre si vous repérez un signe d’urgence',
};
