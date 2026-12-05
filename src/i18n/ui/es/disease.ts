import type { Dict } from '../types';

const lower = (text: string) => text.replace(/^\p{Lu}(?=\p{Ll}|\s)/u, (initial) => initial.toLowerCase());
const formatter = new Intl.ListFormat('es');
const list = (items: readonly string[]) => formatter.format(items);

export const disease: Dict['disease'] = {
  places: (names) => list(names.map((name, i) => (i === 0 ? name : lower(name)))),
  alsoCalled: (alias) => `Otros nombres: ${alias}`,
  viewerPain: (name, card, where) => `Cuerpo 3D: ${name}. El dolor: ${lower(card)}. Dónde: ${lower(where)}`,
  viewerRegions: (name, where) => `Cuerpo 3D: ${name}. Zonas que suelen verse afectadas: ${lower(where)}`,
  switchPains: 'Cambiar entre los tipos de dolor que causa esta afección',
  regionsTag: 'Zonas que suelen verse afectadas',
  regionsLine: (where) => `${where}. El dolor no suele ser el signo principal de esta afección.`,
  symptoms: 'Síntomas comunes',
  signs: 'Otros datos',
  devices: 'Qué pueden mostrar los relojes y otros dispositivos',
  measuresDirectly: (devices) => `Lo mide: ${devices}`,
  hintsOnly: (devices) => `Solo dan pistas, no permiten diagnosticar: ${devices}`,
  vitalBands: 'Ver los rangos de medición →',
  reading: 'Más información',
  msdConsumer: 'Manual MSD para el público general (en inglés)',
  msdConsumerNote: 'Explicado con palabras sencillas',
  msdProfessional: 'Manual MSD para profesionales (en inglés)',
  msdProfessionalNote: 'Diagnóstico, cómo distinguir afecciones parecidas y tratamiento',
  hospital: '¿A qué médico acudir?',
  departments: 'Especialidades',
  severePain: (department) => `Si el dolor es intenso · ${department}`,
  exams: 'Pruebas que los médicos suelen solicitar',
  ambulanceWarning: 'Si aparece alguna de estas señales, llame ahora al {emergencyNumber}',
  redFlags: 'Llame al 112 o vaya a urgencias de inmediato si nota alguna de estas señales',
  seeDoctorSoon: 'Si nota alguna de estas señales, pida valoración hoy en su centro de salud. Fuera de horario, acuda al punto de atención continuada (PAC, SUAP o CUAP).',
  related: 'Otras afecciones en la misma zona',
};
