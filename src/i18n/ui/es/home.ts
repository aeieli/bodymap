import type { Dict } from '../types';

const and = new Intl.ListFormat('es', { type: 'conjunction' });
const or = new Intl.ListFormat('es', { type: 'disjunction' });
const inSentence = (text: string) => text.replace(/^\p{Lu}(?=\p{Ll}|\s)/u, (initial) => initial.toLowerCase());

export const home: Dict['home'] = {
  title: '¿Dónde le duele? Busque las causas en un cuerpo en 3D',
  description:
    'Toque donde le duele en el cuerpo en 3D o escriba un síntoma, como mareo. Conozca las causas comunes, a qué médico acudir y qué pruebas suelen pedir.',
  heading: { first: '¿Dónde le duele?', rest: 'Mire lo que le dice su cuerpo' },
  lede: 'Toque una zona del cuerpo o escriba un síntoma. Descubra a qué puede deberse, a qué médico acudir y qué pruebas suelen pedir.',
  search: { placeholder: 'Pruebe con dolor de tripa o mareo', label: 'Escriba un síntoma', button: 'Buscar' },
  popular: 'Ideas de búsqueda',
  viewerLabel: 'Modelo del cuerpo en 3D. Toque una zona para ver qué molestias son comunes ahí',
  regionLine: (names) => `Causas comunes aquí: ${or.format(names.map(inSentence))}`,
  regionGo: 'Ver posibles causas →',
  hint: 'Toque una zona del cuerpo para ver qué problemas son comunes ahí',
  tip: '{name} · toque para buscar',
  missing: 'Aún no cubrimos esta zona. Toque otra o escriba un síntoma arriba.',
  symptomsHeading: 'Síntomas comunes',
  allSymptoms: 'Todos los síntomas →',
  painCount: (n) => `Ver los ${n} tipos de dolor →`,
  vitalsLede: '¿Se siente algo cuando sube la tensión arterial? ¿Puede detectarlo un reloj?',
  offReading: (label, feelings) => `${label}: ${and.format(feelings.map(inSentence))}.`,
  device: (name, measurement) => `${name}: ${measurement === 'estimate' ? 'Valor estimado' : measurement === 'direct' ? 'lo mide directamente' : 'solo alertas, sin número'}`,
  emergencyHeading: 'Llame al 112 o acuda de inmediato a urgencias',
};
