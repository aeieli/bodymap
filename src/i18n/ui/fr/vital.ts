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
    description: 'Tension, pouls, saturation, température et glycémie. Comparez vos mesures aux repères utilisés en France et apprenez quand demander un avis médical.',
    lede: 'Peut-on sentir que sa tension est trop élevée ? Une montre peut-elle le détecter ?',
    bandCount: (count) => `${count} plages de valeurs`,
    bandTitle: (label, range) => `${label} : ${range}`,
    bandHidden: (label, severity) => `${label} (${severity.toLocaleLowerCase('fr')})`,
  },
  unclassified: 'Cette mesure ({reading}) ne peut pas être classée selon ces recommandations. En cas de vertiges, de perte de connaissance ou de malaise, contactez un médecin. En présence de signes d’urgence, appelez le {emergencyNumber}.',
  page: {
    unit: (unit) => `Unité : ${unit}`,
    bands: 'Plages de valeurs et signes possibles',
    bandsLabel: 'Choisissez une plage pour voir où les signes peuvent se faire sentir',
    devices: 'Appareils de mesure',
    device: 'Appareil',
    feature: 'Fonction',
    reading: 'Mesure',
    caution: 'À savoir',
    estimate: 'Valeur estimée',
    direct: 'Mesure directe',
    hint: 'Simple indice',
    notes: 'Autres repères',
    related: 'Maladies associées',
    viewerLabel: (name) => `Corps en 3D : où se manifestent les signes pour cette mesure (${name})`,
    feltIn: (where) => `Zone ressentie : ${where}`,
    nothingFelt: 'Pas de zone particulière indiquée sur le corps',
    check: {
      heading: 'Repères du cabinet pour l’adulte hors grossesse. Pendant la grossesse ou après l’accouchement, dès 160 mmHg en haut ou 110 mmHg en bas, appelez immédiatement la maternité ou le 15. Pour un enfant, demandez un avis pédiatrique.',
      top: 'Chiffre du haut (systolique)',
      bottom: 'Chiffre du bas (diastolique)',
      result: '{reading} correspond à la plage « {band} ». Dès 180 en haut ou 110 en bas, demandez un avis médical aujourd’hui. En cas de douleur thoracique, de difficulté à respirer ou de signe neurologique soudain, appelez le 15 ou le 112.',
      split: 'La catégorie la plus élevée des deux chiffres s’applique.',
      invalid: 'Saisissez les deux valeurs entières affichées en mmHg, de 60 à 300 pour le chiffre du haut et de 30 à 200 pour celui du bas. Vérifiez leur ordre : le chiffre du haut doit être le plus grand.',
    },
  },
};
