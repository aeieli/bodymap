import type { Dict } from '../types';

export const doctor: Dict['doctor'] = {
  emergencyTitle: 'Quand faut-il aller aux urgences sans attendre ?',
  soonTitle: 'Consultez aujourd’hui ou demain si vous remarquez l’un de ces signes',
  emergencyEmpty: 'Pour ces maladies, le site ne liste aucun signe qui impose d’appeler les secours immédiatement. Si votre état s’aggrave soudainement et fortement, ou si vous sentez que quelque chose ne va pas, vous pouvez aller directement aux urgences.',
  general: {
    note: 'Le site ne couvre pas encore de maladie dont c’est le principal type de douleur. Les signes ci-dessous valent pour toute douleur.',
    emergency: [
      'Douleur soudaine et forte qui atteint son maximum en quelques minutes',
      'Douleur avec une lourdeur ou un serrement dans la poitrine, du mal à respirer, des sueurs froides ou une perte de connaissance',
      'Douleur avec un côté du visage qui tombe, une faiblesse dans un bras ou une jambe, des difficultés à articuler ou une confusion soudaine',
      'Douleur accompagnée d’un engourdissement soudain ou d’une faiblesse soudaine des jambes',
      'Douleur avec un engourdissement autour des organes génitaux ou des fesses, une difficulté nouvelle à commencer à uriner, une impossibilité d’uriner ou une perte de contrôle des urines ou des selles',
      'Douleur avec une forte fièvre et des frissons qui font trembler',
      'Douleur forte après une chute ou un choc, avec une zone déformée ou impossible à bouger',
    ],
    soon: [
      'Douleur qui ne s’améliore pas après quelques jours, ou qui continue de s’aggraver',
      'Douleur accompagnée de fièvre',
      'Douleur qui vous réveille la nuit',
      'Si votre peau est rouge, chaude, gonflée et douloureuse, consultez aujourd’hui. Si la rougeur s’étend ou si vous avez de la fièvre, faites-vous soigner sans attendre.',
    ],
  },
};
