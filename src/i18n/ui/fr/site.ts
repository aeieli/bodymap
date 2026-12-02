import care from '../../../content/i18n/fr/care.json' with { type: 'json' };
import type { Dict } from '../types';

const date = new Intl.DateTimeFormat('fr', { dateStyle: 'long', timeZone: 'UTC' });

export const site: Dict['site'] = {
  description: "BodyMap est le site de Safafish qui explique les symptômes, la douleur et les examens médicaux courants sur un corps humain en 3D.",
  home: 'Accueil',
  mainNav: 'Navigation principale',
  menuNav: 'Menu de navigation principale',
  menu: 'Menu',
  openMenu: 'Ouvrir le menu',
  closeMenu: 'Fermer le menu',
  search: {
    label: 'Rechercher un symptôme ou une maladie',
    placeholder: 'Rechercher un symptôme',
    menuPlaceholder: 'Tapez un symptôme, par exemple « mal au ventre en bas à droite »',
    results: 'Résultats de recherche',
    kinds: { symptom: 'Symptôme', disease: 'Maladie', pain: 'Types de douleur' },
    empty: 'Aucun résultat pour « {text} ». Essayez d’autres mots ou touchez la zone qui vous gêne.',
    unavailable: 'La recherche est temporairement indisponible. Réessayez.',
    bloodPressure: 'Tension {reading} · {band} (adulte hors grossesse). Dès 180 en haut ou 110 en bas, avis médical aujourd’hui. En cas de signe d’urgence, appelez le 15 ou le 112.',
  },
  links: {
    symptoms: 'Symptômes fréquents',
    departments: 'Médecins et services',
    exams: 'Examens médicaux',
    diseases: 'Maladies fréquentes',
    about: 'À propos du site',
    credits: 'Sources',
  },
  footer: {
    note: care.copy.footer.replace('{emergencyNumber}', care.emergencyNumber),
    nav: 'Navigation de pied de page',
  },
  tabs: { label: 'Navigation en bas de page', home: 'Accueil', symptom: 'Symptômes', disease: 'Maladies', pain: 'Douleurs', vital: 'Mesures' },
  credits: {
    button: 'Droits d’auteur et crédits',
    close: 'Fermer',
    modelHeading: 'Modèle 3D du corps',
    modelText: 'Adapté de Z-Anatomy, CC BY-SA 4.0. Géométrie d’origine BodyParts3D © DBCLS, CC BY 4.0. Nous avons sélectionné des éléments, simplifié le maillage et converti les fichiers.',
    textHeading: 'Texte',
    textText: 'Nous avons rédigé les textes avec nos propres mots. La page des sources indique les références de chaque fiche.',
    license: 'Licence complète',
    sources: 'Sources',
  },
  crumbs: 'Fil d’Ariane',
  trust: {
    updated: 'Dernière mise à jour : ',
    reviewedBy: (name, credential) => `Relu par ${name} (${credential}), `,
    notReviewed: 'En attente de relecture médicale',
    method: 'Comment nous rédigeons les fiches',
    date: (iso) => date.format(new Date(iso)),
  },
  sources: {
    heading: 'Sources',
    line: (shown, total) => `Sources de cette page : ${shown.join(', ')}${total > shown.length ? ` et ${total - shown.length} de plus` : ''}.`,
    all: 'Toutes les sources de cette page',
  },
  language: { label: 'Langue', switchTo: 'Changer de langue' },
  notFound: {
    title: 'Page introuvable',
    description: 'Cette adresse ne mène à aucune page. Sur BodyMap, cherchez par symptôme ou par zone du corps et voyez quel médecin consulter et quels examens sont courants.',
    before: 'Cette adresse ne mène à aucune page. Vous pouvez ',
    home: 'revenir à l’accueil',
    middle: ' ou ',
    finder: 'rechercher un symptôme',
    after: '.',
  },
};
