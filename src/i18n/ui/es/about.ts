import type { Dict } from '../types';
import type { AboutCounts } from '../zh/about';

export const about: Dict['about'] = {
  title: 'Sobre BodyMap: autoría, fuentes y revisión médica',
  description:
    'Conoce quién hace BodyMap, qué fuentes médicas usa Safafish, cómo se preparan y revisan las páginas y cómo avisarnos si encuentras un error.',
  heading: 'Sobre BodyMap',
  intro:
    'BodyMap muestra el dolor y otras molestias en un cuerpo en 3D. Puedes conocer las causas comunes, a qué especialidad acudir, qué pruebas suelen pedir y cuándo buscar atención urgente. Es información de salud y no sustituye el diagnóstico de un médico.',
  who: {
    heading: 'Quién lo hace',
    before: 'BodyMap es un proyecto de ',
    after: (c: AboutCounts) =>
      ` en bodymap.safafish.com. Actualmente cubre ${c.diseases} afecciones comunes, ${c.symptoms} síntomas, ${c.departments} departamentos hospitalarios, ${c.exams} pruebas, ${c.painTypes} términos de dolor y ${c.vitals} mediciones de salud.`,
  },
  method: {
    heading: 'Cómo escribimos el contenido',
    sources: {
      lead: 'Partimos de las fuentes. ',
      before:
        'Las fichas de afecciones, tipos de dolor y mediciones se basan en fuentes médicas publicadas. Usamos sobre todo las páginas de salud del Servicio Nacional de Salud (NHS) del Reino Unido y el Manual MSD para el público general, en inglés, y también fuentes como la Asociación Estadounidense del Corazón y MedlinePlus. Cada ficha cita sus referencias al final. Puedes consultar ',
      link: 'la lista completa de fuentes',
      after: ' en una sola página.',
    },
    steps: [
      {
        lead: 'Escribimos con nuestras propias palabras. ',
        text: 'Reescribimos el texto de las fuentes con palabras cotidianas y sólo después añadimos términos médicos como detalle adicional. Un programa compara el texto en chino, frase por frase, con las fuentes en chino que cita. Si una frase coincide en 16 caracteres seguidos o más, la detectamos y la reescribimos.',
      },
      {
        lead: 'Seguimos la organización de los hospitales de China continental. ',
        text: 'Las especialidades siguen la organización de las consultas externas de los hospitales de China continental y aparecen en el orden en que se suele acudir a ellas. Las pruebas también aparecen en el orden habitual. Cada ficha indica si puede hacer falta atención urgente de inmediato, una consulta en 1 o 2 días o una cita de rutina.',
      },
      {
        lead: 'Las páginas de síntomas, departamentos y pruebas se basan en las fichas de afecciones. ',
        text: 'Las páginas de síntomas, como la de dolor de pecho, reúnen las afecciones, especialidades, pruebas y señales de alarma de las fichas. Cada dato identifica la ficha de origen.',
      },
      {
        lead: 'La fecha cambia sólo cuando lo hace el contenido. ',
        text: 'La fecha de "Última actualización" en cada página es la última vez que cambió el contenido que utiliza. Los cambios de diseño no cuentan.',
      },
    ],
  },
  review: {
    heading: 'Revisión médica',
    checklist:
      'Todo el contenido se reúne en una lista de verificación de revisión para médicos. Para cada afección, cubre los síntomas, los departamentos, el orden de las pruebas, la urgencia, las señales que indican que se debe llamar a los servicios de emergencia de inmediato y las señales que indican que se debe consultar a un médico pronto, cada una de las cuales debe marcarse o corregirse. Los puntos sobre los que no estábamos seguros mientras escribíamos también están en la lista de verificación para que los médicos los revisen de cerca.',
    none: (notice: string) =>
      `La revisión médica aún está pendiente. Por eso cada página dice «${notice}». Cuando se revise una página, figurará el nombre del médico, su título y la fecha.`,
    some: (n: number, notice: string) =>
      `${n === 1 ? '1 página ya cuenta' : `${n} páginas ya cuentan`} con revisión médica e indican el nombre del médico, su título y la fecha. Las demás dicen «${notice}».`,
  },
  disclaimer: {
    heading: 'Aviso sobre el uso de esta información',
    items: [
      'Este sitio te ayuda a entender problemas de salud comunes. Evita usarlo para diagnosticarte. Para un diagnóstico, consulta a un médico.',
      'El mismo síntoma puede tener muchas causas. Este sitio solo cubre algunas de las más comunes. Otras causas también son posibles.',
      'Si tienes señales de alarma o crees que es grave, llama a emergencias o ve de inmediato al servicio de urgencias más cercano. Busca ayuda antes de consultar en internet.',
      'Sigue las indicaciones de tu médico sobre medicamentos, pruebas y tratamiento. Las mediciones de tensiómetros, oxímetros y relojes en casa solo sirven de orientación.',
    ],
  },
  contact: {
    heading: 'Contacto',
    before: 'Si encuentras un error o algo cuesta entenderse, escribe a ',
    after: ' e incluye la dirección de la página y lo que notaste. Si te sientes mal, acude a un hospital. Las consultas de salud personal requieren atención médica.',
  },
  model: {
    before: 'El cuerpo 3D de estas páginas está adaptado de los modelos de anatomía abierta Z-Anatomy y BodyParts3D. Consulta las licencias y los créditos en ',
    after: '.',
  },
};
