// The home page. Section titles that name a way in (按部位, 疼痛词典, 身体数值) come from terms.nav.
export const home = {
  title: '哪里痛查什么病：点人体查症状、科室和检查',
  description:
    '哪里不舒服就在三维人体上点哪里，或者输入肚子疼、头晕、胸闷这样的症状，看它可能和哪些常见病有关、该挂哪个科、通常要做哪些检查；也能从一种病看它一般怎么痛。',
  kicker: '医学常识 · 把疼痛画出来',
  heading: { first: '哪里不舒服？', rest: '先看看身体在说什么' },
  lede: '点人体上的部位，或者输入症状，查它可能和哪些疾病有关、该挂哪个科、通常要做哪些检查。也可以反过来，从一种病看它一般怎么表现。',
  search: { placeholder: '例如：右下腹痛、头晕、胸闷', label: '输入症状', button: '查一查' },
  popular: '大家常查',
  viewerLabel: '三维人体模型，点一个部位查这里常见的不适',
  /** The demo card under the body: the region's most common diseases, short names. */
  regionLine: (names: readonly string[]) => `这里不舒服，常见于${names.join('、')}`,
  regionGo: '看可能的原因 →',
  hint: '点人体上的部位，看这里常见的不适',
  /** Client templates: {name} is a region name. */
  tip: '{name} · 点一下查',
  missing: '这个位置还没有收录，换个地方点，或者在上面输入症状',
  waysHeading: '四种查法',
  ways: {
    region: '在人体模型上点一个位置，看这里常见的不适和背后的原因',
    symptom: '组合部位、痛起来的样子和伴随症状，缩小范围，看该挂哪个科',
    disease: (n: number) => `按身体系统、挂号科室或紧急程度浏览 ${n} 种常见病，看它通常怎么表现`,
    pain: (n: number) => `放射痛、牵涉痛、绞痛……${n} 个术语，用三维动画看清它们的区别`,
  },
  symptomsHeading: '常见症状',
  allSymptoms: '全部症状 →',
  painCount: (n: number) => `${n} 个术语 →`,
  vitalsLede: '血压高了会有什么感觉？手表能发现吗？',
  /** A reading outside the normal range and what it can feel like. */
  offReading: (label: string, feelings: readonly string[]) => `${label}：${feelings.join('、')}。`,
  device: (name: string, direct: boolean) => `${name}：${direct ? '直接测' : '只提示，不出数值'}`,
  emergencyHeading: '这些情况别查了，直接去急诊或拨打 120',
};
