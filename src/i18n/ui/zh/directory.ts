import care from '../../../content/i18n/zh/care.json' with { type: 'json' };
// The symptom, department, exam and disease directories.
export const directory = {
  symptoms: {
    title: (n: number) => `常见症状：${n} 个症状可能是什么病、挂什么科`,
    description: (n: number) =>
      `头痛、胸痛、肚子疼、头晕、咳嗽等 ${n} 个常见症状，按疼痛、消化、呼吸与心跳等分组。每个症状都写清可能和哪些病有关、什么时候要马上去急诊、挂哪个科、一般做哪些检查。`,
    heading: '常见症状',
    lede: (n: number) => `${n} 个常见症状，用平常说的话命名。点开一个，看它可能和哪些病有关、挂什么科、做什么检查，以及哪些情况要马上去急诊。`,
    /** The first few diseases with a symptom, and how many there are in all. */
    hint: (shown: readonly string[], total: number) => `${shown.join('、')}${total > shown.length ? ` 等 ${total} 种病` : ''}`,
  },
  departments: {
    title: (n: number) => `挂号科室：${n} 个科室各看什么病`,
    description: (n: number) =>
      `不知道挂哪个科？急诊科、心血管内科、消化内科、神经内科、骨科等 ${n} 个门诊科室，各自常看哪些病、这些病有哪些症状、常做哪些检查，以及哪些情况别等门诊、直接去急诊。`,
    lede: care.copy.directoryIntro,
    hint: (shown: readonly string[], total: number) => `${total} 种病：${shown.join('、')}${total > shown.length ? ' 等' : ''}`,
  },
  exams: {
    title: (n: number) => `医院常做的检查：${n} 项检查各查什么`,
    description: (n: number) =>
      `血常规、心电图、胸片、腹部超声、胃镜、CT 和核磁共振等 ${n} 项常见检查，用大白话说清每项是怎么做的、是查什么的、要不要进入身体、有没有辐射，常用来查哪些病。`,
    heading: '医院常做的检查',
    lede: '每项检查用一句话说清怎么做、看什么。标着“要进入身体”的需要把器械放进身体里，标着“有辐射”的会接触电离辐射，剂量因检查而异。',
    invasive: '要进入身体',
    radiation: '有辐射',
  },
  diseases: {
    title: (n: number) => `常见病目录：按科室、痛法、紧急程度查 ${n} 种病`,
    description: (n: number) =>
      `${n} 种家庭常见病，可以按身体系统、挂号科室、痛起来的样子、紧急程度和在家用血压计、手表能测什么来找，每种病都写清常见症状、挂什么科、做什么检查。`,
    heading: '常见病目录',
    lede: (n: number) => `${n} 种家庭常见病，换一个角度找`,
    filter: '在目录中筛选',
    placeholder: '在这页里筛选，如 胸痛',
    tabs: '分类方式',
    system: {
      label: '身体系统',
    },
    department: {
      label: '挂号科室',
      hint: `有急症信号时先按提示求助。疑似心梗、卒中或肺栓塞时立即拨打 ${care.emergencyNumber}。`,
      emergencyNote: '按页面提示先拨打 120 或到医院急诊，再由急诊安排专科',
    },
    pain: {
      label: '痛起来的样子',
      hint: '按痛起来的样子找；点小字的名称可以看动画',
      card: (card: readonly string[]) => card.join('，'),
      term: (name: string) => `医生叫它“${name}”`,
    },
    urgency: {
      label: '紧急程度',
      hint: '同一种病轻重不同，去处也不同；以每个病页上的急症信号为准',
      emergencyNote: `突然胸痛或胸口压迫感、呼吸困难、晕倒、一侧脸歪或手脚无力、说话不清，或头部、胸部或背部突然剧痛，任何一项都要立即拨打 ${care.emergencyNumber}，不要自己开车。`,
    },
    device: {
      label: '在家能测',
      hint: '家用设备或手表能发现线索的病；设备读数不能代替诊断',
      note: (direct: readonly string[], flags: readonly string[]) =>
        [direct.length ? `直接测：${direct.join('、')}` : '', flags.length ? `只提示：${flags.join('、')}` : ''].filter(Boolean).join('；'),
      term: '看数值怎么分段',
    },
    showAll: '显示全部',
    noneBefore: '没有对得上的病。换个说法，或者去',
    noneLink: '按症状查',
    noneAfter: '。',
    /** Templates for the filter script: {n} is a count, {sex} the sex the visitor chose. */
    client: {
      count: '{n} 种',
      countOne: '{n} 种',
      hidden: '按你选的“{sex}”隐藏了 {n} 种病',
      hiddenOne: '按你选的“{sex}”隐藏了 {n} 种病',
    },
  },
};
