// Generates docs/medical-review.md, the checklist a clinician works through before the content ships.
//
//   node scripts/content/medical-review.mjs
//
// The checklist is derived from src/content so it cannot drift from what the site shows;
// a test fails when the committed file is stale.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CHAPTER_IDS, CHAPTER_ZH } from '../../src/domain/chapters.ts';
import { DEPARTMENT_ZH } from '../../src/domain/departments.ts';
import { SYMPTOM_GROUP_ZH } from '../../src/domain/types.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
export const OUTPUT = `${root}docs/medical-review.md`;

const SEVERITY_ZH = { low: '偏低', normal: '正常', elevated: '偏高', high: '高', critical: '危急' };
const URGENCY_ZH = { emergency: '立即（拨打 120 或去急诊）', soon: '尽快（一两天内）', routine: '普通门诊' };
const yesNo = (value) => (value ? '是' : '否');

const checklist = (items) => items.map((item) => `- [ ] ${item}`);
const sourceLines = (sources) => sources.map((s) => `- ${s.title}: ${s.url}`);

function block(heading, lines) {
  return lines.length === 0 ? [] : [`**${heading}**`, '', ...lines, ''];
}

function diseaseSection(disease, symptomZh, examZh) {
  return [
    `### ${disease.name}（\`${disease.id}\`）`,
    '',
    ...block('需确认的说明', checklist(disease.review)),
    ...block('症状（会出现在症状查病的结果里）', checklist(disease.symptoms.map((s) => (s.note ? `${symptomZh.get(s.symptom)}：${s.note}` : symptomZh.get(s.symptom))))),
    ...block(
      '就诊',
      checklist([
        `紧急程度：${URGENCY_ZH[disease.urgency]}`,
        `挂号科室（按先后）：${disease.departments.map((d) => DEPARTMENT_ZH[d]).join('、')}`,
        `常做检查（常先做的在前）：${disease.exams.map((e) => examZh.get(e)).join('、')}`,
      ]),
    ),
    ...block('立即就医信号（拨打 120 或去急诊）', checklist(disease.redFlags)),
    ...(disease.redFlags.length === 0 ? ['**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。', ''] : []),
    ...block('尽快就医', checklist(disease.seeDoctorSoon)),
    ...block('来源', sourceLines(disease.sources)),
  ];
}

function painTypeSection(painType) {
  return [
    `### ${painType.name}（\`${painType.id}\`）`,
    '',
    `大白话（查询页给普通人看的说法，请确认没有说错）：${painType.plain.short}；卡片两行：${painType.plain.card.join(' / ')}`,
    '',
    ...block('需确认的说明', checklist(painType.review)),
    ...(painType.review.length === 0 ? ['需确认的说明：无。请通读定义和机制。', ''] : []),
    ...block('来源', sourceLines(painType.sources)),
  ];
}

function vitalSection(vital) {
  return [
    `### ${vital.name}（\`${vital.id}\`）`,
    '',
    `分段依据：${vital.standard}`,
    '',
    ...block(
      '分段与感受',
      checklist(vital.bands.map((b) => `${b.label}（${SEVERITY_ZH[b.severity]}）：${b.range}。感受：${b.feelings.join('、') || '无'}`)),
    ),
    ...block('需确认的说明', checklist(vital.review)),
    ...block('来源', sourceLines(vital.sources)),
  ];
}

function symptomLine(symptom) {
  return `${symptom.name}（${SYMPTOM_GROUP_ZH[symptom.group]}）：别名 ${symptom.aliases.join('、') || '无'}`;
}

function examLine(exam) {
  return `${exam.name}：${exam.plain}（有创：${yesNo(exam.invasive)}；有辐射：${yesNo(exam.radiation)}）`;
}

export function renderMedicalReview({ painTypes, symptoms, exams, diseases, vitals }) {
  const symptomZh = new Map(symptoms.map((s) => [s.id, s.name]));
  const examZh = new Map(exams.map((e) => [e.id, e.name]));
  const lines = [
    '# 医学审核清单',
    '',
    '本文件由 `node scripts/content/medical-review.mjs` 从 `src/content/` 生成，不要手改。内容改动后重新生成。',
    '',
    '请审核医生逐条确认：每条打勾表示内容正确、适合给普通读者看；不正确的请在条目后写明改法。“需确认的说明”是编写时记录的存疑点，不在网站上显示；“立即就医信号”和“尽快就医”会原样显示在疾病页上。',
    '',
    `共 ${diseases.length} 种疾病、${symptoms.length} 个症状、${exams.length} 项检查、${painTypes.length} 种疼痛类型、${vitals.length} 项体征。`,
    '',
    '每种病的挂号科室、常做检查和紧急程度按国内门诊习惯填写，来源依据写在该病的“需确认的说明”里；没有写依据的，是编写时按常规做法填的，请重点核对。',
    '',
  ];
  for (const chapter of CHAPTER_IDS) {
    const inChapter = diseases.filter((d) => d.chapter === chapter);
    if (inChapter.length === 0) continue;
    lines.push(`## ${CHAPTER_IDS.indexOf(chapter) + 1}. ${CHAPTER_ZH[chapter]}`, '');
    for (const disease of inChapter) lines.push(...diseaseSection(disease, symptomZh, examZh));
  }
  lines.push('## 症状', '', '别名是读者搜索时可能输入的说法，请确认没有会把人引错方向的词。', '', ...checklist(symptoms.map(symptomLine)), '');
  lines.push('## 检查项目', '', '“说明”会原样显示在网站上。', '', ...checklist(exams.map(examLine)), '');
  lines.push('## 疼痛类型', '');
  for (const painType of painTypes) lines.push(...painTypeSection(painType));
  lines.push('## 体征', '');
  for (const vital of vitals) lines.push(...vitalSection(vital));
  return `${lines.join('\n').trimEnd()}\n`;
}

export function readContent() {
  const read = (name) => JSON.parse(readFileSync(`${root}src/content/${name}.json`, 'utf8'));
  return {
    painTypes: read('pain-types'),
    symptoms: read('symptoms'),
    exams: read('exams'),
    diseases: read('diseases'),
    vitals: read('vitals'),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(OUTPUT, renderMedicalReview(readContent()));
  console.log(`wrote ${OUTPUT}`);
}
