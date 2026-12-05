import care from '../../../content/i18n/zh/care.json' with { type: 'json' };
// The when-to-see-a-doctor block on exam and pain pages. The general signs stand in when the site has no disease for a
// pain term; scripts/content/medical-review.mjs lists them for the clinician review.
export const doctor = {
  hospitalTeam: '院内接诊团队',
  emergencyTitle: `任何一条都要马上处理。疑似心梗、卒中、肺栓塞或主动脉夹层，立即拨打 ${care.emergencyNumber}。`,
  soonTitle: '出现这些，尽快就医',
  emergencyEmpty: `这些病在本站没有列出要立刻拨打 ${care.emergencyNumber} 的信号。症状突然加重，或者你觉得不对劲，仍然可以直接去急诊。`,
  general: {
    note: '本站还没有收录以这种痛为主要表现的病。下面这些信号对任何疼痛都适用。',
    emergency: [
      `突然剧烈的头痛、胸痛或背痛，立即拨打 ${care.emergencyNumber}。其他部位突然剧痛，也要立即就医。`,
      `新出现胸口压迫感、呼吸困难、疼痛伴冷汗或突然晕倒，任何一项都要立即拨打 ${care.emergencyNumber}。`,
      `突然脸歪、一侧手脚无力或发麻、说话不清、看不清或意识混乱，任何一项都要立即拨打 ${care.emergencyNumber}。即使没有疼痛也要拨打。`,
      '痛的同时腿突然发麻、没力气',
      '痛的同时下身（外阴、肛门周围）发麻，新出现排尿费劲、尿不出来，或者大小便控制不住',
      '痛的同时发高烧、冷得发抖',
      '摔伤或撞伤后痛得厉害，那一处变形或不能动',
    ],
    soon: [
      '痛了几天没有好转，或者越来越重',
      '痛的同时发烧',
      '夜里痛醒',
      '皮肤又红又肿，摸着发烫，还会痛，当天就去看医生。如果发红的地方变大了，或者你发烧了，马上就去看医生。',
    ],
  },
};
