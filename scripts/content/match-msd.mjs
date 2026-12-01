// Matches each disease to its MSD Manual (msdmanuals.cn) consumer and professional topic and writes
// the result into the disease's `msd` field. Rerunnable: the output depends only on the inputs.
//
//   node scripts/content/match-msd.mjs                 # update src/content/diseases.json
//   node scripts/content/match-msd.mjs --dry FILE      # print the match table for FILE, write nothing
//
// The table prints the best and runner-up topic per edition so every match can be checked by eye.
// Matches judged wrong by that check are fixed in PINNED, not by tuning the scorer.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const INDEX = `${root}research/msd-index.json`;
const MIN_SCORE = 45;

// Extra search terms where the disease's own zh/en names differ from MSD's wording.
const TERMS = {
  angina: ['心绞痛', 'Stable Angina'],
  'myocardial-infarction': ['急性冠状动脉综合征', '心肌梗死'],
  'atrial-fibrillation': ['心房颤动和心房扑动', '心房颤动'],
  'deep-vein-thrombosis': ['深静脉血栓形成'],
  'common-cold': ['普通感冒'],
  pneumonia: ['肺炎概述', '社区获得性肺炎'],
  copd: ['慢性阻塞性肺疾病', '慢性阻塞性肺病'],
  'peptic-ulcer': ['消化性溃疡'],
  gerd: ['胃食管反流病', '胃食管反流性疾病'],
  ibs: ['肠易激综合征'],
  'gallstones-cholecystitis': ['胆结石', '胆石症', '急性胆囊炎'],
  'kidney-stone': ['尿路结石', '结石'],
  uti: ['尿路感染概述', '尿路感染介绍', '膀胱感染'],
  'lumbar-disc-herniation': ['椎间盘突出', '坐骨神经痛'],
  'cervical-spondylosis': ['颈椎病', '颈椎关节强直'],
  'frozen-shoulder': ['冻结肩', '粘连性关节囊炎'],
  'knee-osteoarthritis': ['骨关节炎'],
  'plantar-fasciitis': ['足底筋膜炎', '足底筋膜病'],
  'tennis-elbow': ['网球肘', '外上髁炎'],
  'low-back-strain': ['腰痛', '下背部痛'],
  migraine: ['偏头痛', '偏头疼'],
  'tension-headache': ['紧张型头痛', '紧张性头痛'],
  stroke: ['卒中概述', '缺血性卒中'],
  'herpes-zoster': ['带状疱疹'],
  'postherpetic-neuralgia': ['带状疱疹后遗神经痛', '疱疹后神经痛'],
  bppv: ['良性阵发性位置性眩晕'],
  'bells-palsy': ['贝尔氏麻痹', '贝尔麻痹', '面神经麻痹'],
  'type-2-diabetes': ['糖尿病'],
  hyperthyroidism: ['甲状腺功能亢进症'],
  'iron-deficiency-anaemia': ['缺铁性贫血'],
  'acute-otitis-media': ['中耳炎（急性）', '急性中耳炎', '中耳炎'],
  tonsillitis: ['扁桃体咽炎', '扁桃体炎'],
  sinusitis: ['鼻窦炎'],
  'acute-angle-closure-glaucoma': ['闭角型青光眼', '青光眼'],
  conjunctivitis: ['结膜炎', '感染性结膜炎'],
  dysmenorrhea: ['痛经'],
  'obstructive-sleep-apnoea': ['阻塞性睡眠呼吸暂停'],
  'osteoporotic-vertebral-fracture': ['脊柱压缩性骨折', '椎体压缩性骨折'],
  coccydynia: ['尾骨区域疼痛'],
  'breast-pain': ['乳腺痛'],
  gastroenteritis: ['胃肠炎概述'],
  'ruptured-spleen': ['脾损伤'],
  'greater-trochanteric-pain': ['黏液囊炎', '滑囊炎'],
};

// Eye-checked corrections: topic URL, or null when no topic in that edition fits.
const PINNED = {
  // MSD has no frozen-shoulder topic; the scorer's best consumer hit is the generic "关节" page.
  'frozen-shoulder': { consumer: null, professional: null },
  // No topic on upper or middle back muscle strain; the scorer's best hit is the generic "肌肉" page.
  'back-muscle-strain': { consumer: null, professional: null },
  // No intercostal neuralgia topic; the scorer's best hit is the generic "神经" page.
  'intercostal-neuralgia': { consumer: null, professional: null },
  // No acute torticollis topic. 先天性斜颈 and 颈部肌张力障碍 are other diseases; the neck pain pages cover it.
  torticollis: {
    consumer: 'https://www.msdmanuals.cn/home/Bone-Joint-and-Muscle-Disorders/Low-Back-and-Neck-Pain/Neck-Pain',
    professional:
      'https://www.msdmanuals.cn/professional/Musculoskeletal-and-Connective-Tissue-Disorders/Neck-and-Back-Pain/Overview-of-Neck-and-Back-Pain',
  },
  // The professional edition has no gastroenteritis overview; the term's "概述" otherwise matches an unrelated overview.
  gastroenteritis: { professional: null },
  // MSD has no meralgia paraesthetica topic; the scorer's best hit is the generic "神经" page.
  'meralgia-paraesthetica': { consumer: null, professional: null },
  // Non-specific low back pain has no professional topic of its own; the overview covers it.
  'low-back-strain': {
    professional:
      'https://www.msdmanuals.cn/professional/Musculoskeletal-and-Connective-Tissue-Disorders/Neck-and-Back-Pain/Overview-of-Neck-and-Back-Pain',
  },
};

