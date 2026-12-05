import type { Dict } from '../types';

export const doctor: Dict['doctor'] = {
  hospitalTeam: 'Behandelndes Klinikteam',
  emergencyTitle: 'Wann Sie sofort den Notruf 112 wählen oder in die Notaufnahme müssen',
  soonTitle: 'Lassen Sie diese Anzeichen rasch ärztlich abklären. Wenn es außerhalb der Sprechzeiten nicht warten kann, wählen Sie 116117.',
  emergencyEmpty: 'Bei einer plötzlichen schweren Verschlechterung wählen Sie 112 oder gehen Sie sofort in die Notaufnahme. Bei dringenden Beschwerden außerhalb der Sprechzeiten hilft 116117.',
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
