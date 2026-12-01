// The pain dictionary: its index, each term's page and the term list beside it.
export const pain = {
  /** A term's everyday description, from its card phrases. */
  card: (parts: readonly string[]) => parts.join('，'),
  /** The first sentence of a definition, for compact cells and cards. */
  firstSentence: (text: string) => `${text.split('。')[0]}。`,
  doctorsCall: (term: string) => `医生叫它“${term}”`,
  navLabel: '疼痛术语',
  index: {
    title: '疼痛词典：放射痛、绞痛、牵涉痛是什么样的痛',
    description: (count: number) =>
      `医生说的放射痛、牵涉痛、绞痛、反跳痛到底是什么感觉？${count} 个疼痛术语，每个都用三维人体动画和一句大白话说清楚它是什么样、为什么会这样、常见于哪些病。`,
    lede: (count: number) => `医生说的“放射痛”“绞痛”“反跳痛”到底是什么样？${count} 个术语，每个都有三维动画和一句大白话。`,
    diseaseCount: (count: number) => `本站 ${count} 种病会这样痛`,
  },
  page: {
    viewerLabel: (term: string, card: string) => `${term}的三维演示：${card}`,
    legendPain: '疼痛',
    legendSource: '出问题的器官',
    variants: '几种常见的样子',
    hints: {
      tender: '在模型上按住发光的圆圈，或用左下角的“按压”按钮',
      rebound: '按住圆圈再松开：松手那一下更亮，这就是反跳痛',
      referred: '紫色是真正出问题的器官，橙色是感到痛的地方',
    },
    mechanism: '它是怎么来的',
    seenIn: '常见于',
    confusable: (term: string, other: string) => `${term}和${other}的区别`,
    confusableMore: (others: readonly string[]) => `表里还比较了${others.join('、')}，也常和它混。`,
    compareColumn: '比较项',
    feelsLike: '感觉像',
    whatItIs: '是什么',
    example: '例子',
  },
};
