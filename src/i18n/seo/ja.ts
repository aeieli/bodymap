import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { shortName } from '../../lib/names';
import { LOCALES } from '../locales';
import { terms } from '../ui/ja/terms';
import { descriptionFrom, textLength as len } from './text';
import type { SeoCopy } from './types';

const LIMITS = LOCALES.ja;
const DEPARTMENTS = terms.departments;
const describe = (leads: readonly string[], ...details: readonly (readonly string[])[]) => descriptionFrom('ja', leads, ...details);
const fits = (candidates: readonly string[], fallback: string) =>
  candidates.find((c) => len(c) <= LIMITS.titleMax) ?? fallback;
const sentence = (text: string) => (/[。！？]$/.test(text) ? text : `${text}。`);
const firstSentence = (text: string) => sentence(text.split('。')[0]!);
const names = (diseases: readonly Disease[], n: number) => diseases.slice(0, n).map((d) => shortName(d.name)).join('、');

function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>): string {
  const base = shortName(disease.name);
  const name = fits([disease.name], base);
  const symptom = shortName(symptoms.get(disease.symptoms[0]!.symptom)!.name);
  const repeats = name.includes(symptom) || symptom.includes(base);
  const candidates = [
    ...(repeats ? [] : [
      `${name}：${symptom}などの症状・受診科と検査`,
      `${name}：${symptom}・受診科と検査`,
      `${base}：${symptom}・受診科と検査`,
    ]),
    `${name}：症状・受診する診療科と検査`,
    `${name}：症状・受診科と検査`,
    `${base}：症状・受診科と検査`,
    `${base}：受診科と主な検査`,
    `${base}の症状と検査`,
  ];
  return fits(candidates, base);
}

function diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>): string {
  const name = shortName(disease.name);
  const signs = disease.symptoms.slice(0, 3).map(({ symptom }) => {
    if (disease.id === 'acute-hepatitis' && symptom === 'urine-change') return '濃い茶色の尿';
    if (disease.id === 'diverticulitis' && symptom === 'gi-bleeding') return '血便';
    return shortName(symptoms.get(symptom)!.name);
  });
  const distinctSigns = signs.filter((s) => s !== name);
  const examNames = disease.exams.filter((id) => id !== 'physical-exam').slice(0, 2)
    .map((id) => shortName(exams.get(id)!.name));
  const allExams = examNames.length ? examNames : disease.exams.slice(0, 2).map((id) => shortName(exams.get(id)!.name));
  const departments = disease.departments.filter((id) => id !== 'emergency').slice(0, 2).map((id) => DEPARTMENTS[id]).join('や');
  const facts = disease.signs.map(firstSentence).filter((f) => len(f) >= 14);
  const emergency = disease.urgency === 'emergency';
  const emergencyAction = disease.id === 'subarachnoid-haemorrhage'
    ? '脳卒中（くも膜下出血を含む）が疑われるときは今すぐ119番（救急車）へ。'
    : `${name}が疑われるときは今すぐ119番（救急車）へ連絡してください。`;
  const baseLeads = distinctSigns.length
    ? [
        `${name}では${distinctSigns.join('、')}などがみられます。`,
        `${name}では${distinctSigns.slice(0, 2).join('、')}などが起こります。`,
      ]
    : [`${name}の症状の特徴や、医療機関での診察・検査の流れを解説しています。`];
  const leads = emergency ? baseLeads.map((lead) => `${lead}${emergencyAction}`) : baseLeads;
  const tests = allExams.map((_, i) => `主な検査は${allExams.slice(0, allExams.length - i).join('、')}などです。`);
  const care = departments ? [`受診科の目安は${departments}です。`] : [];
  return describe(
    leads,
    ...(emergency ? [facts, tests] : [tests, facts, care]),
    [disease.redFlags.length ? '緊急受診が必要なサインや早めの受診目安も掲載しています。' : '受診の目安や知っておきたいポイントをまとめています。'],
    ['3D人体図で症状が出やすい部位も確認できます。'],
  );
}

function painTitle(painType: PainType): string {
  const heading = `${painType.name}とは？どんな痛み`;
  return fits([`${painType.name}とは：${painType.plain.short}`, heading, `${painType.name}とは`], painType.name);
}

const PAIN_LEADS: Partial<Record<string, string>> = {
  allodynia: 'アロディニア（異痛症）では、軽く触れるなど本来は痛まない刺激でも痛みを感じます。',
  hyperalgesia: '痛覚過敏では、もともと痛い刺激に対して普段よりずっと強い痛みを感じます。',
  'rebound-tenderness': '反跳痛は、お腹をゆっくり押したあとに急に手を離した瞬間、より強く痛む現象です。',
  'referred-pain': '関連痛は、原因となる内臓から離れた体の表面に痛みを感じる現象です。',
};

