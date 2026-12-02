import type { Dict } from '../types';

export const about: Dict['about'] = {
  title: 'À propos de BodyMap : qui écrit les fiches et comment',
  description: 'BodyMap est le guide santé de Safafish. Découvrez nos sources, comment nous rédigeons et vérifions les fiches et comment signaler une erreur.',
  heading: 'À propos de BodyMap',
  intro: 'BodyMap situe la douleur et d’autres gênes sur un corps en 3D. Le site vous aide à comprendre quelles maladies fréquentes peuvent en être la cause, où consulter, quels examens les médecins prescrivent en général et quand aller aux urgences sans attendre. Ces informations de santé ne remplacent pas le diagnostic d’un médecin.',
  who: {
    heading: 'Qui fait le site ?',
    before: 'BodyMap est créé et tenu à jour par ',
    after: (c) => `, à l’adresse bodymap.safafish.com. Il couvre actuellement ${c.diseases} maladies fréquentes, ${c.symptoms} symptômes, ${c.departments} services hospitaliers, ${c.exams} examens, ${c.painTypes} types de douleur et ${c.vitals} mesures du corps.`,
  },
  method: {
    heading: 'Comment nous rédigeons les fiches',
    sources: {
      lead: 'Nous partons de sources médicales. ',
      before: 'Nous nous appuyons surtout sur le service public de santé britannique (NHS) et le Manuel MSD grand public, ainsi que sur l’American Heart Association et MedlinePlus. Chaque fiche de maladie, de douleur ou de mesure indique ses références en bas de page. Vous pouvez aussi consulter ',
      link: 'la liste complète des sources',
      after: ' sur une seule page.',
    },
    steps: [
      {
        lead: 'Nous écrivons avec nos propres mots. ',
        text: 'Nous reformulons les sources en langage courant et ajoutons ensuite les termes médicaux pour préciser le sens. Un programme compare chaque phrase en chinois à ses sources chinoises. Quand 16 caractères ou plus se suivent à l’identique, nous réécrivons la phrase.',
      },
      {
        lead: 'Nous suivons l’organisation des hôpitaux de Chine continentale. ',
        text: 'Les services correspondent aux consultations hospitalières de Chine continentale, dans l’ordre où les consulter. Les examens sont présentés dans leur ordre habituel. Chaque maladie indique le délai de prise en charge : urgence possible, consultation aujourd’hui ou demain, ou rendez-vous ordinaire.',
      },
      {
        lead: 'Les fiches de symptômes, de services et d’examens reprennent les fiches de maladies. ',
        text: 'Une page comme « Quelles sont les causes d’une douleur à la poitrine ? » tire ses maladies, ses services, ses examens et ses signes d’urgence des fiches de maladies et indique de quelle fiche vient chaque élément. Aucun de ces éléments n’est rédigé à part.',
      },
      {
        lead: 'La date change quand le contenu change. ',
        text: 'La date de dernière mise à jour indique quand le contenu utilisé sur la page a changé pour la dernière fois. Les changements de présentation ne comptent pas.',
      },
    ],
  },
  review: {
    heading: 'Relecture médicale',
    checklist: 'Tout le contenu est rassemblé dans une grille de relecture pour les médecins. Pour chaque maladie, elle recense les symptômes, les services, l’ordre des examens, le degré d’urgence, les signes qui imposent d’appeler les secours immédiatement et ceux qui demandent une consultation rapide. Le médecin valide ou corrige chaque point. La grille signale aussi les points à vérifier de près.',
    none: (notice) => `Aucun médecin n’a encore terminé la relecture. Chaque fiche porte donc la mention « ${notice} ». Les fiches relues indiqueront le nom, le titre du médecin et la date de relecture.`,
    some: (n, notice) => `${n === 1 ? '1 fiche a été relue' : `${n} fiches ont été relues`} par un médecin. Le nom, le titre du médecin et la date de relecture y figurent. Les autres affichent « ${notice} ».`,
  },
  disclaimer: {
    heading: 'Limites de ces informations',
    items: [
      'Ce site propose des informations générales pour comprendre les maladies fréquentes. Ne vous en servez pas pour vous diagnostiquer. Il ne remplace pas une consultation médicale.',
      'Un même symptôme peut avoir de nombreuses causes. Ce site en couvre seulement certaines parmi les plus fréquentes. Une maladie absente du site reste possible.',
      'Si vous avez des signes d’urgence ou si la situation vous paraît grave, appelez les secours ou allez immédiatement aux urgences les plus proches, sans attendre de chercher sur Internet.',
      'Suivez les conseils de votre médecin sur les médicaments, les examens et les traitements. Les mesures de tension, d’oxygène ou de montre à domicile donnent seulement des repères.',
    ],
  },
  contact: {
    heading: 'Nous contacter',
    before: 'Si vous repérez une erreur ou si quelque chose vous semble difficile à comprendre, écrivez à ',
    after: ' en indiquant l’adresse de la page et ce que vous avez remarqué. Nous ne pouvons pas répondre aux questions sur votre santé. Si vous vous sentez mal, adressez-vous à un hôpital.',
  },
  model: {
    before: 'Le corps en 3D est adapté des modèles anatomiques libres Z-Anatomy et BodyParts3D. Pour les licences et les crédits, consultez ',
    after: '.',
  },
};
