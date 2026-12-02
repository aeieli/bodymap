import type { Dict } from '../types';

const formatter = new Intl.ListFormat('es');
const list = (items: readonly string[]) => formatter.format(items);

export const directory: Dict['directory'] = {
  symptoms: {
    title: (n: number) => `${n} síntomas comunes: causas y a qué médico acudir`,
    description: (n: number) =>
      `Dolor de cabeza, de pecho o de estómago, mareo, tos y ${n - 5} síntomas más. Descubra qué los puede causar, cuándo ir a urgencias y qué pruebas suelen pedir.`,
    heading: 'Síntomas comunes',
    lede: (n: number) =>
      `${n} síntomas comunes, explicados con palabras sencillas. Elija uno para ver sus posibles causas, a qué especialidad acudir, qué pruebas suelen pedir y cuándo ir a urgencias de inmediato.`,
    hint: (shown: readonly string[], total: number) => `${shown.join(', ')}${total > shown.length ? ` y ${total - shown.length} más` : ''}`,
  },
  departments: {
    title: (n: number) => `${n} especialidades médicas y qué atiende cada una`,
    description: (n: number) =>
      `Descubra qué atienden estas ${n} especialidades médicas, qué síntomas y pruebas son habituales y cuándo debe ir directamente a urgencias.`,
    lede: 'La lista refleja cómo se organizan las consultas externas en los hospitales de China continental. Varias especialidades pueden atender el mismo problema. Cada ficha indica si es la primera opción o una alternativa.',
    hint: (shown: readonly string[], total: number) =>
      `${total === 1 ? '1 afección' : `${total} afecciones`}: ${shown.join(', ')}${total > shown.length ? ' y más' : ''}`,
  },
  exams: {
    title: (n: number) => `${n} pruebas médicas comunes y para qué sirven`,
    description: (n: number) =>
      `Hemograma, ECG, radiografía, ecografía, endoscopia, TC, resonancia y más. Descubra cómo se hacen estas ${n} pruebas, qué detectan y si usan radiación.`,
    heading: 'Pruebas hospitalarias comunes',
    lede: 'Cada ficha resume cómo se hace la prueba y qué busca. Si indica «Se introduce un instrumento», se coloca un instrumento dentro del cuerpo. Si indica «Radiación», recibe una dosis baja.',
    invasive: 'Se introduce un instrumento',
    radiation: 'Radiación',
  },
  diseases: {
    title: (n: number) => `${n} afecciones comunes por departamento, dolor y urgencia`,
    description: (n: number) =>
      `${n} afecciones comunes por zona, especialidad, tipo de dolor, urgencia y mediciones en casa. Consulte los síntomas y pruebas de cada afección.`,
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
      hint: 'Elija primero una especialidad. Varias pueden atender el mismo problema. Si el dolor es intenso o tiene señales de alarma, vaya a urgencias.',
      emergencyNote: 'Vaya primero a urgencias. Allí lo derivarán a un especialista.',
    },
    pain: {
      label: 'Cómo duele',
      hint: 'Busque afecciones según cómo se siente el dolor. Toque el nombre en letra pequeña para ver una animación.',
      card: (card: readonly string[]) => card.join(', '),
      term: (name: string) => `Los médicos lo llaman "${name}"`,
    },
    urgency: {
      label: 'Urgencia',
      hint: 'El mismo problema puede ser leve o grave. Consulte las señales de alarma de cada ficha para saber adónde acudir.',
      emergencyNote: 'Si nota señales de alarma, llame a emergencias o vaya directamente a urgencias.',
    },
    device: {
      label: 'Mediciones en casa',
      hint: 'Un dispositivo de uso doméstico o un reloj pueden dar pistas sobre estas afecciones. Una medición del dispositivo no equivale a un diagnóstico.',
      note: (direct: readonly string[], flags: readonly string[]) =>
        [direct.length ? `Lo mide: ${list(direct)}.` : '', flags.length ? `Solo orienta: ${list(flags)}.` : ''].filter(Boolean).join(' '),
      term: 'Ver los rangos',
    },
    showAll: 'Mostrar todo',
    noneBefore: 'No encontramos coincidencias. Pruebe otras palabras o vuelva a ',
    noneLink: 'buscar un síntoma',
    noneAfter: '.',
    client: {
      count: '{n} afecciones',
      countOne: '{n} afección',
      hidden: '{n} afecciones ocultas porque eligió "{sex}"',
      hiddenOne: '{n} afección oculta porque eligió "{sex}"',
    },
  },
};
