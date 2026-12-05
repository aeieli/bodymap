import type { Dict } from '../types';

export const doctor: Dict['doctor'] = {
  hospitalTeam: 'Équipe hospitalière',
  emergencyTitle: 'Quand appeler immédiatement le 15 ou le 112 ?',
  soonTitle: 'Contactez votre médecin traitant rapidement si vous remarquez l’un de ces signes',
  emergencyEmpty: 'Si votre état s’aggrave brutalement ou si vous avez un doute sur la gravité, appelez le 15.',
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
      'Si votre peau est rouge, chaude, gonflée et douloureuse, consultez aujourd’hui. Si la rougeur s’étend ou s’accompagne de fièvre, appelez le 15 pour être orienté sans attendre.',
    ],
  },
};
