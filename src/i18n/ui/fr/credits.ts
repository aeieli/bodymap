import type { Dict } from '../types';

export const credits: Dict['credits'] = {
  title: 'BodyMap : droits d’auteur et sources',
  description: 'Le corps en 3D de BodyMap vient de Z-Anatomy et de BodyParts3D. Consultez les licences, les crédits et les sources des fiches, dont le NHS et les Manuels MSD.',
  intro: 'Le site propose des informations de santé. Il ne permet pas de poser un diagnostic. Nous avons rédigé les textes avec nos propres mots à partir des sources ci-dessous, principalement en anglais. En attendant la relecture médicale de chaque fiche, suivez l’avis de votre médecin.',
  diseases: 'Maladies',
  model: {
    before: 'Le corps en 3D et les animations sont adaptés de ',
    authors: ' (atlas anatomique 3D libre de Gauthier Kervyn, Marcin Zielinski et Kousaku Okubo), publié sous licence ',
    geometry: '. La géométrie d’origine est issue de BodyParts3D, © The Database Center for Life Science (',
    citation: ') (Mitsuhashi N et al., Nucleic Acids Res. 2009;37:D782-5).',
  },
  adapted: 'Nous avons gardé les zones de la peau, les os, les muscles, certains organes et les nerfs périphériques, puis simplifié, converti et compressé le maillage. Les animations des douleurs sont calculées à l’avance à partir du même modèle. Les fichiers adaptés sont également sous licence CC BY-SA 4.0.',
  license: 'Licence complète et crédits',
  software: 'Logiciels utilisés : three.js (MIT) et décodeur Draco (Apache-2.0)',
};
