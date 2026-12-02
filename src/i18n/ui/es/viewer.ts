import type { Dict } from '../types';

export const viewer: Dict['viewer'] = {
  toolbar: 'Controles del cuerpo en 3D',
  views: { label: 'Ver', front: 'Frente', back: 'Atrás', side: 'Lado' },
  layers: {
    button: 'Capas: piel, huesos, órganos, nervios y músculos.',
    panel: 'Capas mostradas',
    names: { skin: 'Piel', skeleton: 'Huesos', organs: 'Órganos', nerves: 'Nervios', muscles: 'Músculos' },
  },
  sex: 'Sexo del modelo de cuerpo',
  press: 'Presionar',
  pressLabel: (region: string) => `Presione esta zona: ${region}`,
  release: 'Soltar',
  pause: 'Pausar animación',
  play: 'Reproducir animación',
  loading: 'Cargando el cuerpo…',
  noWebgl: 'Este dispositivo no puede mostrar el modelo 3D.',
  loadFailed: 'El modelo 3D no se cargó. Actualice la página para intentarlo de nuevo.',
};
