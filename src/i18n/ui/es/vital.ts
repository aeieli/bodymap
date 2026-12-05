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
    title: 'Mediciones de salud: tensión arterial, pulso y SpO₂',
    description:
      'Consulte los valores normales de tensión arterial, pulso, oxígeno, temperatura y azúcar en sangre, cómo se sienten los cambios y cómo medirlos.',
    lede: '¿Se nota cuando sube la tensión arterial? ¿Puede detectarlo un reloj?',
    bandCount: (count) => `${count} rangos`,
    bandTitle: (label, range) => `${label}: ${range}`,
    bandHidden: (label, severity) => `${label} (${lower(severity)})`,
  },
  unclassified: 'Esta guía no clasifica esta lectura ({reading}). Si tiene mareos, se desmaya o se encuentra mal, contacte con un médico. Ante señales de alarma, llame al {emergencyNumber}.',
  page: {
    unit: (unit) => `Unidad: ${unit}`,
    bands: 'Rangos y síntomas que puede notar',
    bandsLabel: 'Elija un rango para ver en qué parte del cuerpo se sienten los síntomas',
    devices: 'Cómo se mide',
    device: 'Dispositivo',
    feature: 'Qué hace',
    reading: 'Lectura',
    caution: 'Tenga en cuenta',
    estimate: 'Valor estimado',
    direct: 'Mide directamente',
    hint: 'Solo orienta',
    notes: 'Otros datos',
    related: 'Afecciones relacionadas',
    viewerLabel: (name) => `Cuerpo 3D: dónde puede notar síntomas de ${lower(name)} en el rango elegido`,
    feltIn: (where) => `Dónde se siente: ${where}`,
    nothingFelt: 'No hay zonas resaltadas en el esquema',
    check: {
      heading: 'Compare su lectura con los rangos de tensión en consulta',
      top: 'Número de arriba (presión sistólica)',
      bottom: 'Número de abajo (presión diastólica)',
      result: 'Lectura {reading}. Rango en consulta: {band}. Llame al 112 si nota señales de infarto o ictus, sea cual sea la lectura.',
      split: 'Las dos cifras caen en categorías distintas. Se aplica la más alta.',
      invalid: 'Use números enteros. El de arriba debe estar entre 60 y 300 y ser mayor que el de abajo, que debe estar entre 30 y 200.',
    },
  },
};
