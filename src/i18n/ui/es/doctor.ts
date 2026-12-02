import type { Dict } from '../types';

export const doctor: Dict['doctor'] = {
  emergencyTitle: 'Cuándo buscar atención urgente',
  soonTitle: 'Consulta a un médico hoy o mañana si notas estas señales',
  emergencyEmpty:
    'En las fichas de estas afecciones no se indican señales para llamar a emergencias de inmediato. Si empeoras de golpe o sientes que algo va mal, puedes ir directamente a urgencias.',
  general: {
    note: 'Este sitio aún no cubre una afección en la que este sea el tipo principal de dolor. Estos signos se aplican a cualquier dolor.',
    emergency: [
      'Dolor repentino y severo que alcanza su peor momento en cuestión de minutos.',
      'Dolor con pesadez o opresión en el pecho, dificultad para respirar, sudor frío o desmayo',
      'Dolor con caída de un lado de la cara, debilidad en un brazo o una pierna, habla arrastrada o confusión repentina',
      'Dolor con entumecimiento o debilidad repentinos en las piernas',
      'Dolor con entumecimiento alrededor de los genitales o las nalgas, nuevos problemas para empezar a orinar o no poder orinar, o pérdida del control de la vejiga o los intestinos.',
      'Dolor con fiebre alta y escalofríos que te hacen temblar',
      'Fuerte dolor después de una caída o un golpe, con la zona deformada o sin poder moverse',
    ],
    soon: [
      'Dolor que no ha mejorado después de unos días o sigue empeorando.',
      'Dolor con fiebre',
      'Dolor que te despierta por las noches',
      'Si la piel está roja, caliente, hinchada y te duele, consulta a un médico hoy. Si el enrojecimiento se extiende o tienes fiebre, busca atención médica de inmediato.',
    ],
  },
};
