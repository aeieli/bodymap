// The four-step finder at /find/. `client` reaches the page script as JSON: plain strings and {slot} templates only.
export const finder = {
  title: '按症状查病：哪里痛、怎么痛，可能是什么病',
  description:
    '在三维人体上点哪里不舒服，再从动画里选最像你的痛法和伴随的情况，比如一阵一阵地痛、往下传、发烧、恶心，看可能和哪些常见病有关、该挂哪个科、通常做哪些检查。',
  /** The page's name: h1 and breadcrumb. */
  name: '按症状查病',
  railLabel: '查询步骤',
  railNote: '四步查一查，仅供了解，不是诊断',
  steps: { region: '哪里不舒服', pain: '哪个最像你的痛', symptoms: '还有这些情况吗', results: '可能的病' },
  edit: '修改',
  view: '查看',
  /** Read after 修改 / 查看 by screen readers: which step the button opens. */
  editWhich: (step: string) => `：${step}`,
  region: {
    lede: '在人体上点一下不舒服的地方，可以转动、换正面背面；也可以直接选部位名称。',
    viewerLabel: '三维人体模型，点一下选择不舒服的部位',
    browse: '换个部位',
    diseases: '可能有关的病',
    starters: '也可以从常见症状开始',
  },
  pain: {
    lede: '看动画，选最像的，可以多选。',
    term: (name: string) => `医生会叫它“${name}”`,
  },
  symptoms: { label: '伴随的情况', more: '更多情况' },
  results: {
    heading: '可能和这些有关',
    order: '按和你的描述的符合程度排序 · 仅供了解，不是诊断',
    alarm: '如果痛得剧烈、持续不缓解，或者出冷汗、晕倒、呼吸困难，不用往下看，直接去急诊或拨打 120。',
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
    stepTitle: { region: '第 1 步：哪里不舒服', pain: '第 2 步：哪个最像你的痛', symptoms: '第 3 步：还有这些情况吗', results: '结果：可能的病' },
    none: { region: '没选部位', pain: '没选痛法', symptoms: '没有其他情况' },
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
    noMatch: '这里收录的是家庭常见病，你选的组合不在其中。少选几项再看看；不舒服持续或加重，请去看医生。',
    noPicks: '你没有选部位、痛法或其他情况，还没法缩小范围。从部位开始选一下吧。',
    headingAt: '{name}不舒服，可能和这些有关',
    headingPicked: '和你选的情况有关的病',
    next: '下一步',
    /** The forward button while nothing is picked on that step. */
    skip: { region: '说不清部位，跳过', pain: '说不清，跳过', symptoms: '没有，直接看结果' },
    /** The pain step's fold for kinds no condition at the chosen place has. */
    otherPains: '其他痛法（{n}）',
    nextPain: '下一步：怎么个痛法',
    /** The region panel shows a few conditions; this opens the full list. */
    allConditions: '看全部 {n} 种可能的病',
    seeResults: '看结果',
  },
};
