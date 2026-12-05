import care from '../../../content/i18n/zh/care.json' with { type: 'json' };
// A condition's page: what it feels like, what home devices show, and where to go in a hospital.
export const disease = {
  /** Body parts in running text, where only the first starts a sentence. */
  places: (names: readonly string[]) => names.join('、'),
  alsoCalled: (alias: string) => `也叫${alias}`,
  viewerPain: (name: string, card: string, where: string) => `三维人体：${name}的痛，${card}，在${where}`,
  viewerRegions: (name: string, where: string) => `三维人体：${name}常涉及的部位，${where}`,
  switchPains: '切换这种病的几种痛',
  regionsTag: '常涉及的部位',
  regionsLine: (where: string) => `${where}。这个病通常不以疼痛为主。`,
  symptoms: '常见症状',
  signs: '还要知道',
  devices: '手表和家用设备能看到什么',
  measuresDirectly: (devices: string) => `直接测：${devices}`,
  hintsOnly: (devices: string) => `供参考：${devices}`,
  vitalBands: '看数值怎么分段 →',
  reading: '想读得更深',
  msdConsumer: '默沙东诊疗手册 · 大众版',
  msdConsumerNote: '写给普通读者',
  msdProfessional: '默沙东诊疗手册 · 专业版',
  msdProfessionalNote: '诊断标准、鉴别、治疗',
  hospital: '先看急症信号，再看挂号和检查',
  departments: '挂号科室',
  /** Emergency listed after the usual department, for when the pain is bad. */
  severePain: (department: string) => `有急症信号 · ${department}`,
  exams: '医生通常会安排',
  ambulanceWarning: '出现以下信号，立即拨打 {emergencyNumber}',
  redFlags: `任何一条都要马上处理。疑似心梗、卒中、肺栓塞或主动脉夹层，立即拨打 ${care.emergencyNumber}。`,
  seeDoctorSoon: '出现这些，尽快看医生',
  related: '同一部位的其他病',
};
