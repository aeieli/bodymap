import { shortName } from '../../../lib/names';
import type { Dict } from '../types';

const formatter = new Intl.ListFormat('es');
const list = (items: readonly string[]) => formatter.format(items);
const labels = (items: readonly string[]) => items.join(', ');
const lower = (text: string) => text.replace(/^\p{Lu}(?=\p{Ll}|\s)/u, (initial) => initial.toLowerCase());
const inText = (name: string) => lower(shortName(name));
const names = (items: readonly string[]) => list(items.map(inText));
const conditions = (n: number) => (n === 1 ? '1 afección' : `${n} afecciones`);

export const landing: Dict['landing'] = {
  list,
  labels,
  linkSep: (i: number, n: number) => (i === 0 ? '' : i === n - 1 ? ' y ' : ', '),
  count: conditions,
  signs: {
    more: (n: number) => `${n} más`,
    from: (items: readonly string[]) => ` (${list(items)})`,
  },
  derived: {
    before: (n: number) => (n === 1 ? 'Esta página se basa en una ficha: ' : `Esta página se basa en estas ${n} fichas: `),
    link: (name: string) => `fuentes sobre ${inText(name)}`,
    after: (publishers: readonly string[]) => `. Entre las fuentes, muchas en inglés, figuran ${list(publishers)}.`,
  },
  usedFor: (items: readonly string[]) => `Se usa para investigar ${names(items)}`,
  symptomsTitle: 'Síntomas comunes de estas afecciones.',
  symptom: {
    crumb: 'Síntomas',
    aliases: (aliases: readonly string[]) => `Otros nombres y formas de buscar: ${labels(aliases)}`,
    answerOne: (symptom: string, items: readonly string[]) => `Entre las afecciones que cubre el sitio, este síntoma («${inText(symptom)}») se asocia sobre todo con ${names(items)}.`,
    answerMany: (symptom: string, shown: readonly string[], total: number) =>
      `${shortName(symptom)}: entre las afecciones asociadas figuran ${list([...shown.map(inText), ...(total > shown.length ? [`${total - shown.length} otras afecciones`] : [])])}.`,
    answerUrgent: (items: readonly string[]) => ` En casos de ${names(items)} puede hacer falta atención urgente de inmediato.`,
    viewer: (symptom: string, where: string) => `Cuerpo en 3D. Ubicación de «${inText(symptom)}»: ${where}`,
    where: 'Dónde se siente',
    diseasesTitle: 'Posibles causas',
    introOne: (total: number, symptom: string, items: readonly string[]) =>
      `De las ${total} afecciones comunes en este sitio, solo en casos de ${names(items)} figura «${inText(symptom)}» como señal frecuente. Otras afecciones que aún no cubrimos también pueden causarla.`,
    introMany: (total: number, symptom: string, n: number) =>
      `${n} de las ${total} afecciones comunes en este sitio pueden causar ${inText(symptom)}. Primero aparecen las afecciones que podrían requerir atención urgente. Dentro del mismo nivel de urgencia se ordenan por nombre.`,
    departments: (items: readonly string[]) => `Especialidades: ${labels(items)}`,
    exams: (items: readonly string[]) => `Pruebas comunes: ${labels(items)}`,
    examsTitle: 'Pruebas habituales',
    examsOne: (items: readonly string[]) => `Pruebas habituales en casos de ${names(items)}, en el orden en que suelen hacerse.`,
    examsMany: 'Primero aparecen las pruebas que se usan para más de estas afecciones. Cada una indica qué problema ayuda a detectar. El médico decide qué pruebas necesita después de evaluarlo.',
    examMeta: (items: readonly string[], plain: string) => `Se usa para investigar ${names(items)}. ${plain}`,
    painChip: (card: readonly string[], name: string) => `${card.join(', ')} (${name})`,
    feelTitle: (symptom: string) => `${shortName(symptom)}: cómo se siente`,
    feelIntro: (symptom: string) =>
      `La molestia que busca («${inText(symptom)}») puede sentirse de distintas maneras. Cada una puede orientar hacia distintas causas. Los grupos se basan en cómo describen el dolor las fichas. Una afección puede aparecer en varios grupos. La forma en que duele solo da pistas que el médico puede valorar al examinarlo.`,
    painTitle: 'Cómo se puede sentir el dolor',
    painIntro: 'Abra una animación en 3D para ver qué tipo se parece más a su dolor.',
    nearbyTitle: 'Otros síntomas frecuentes',
    nearbyIntro: (symptom: string) => `Además de «${inText(symptom)}», con estas afecciones pueden aparecer los siguientes síntomas. Los más frecuentes aparecen primero.`,
    emergencyTitle: 'Cuándo llamar al 112 o acudir de inmediato a urgencias hospitalarias',
    emergencyEmpty: (_symptom: string) =>
      'Las fichas de estas afecciones no indican señales para llamar al 112 de inmediato. Si empeora de golpe o siente que algo va mal, puede ir directamente a urgencias.',
    departmentsTitle: 'Cómo recibir atención',
    departmentsMany: 'Primero aparecen las especialidades que atienden más de estas afecciones',
    departmentsOne: (items: readonly string[]) => `El orden habitual para ${names(items)}`,
    ctaTitle: 'Acote la búsqueda en el buscador de síntomas',
    ctaNote: 'Añada cómo se siente el dolor y qué otras molestias tiene para ver qué afección coincide mejor',
    soonTitle: 'Si nota alguna de estas señales, pida valoración hoy en su centro de salud. Fuera de horario, acuda al punto de atención continuada (PAC, SUAP o CUAP).',
    safetySources: 'Las señales de alarma que aparecen sin un nombre de afección se refieren a causas que aún no cubrimos. Fuentes (en inglés): ',
  },
  department: {
    noConditions: 'Ninguna afección de este directorio está vinculada actualmente a {department}.',
    role: {
      first: 'Primer contacto',
      'after-emergency': 'Especialista después de urgencias',
      alternative: 'Otra opción',
      'when-severe': 'Atención urgente si el dolor es intenso',
    },
    ledeOne: (total: number, items: readonly string[], _department: string) =>
      `De las ${total} afecciones comunes en este sitio, solo la ficha de ${names(items)} indica acudir a esta especialidad. También atiende otras afecciones que aún no cubrimos.`,
    ledeMany: (total: number, n: number, firsts: number, _department: string) =>
      `${n} de las ${total} afecciones comunes en este sitio se pueden atender en esta especialidad, y para ${firsts} de ellas es la primera opción.`,
    order: (departments: readonly string[]) => `Orden habitual de consulta: ${departments.join(' → ')}`,
    diseasesTitle: (department: string) => `${department}: afecciones comunes`,
    examsTitle: 'Pruebas comunes',
    emergencyTitle: 'Llame al 112 de inmediato si nota alguna de estas señales',
    skipClinicTitle: 'Vaya directamente a urgencias si nota alguna de estas señales',
    emergencyEmpty:
      'Las fichas de estas afecciones no indican señales para llamar al 112 de inmediato. Si los síntomas empeoran de golpe o siente que algo va mal, puede ir directamente a urgencias.',
    alongsideTitle: 'Otras especialidades que atienden estas afecciones',
    emergencyLink: 'Qué se atiende en urgencias',
  },
  exam: {
    crumb: 'Pruebas',
    invasive: {
      label: 'Se introduce un instrumento',
      text: 'Se introduce un instrumento, como un endoscopio, un catéter o una aguja. Su médico le explicará la preparación y los riesgos antes de la prueba.',
    },
    noninvasive: {
      label: 'Sin instrumentos dentro del cuerpo',
      text: 'No se introduce ningún instrumento en el cuerpo. La extracción de sangre, los electrodos pegados y el gel en la piel no se cuentan aquí.',
    },
    radiation: {
      label: 'Pequeña dosis de radiación.',
      text: 'Recibe una dosis baja de radiación. Si está embarazada o podría estarlo, avise a su médico antes de la prueba.',
    },
    noRadiation: {
      label: 'Sin radiación',
      text: 'Esta prueba no utiliza radiación (rayos X, tomografía computarizada o trazadores radiactivos).',
    },
    coverageOne: (total: number, items: readonly string[]) =>
      `De las ${total} afecciones comunes en este sitio, solo la ficha de ${names(items)} incluye esta prueba entre las habituales. También se utiliza para otras afecciones que aún no hemos cubierto.`,
    coverageMany: (total: number, n: number, firsts: number) =>
      `${n} de las ${total} afecciones comunes en este sitio suelen requerir esta prueba${firsts ? `, y para ${firsts} de ellas suele ser la primera` : ''}.`,
    first: 'Generalmente la primera prueba',
    others: (items: readonly string[]) => `Otras pruebas habituales: ${labels(items) || 'ninguna'}`,
    alongsideMeta: (items: readonly string[]) => `Se hace junto con esta para investigar casos de ${names(items)}`,
    diseasesTitle: 'Qué comprueba',
    symptomsIntro: 'Si tiene estos síntomas y el médico sospecha alguna de las afecciones anteriores, puede pedirle esta prueba.',
    departmentsTitle: 'Especialidades que piden esta prueba',
    departmentsNote: 'Primero aparecen las especialidades que la piden para más de estas afecciones',
    alongsideTitle: 'Pruebas que suelen hacerse junto con esta',
  },
};
