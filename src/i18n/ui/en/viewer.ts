import type { Dict } from '../types';

export const viewer: Dict['viewer'] = {
  toolbar: '3D body controls',
  views: { label: 'View', front: 'Front', back: 'Back', side: 'Side' },
  layers: {
    button: 'Layers: skin, bones, organs, nerves and muscles',
    panel: 'Layers shown',
    names: { skin: 'Skin', skeleton: 'Bones', organs: 'Organs', nerves: 'Nerves', muscles: 'Muscles' },
  },
  sex: 'Body model sex',
  press: 'Press',
  pressLabel: (region: string) => `Press on the ${region.toLowerCase()}`,
  release: 'Let go',
  pause: 'Pause animation',
  play: 'Play animation',
  loading: 'Loading the body…',
  noWebgl: 'This device can’t show the 3D model.',
  loadFailed: 'The 3D model didn’t load. Refresh the page to try again.',
};