function painDescription(painType: PainType, diseaseNames: readonly string[]): string {
  const first = firstSentence(painType.definition);
  const definition = PAIN_LEADS[painType.id] ?? (first.includes(painType.name) ? first : `${painType.name}とは、${first}`);
  const where = diseaseNames.length ? [`${diseaseNames.slice(0, 3).join('、')}などでみられます。`, `${diseaseNames[0]}などでみられます。`] : [];
  return describe(
    [definition, `${painType.name}の特徴や感じ方、起こる仕組みを3D人体アニメーションで解説します。`],
    where,
    ['3D人体アニメーションで痛みの広がり方を確認できます。'],
    ['感じ方や具体例を、似た種類の痛みと比較できます。'],
    ['日常の言葉で痛みを表した例も掲載しています。'],
  );
}

const VITAL_TOPICS: Partial<Record<string, { title: string; lead: string }>> = {
  'blood-pressure': {
    title: '血圧の正常範囲と高血圧・低血圧の目安',
    lead: '中国のガイドラインを中心に血圧の区分を紹介します。血圧が高くても、自覚症状がないことはよくあります。家庭で測るときの注意点や、測定値の見方も解説します。',
  },
  'heart-rhythm': {
    title: '心拍リズムと心房細動：症状と測定方法',
    lead: '脈が不規則になる心房細動について、伴うことがある症状や受診の目安、スマートウォッチで脈の乱れに気づく方法、機器の測定で分かることを紹介します。',
  },
  'sleep-breathing': {
    title: '睡眠時無呼吸の重症度（AHI）の目安',
    lead: '睡眠時無呼吸の重症度がAHIでどう決まるか、夜間や日中にみられることがある症状と検査方法をまとめました。睡眠中の無呼吸や低呼吸をどのように数えるかも解説します。',
  },
  'body-weight': {
    title: '中国の基準で見るBMIの区分と腹囲',
    lead: '中国の基準で成人のBMIの区分を紹介します。腹囲の測り方と、お腹の周りに脂肪がたまりすぎていないかを腹囲で判断する目安も解説します。体重と身長からBMIを求める計算式も掲載しています。',
  },
  hrv: {
    title: '心拍変動（HRV）を普段の値と比べるには',
    lead: '心拍変動（HRV）には全員に共通する正常値はなく、変化そのものは体で感じられません。自分の過去の値との比べ方や、機器で測った値の見方を解説します。',
  },
  spo2: {
    title: '血中酸素（SpO₂）の正常範囲と低い値の目安',
    lead: '血中酸素（SpO₂）の正常範囲と、数値が低いときに起こることがある症状を解説します。指先などでの測り方や、測定値をもとに医療機関へ相談する目安も紹介します。',
  },
  'blood-glucose': {
    title: '血糖値（mmol/L）の範囲と測り方',
    lead: '血糖値の区分はmmol/Lで示しています。指先の血液で測る血糖測定器と、皮下の間質液中のグルコースを測る持続グルコース測定器（CGM）の違いを紹介します。',
  },
  'heart-rate': {
    title: '安静時の心拍数の正常範囲と受診の目安',
    lead: '安静時の心拍数の正常範囲と、脈が速いときや遅いときに伴うことがある症状を解説します。心拍数の測り方や、数値と症状をあわせて見る受診の目安も紹介します。',
  },
  'respiratory-rate': {
    title: '安静時の呼吸数の正常範囲と受診の目安',
    lead: '安静時の呼吸数の目安と、呼吸が速いときや遅いときに伴うことがある症状を解説します。呼吸数の数え方と、数値と症状をあわせて見る受診の目安も紹介します。',
  },
};

function vitalTitle(vital: Vital): string {
  if (VITAL_TOPICS[vital.id]) return VITAL_TOPICS[vital.id]!.title;
  const base = shortName(vital.name);
  return fits([`${vital.name}の正常範囲と目安`, `${base}の正常範囲と目安`], base);
}

function vitalDescription(vital: Vital): string {
  if (VITAL_TOPICS[vital.id]) return VITAL_TOPICS[vital.id]!.lead;
  const lead = `${vital.name}の正常範囲と、異常値に伴うことがある症状をまとめました。`;
  const devices = [...new Set(vital.devices.filter((d) => d.measuresDirectly).map((d) => d.name))].slice(0, 2);
  const tools = devices.length
    ? [`直接測定できる機器には${devices.join('、')}などがあります。`, `測定には${devices[0]}などを使います。`]
    : [];
  return describe(
    [lead, `${vital.name}の測り方や数値の見方をわかりやすく解説しています。`],
    tools,
    ['測定値の見方と受診の目安も紹介します。'],
    ['3D人体図で症状が出やすい部位も示しています。'],
  );
}

