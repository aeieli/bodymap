import care from '../../../content/i18n/zh/care.json' with { type: 'json' };

const emergencyAction = `突然胸痛或胸口压迫感、呼吸困难、晕倒、卒中信号（如突然脸歪或说话不清），或头部、胸部或背部突然剧痛，任何一项都要立即拨打 ${care.emergencyNumber}，不要自己开车。`;

// The four-step finder at /find/. `client` reaches the page script as JSON: plain strings and {slot} templates only.
export const finder = {
  title: '按症状查病：哪里痛、怎么痛，可能是什么病',
  description:
    '在三维人体上点哪里不舒服，再从动画里选最像你的痛法和伴随的情况，比如一阵一阵地痛、往下传、发烧、恶心，看可能和哪些常见病有关、该挂哪个科、通常做哪些检查。',
  /** The page's name: h1 and breadcrumb. */
  name: '按症状查病',
  railLabel: '查询步骤',
  railNote: '五步查一查，仅供了解，不是诊断',
  steps: { region: '哪里不舒服', pain: '哪个最像你的痛', course: '有多痛、痛了多久', symptoms: '还有这些情况吗', results: '可能的病' },
  edit: '修改',
  view: '查看',
  /** Read after 修改 / 查看 by screen readers: which step the button opens. */
  editWhich: (step: string) => `：${step}`,
  region: {
    lede: `${emergencyAction}也可以在人体上点选或按部位名称查看其他不适。`,
    viewerLabel: '三维人体模型，点一下选择不舒服的部位',
    browse: '换个部位',
    diseases: '可能有关的病',
    starters: '也可以从常见症状开始',
  },
  pain: {
    lede: '看动画，选最像的，可以多选。',
    term: (name: string) => `医生会叫它“${name}”`,
  },
  course: {
    lede: `${emergencyAction}不用等填完，也不用先给疼痛打分。其他情况答不上来时可选“说不清”。`,
    level: '有多痛？',
    onset: '怎么开始的？',
    duration: '痛了多久？',
    notSure: '说不清',
    /** The slider's 0 and 10 ends. */
    ends: ['0 不痛', '10 最痛'] as [string, string],
    viewerLabel: '三维人体模型，所选部位的亮度跟着痛的程度变化',
  },
  symptoms: { label: '伴随的情况', more: '更多情况' },
  results: {
    heading: '可能和这些有关',
    order: '按和你的描述的符合程度排序 · 仅供了解，不是诊断',
    alarm: `${emergencyAction}胸口不适伴冷汗也要立即拨打。其他持续剧痛立即去医院急诊。`,
    restartRegion: '从部位重新选',
    departments: '挂号科室',
    exams: '常做检查',
    go: '看这个病',
    /** Read after 看这个病 by screen readers. */
    goWhich: (name: string) => `：${name}`,
    restart: '重新查',
  },
  /** A result's first two signs as one line. */
  why: (signs: readonly string[]) => `${signs.join('；')}。`,
  exams: (names: readonly string[]) => names.join('、'),
  /** A pain type's two card lines as one line. */
  painCard: (card: readonly string[]) => card.join('，'),
  client: {
    markEmergencySign: '我有以上急症信号之一',
    stepTitle: {
      region: '第 1 步：哪里不舒服',
      pain: '第 2 步：哪个最像你的痛',
      course: '第 3 步：有多痛、怎么开始的、痛了多久',
      symptoms: '第 4 步：还有这些情况吗',
      results: '结果：可能的病',
    },
    none: { region: '没选部位', pain: '没选痛法', course: '说不清', symptoms: '没有其他情况' },
    /** The level as the slider's readout, the rail summary and a result tag. */
    level: '{n} 分',
    /** Shown in place of the band while the level is 说不清. */
    levelUnset: '拖动滑杆，或点一下横条',
    /** Short onset words for the rail summary and result tags. */
    onsetShort: { sudden: '突然开始', hours: '几小时里加重', gradual: '慢慢出现' },
    courseJoin: ' · ',
    /** The emergency notice for sudden pain of 7 or more; {area} is one of urgentArea. */
    urgentTitle: `头、胸或背部突然剧痛立即拨打 ${care.emergencyNumber}，突然剧烈腹痛立即去医院急诊`,
    urgentArea: { head: '头和脖子', chest: '胸口', back: '背和腰', belly: '肚子' },
    urgentAt: '{area}突然剧痛时，医生可能需要立即排查这些病：',
    urgentAnywhere: '突然剧痛时，医生可能需要立即排查这些病：',
    urgentAction: `${emergencyAction}突然剧烈腹痛，立即去医院急诊。无法安全到达时，立即拨打 ${care.emergencyNumber}。`,
    /** Added to the notice on the question step. */
    urgentNoWait: '不用先做完这里的步骤。',
    painJoin: '；',
    symptomJoin: '、',
    pickPrompt: '点身体上的部位',
    picked: '已选：{name}',
    pickMissing: '这里还没有收录，换个位置点，或者从部位列表里选',
    /** {text} is what the reader searched for. */
    notFound: '没找到“{text}”，在身上点一下哪里不舒服，或者从部位列表里选',
    tip: '{name} · 点一下选它',
    regionCount: ' · 共 {n} 种',
    more: '更多情况（{n}）',
    less: '收起',
    symptomNote: '常见的伴随情况，可以多选。',
    symptomNoteAt: '{name}不舒服时常一起出现的情况，可以多选。',
    matches: '符合你选的 {n} 项',
    noMatch: `${emergencyAction}本站没找到符合的病。其他不适持续或加重，请就医。`,
    noPicks: '你没有选部位、痛法或其他情况，还没法缩小范围。从部位开始选一下吧。',
    modelMismatch: '你选的这些情况和当前人体模型不符：{symptoms}。可以回到第一步切换模型。',
    changeModel: '切换人体模型',
    headingAt: '{name}不舒服，可能和这些有关',
    headingPicked: '和你选的情况有关的病',
    next: '下一步',
    /** The forward button while nothing is picked on that step. */
    skip: { region: '说不清部位，跳过', pain: '说不清，跳过', course: '都说不清，跳过', symptoms: '没有，直接看结果' },
    /** The pain step's fold for kinds no condition at the chosen place has. */
    otherPains: '其他痛法（{n}）',
    nextPain: '下一步：怎么个痛法',
    /** The region panel shows a few conditions; this opens the full list. */
    allConditions: '看全部 {n} 种可能的病',
    seeResults: '看结果',
  },
};
