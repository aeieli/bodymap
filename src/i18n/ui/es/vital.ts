import type { Dict } from '../types';

const lower = (text: string) => text.replace(/^\p{Lu}(?=\p{Ll}|\s)/u, (initial) => initial.toLowerCase());
const formatter = new Intl.ListFormat('es');
const list = (items: readonly string[]) => formatter.format(items);

export const vital: Dict['vital'] = {
  list,
  phrases: (items) => list(items.map((item, i) => (i === 0 ? item : lower(item)))),
  feelings: (items) => items.map((item, i) => (i === 0 ? item : lower(item))).join('. '),
  shortUnit: (unit) => unit.split(';')[0]!.replace(/\s*\([^()]*\)$/, ''),
  measuresDirectly: (devices) => `Lo mide: ${devices}`,
  hintOnly: (devices) => `Solo orienta: ${devices}`,
  index: {
    title: 'Mediciones de salud: presión arterial, pulso y SpO2',
    description:
      'Consulta los valores normales de presión arterial, pulso, oxígeno, temperatura y azúcar en sangre, cómo se sienten los cambios y cómo medirlos.',
    lede: '¿Se nota cuando sube la presión arterial? ¿Puede detectarlo un reloj?',
    bandCount: (count) => `${count} rangos`,
    bandTitle: (label, range) => `${label}: ${range}`,
    bandHidden: (label, severity) => `${label} (${lower(severity)})`,
  },
  page: {
    unit: (unit) => `Unidad: ${unit}`,
    bands: 'Rangos y síntomas que puedes notar',
    bandsLabel: 'Elige un rango para ver en qué parte del cuerpo se sienten los síntomas',
    devices: 'Cómo se mide',
    device: 'Dispositivo',
    feature: 'Qué hace',
    reading: 'Lectura',
    caution: 'Ten en cuenta',
    direct: 'Mide directamente',
    hint: 'Solo orienta',
    notes: 'Otros datos',
    related: 'Afecciones relacionadas',
    viewerLabel: (name) => `Cuerpo 3D: dónde puedes notar síntomas de ${lower(name)} en el rango elegido`,
    feltIn: (where) => `Dónde se siente: ${where}`,
    nothingFelt: 'En este rango normalmente no se nota nada',
    check: {
      heading: 'Revisa tu lectura',
      top: 'Número de arriba (presión sistólica)',
      bottom: 'Número de abajo (presión diastólica)',
      result: '{reading} corresponde a {band}',
      split: 'Los números caen en rangos distintos. Cuenta el rango más alto.',
      invalid: 'Usa números enteros. El de arriba debe estar entre 60 y 300 y ser mayor que el de abajo, que debe estar entre 30 y 200.',
    },
  },
};
