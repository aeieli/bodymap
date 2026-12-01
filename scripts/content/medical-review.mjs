// Generates docs/medical-review.md, the checklist a clinician works through before the content ships.
//
//   node scripts/content/medical-review.mjs
//
// The checklist is derived from src/content so it cannot drift from what the site shows;
// a test fails when the committed file is stale.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CHAPTER_IDS, CHAPTER_ZH } from '../../src/domain/chapters.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
export const OUTPUT = `${root}docs/medical-review.md`;

const SEVERITY_ZH = { low: '偏低', normal: '正常', elevated: '偏高', high: '高', critical: '危急' };

const checklist = (items) => items.map((item) => `- [ ] ${item}`);
const sourceLines = (sources) => sources.map((s) => `- ${s.title}: ${s.url}`);

function block(heading, lines) {
  return lines.length === 0 ? [] : [`**${heading}**`, '', ...lines, ''];
}

function diseaseSection(disease) {
  return [
    `### ${disease.zh}（\`${disease.id}\`）`,
    '',
    ...block('需确认的说明', checklist(disease.review)),
    ...block('立即就医信号（拨打 120 或去急诊）', checklist(disease.redFlags)),
    ...(disease.redFlags.length === 0 ? ['**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。', ''] : []),
    ...block('尽快就医', checklist(disease.seeDoctorSoon)),
    ...block('来源', sourceLines(disease.sources)),
  ];
}

function painTypeSection(painType) {
  return [
    `### ${painType.zh}（\`${painType.id}\`）`,
    '',
    ...block('需确认的说明', checklist(painType.review)),
    ...(painType.review.length === 0 ? ['需确认的说明：无。请通读定义和机制。', ''] : []),
    ...block('来源', sourceLines(painType.sources)),
  ];
}

function vitalSection(vital) {
  return [
    `### ${vital.zh}（\`${vital.id}\`）`,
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

export function renderMedicalReview({ painTypes, diseases, vitals }) {
  const lines = [
    '# 医学审核清单',
    '',
    '本文件由 `node scripts/content/medical-review.mjs` 从 `src/content/` 生成，不要手改。内容改动后重新生成。',
    '',
    '请审核医生逐条确认：每条打勾表示内容正确、适合给普通读者看；不正确的请在条目后写明改法。“需确认的说明”是编写时记录的存疑点，不在网站上显示；“立即就医信号”和“尽快就医”会原样显示在疾病页上。',
    '',
    `共 ${diseases.length} 种疾病、${painTypes.length} 种疼痛类型、${vitals.length} 项体征。`,
    '',
  ];
  for (const chapter of CHAPTER_IDS) {
    const inChapter = diseases.filter((d) => d.chapter === chapter);
    if (inChapter.length === 0) continue;
    lines.push(`## ${CHAPTER_IDS.indexOf(chapter) + 1}. ${CHAPTER_ZH[chapter]}`, '');
    for (const disease of inChapter) lines.push(...diseaseSection(disease));
  }
  lines.push('## 疼痛类型', '');
  for (const painType of painTypes) lines.push(...painTypeSection(painType));
  lines.push('## 体征', '');
  for (const vital of vitals) lines.push(...vitalSection(vital));
  return `${lines.join('\n').trimEnd()}\n`;
}

export function readContent() {
  const read = (name) => JSON.parse(readFileSync(`${root}src/content/${name}.json`, 'utf8'));
  return { painTypes: read('pain-types'), diseases: read('diseases'), vitals: read('vitals') };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(OUTPUT, renderMedicalReview(readContent()));
  console.log(`wrote ${OUTPUT}`);
}
