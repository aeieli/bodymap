import type { Dict } from '../types';

export const credits: Dict['credits'] = {
  title: 'Copyright and sources',
  description:
    "BodyMap's 3D body model comes from Z-Anatomy and BodyParts3D. Full license and credits, plus the NHS, MSD Manuals and other sources behind every page.",
  intro:
    "This site offers health information, not a diagnosis. We wrote the text in our own words from the sources below. Until a doctor has reviewed it line by line, follow your doctor's advice.",
  diseases: 'Conditions',
  model: {
    before: 'The 3D body and animation clips are adapted from ',
    authors: ' (The libre 3D atlas of anatomy, by Gauthier Kervyn, Marcin Zielinski and Kousaku Okubo), released under ',
    geometry: '. The original geometry comes from BodyParts3D, © The Database Center for Life Science (',
    citation: '); Mitsuhashi N, et al. Nucleic Acids Res. 2009;37:D782-5.',
  },
  adapted:
    'We kept only the skin regions, bones, muscles, some organs and the peripheral nerves, and reduced, converted and compressed the mesh. The pain animation clips are rendered offline from the same model. The adapted model files are also released under CC BY-SA 4.0.',
  license: 'Full license and credits',
  software: 'Software: three.js (MIT) and the Draco decoder (Apache-2.0)',
};
