import type { Dict } from '../types';

export const credits: Dict['credits'] = {
  title: 'Urheberrecht und Quellen',
  description: 'Das 3D-Körpermodell von BodyMap beruht auf Z-Anatomy und BodyParts3D. Hier finden Sie die Lizenz, die Urheber und die medizinischen Quellen aller Seiten.',
  intro: 'Diese Gesundheitsinformationen ersetzen keine Diagnose. Wir haben die Texte anhand der unten stehenden Quellen selbst formuliert. Bis sie Satz für Satz ärztlich geprüft sind, halten Sie sich an den Rat Ihrer Ärztin oder Ihres Arztes.',
  diseases: 'Erkrankungen',
  model: {
    before: 'Das 3D-Körpermodell und die Animationen basieren auf ',
    authors: ' (The libre 3D atlas of anatomy von Gauthier Kervyn, Marcin Zielinski und Kousaku Okubo), veröffentlicht unter ',
    geometry: '. Die ursprüngliche Geometrie stammt von BodyParts3D, © The Database Center for Life Science (',
    citation: '). Mitsuhashi N et al., Nucleic Acids Res. 2009;37:D782-5.',
  },
  adapted: 'Wir haben nur Hautbereiche, Knochen, Muskeln, einige Organe und die peripheren Nerven übernommen. Wir haben das Gitternetz vereinfacht, konvertiert und komprimiert. Die Schmerzanimationen wurden vorab mit demselben Modell gerendert. Auch die bearbeiteten Modelldateien stehen unter CC BY-SA 4.0.',
  license: 'Vollständige Lizenz und Urheberangaben',
  software: 'Software: three.js (MIT) und der Draco-Decoder (Apache-2.0)',
};
