import type { Dict } from '../types';

const and = new Intl.ListFormat('fr');

export const pain: Dict['pain'] = {
  card: (parts) => parts.join(', '),
  firstSentence: (text) => text.split(/(?<=[.!?])\s/)[0]!,
  doctorsCall: (term) => `Le terme médical est « ${term} »`,
  navLabel: 'Types de douleur',
  index: {
    title: 'Types de douleur : douleur irradiée, colique et projetée',
    description: (count) => `Que veulent dire douleur irradiée, projetée, colique ou au relâchement ? ${count} types de douleur expliqués simplement et illustrés sur un corps en 3D.`,
    lede: (count) => `Que veulent dire « irradiée », « colique » ou « au relâchement » ? Découvrez ${count} types de douleur, avec une animation 3D et une explication simple.`,
    diseaseCount: (count) => (count === 1 ? '1 maladie du site peut faire mal de cette façon' : `${count} maladies du site peuvent faire mal de cette façon`),
  },
  page: {
    viewerLabel: (term, card) => `Démonstration en 3D : ${term} · ${card}`,
    legendPain: 'Douleur',
    legendSource: 'Organe à l’origine de la douleur',
    variants: 'Formes fréquentes',
    hints: {
      tender: 'Appuyez sans relâcher sur le cercle lumineux ou utilisez le bouton Appuyer en bas à gauche',
      rebound: 'Appuyez sur le cercle, puis relâchez. Il brille davantage au relâchement, quand la douleur augmente',
      referred: 'En violet, l’organe à l’origine du problème. En orange, la zone où vous ressentez la douleur',
    },
    mechanism: 'Pourquoi cette douleur apparaît',
    seenIn: 'Maladies où on la retrouve souvent',
    confusable: (term, other) => `Comment distinguer ces douleurs ? ${term} et ${other}`,
    confusableMore: (others) => `Le tableau montre aussi d’autres douleurs avec lesquelles on peut la confondre : ${and.format(others)}.`,
    compareColumn: 'Douleurs comparées',
    feelsLike: 'Sensation',
    whatItIs: 'Ce que c’est',
    example: 'Exemple',
  },
};
