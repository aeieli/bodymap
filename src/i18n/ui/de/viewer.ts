import type { Dict } from '../types';

export const viewer: Dict['viewer'] = {
  toolbar: '3D-Körper steuern',
  views: { label: 'Ansicht', front: 'Vorne', back: 'Hinten', side: 'Seite' },
  layers: {
    button: 'Ebenen: Haut, Knochen, Organe, Nerven und Muskeln',
    panel: 'Sichtbare Ebenen',
    names: { skin: 'Haut', skeleton: 'Knochen', organs: 'Organe', nerves: 'Nerven', muscles: 'Muskeln' },
  },
  sex: 'Geschlecht des Körpermodells',
  press: 'Drücken',
  pressLabel: (region: string) => `Drücken (${region})`,
  release: 'Loslassen',
  pause: 'Animation anhalten',
  play: 'Animation starten',
  loading: 'Körpermodell wird geladen …',
  noWebgl: 'Dieses Gerät kann das 3D-Modell nicht anzeigen.',
  loadFailed: 'Das 3D-Modell konnte nicht geladen werden. Laden Sie die Seite erneut.',
};
