import type { Dict } from '../types';

const and = new Intl.ListFormat('fr');
const list = (items: readonly string[]) => and.format(items);

export const vital: Dict['vital'] = {
  list,
  phrases: list,
  feelings: (items) => items.join(' · '),
  shortUnit: (unit) => unit.split(';')[0]!.trim().replace(/\s*\([^()]*\)$/, ''),
  measuresDirectly: (devices) => `Mesure directe : ${devices}`,
  hintOnly: (devices) => `Simple indice : ${devices}`,
  index: {
    title: 'Tension, pouls et SpO2 : quelles valeurs sont normales ?',
    description: 'Tension, pouls, oxygène dans le sang, température et glycémie : les valeurs normales, les signes d’une mesure inhabituelle et les appareils qui les mesurent.',
    lede: 'Peut-on sentir que sa tension est trop élevée ? Une montre peut-elle le détecter ?',
    bandCount: (count) => `${count} plages de valeurs`,
    bandTitle: (label, range) => `${label} : ${range}`,
    bandHidden: (label, severity) => `${label} (${severity.toLocaleLowerCase('fr')})`,
  },
  page: {
    unit: (unit) => `Unité : ${unit}`,
    bands: 'Plages de valeurs et signes possibles',
    bandsLabel: 'Choisissez une plage pour voir où les signes peuvent se faire sentir',
    devices: 'Appareils de mesure',
    device: 'Appareil',
    feature: 'Fonction',
    reading: 'Mesure',
    caution: 'À savoir',
    direct: 'Mesure directe',
    hint: 'Simple indice',
    notes: 'Autres repères',
    related: 'Maladies associées',
    viewerLabel: (name) => `Corps en 3D : où se manifestent les signes pour cette mesure (${name})`,
    feltIn: (where) => `Zone ressentie : ${where}`,
    nothingFelt: 'Dans cette plage, on ne ressent généralement rien',
    check: {
      heading: 'Vérifiez votre mesure',
      top: 'Chiffre du haut (systolique)',
      bottom: 'Chiffre du bas (diastolique)',
      result: '{reading} correspond à la plage « {band} »',
      split: 'Les chiffres sont dans 2 plages différentes. C’est la plus élevée qui compte.',
      invalid: 'Entrez des nombres entiers : de 60 à 300 en haut et de 30 à 200 en bas. Le chiffre du haut doit être le plus grand.',
    },
  },
};
