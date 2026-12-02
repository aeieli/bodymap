import type { Dict } from '../types';

export const viewer: Dict['viewer'] = {
  toolbar: 'Commandes du corps en 3D',
  views: { label: 'Vue', front: 'De face', back: 'De dos', side: 'De profil' },
  layers: {
    button: 'Couches : peau, os, organes, nerfs et muscles',
    panel: 'Couches affichées',
    names: { skin: 'Peau', skeleton: 'Os', organs: 'Organes', nerves: 'Nerfs', muscles: 'Muscles' },
  },
  sex: 'Sexe du modèle',
  press: 'Appuyer',
  pressLabel: (region) => `Appuyer à l’endroit indiqué : ${region}`,
  release: 'Relâcher',
  pause: 'Mettre l’animation en pause',
  play: 'Lire l’animation',
  loading: 'Chargement du corps…',
  noWebgl: 'Cet appareil ne peut pas afficher le modèle en 3D.',
  loadFailed: 'Le modèle 3D n’a pas pu se charger. Actualisez la page pour réessayer.',
};
