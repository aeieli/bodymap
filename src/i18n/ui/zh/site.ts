import care from '../../../content/i18n/zh/care.json' with { type: 'json' };
// The chrome every page shares: header, menu, footer, tab bar, search, credits, trust line, sources, 404.
export const site = {
  description: '身体信号图鉴是 Safafish 的互动健康科普网站，用三维人体解释症状、疼痛和常见检查。',
  home: '首页',
  mainNav: '主导航',
  menuNav: '主导航（菜单）',
  menu: '菜单',
  openMenu: '打开菜单',
  closeMenu: '关闭菜单',
  search: {
    label: '搜索症状或疾病',
    placeholder: '搜索症状或疾病',
    menuPlaceholder: '输入症状，如 右下腹痛',
    results: '搜索结果',
    kinds: { symptom: '症状', disease: '疾病', pain: '疼痛词典' },
    /** {text} is what the reader typed. */
    empty: '没找到“{text}”。换个说法，或者在人体图上点一下部位。',
    unavailable: '搜索暂时不可用，请重试。',
    /** A typed blood pressure such as 150/95 and the band it falls in. */
    bloodPressure: '血压 {reading}（诊室分级） · {band}',
  },
  links: {
    symptoms: '常见症状',
    departments: '挂号科室',
    exams: '医院检查',
    diseases: '常见病',
    about: '关于本站',
    credits: '内容来源',
  },
  footer: {
    note: care.copy.footer.replace('{emergencyNumber}', care.emergencyNumber),
    nav: '页脚导航',
  },
  tabs: { label: '底部导航', home: '首页', symptom: '症状', disease: '疾病', pain: '词典', vital: '数值' },
  credits: {
    button: '版权与署名',
    close: '关闭',
    modelHeading: '三维人体模型',
    modelText: '改编自 Z-Anatomy，CC BY-SA 4.0；原始几何数据 BodyParts3D © DBCLS，CC BY 4.0。本站做了筛选、减面和格式转换。',
    textHeading: '文字内容',
    textText: '本站转述整理，每页的参考来源列在内容来源页。',
    license: '许可全文',
    sources: '内容来源',
  },
  crumbs: '位置',
  trust: {
    updated: '最后更新：',
    reviewedBy: (name: string, credential: string) => `审核：${name}（${credential}），`,
    notReviewed: '本页内容尚待医生审核',
    method: '这些内容是怎么写的',
    date: (iso: string) => {
      const [y, m, d] = iso.split('-').map(Number);
      return `${y}年${m}月${d}日`;
    },
  },
  sources: {
    heading: '参考来源',
    line: (shown: readonly string[], total: number) => `本页参考：${shown.join('、')}${total > shown.length ? ` 等 ${total} 个来源` : ''}。`,
    all: '本页的全部参考来源',
  },
  language: {
    label: '语言',
    switchTo: '切换语言',
  },
  notFound: {
    title: '页面不存在',
    description:
      '这个地址没有内容。身体信号图鉴可以帮你按部位、按症状查常见病，看该挂哪个科、通常做哪些检查，也能用三维人体动画看懂医生常说的放射痛、绞痛、反跳痛这些痛法。',
    before: '这个地址没有内容。可以',
    home: '回到首页',
    middle: '，或者直接',
    finder: '按症状查',
    after: '。',
  },
};
