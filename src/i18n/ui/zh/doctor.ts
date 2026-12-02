import care from '../../../content/i18n/zh/care.json' with { type: 'json' };
// The when-to-see-a-doctor block on exam and pain pages. The general signs stand in when the site has no disease for a
// pain term; scripts/content/medical-review.mjs lists them for the clinician review.
export const doctor = {
  emergencyTitle: '什么时候要马上去急诊',
  soonTitle: '出现这些，当天或第二天看医生',
  emergencyEmpty: `这些病在本站没有列出要立刻拨打 ${care.emergencyNumber} 的信号。症状突然加重，或者你觉得不对劲，仍然可以直接去急诊。`,
  general: {
    note: '本站还没有收录以这种痛为主要表现的病。下面这些信号对任何疼痛都适用。',
    emergency: [
      '突然出现的剧痛，几分钟内就痛到最厉害',
      '痛的同时胸口压着闷、喘不上气、出冷汗，或者晕倒',
      '痛的同时一侧脸歪、手脚无力、说话不清，或者突然糊涂',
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
