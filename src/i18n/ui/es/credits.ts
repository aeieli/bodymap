import type { Dict } from '../types';

export const credits: Dict['credits'] = {
  title: 'Derechos de autor y fuentes',
  description:
    'Licencias y créditos del modelo del cuerpo en 3D de BodyMap, basado en Z-Anatomy y BodyParts3D, y las fuentes médicas de cada página.',
  intro:
    'Escribimos con nuestras propias palabras a partir de las fuentes que figuran aquí, muchas en inglés. El contenido es informativo. Mientras esté pendiente de revisión médica, sigue las indicaciones de tu médico.',
  diseases: 'Afecciones',
  model: {
    before: 'El cuerpo 3D y los clips de animación están adaptados de ',
    authors: ' (El atlas libre de anatomía en 3D, de Gauthier Kervyn, Marcin Zielinski y Kousaku Okubo), publicado bajo ',
    geometry: '. La geometría original proviene de BodyParts3D, © The Database Center for Life Science (',
    citation: '); Mitsuhashi N, et al. Nucleic Acids Res. 2009;37:D782-5.',
  },
  adapted:
    'Conservamos sólo las regiones de la piel, los huesos, los músculos, algunos órganos y los nervios periféricos, y reducimos, convertimos y comprimimos la malla. Las animaciones de dolor se generan previamente a partir del mismo modelo. Los archivos del modelo adaptado también se publican bajo CC BY-SA 4.0.',
  license: 'Licencia completa y créditos',
  software: 'Software: three.js (MIT) y el decodificador Draco (Apache-2.0)',
};
