// Generates docs/medical-review.md, the checklist a clinician works through before the content ships, and one
// docs/medical-review-<code>.md per further translation (French, Spanish, German, Japanese, Korean).
//
//   node scripts/content/medical-review.mjs
//
// The checklist is derived from src/content so it cannot drift from what the site shows;
// a test fails when the committed file is stale.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolveDiseaseCare } from '../../src/domain/care.ts';
import { CHAPTER_IDS } from '../../src/domain/chapters.ts';
import { doctor as doctorDe } from '../../src/i18n/ui/de/doctor.ts';
import { doctor as doctorEn } from '../../src/i18n/ui/en/doctor.ts';
import { doctor as doctorEs } from '../../src/i18n/ui/es/doctor.ts';
import { doctor as doctorFr } from '../../src/i18n/ui/fr/doctor.ts';
import { doctor as doctorJa } from '../../src/i18n/ui/ja/doctor.ts';
import { doctor as doctorKo } from '../../src/i18n/ui/ko/doctor.ts';
import { doctor } from '../../src/i18n/ui/zh/doctor.ts';
import { terms } from '../../src/i18n/ui/zh/terms.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
export const OUTPUT = `${root}docs/medical-review.md`;

/** The translations after English, each reviewed in its own file against the Chinese and English checklists. */
export const TRANSLATIONS = [
  { code: 'fr', name: 'French', doctor: doctorFr },
  { code: 'es', name: 'Spanish', doctor: doctorEs },
  { code: 'de', name: 'German', doctor: doctorDe },
  { code: 'ja', name: 'Japanese', doctor: doctorJa },
  { code: 'ko', name: 'Korean', doctor: doctorKo },
];
export const translationOutput = (code) => `${root}docs/medical-review-${code}.md`;

const yesNo = (value) => (value ? '是' : '否');

const checklist = (items) => items.map((item) => `- [ ] ${item}`);
const sourceLines = (sources) => sources.map((s) => `- ${s.title}: ${s.url}`);

function block(heading, lines) {
  return lines.length === 0 ? [] : [`**${heading}**`, '', ...lines, ''];
}

function courseText({ severity: { min, max }, onset, duration }) {
  const level = min === max ? `${min}` : `${min}–${max}`;
  return `痛的程度 ${level} 分；${terms.onset[onset]}；${duration.map((d) => terms.duration[d]).join('、')}`;
}

function conditionRoutes(conditionalCare) {
  return conditionalCare?.map(({ condition, care }) => [condition, care.timeframe, care.steps.map((step) => step.label).join(' → ')].join(' · '));
}