const SYMPTOM_HEADINGS: Partial<Record<string, string>> = {
  'bladder-bowel-control': '尿や便が出ない・漏れる原因は？',
  'facial-droop': '顔の片側が動かない・下がる原因は？',
  'slurred-speech': 'ろれつが回らない原因は？',
  'poor-sleep': '眠れない・睡眠の質が下がる原因は？',
  'weight-loss': '意図せず体重が減る原因は？',
  'groin-lump': '足の付け根のふくらみ・しこりの原因は？',
  'knee-back-lump': 'ひざの裏のふくらみ・しこりの原因は？',
  'skin-band-pain': '体の片側の皮膚が帯状に痛む原因は？',
};

function symptomHeading(symptom: Symptom): string {
  return SYMPTOM_HEADINGS[symptom.id] ?? `${shortName(symptom.name)}の原因は？`;
}

function symptomTitle(symptom: Symptom): string {
  const heading = symptomHeading(symptom);
  const base = shortName(symptom.name);
  return fits([
    `${heading}受診する診療科と検査`,
    `${heading}受診科と検査`,
    `${heading}受診の目安`,
    heading,
    `${base}の原因と受診科`,
  ], base);
}

function symptomDescription(symptom: Symptom, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  if (symptom.id === 'urine-change') {
    return '血尿は腎結石、濃い茶色の尿は急性ウイルス性肝炎、尿の濁りは尿路感染症などでみられます。伴いやすい症状や受診する診療科、主な検査をまとめています。';
  }
  if (symptom.id === 'gi-bleeding') {
    return '吐血や黒いタール状の便は、胃潰瘍や十二指腸潰瘍からの出血のサインであることがあります。今すぐ119番に電話するか救急外来を受診してください。憩室炎でも血便が出ることがあります。';
  }
  if (symptom.id === 'chest-pain') {
    return '胸が突然痛む、または痛みが続くときは今すぐ119番（救急車）へ。胸の痛みは心筋梗塞、大動脈解離、肺塞栓症のサインのことがあります。緊急サインと主な検査を確認できます。';
  }
  const label = shortName(symptom.name);
  const firstDisease = shortName(diseases[0]!.name);
  const sameName = diseases.length === 1 && (label === firstDisease || firstDisease.includes(label) || label.includes(firstDisease));
  const cause = sameName
    ? `${label}の解説ページでは、痛みの特徴や出やすい部位、受診の目安をまとめています。`
    : diseases.length === 1
    ? `${label}は、本サイトの身近な病気の中では主に${firstDisease}でみられます。`
    : `${label}は${names(diseases, 3)}などでみられることがあります。`;
  const shortCause = sameName
    ? cause
    : diseases.length === 1
    ? cause
    : `${label}は${names(diseases, 2)}などでみられることがあります。`;
  if (diseases[0]?.urgency === 'emergency') {
    const action = symptom.id === 'slurred-speech'
      ? '突然ろれつが回らなくなったときは今すぐ119番（救急車）へ。'
      : symptom.id === 'facial-droop'
      ? '顔の片側が急に下がったり動かしにくくなったりしたら、それだけでも今すぐ119番へ。'
      : diseases.slice(0, 3).filter((d) => d.urgency === 'emergency').length > 1
      ? '今の症状も含め、緊急サインが一つでもあれば今すぐ119番へ。'
      : `${firstDisease}が疑われるときは今すぐ119番（救急車）へ。`;
    return describe(
      [`${action}${cause}`, `${action}${shortCause}`],
      ['救急受診が必要な危険サインと主な検査をまとめています。'],
      ['3D人体図で症状が出やすい部位も確認できます。'],
    );
  }
  const visit = departments.filter((id) => id !== 'emergency').slice(0, 2).map((id) => DEPARTMENTS[id]).join('や');
  return describe(
    [cause, shortCause],
    visit ? [`主な受診科の目安は${visit}です。`] : [],
    [diseases.some((d) => d.redFlags.length) ? '119番が必要な緊急サインと主な検査も確認できます。' : '早めに受診すべきサインと主な検査も確認できます。'],
    ['3D人体図で症状が出やすい部位も示しています。'],
  );
}

function departmentHeading(id: DepartmentId): string {
  return `${DEPARTMENTS[id]}で診る病気は？`;
}

function departmentTitle(id: DepartmentId): string {
  const name = DEPARTMENTS[id];
  return fits([
    `${name}は何を診る？主な病気・症状と検査`,
    `${name}で診る病気・症状と検査`,
    `${name}で診る主な病気`,
  ], name);
}

function departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string {
  const name = DEPARTMENTS[id];
  const what = diseases.length === 1
    ? `この${name}のページでは主に${names(diseases, 1)}を紹介しています。`
    : `このページでは、${name}で診る病気の例として${names(diseases, 3)}などを紹介します。`;
  const whatShort = diseases.length === 1
    ? what
    : `${name}で診る病気の例には${names(diseases, 2)}などがあります。`;
  const symNames = symptoms.slice(0, 2).map((s) => shortName(s.name)).join('、');
  const examNames = exams.slice(0, 2).map((e) => shortName(e.name)).join('、');
  return describe(
    [what, whatShort],
    [`よくある症状は${symNames}など、主な検査は${examNames}などです。`, `主な症状は${symNames}などです。`],
    diseases.some((d) => d.redFlags.length)
      ? [id === 'emergency' ? '今すぐ119番（救急車）が必要なサインもまとめています。' : '外来を待たず救急外来へ行くべきサインもまとめています。']
      : [],
    ['各病気の詳しい症状や受診の目安を確認できます。'],
  );
}

function examHeading(exam: Exam): string {
  return `${shortName(exam.name)}とは？調べる内容と方法`;
}

function examTitle(exam: Exam): string {
  const base = shortName(exam.name);
  return fits([
    `${exam.name}とは？調べる内容と手順`,
    `${base}とは？調べる内容と手順`,
    `${exam.name}とは？調べる内容`,
    `${base}とは？調べる内容`,
    `${base}とは`,
  ], base);
}

const EXAM_LEADS: Partial<Record<string, string>> = {
  'head-cta': '頭頸部CT血管造影は、静脈から造影剤を注射して脳や首の血管に動脈瘤や狭まりがないかを調べる検査です。',
  'hepatitis-serology': '肝炎ウイルス血液検査は、抗原や抗体を調べて肝炎ウイルスの種類や最近の感染かどうかを判定する検査です。',
  'office-bp': '医療機関と自宅で数日間にわたり複数回血圧を測り、その平均値から高血圧かどうかを判断します。',
  'exercise-ecg': '運動負荷心電図は、ルームランナーやエアロバイクで運動しながら心電図を記録し心筋の血流不足を調べます。',
  gastroscopy: '胃カメラ（上部消化管内視鏡）は、カメラ付きの細い管で食道・胃・十二指腸の粘膜を直接観察する検査です。',
  'lumbar-puncture': '腰椎穿刺は、腰の背骨の間から細い針で髄液を少量採取し、出血や感染がないかを調べる検査です。',
  'positional-test': '頭位変換眼振検査（ディックス・ホールパイク法）は、頭を向けて仰向けに寝かせめまいと目の揺れを確認します。',
  'slit-lamp': '細隙灯顕微鏡検査（スリットランプ）は、細い光と顕微鏡で結膜・角膜・水晶体など目の前側を詳しく観察します。',
};

const EXAM_PURPOSES: Partial<Record<string, string>> = {
  'bone-density-scan': '背骨の骨折の背景に骨粗しょう症があるかを調べます。',
  'hla-b27': '強直性脊椎炎を検討する手がかりの一つです。',
  'uric-acid': '痛風を調べる手がかりの一つです。',
  'pelvic-ultrasound': '生理痛の原因となる病気がないかを調べます。',
};

function examDescription(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const plain = firstSentence(exam.plain);
  const definition = EXAM_LEADS[exam.id] ?? (plain.includes(shortName(exam.name)) ? plain : `${shortName(exam.name)}は、${plain}`);
  const used = EXAM_PURPOSES[exam.id] ?? (diseases.length === 1
    ? `このサイトでは、${names(diseases, 1)}を調べる検査として紹介しています。`
    : `${names(diseases, 3)}などを調べる際に使われることがあります。`);
  const usedShort = EXAM_PURPOSES[exam.id] ?? (diseases.length === 1 ? used : `${names(diseases, 2)}などを調べる検査です。`);
  const where = `主に${departments.slice(0, 2).map((id) => DEPARTMENTS[id]).join('や')}で行われます。`;
  return describe(
    [definition, `${exam.name}の進め方と調べる内容をわかりやすく解説しています。`],
    [used, usedShort],
    [where],
    [exam.radiation ? '放射線を使用します。' : '放射線は使用しません。'],
    ['一緒に行われることが多い検査もまとめています。'],
  );
}

export const ja: SeoCopy = {
  diseaseTitle,
  diseaseDescription,
  painTitle,
  painDescription,
  vitalTitle,
  vitalDescription,
  symptomHeading,
  symptomTitle,
  symptomDescription,
  departmentHeading,
  departmentTitle,
  departmentDescription,
  examHeading,
  examTitle,
  examDescription,
};
