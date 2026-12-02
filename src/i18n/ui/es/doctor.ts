import type { Dict } from '../types';

export const doctor: Dict['doctor'] = {
  emergencyTitle: 'Cuándo buscar atención urgente',
  soonTitle: 'Pida valoración hoy en su centro de salud si nota estas señales',
  emergencyEmpty:
    'En las fichas de estas afecciones no se indican señales para llamar al 112 de inmediato. Si empeora de golpe o siente que algo va mal, puede ir directamente a urgencias.',
  general: {
    note: 'Este sitio aún no cubre una afección en la que este sea el tipo principal de dolor. Estos signos se aplican a cualquier dolor.',
    emergency: [
      'Dolor repentino y severo que alcanza su peor momento en cuestión de minutos.',
      'Dolor con pesadez o opresión en el pecho, dificultad para respirar, sudor frío o desmayo',
      'Dolor con caída de un lado de la cara, debilidad en un brazo o una pierna, habla arrastrada o confusión repentina',
      'Dolor con entumecimiento o debilidad repentinos en las piernas',
      'Dolor con entumecimiento alrededor de los genitales o las nalgas, nuevos problemas para empezar a orinar o no poder orinar, o pérdida del control de la vejiga o los intestinos.',
      'Dolor con fiebre alta y escalofríos que le hacen temblar',
      'Fuerte dolor después de una caída o un golpe, con la zona deformada o sin poder moverse',
    ],
    soon: [
      'Dolor que no ha mejorado después de unos días o sigue empeorando.',
      'Dolor con fiebre',
      'Dolor que lo despierta por las noches',
      'Si la piel está roja, caliente, hinchada y le duele, consulte a un médico hoy. Si el enrojecimiento se extiende o tiene fiebre, busque atención médica de inmediato.',
    ],
  },
};
