import care from '../../../content/i18n/zh/care.json' with { type: 'json' };
// The symptom, department and exam pages, and the parts they share. Lists of names arrive as arrays, so each language
// joins them its own way.
const list = (items: readonly string[]) => items.join('、');

export const landing = {
  /** Names inside a sentence. */
  list,
  /** A run of names on its own, such as a row's symptoms. */
  labels: list,
  /** What goes before item `i` of `n` links in a run of text. */
  linkSep: (i: number, _n: number): string => (i > 0 ? '、' : ''),
  /** A count of diseases, at the end of a ranked row. */
  count: (n: number) => `${n} 种`,
  signs: {
    more: (n: number) => `还有 ${n} 条`,
    from: (names: readonly string[]) => `（${list(names)}）`,
  },
  derived: {
    before: (n: number) => `本页汇总自${n === 1 ? '' : `这 ${n} 个`}疾病页：`,
    link: (name: string) => `${name}的参考来源`,
    after: (publishers: readonly string[]) => `。来源包括${list(publishers)}。`,
  },
  usedFor: (names: readonly string[]) => `用于查${list(names)}`,
  symptomsTitle: '这些病常见的症状',
  symptom: {
    crumb: '症状',
    aliases: (aliases: readonly string[]) => `也有人说：${list(aliases)}`,
    answerOne: (symptom: string, names: readonly string[]) => `在本站收录的常见病里，${symptom}主要见于${list(names)}。`,
    answerMany: (symptom: string, shown: readonly string[], total: number) =>
      `${symptom}可能和${list(shown)}${total > shown.length ? `等 ${total} 种病` : ''}有关。`,
    answerUrgent: (names: readonly string[]) => `其中${list(names)}可能要立即急诊。`,
    viewer: (symptom: string, where: string) => `三维人体：${symptom}的位置，在${where}`,
    where: '在身上的位置',
    diseasesTitle: '可能和哪些病有关',
    introOne: (total: number, symptom: string, names: readonly string[]) =>
      `本站收录的 ${total} 种常见病里，只有${list(names)}把${symptom}列为常见表现。别的病也可能引起${symptom}，本站还没有收录，不能据此排除。`,
    introMany: (total: number, symptom: string, n: number) =>
      `本站收录的 ${total} 种常见病里，有 ${n} 种会出现${symptom}。可能要急诊的排在前面，同样紧急的按名称排。`,
    departments: (names: readonly string[]) => `挂号：${list(names)}`,
    exams: (names: readonly string[]) => `常做：${list(names)}`,
    examsTitle: '一般做哪些检查',
    examsOne: (names: readonly string[]) => `下面是${list(names)}常做的检查，常先做的在前。`,
    examsMany: '按用到它的病的多少排；每项写明它是查哪种病的。具体做哪项由医生看过后决定。',
    examMeta: (names: readonly string[], plain: string) => `用于查${list(names)}。${plain}`,
    painChip: (card: readonly string[], name: string) => `${card.join('，')}（${name}）`,
    feelTitle: (symptom: string) => `${symptom}按痛的感觉分`,
    feelIntro: (symptom: string) =>
      `同样是${symptom}，痛起来的感觉不同，常见的病也不一样。下面按本站各病页写的痛法归类，一种病可能在几组里。感觉只是线索，要靠医生检查才能确定。`,
    painTitle: '痛起来可能是这些样子',
    painIntro: '点开看三维动画，比一比哪种最像你的痛。',
    nearbyTitle: '常和它一起出现的情况',
    nearbyIntro: (symptom: string) => `这些病除了${symptom}，还常有下面这些情况，出现得多的在前。`,
    emergencyTitle: `任何一条都要马上处理。疑似心梗、卒中、肺栓塞或主动脉夹层，立即拨打 ${care.emergencyNumber}。`,
    emergencyEmpty: (symptom: string) =>
      `本站收录的这几种病没有列出要立刻拨打 ${care.emergencyNumber} 的信号。如果${symptom}突然变得很重，或者你觉得不对劲，仍然可以直接去急诊。`,
    departmentsTitle: '挂什么科',
    departmentsMany: '按能看这些病的多少排',
    departmentsOne: (names: readonly string[]) => `${list(names)}通常按这个顺序挂号`,
    ctaTitle: '在症状查询里继续缩小范围',
    ctaNote: '加上痛起来的样子和别的不舒服，看哪种病更像',
    soonTitle: '出现这些，尽快就医',
    safetySources: '急诊信号里没有标病名的几条，说的是本站还没有收录的病，依据：',
  },
  department: {
    noConditions: '本目录目前还没有关联到{department}的疾病。',
    role: {
      first: '先挂这个科',
      'after-emergency': '急诊处理后的专科',
      alternative: '也可以挂',
      'when-severe': '出现急症信号时去急诊',
    },
    ledeOne: (total: number, names: readonly string[], department: string) =>
      `本站收录的 ${total} 种常见病里，只有${list(names)}写明要挂${department}。别的病也可能在这个科看，本站还没有收录。`,
    ledeMany: (total: number, n: number, firsts: number, department: string) =>
      `本站收录的 ${total} 种常见病里，有 ${n} 种可以挂${department}，其中 ${firsts} 种首选这个科。`,
    order: (departments: readonly string[]) => `挂号顺序：${departments.join(' → ')}`,
    diseasesTitle: (department: string) => `${department}常看的病`,
    examsTitle: '常做的检查',
    emergencyTitle: `任何一条都要马上处理。疑似心梗、卒中、肺栓塞或主动脉夹层，立即拨打 ${care.emergencyNumber}。`,
    skipClinicTitle: `任何一条都要马上处理。疑似心梗、卒中、肺栓塞或主动脉夹层，立即拨打 ${care.emergencyNumber}。`,
    emergencyEmpty: `这些病在本站没有列出要立刻拨打 ${care.emergencyNumber} 的信号。症状突然加重，或者你觉得不对劲，仍然可以直接去急诊。`,
    alongsideTitle: '这些病也常在这些科看',
    emergencyLink: '急诊科看什么病',
  },
  exam: {
    crumb: '检查',
    invasive: {
      label: '要进入身体',
      text: '要把器械放进身体里，比如内镜、导管或穿刺针。医生会事先讲清楚怎么准备、有什么风险。',
    },
    noninvasive: {
      label: '不进入身体',
      text: '通常不用把器械伸入身体深处。抽血或注射造影剂仍需扎针。',
    },
    radiation: {
      label: '有电离辐射',
      text: '会接触电离辐射，剂量因检查而异。怀孕或可能怀孕，检查前先告诉医生。',
    },
    noRadiation: {
      label: '没有辐射',
      text: '这项检查不用射线（X 线、CT 或核素）。',
    },
    coverageOne: (total: number, names: readonly string[]) =>
      `本站收录的 ${total} 种常见病里，只有${list(names)}把它列为常做的检查。它也用来查别的病，本站还没有收录。`,
    coverageMany: (total: number, n: number, firsts: number) =>
      `本站收录的 ${total} 种常见病里，有 ${n} 种常做这项检查${firsts ? `，其中 ${firsts} 种通常先做它` : ''}。`,
    first: '常较早考虑这项检查',
    others: (names: readonly string[]) => `同一种病还常做：${list(names) || '无'}`,
    alongsideMeta: (names: readonly string[]) => `查${list(names)}时一起做`,
    diseasesTitle: '用来查哪些病',
    symptomsIntro: '有这些情况、医生怀疑上面的病时，可能会开这项检查。',
    departmentsTitle: '在哪些科开',
    departmentsNote: '这些科室与所列疾病有关。做检查的地点按医院指引。',
    alongsideTitle: '常和它一起做的检查',
  },
};
