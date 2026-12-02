import type { Dict } from '../types';

const lower = (text: string) => text.replace(/^\p{Lu}(?=\p{Ll}|\s)/u, (initial) => initial.toLowerCase());

export const pain: Dict['pain'] = {
  card: (parts) => parts.join(', '),
  firstSentence: (text) => text.split(/(?<=[.!?])\s/)[0]!,
  doctorsCall: (term) => `Los médicos lo llaman “${lower(term)}”`,
  navLabel: 'Términos de dolor',
  index: {
    title: 'Diccionario del dolor: dolor irradiado, cólico y referido',
    description: (count) =>
      `¿Qué entienden los médicos por dolor irradiado, referido, cólico o de rebote? ${count} términos de dolor, con animaciones en 3D y explicaciones sencillas.`,
    lede: (count) => `¿Qué quieren decir los médicos con dolor “irradiado”, “cólico” o de “rebote”? ${count} términos, cada uno con una animación 3D y una oración simple.`,
    diseaseCount: (count) => (count === 1 ? '1 afección de este sitio puede causar este tipo de dolor' : `${count} afecciones de este sitio pueden causar este tipo de dolor`),
  },
  page: {
    viewerLabel: (term, card) => `Demostración 3D de ${lower(term)}: ${lower(card)}`,
    legendPain: 'Dolor',
    legendSource: 'Órgano donde se origina',
    variants: 'Formas comunes',
    hints: {
      tender: 'Mantenga presionado el círculo brillante del modelo o use el botón Presionar, abajo a la izquierda',
      rebound: 'Presione el círculo y suéltelo. Al soltarlo brilla más. Así se muestra el dolor de rebote.',
      referred: 'El morado marca el órgano afectado y el naranja indica dónde se siente el dolor',
    },
    mechanism: 'Por qué ocurre',
    seenIn: 'Común en',
    confusable: (term, other) => `${term} vs ${lower(other)}: cómo diferenciarlos`,
    confusableMore: (others) => `La tabla también compara ${new Intl.ListFormat('es').format(others.map(lower))}, que la gente también confunde con él.`,
    compareColumn: 'Tipo de dolor',
    feelsLike: 'Cómo se siente',
    whatItIs: 'Qué es',
    example: 'Ejemplo',
  },
};
