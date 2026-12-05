import type { Dict } from '../types';

const list = new Intl.ListFormat('fr');

export const disease: Dict['disease'] = {
  places: (names) => list.format(names),
  alsoCalled: (alias) => `Autre nom : ${alias}`,
  viewerPain: (name, card, where) => `Corps en 3D : ${name}. Douleur : ${card}. Zone : ${where}`,
  viewerRegions: (name, where) => `Corps en 3D : ${name}. Zones souvent touchées : ${where}`,
  switchPains: 'Choisir un autre type de douleur lié à cette maladie',
  regionsTag: 'Zones du corps souvent touchées',
  regionsLine: (where) => `${where}. La douleur n’est généralement pas le signe principal de cette maladie.`,
  symptoms: 'Symptômes fréquents',
  signs: 'Autres signes et repères',
  devices: 'Ce que peuvent indiquer les montres et appareils à domicile',
  measuresDirectly: (devices) => `Mesure directe : ${devices}`,
  hintsOnly: (devices) => `Indices qui ne permettent pas de poser un diagnostic : ${devices}`,
  vitalBands: 'Voir les plages de valeurs →',
  reading: 'Pour aller plus loin (en anglais)',
  msdConsumer: 'Manuel MSD · Grand public (en anglais)',
  msdConsumerNote: 'Destiné à tous les lecteurs',
  msdProfessional: 'Manuel MSD · Professionnels (en anglais)',
  msdProfessionalNote: 'Diagnostic, distinction entre maladies similaires et traitement',
  hospital: 'Qui contacter en France ?',
  departments: 'Services',
  severePain: (department) => `En cas de douleur forte · ${department}`,
  exams: 'Examens habituellement prescrits',
  ambulanceWarning: 'Si l’un de ces signes apparaît, appelez immédiatement le {emergencyNumber}',
  redFlags: 'Au moindre signe ci-dessous, appelez le 15 ou le 112. Ne prenez pas le volant.',
  seeDoctorSoon: 'Contactez votre médecin traitant sans tarder si vous remarquez l’un de ces signes',
  related: 'Autres maladies de la même zone',
};
