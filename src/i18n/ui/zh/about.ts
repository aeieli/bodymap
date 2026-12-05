import care from '../../../content/i18n/zh/care.json' with { type: 'json' };
export interface AboutCounts {
  diseases: number;
  symptoms: number;
  departments: number;
  exams: number;
  painTypes: number;
  vitals: number;
}

// The about page: who makes the site, how the content is written, review status, disclaimer and contact.
export const about = {
  title: '关于本站：谁在做、内容怎么写、免责声明',
  description:
    '身体信号图鉴由 Safafish 制作，是不能代替诊断的医学科普网站。这里说明内容来自哪些来源、怎样转述和核对、医生审核到了哪一步、哪些事不能靠本站判断，以及发现错误时怎么联系我们。',
  heading: '关于身体信号图鉴',
  intro:
    '身体信号图鉴把疼痛和别的不舒服画在三维人体上，帮你看懂它可能和哪些常见病有关、该挂哪个科、医生一般会安排哪些检查，以及哪些情况要马上去急诊。它是医学科普，不能代替医生诊断。',
  who: {
    heading: '谁在做',
    before: '本站由 ',
    after: (c: AboutCounts) =>
      ` 制作和维护，网址是 bodymap.safafish.com。目前收录 ${c.diseases} 种常见病、${c.symptoms} 个症状、${c.departments} 个挂号科室、${c.exams} 项检查、${c.painTypes} 个疼痛术语和 ${c.vitals} 项身体数值。`,
  },
  method: {
    heading: '内容是怎么写的',
    sources: {
      lead: '先找来源。',
      before:
        '每种病、每个疼痛术语和每项数值都依据公开的医学资料，主要是英国国家医疗服务体系（NHS）的健康页面和默沙东诊疗手册大众版，少数来自美国心脏协会和 MedlinePlus。每页底部列出它用到的来源，',
      link: '全部来源',
      after: '集中在一页。',
    },
    steps: [
      {
        lead: '用自己的话转述。',
        text: '文字是本站根据来源重新写的，用平常说的话，医学名词只放在后面作补充。我们用脚本把中文内容和它引用的中文来源逐句对照，连续 16 个字以上相同的句子会被找出来重写。',
      },
      care.copy.organization,
      {
        lead: '症状、科室和检查页从疾病页汇总。',
        text: '“胸痛是怎么回事”这类页面列出的病、科室、检查和急症信号，都来自本站的疾病页，并写明每条出自哪种病，不另外编写。',
      },
      {
        lead: '只在内容变了时更新日期。',
        text: '每页的“最后更新”是这一页用到的内容最后一次改动的日期，改版面不算。',
      },
    ],
  },
  review: {
    heading: '医生审核',
    checklist:
      `所有内容都整理成一份给医生的审核清单：每种病的症状、挂号科室、检查顺序、紧急程度、要马上打 ${care.emergencyNumber} 的信号和要尽快看医生的情况，逐条打勾或写明改法。编写时拿不准的地方也记在清单里，请医生重点核对。`,
    /** `notice` is the line unreviewed pages carry. */
    none: (notice: string) => `目前还没有医生完成审核，所以每页都写着“${notice}”。审核完成的页面会写明审核医生的姓名、职称和审核日期。`,
    some: (n: number, notice: string) => `目前有 ${n} 个页面经过医生审核，这些页面写明了审核医生的姓名、职称和审核日期；其他页面写着“${notice}”。`,
  },
  disclaimer: {
    heading: '免责声明',
    items: [
      '本站内容是医学科普，帮你了解常见病的一般情况，不能用来给自己诊断，也不能代替医生面诊。',
      '同一个症状可能来自很多病，本站只收录了一部分常见病。没在本站找到的病，不代表可以排除。',
      `突然胸痛或胸口压迫感、呼吸困难、晕倒、一侧脸歪或手脚无力、说话不清，或头部、胸部或背部突然剧痛，任何一项都要立即拨打 ${care.emergencyNumber}，不要自己开车。 其他急症信号也要按页面提示立即就医。`,
      '用药、检查和治疗请听医生的安排。家里的血压计、血氧仪和手表读数只能作参考。',
    ],
  },
  contact: {
    heading: '联系我们',
    before: '发现内容有错，或者有看不懂的地方，请写信到 ',
    after: '，写上页面网址和你看到的问题。我们不回答个人病情咨询，身体不舒服请去医院。',
  },
  model: {
    before: '页面上的三维人体改编自开源解剖模型 Z-Anatomy 和 BodyParts3D。许可和署名见',
    after: '。',
  },
};
