import type { Dict } from '../types';

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export const site: Dict['site'] = {
  description: "BodyMap es el sitio de Safafish que explica síntomas, tipos de dolor y pruebas médicas comunes sobre un cuerpo humano en 3D.",
  home: 'Inicio',
  mainNav: 'Navegación principal',
  menuNav: 'Navegación principal (menú)',
  menu: 'Menú',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  search: {
    label: 'Buscar síntomas o afecciones',
    placeholder: 'Buscar síntomas',
    menuPlaceholder: 'Escribe un síntoma, por ejemplo, dolor de panza abajo a la derecha',
    results: 'Resultados de la búsqueda',
    kinds: { symptom: 'Síntoma', disease: 'Afección', pain: 'Diccionario del dolor' },
    empty: 'No encontramos resultados para «{text}». Prueba otras palabras o toca la zona del cuerpo.',
    unavailable: 'La búsqueda no está disponible en este momento. Vuelve a intentarlo.',
    bloodPressure: 'Presión arterial {reading} · {band}',
  },
  links: {
    symptoms: 'Síntomas comunes',
    departments: 'Especialidades médicas',
    exams: 'Pruebas médicas',
    diseases: 'Afecciones comunes',
    about: 'Acerca de este sitio',
    credits: 'Fuentes',
  },
  footer: {
    note: 'Información de salud, sin fines de diagnóstico. Si notas señales de alarma, llama de inmediato a emergencias (112 en España, 911 en México y gran parte de América Latina).',
    nav: 'Navegación del pie de página',
  },
  tabs: { label: 'Navegación inferior', home: 'Inicio', symptom: 'Síntomas', disease: 'Afecciones', pain: 'Dolor', vital: 'Mediciones' },
  credits: {
    button: 'Derechos de autor y créditos',
    close: 'Cerrar',
    modelHeading: 'Modelo del cuerpo en 3D',
    modelText:
      'Adaptado de Z-Anatomy, CC BY-SA 4.0; geometría original BodyParts3D © DBCLS, CC BY 4.0. Seleccionamos piezas, reducimos la malla y convertimos el formato.',
    textHeading: 'Texto',
    textText: 'Escribimos con nuestras propias palabras. Puedes consultar las referencias de cada página en Fuentes.',
    license: 'Licencia completa',
    sources: 'Fuentes',
  },
  crumbs: 'Ruta de navegación',
  trust: {
    updated: 'Última actualización: ',
    reviewedBy: (name: string, credential: string) => `Revisado por ${name} (${credential}), `,
    notReviewed: 'Pendiente de revisión médica',
    method: 'Cómo escribimos estas páginas',
    date: (iso: string) => {
      const [y, m, d] = iso.split('-').map(Number);
      return `${d} de ${MONTHS[m! - 1]} de ${y}`;
    },
  },
  sources: {
    heading: 'Fuentes',
    line: (shown: readonly string[], total: number) => `Fuentes de esta página (muchas en inglés): ${shown.join(', ')}${total > shown.length ? ` y ${total - shown.length} más` : ''}.`,
    all: 'Todas las fuentes de esta página',
  },
  language: {
    label: 'Idioma',
    switchTo: 'Cambiar idioma',
  },
  notFound: {
    title: 'Página no encontrada',
    description:
      'No encontramos esta página. En el cuerpo en 3D de BodyMap puedes buscar síntomas, sus posibles causas, a qué médico acudir y qué pruebas suelen pedir.',
    before: 'No hay ninguna página en esta dirección. Puedes',
    home: 'ir al inicio',
    middle: ' o ',
    finder: 'buscar un síntoma',
    after: '.',
  },
};
