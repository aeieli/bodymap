import type { Dict } from '../types';

const and = new Intl.ListFormat('es', { type: 'conjunction' });
const or = new Intl.ListFormat('es', { type: 'disjunction' });
const inSentence = (text: string) => text.replace(/^\p{Lu}(?=\p{Ll}|\s)/u, (initial) => initial.toLowerCase());

export const home: Dict['home'] = {
  title: '¿Dónde te duele? Busca las causas en un cuerpo en 3D',
  description:
    'Toca donde te duele en el cuerpo en 3D o escribe un síntoma, como mareo. Conoce las causas comunes, a qué médico acudir y qué pruebas suelen pedir.',
  heading: { first: '¿Dónde te duele?', rest: 'Mira lo que te dice tu cuerpo' },
  lede: 'Toca una zona del cuerpo o escribe un síntoma. Descubre a qué puede deberse, a qué médico acudir y qué pruebas suelen pedir.',
  search: { placeholder: 'Prueba con dolor de panza o mareo', label: 'Escribe un síntoma', button: 'Buscar' },
  popular: 'Búsquedas frecuentes',
  viewerLabel: 'Modelo del cuerpo en 3D. Toca una zona para ver qué molestias son comunes ahí',
  regionLine: (names) => `Causas comunes aquí: ${or.format(names.map(inSentence))}`,
  regionGo: 'Ver posibles causas →',
  hint: 'Toca una zona del cuerpo para ver qué problemas son comunes ahí',
  tip: '{name} · toca para buscar',
  missing: 'Aún no cubrimos esta zona. Toca otra o escribe un síntoma arriba.',
  symptomsHeading: 'Síntomas comunes',
  allSymptoms: 'Todos los síntomas →',
  painCount: (n) => `Ver los ${n} tipos de dolor →`,
  vitalsLede: '¿Se siente algo cuando sube la presión arterial? ¿Puede detectarlo un reloj?',
  offReading: (label, feelings) => `${label}: ${and.format(feelings.map(inSentence))}.`,
  device: (name, direct) => `${name}: ${direct ? 'lo mide directamente' : 'solo alertas, sin número'}`,
  emergencyHeading: 'Ve a urgencias o llama a emergencias de inmediato',
};
