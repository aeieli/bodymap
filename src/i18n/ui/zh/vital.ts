// Body readings: the directory and each reading's page.
export const vital = {
  /** Proper names in running text: devices. */
  list: (items: readonly string[]) => items.join('、'),
  /** Body parts in running text, where only the first starts a sentence. */
  phrases: (items: readonly string[]) => items.join('、'),
  /** What a range can feel like; each item may itself be a short list. */
  feelings: (items: readonly string[]) => items.join('、'),
  /** The everyday unit, without the formula some units carry after a semicolon. */
  shortUnit: (unit: string) => unit.split('；')[0]!,
  measuresDirectly: (devices: string) => `直接测：${devices}`,
  hintOnly: (devices: string) => `供参考：${devices}`,
  index: {
    title: '身体数值：血压、心率、血氧多少算正常',
    description:
      '血压、心率、血氧、体温、血糖等身体数值多少算正常、怎么分段，偏高偏低时身上会有什么感觉；家里的血压计、血氧仪和智能手表哪些能直接测，哪些只能提示。',
    lede: '血压高了会有什么感觉？手表能发现吗？',
    bandCount: (count: number) => `${count} 个分段`,
    bandTitle: (label: string, range: string) => `${label}：${range}`,
    bandHidden: (label: string, severity: string) => `${label}（${severity}）`,
  },
  unclassified: '本指南无法对这次读数（{reading}）分级。如有头晕、晕厥或身体不适，请联系医生。如有急症信号，请拨打 {emergencyNumber}。',
  page: {
    unit: (unit: string) => `单位：${unit}`,
    bands: '分段，以及每段会有什么感觉',
    bandsLabel: '选一个分段，在人体上看感觉出现在哪里',
    devices: '用什么测',
    device: '设备',
    feature: '能做什么',
    reading: '读数',
    caution: '要注意',
    estimate: '估算值',
    direct: '直接测',
    hint: '供参考',
    notes: '还要知道',
    related: '和它有关的病',
    viewerLabel: (name: string) => `三维人体：${name}在所选分段时感觉出现的部位`,
    feltIn: (where: string) => `感觉出现在：${where}`,
    nothingFelt: '这个范围通常没有感觉',
    /** The blood pressure page's own check: two numbers in, the band they fall in out. */
    check: {
      heading: '按非孕成年人诊室标准查血压',
      top: '高压（收缩压）',
      bottom: '低压（舒张压）',
      /** {reading} is like 150/95, {band} a band label. */
      result: '{reading}（诊室分级）：{band}。新发胸痛、呼吸困难、昏厥或卒中信号，立即拨打 120。怀孕或产后高压达到 160 或低压达到 110，立即联系产科急诊。',
      split: '两个数落在不同档时，按高的一档算。高压低于 90 或低压低于 60，有不适也要就医。家庭血压平均值另有界值。',
      invalid: '请再看一下读数：填整数，高压 60–300，低压 30–200，高压比低压大。',
    },
  },
};