const PAEDIATRIC = /\/(Children-s-Health-Issues|Pediatrics)\//;
const DRUG_TOPIC = /药物|Medication/;

const squash = (s) => s.replace(/\s+/g, '').toLowerCase();
// Titles carry abbreviations in brackets ("胃食管反流病 (GERD)"); synonyms are wholly bracketed, so only titles drop them.
const normalize = (s) => squash(s.replace(/[（(][^）)]*[）)]/g, ''));

function termsFor(disease) {
  const zhParts = disease.name.split(/[（）()、，与和]/).map((s) => s.trim()).filter((s) => s.length >= 2);
  const enParts = disease.en.split(/[():,]/).map((s) => s.trim()).filter((s) => s.length >= 4);
  return [...new Set([...(TERMS[disease.id] ?? []), ...zhParts, ...enParts])];
}

function scoreTopic(topic, term) {
  const t = normalize(term);
  const title = normalize(topic.title);
  const en = normalize(topic.en);
  if (title === t || en === t) return 100;
  let best = 0;
  if (title.includes(t)) best = Math.max(best, 75 - (title.length - t.length));
  if (t.includes(title) && title.length >= 2) best = Math.max(best, 60 - (t.length - title.length));
  if (en.includes(t) && t.length >= 4) best = Math.max(best, 70 - (en.length - t.length) / 2);
  if (squash(topic.synonyms).includes(t)) best = Math.max(best, 60);
  if (topic.keywords.some((k) => normalize(k) === t)) best = Math.max(best, 45);
  return best;
}

function rank(topics, terms) {
  return topics
    .map((topic) => {
      // Earlier terms are the more specific names, so they weigh more.
      let score = Math.max(...terms.map((term, i) => scoreTopic(topic, term) * (1 - 0.04 * i)));
      if (PAEDIATRIC.test(topic.url)) score -= 30;
      if (DRUG_TOPIC.test(topic.title)) score -= 30;
      return { topic, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

function topicsOf(edition) {
  return edition.sections.flatMap((s) => s.chapters.flatMap((c) => c.topics));
}

function match(disease, editions) {
  const terms = termsFor(disease);
  const result = {};
  const report = {};
  for (const [name, topics] of editions) {
    const ranked = rank(topics, terms);
    const [best, second] = ranked;
    const pinned = PINNED[disease.id]?.[name];
    const auto = best && best.score >= MIN_SCORE ? best.topic.url : null;
    result[name] = pinned !== undefined ? pinned : auto;
    report[name] = { best, second, pinned: pinned !== undefined };
  }
  return { msd: { consumer: result.consumer, professional: result.professional }, report };
}

function fmt(r) {
  if (!r) return '-';
  return `${r.score.toFixed(0)} ${r.topic.title} <${r.topic.url.replace('https://www.msdmanuals.cn', '')}>`;
}

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const file = args.find((a) => a !== '--dry') ?? `${root}src/content/diseases.json`;
const index = JSON.parse(readFileSync(INDEX, 'utf8'));
const editions = [
  ['consumer', topicsOf(index.consumer)],
  ['professional', topicsOf(index.professional)],
];
const diseases = JSON.parse(readFileSync(file, 'utf8'));

let matched = 0;
const unmatched = [];
for (const disease of diseases) {
  const { msd, report } = match(disease, editions);
  console.log(`\n${disease.id}  ${disease.name}`);
  for (const name of ['consumer', 'professional']) {
    const r = report[name];
    const tag = r.pinned ? 'PINNED' : 'auto  ';
    console.log(`  ${name.padEnd(12)} ${tag} -> ${msd[name] ?? 'null'}`);
    console.log(`  ${''.padEnd(12)} best   ${fmt(r.best)}`);
    console.log(`  ${''.padEnd(12)} second ${fmt(r.second)}`);
    if (msd[name]) matched++;
    else unmatched.push(`${disease.id} (${name})`);
  }
  if (!dry) disease.msd = msd;
}

const total = diseases.length * 2;
console.log(`\nmatched ${matched}/${total} links (${((100 * matched) / total).toFixed(0)}%)`);
console.log(`unmatched: ${unmatched.join(', ') || 'none'}`);
if (!dry) writeFileSync(file, `${JSON.stringify(diseases, null, 2)}\n`);