function diseaseSection(disease, symptomZh, examZh, painTypeZh, care) {
  const route = resolveDiseaseCare(disease.careRoute, care, doctor.hospitalTeam);
  return [
    `### ${disease.name}（\`${disease.id}\`）`,
    '',
    ...block('需确认的说明', checklist(disease.review)),
    ...block('症状（会出现在症状查病的结果里）', checklist(disease.symptoms.map((s) => (disease.symptomNotes[s.symptom] ? `${symptomZh.get(s.symptom)}：${disease.symptomNotes[s.symptom]}` : symptomZh.get(s.symptom))))),
    ...block('疼痛（程度按 0–10 分；怎么开始的；痛了多久）', checklist(disease.pain.map((p) => `${painTypeZh.get(p.painType)}：${courseText(p)}`))),
    ...block(
      '整个病的病程（来源没写疼痛性质，按整个病估计，待医生审核；按症状查的三问用它排序）',
      disease.course ? checklist([`估计值：${courseText(disease.course)}`]) : [],
    ),
    ...block(
      '就诊',
      checklist([
        ...(conditionRoutes(route.conditionalCare) ?? [
          `紧急程度：${route.care.timeframe}`,
          `挂号科室（按先后）：${route.care.steps.map((s) => s.label).join('、')}`,
        ]),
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
    ...block('血压判定规则', vital.bpRule ? checklist([JSON.stringify(vital.bpRule)]) : []),
    '',
    ...block(
      '分段与感受',
      checklist(vital.bands.map((b) => `${b.label}（${terms.severity[b.severity]}）：${b.range}。感受：${b.feelings.join('、') || '无'}${b.action ? `。处置：${b.action.text}` : ''}`)),
    ),
    ...block('需确认的说明', checklist(vital.review)),
    ...block('来源', sourceLines(vital.sources)),
  ];
}

function symptomLine(symptom) {
  return `${symptom.name}（${terms.symptomGroups[symptom.group]}）：别名 ${symptom.aliases.join('、') || '无'}`;
}

function examLine(exam) {
  return `${exam.name}：${exam.plain}（有创：${yesNo(exam.invasive)}；有辐射：${yesNo(exam.radiation)}）`;
}

// The English overlay as the English pages show it. Each item is the English for the Chinese item in the same place
// above; a reviewer checks that it says the same thing and reads naturally.
const EN_URGENCY = { emergency: 'now (call emergency services or go to the emergency department)', soon: 'soon (within a day or two)', routine: 'routine appointment' };

const ENGLISH_INTRO = [
  '## English text (awaiting clinician review)',
  '',
  'The English pages show the text below, written from the Chinese above and the English sources each record lists. No clinician has reviewed it yet. Check country guidance against the sources for the US edition and shared concepts against the Chinese; write corrections after the item. Translator notes on uncertain terms are in `docs/i18n.md`.',
  '',
];

function translationIntro(code, name) {
  return [
    `# Medical review checklist: ${name}`,
    '',
    `Generated by \`node scripts/content/medical-review.mjs\` from \`src/content/i18n/${code}/\`; do not edit by hand. The ${name} pages (\`/${code}/\`) show the text below. It was translated from the English with the help of language models and checked by a second model for urgency, negation, body side and list meaning, but no clinician has reviewed it. Check local guidance against the sources for this country, and shared concepts against \`docs/medical-review.md\`. Check that the text reads naturally for a lay reader; write corrections after the item. Translator notes are in \`docs/i18n.md\`.`,
    '',
  ];
}

// en is the overlay of one language; doctorText its general pain-term advice; intro the heading lines.
function englishSection({ painTypes, symptoms, exams, diseases, vitals }, en, doctorText = doctorEn, intro = ENGLISH_INTRO) {
  const lines = [...intro];
  const symptomName = new Map(symptoms.map((s) => [s.id, en.symptoms[s.id].name]));
  for (const disease of diseases) {
    const o = en.diseases[disease.id];
    const route = resolveDiseaseCare(o.careRoute, en.care, doctorText.hospitalTeam);
    lines.push(
      `### ${o.name} (\`${disease.id}\`)`,
      '',
      ...block('Care', checklist(conditionRoutes(route.conditionalCare) ?? [route.care.timeframe, route.care.steps.map((s) => s.label).join(' → ')])),
      ...block('Tests in order', checklist(o.exams.map((id) => en.exams[id].name))),
      ...block('Symptom notes', checklist(Object.entries(o.symptomNotes).map(([id, note]) => `${symptomName.get(id)}: ${note}`))),
      ...block('Signs', checklist(o.signs)),
      ...block(`Get help ${EN_URGENCY.emergency}`, checklist(o.redFlags)),
      ...block('See a doctor soon', checklist(o.seeDoctorSoon)),
      ...block('Sources', sourceLines(o.sources)),
    );
  }
  lines.push('### Pain types', '');
  for (const painType of painTypes) {
    const o = en['pain-types'][painType.id];
    lines.push(
      `#### ${o.name} (\`${painType.id}\`)`,
      '',
      ...checklist([
        `Everyday words: ${o.plain.short}; card: ${o.plain.card.join(' / ')}`,
        `Definition: ${o.definition}`,
        `Mechanism: ${o.mechanism}`,
        `Examples: ${o.examples.join('; ')}`,
        ...(o.variants ? [`Variants: ${o.variants.join('; ')}`] : []),
      ]),
      '',
    );
  }
  lines.push('### Body readings', '');
  for (const vital of vitals) {
    const o = en.vitals[vital.id];
    lines.push(
      `#### ${o.name} (\`${vital.id}\`)`,
      '',
      `Unit: ${[o.unit, o.secondaryUnit].filter(Boolean).join(' / ')}. Standard: ${o.standard}`,
      '',
      ...block('Bands', checklist(o.bands.map((b) => `${b.label}: ${b.range}. Feels like: ${b.feelings.join(', ') || 'nothing'}${b.action ? `. Action: ${b.action.text}` : ''}`))),
      ...block('BP rule', o.bpRule ? checklist([JSON.stringify(o.bpRule)]) : []),
      ...block('Sources', sourceLines(o.sources)),
      ...block('Notes', checklist(o.notes)),
      ...block('Devices', checklist(o.devices.map((d) => `${d.name}: ${d.feature}. ${d.notes}`))),
    );
  }
  lines.push(
    '### General signs on pain terms without a condition',
    '',
    ...block(`Get help ${EN_URGENCY.emergency}`, checklist(doctorText.general.emergency)),
    ...block('See a doctor soon', checklist(doctorText.general.soon)),
  );
  lines.push('### Symptoms', '', ...checklist(symptoms.map((s) => `${en.symptoms[s.id].name}: also searched as ${en.symptoms[s.id].aliases.join(', ')}`)), '');
  for (const symptom of symptoms.filter((s) => en.symptoms[s.id].safety)) {
    const o = en.symptoms[symptom.id].safety;
    lines.push(
      `#### ${en.symptoms[symptom.id].name}: emergency signs for causes this site does not cover (\`${symptom.id}\`)`,
      '',
      ...block(`Get help ${EN_URGENCY.emergency}`, checklist(o.redFlags)),
      ...block('Sources', sourceLines(o.sources)),
    );
  }
  lines.push('### Medical tests', '', ...checklist(exams.map((e) => `${en.exams[e.id].name}: ${en.exams[e.id].plain}`)), '');
  return lines;
}

export function renderMedicalReview(content, en) {
  const { painTypes, symptoms, exams, diseases, vitals } = content;
  const symptomZh = new Map(symptoms.map((s) => [s.id, s.name]));
  const examZh = new Map(exams.map((e) => [e.id, e.name]));
  const painTypeZh = new Map(painTypes.map((p) => [p.id, p.name]));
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
    lines.push(`## ${CHAPTER_IDS.indexOf(chapter) + 1}. ${terms.chapters[chapter]}`, '');
    for (const disease of inChapter) lines.push(...diseaseSection(disease, symptomZh, examZh, painTypeZh, content.care));
  }
  lines.push('## 症状', '', '别名是读者搜索时可能输入的说法，请确认没有会把人引错方向的词。', '', ...checklist(symptoms.map(symptomLine)), '');
  lines.push(
    '### 症状页自带的急诊信号',
    '',
    '这些信号针对本站没有收录的病，写在症状上（`safety`），排在症状页急诊信号的最前面，不标病名。',
    '',
  );
  for (const symptom of symptoms.filter((s) => s.safety)) {
    lines.push(
      `#### ${symptom.name}（\`${symptom.id}\`）`,
      '',
      ...block('需确认的说明', checklist(symptom.safety.review)),
      ...block('立即就医信号（拨打 120 或去急诊）', checklist(symptom.safety.redFlags)),
      ...block('来源', sourceLines(symptom.safety.sources)),
    );
  }
  lines.push('## 检查项目', '', '“说明”会原样显示在网站上。', '', ...checklist(exams.map(examLine)), '');
  lines.push('## 疼痛类型', '');
  for (const painType of painTypes) lines.push(...painTypeSection(painType));
  lines.push('## 体征', '');
  for (const vital of vitals) lines.push(...vitalSection(vital));
  lines.push(
    '## 通用就医信号',
    '',
    `本站没有收录对应疾病的疼痛类型页（${painTypes.filter((p) => !diseases.some((d) => d.pain.some((x) => x.painType === p.id))).map((p) => p.name).join('、')}）显示下面这些信号，代替从疾病页汇总的信号。文字在 \`src/i18n/ui/zh/doctor.ts\`。`,
    '',
    ...block('立即就医信号（拨打 120 或去急诊）', checklist(doctor.general.emergency)),
    ...block('尽快就医', checklist(doctor.general.soon)),
  );
  lines.push(...englishSection(content, en));
  return `${lines.join('\n').trimEnd()}\n`;
}

export function readContent() {
  const read = (name) => JSON.parse(readFileSync(`${root}src/content/${name}.json`, 'utf8'));
  return {
    care: read('i18n/zh/care'),
    painTypes: read('pain-types'),
    symptoms: read('symptoms'),
    exams: read('exams'),
    diseases: read('diseases'),
    vitals: read('vitals'),
  };
}

/** One language's checklist file, in the layout of the English section. */
export function renderTranslationReview(content, overlay, { code, name, doctor: doctorText }) {
  return `${englishSection(content, overlay, doctorText, translationIntro(code, name)).join('\n').trimEnd()}\n`;
}

/** The English overlay files, by collection. */
export function readEnglish() {
  return readOverlay('en');
}

/** A language's overlay files, by collection. */
export function readOverlay(code) {
  const read = (name) => JSON.parse(readFileSync(`${root}src/content/i18n/${code}/${name}.json`, 'utf8'));
  return { care: read('care'), diseases: read('diseases'), symptoms: read('symptoms'), 'pain-types': read('pain-types'), vitals: read('vitals'), exams: read('exams') };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const content = readContent();
  writeFileSync(OUTPUT, renderMedicalReview(content, readEnglish()));
  console.log(`wrote ${OUTPUT}`);
  for (const language of TRANSLATIONS) {
    const output = translationOutput(language.code);
    writeFileSync(output, renderTranslationReview(content, readOverlay(language.code), language));
    console.log(`wrote ${output}`);
  }
}
