import type { Dict } from '../types';

const and = new Intl.ListFormat('fr');

export const directory: Dict['directory'] = {
  symptoms: {
    title: (n) => `${n} symptômes fréquents : causes et médecins à consulter`,
    description: (n) => `Mal de tête, douleur à la poitrine, mal de ventre, vertiges, toux et ${n - 5} autres symptômes. Voyez les causes, les signes d’urgence et les examens courants.`,
    heading: 'Symptômes fréquents',
    lede: (n) => `${n} symptômes fréquents expliqués avec des mots simples. Ouvrez une fiche pour voir les causes possibles, qui consulter, quels examens sont courants et quand aller aux urgences sans attendre.`,
    hint: (shown, total) => `${shown.join(', ')}${total > shown.length ? ` et ${total - shown.length} de plus` : ''}`,
  },
  departments: {
    title: (n) => `${n} services hospitaliers : qui consulter et pour quoi ?`,
    description: (n) => `Quel service consulter ? Découvrez ${n} services, les maladies qu’ils prennent en charge, les symptômes, les examens courants et quand aller aux urgences.`,
    lede: 'La liste suit l’organisation des consultations à l’hôpital en Chine continentale. Plusieurs services peuvent recevoir les patients pour une même maladie. Chaque fiche indique si le service est le premier choix ou une autre possibilité.',
    hint: (shown, total) => `${total === 1 ? '1 maladie' : `${total} maladies`} : ${shown.join(', ')}${total > shown.length ? ' et d’autres' : ''}`,
  },
  exams: {
    title: (n) => `${n} examens médicaux courants et ce qu’ils vérifient`,
    description: (n) => `Prise de sang, ECG, radio, échographie, endoscopie, scanner, IRM : ${n} examens, leur déroulement, ce qu’ils vérifient et s’ils utilisent des rayonnements.`,
    heading: 'Examens médicaux courants',
    lede: 'Chaque fiche dit en une phrase comment se passe l’examen et ce qu’il vérifie. La mention « Instrument introduit dans le corps » indique qu’un instrument pénètre dans le corps. La mention « Rayonnements » indique une faible dose de rayonnement.',
    invasive: 'Instrument introduit dans le corps',
    radiation: 'Rayonnements',
  },
  diseases: {
    title: (n) => `${n} maladies fréquentes par service, douleur et urgence`,
    description: (n) => `${n} maladies fréquentes classées par système du corps, service, type de douleur, urgence et mesure à domicile, avec les symptômes et les examens usuels.`,
    heading: 'Liste des maladies fréquentes',
    lede: (n) => `${n} maladies fréquentes à explorer selon plusieurs critères`,
    filter: 'Filtrer la liste',
    placeholder: 'Filtrer cette liste',
    tabs: 'Classer par',
    system: { label: 'Système du corps' },
    department: {
      label: 'Service',
      hint: 'Choisissez d’abord un service. Plusieurs services peuvent traiter une même maladie. Si la douleur est intense ou si vous avez des signes d’urgence, allez aux urgences.',
      emergencyNote: 'Allez d’abord aux urgences. L’équipe vous orientera vers un spécialiste.',
    },
    pain: {
      label: 'Type de douleur',
      hint: 'Cherchez une maladie selon la sensation. Touchez le nom en petit pour voir une animation.',
      card: (card) => card.join(', '),
      term: (name) => `Le terme médical est « ${name} »`,
    },
    urgency: {
      label: 'Urgence',
      hint: 'Une même maladie peut être bénigne ou grave. Le service à consulter dépend de la gravité. Suivez les indications de la fiche sur les signes d’urgence.',
      emergencyNote: 'Si vous avez des signes d’urgence, appelez les secours ou allez directement aux urgences.',
    },
    device: {
      label: 'Mesures à domicile',
      hint: 'Ces maladies peuvent être signalées par un appareil à domicile ou une montre. Une mesure ne permet pas de poser un diagnostic.',
      note: (direct, flags) =>
        [direct.length ? `Mesure directe : ${and.format(direct)}.` : '', flags.length ? `Simple alerte : ${and.format(flags)}.` : ''].filter(Boolean).join(' '),
      term: 'Voir les plages de valeurs',
    },
    showAll: 'Tout afficher',
    noneBefore: 'Aucune maladie trouvée. Essayez d’autres mots ou ',
    noneLink: 'recherchez un symptôme',
    noneAfter: '.',
    client: {
      count: '{n} maladies',
      countOne: '{n} maladie',
      hidden: '{n} maladies masquées avec le modèle « {sex} »',
      hiddenOne: '{n} maladie masquée avec le modèle « {sex} »',
    },
  },
};
