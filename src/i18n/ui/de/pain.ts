import type { Dict } from '../types';

const list = new Intl.ListFormat('de');

export const pain: Dict['pain'] = {
  card: (parts) => parts.join(', '),
  firstSentence: (text) => text.split(/(?<!\b(?:z\. B|d\. h|bzw|ca|u\. a))(?<=[.!?])\s/)[0]!,
  doctorsCall: (term) => `Der medizinische Begriff lautet „${term}“`,
  navLabel: 'Schmerzarten',
  index: {
    title: 'Schmerzlexikon: Ausstrahlung, Koliken und Loslassschmerz',
    description: (count) => `Was sind ausstrahlende, übertragene oder kolikartige Schmerzen und Loslassschmerzen? ${count} Schmerzarten, einfach erklärt und am 3D-Körper gezeigt.`,
    lede: (count) => `Was bedeutet „ausstrahlend“, „kolikartig“ oder „Loslassschmerz“? ${count} Begriffe mit je einer kurzen Erklärung und einer 3D-Animation.`,
    diseaseCount: (count) => count === 1 ? '1 Erkrankung auf dieser Website kann sich so anfühlen' : `${count} Erkrankungen auf dieser Website können sich so anfühlen`,
  },
  page: {
    viewerLabel: (term, card) => `3D-Animation: ${term} (${card})`,
    legendPain: 'Schmerz',
    legendSource: 'Betroffenes Organ',
    variants: 'Häufige Formen',
    hints: {
      tender: 'Halten Sie den leuchtenden Kreis am Modell gedrückt oder nutzen Sie die Schaltfläche „Drücken“ unten links',
      rebound: 'Drücken Sie den Kreis und lassen Sie los. Beim Loslassen leuchtet er heller. Das zeigt den Loslassschmerz',
      referred: 'Violett zeigt das betroffene Organ. Orange zeigt, wo der Schmerz zu spüren ist',
    },
    mechanism: 'Wie der Schmerz entsteht',
    seenIn: 'Häufig bei',
    confusable: (term, other) => `${term} und ${other}: Woran erkennen Sie den Unterschied?`,
    confusableMore: (others) => `Die Tabelle zeigt auch ${list.format(others)}, weil diese Schmerzarten ebenfalls ähnlich wirken können.`,
    compareColumn: 'Schmerzart',
    feelsLike: 'So fühlt es sich an',
    whatItIs: 'Das steckt dahinter',
    example: 'Beispiel',
  },
};
