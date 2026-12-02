import type { Dict } from '../types';

const formatter = new Intl.ListFormat('es');
const list = (items: readonly string[]) => formatter.format(items);

export const directory: Dict['directory'] = {
  symptoms: {
    title: (n: number) => `${n} síntomas comunes: causas y a qué médico acudir`,
    description: (n: number) =>
      `Dolor de cabeza, de pecho o de estómago, mareo, tos y ${n - 5} síntomas más. Descubre qué los puede causar, cuándo ir a urgencias y qué pruebas suelen pedir.`,
    heading: 'Síntomas comunes',
    lede: (n: number) =>
      `${n} síntomas comunes, explicados con palabras sencillas. Elige uno para ver sus posibles causas, a qué especialidad acudir, qué pruebas suelen pedir y cuándo ir a urgencias de inmediato.`,
    hint: (shown: readonly string[], total: number) => `${shown.join(', ')}${total > shown.length ? ` y ${total - shown.length} más` : ''}`,
  },
  departments: {
    title: (n: number) => `${n} especialidades médicas y qué atiende cada una`,
    description: (n: number) =>
      `Descubre qué atienden estas ${n} especialidades médicas, qué síntomas y pruebas son habituales y cuándo debes ir directamente a urgencias.`,
    lede: 'La lista refleja cómo se organizan las consultas externas en los hospitales de China continental. Varias especialidades pueden atender el mismo problema. Cada ficha indica si es la primera opción o una alternativa.',
    hint: (shown: readonly string[], total: number) =>
      `${total === 1 ? '1 afección' : `${total} afecciones`}: ${shown.join(', ')}${total > shown.length ? ' y más' : ''}`,
  },
  exams: {
    title: (n: number) => `${n} pruebas médicas comunes y para qué sirven`,
    description: (n: number) =>
      `Hemograma, ECG, radiografía, ecografía, endoscopia, TC, resonancia y más. Descubre cómo se hacen estas ${n} pruebas, qué detectan y si usan radiación.`,
    heading: 'Pruebas hospitalarias comunes',
    lede: 'Cada ficha resume cómo se hace la prueba y qué busca. Si indica «Se introduce un instrumento», se coloca un instrumento dentro del cuerpo. Si indica «Radiación», recibes una dosis baja.',
    invasive: 'Se introduce un instrumento',
    radiation: 'Radiación',
  },
  diseases: {
    title: (n: number) => `${n} afecciones comunes por departamento, dolor y urgencia`,
    description: (n: number) =>
      `${n} afecciones comunes por zona, especialidad, tipo de dolor, urgencia y mediciones en casa. Consulta los síntomas y pruebas de cada afección.`,
    heading: 'Directorio de afecciones comunes',
    lede: (n: number) => `${n} afecciones comunes, clasificadas de varias maneras`,
    filter: 'Filtrar la lista',
    placeholder: 'Filtrar esta lista',
    tabs: 'Ordenar por',
    system: {
      label: 'Sistema del cuerpo',
    },
    department: {
      label: 'Departamento',
      hint: 'Elige primero una especialidad. Varias pueden atender el mismo problema. Si el dolor es intenso o tienes señales de alarma, ve a urgencias.',
      emergencyNote: 'Ve primero a urgencias. Allí te derivarán a un especialista.',
    },
    pain: {
      label: 'Cómo duele',
      hint: 'Busca afecciones según cómo se siente el dolor. Toca el nombre en letra pequeña para ver una animación.',
      card: (card: readonly string[]) => card.join(', '),
      term: (name: string) => `Los médicos lo llaman "${name}"`,
    },
    urgency: {
      label: 'Urgencia',
      hint: 'El mismo problema puede ser leve o grave. Consulta las señales de alarma de cada ficha para saber adónde acudir.',
      emergencyNote: 'Si notas señales de alarma, llama a emergencias o ve directamente a urgencias.',
    },
    device: {
      label: 'Mediciones en casa',
      hint: 'Un dispositivo de uso doméstico o un reloj pueden dar pistas sobre estas afecciones. Sus mediciones sirven de orientación.',
      note: (direct: readonly string[], flags: readonly string[]) =>
        [direct.length ? `Lo mide: ${list(direct)}.` : '', flags.length ? `Solo orienta: ${list(flags)}.` : ''].filter(Boolean).join(' '),
      term: 'Ver los rangos',
    },
    showAll: 'Mostrar todo',
    noneBefore: 'No encontramos coincidencias. Prueba otras palabras o vuelve a ',
    noneLink: 'buscar un síntoma',
    noneAfter: '.',
    client: {
      count: '{n} afecciones',
      countOne: '{n} afección',
      hidden: '{n} afecciones ocultas porque elegiste "{sex}"',
      hiddenOne: '{n} afección oculta porque elegiste "{sex}"',
    },
  },
};
