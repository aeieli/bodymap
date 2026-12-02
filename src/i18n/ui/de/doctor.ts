import type { Dict } from '../types';

export const doctor: Dict['doctor'] = {
  emergencyTitle: 'Wann Sie sofort Notfallhilfe brauchen',
  soonTitle: 'Lassen Sie sich heute oder morgen ärztlich untersuchen, wenn Sie mindestens eines dieser Anzeichen bemerken',
  emergencyEmpty: 'Für diese Erkrankungen sind hier keine Anzeichen aufgeführt, die einen sofortigen Notruf erfordern. Wenn es plötzlich viel schlimmer wird oder etwas nicht stimmt, können Sie trotzdem direkt in die Notaufnahme gehen.',
  general: {
    note: 'Wir stellen hier noch keine Erkrankung vor, bei der diese Schmerzart im Vordergrund steht. Diese Warnzeichen gelten bei allen Schmerzen.',
    emergency: [
      'Plötzliche, starke Schmerzen, die innerhalb von Minuten am stärksten werden',
      'Schmerzen zusammen mit Druck oder Engegefühl in der Brust, Atemnot, kaltem Schweiß oder Ohnmacht',
      'Schmerzen zusammen mit einer hängenden Gesichtshälfte, Schwäche in einem Arm oder Bein, verwaschener Sprache oder plötzlicher Verwirrtheit',
      'Schmerzen zusammen mit plötzlicher Taubheit oder Schwäche in den Beinen',
      'Schmerzen zusammen mit Taubheit im Genital- oder Gesäßbereich, neuen Schwierigkeiten, Wasser zu lassen, gar keinem Wasserlassen oder ungewolltem Verlust von Urin oder Stuhl',
      'Schmerzen zusammen mit hohem Fieber und Schüttelfrost',
      'Starke Schmerzen nach einem Sturz oder Schlag, wenn die Stelle verformt ist oder sich nicht mehr bewegen lässt',
    ],
    soon: [
      'Schmerzen, die nach ein paar Tagen nicht nachlassen oder immer schlimmer werden',
      'Schmerzen zusammen mit Fieber',
      'Schmerzen, die Sie nachts wecken',
      'Wenn die Haut rot, heiß, geschwollen und schmerzhaft ist, lassen Sie sie noch heute ärztlich untersuchen. Wenn sich die Rötung ausbreitet oder Fieber dazukommt, holen Sie sich sofort medizinische Hilfe.',
    ],
  },
};
