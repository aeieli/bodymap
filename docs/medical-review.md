# 医学审核清单

本文件由 `node scripts/content/medical-review.mjs` 从 `src/content/` 生成，不要手改。内容改动后重新生成。

请审核医生逐条确认：每条打勾表示内容正确、适合给普通读者看；不正确的请在条目后写明改法。“需确认的说明”是编写时记录的存疑点，不在网站上显示；“立即就医信号”和“尽快就医”会原样显示在疾病页上。

共 3 种疾病、26 种疼痛类型、10 项体征。

## 3. 消化道

### 急性阑尾炎（`appendicitis`）

**立即就医信号（拨打 120 或去急诊）**

- [ ] 腹痛剧烈
- [ ] 意识模糊、皮肤发花或比平时苍白、呼吸困难（可能是脓毒症）

**来源**

- NHS: Appendicitis: https://www.nhs.uk/conditions/appendicitis/
- Wikipedia: Blumberg's sign: https://en.wikipedia.org/wiki/Blumberg%27s_sign

## 5. 肾和尿路

### 肾结石（肾绞痛）（`kidney-stone`）

**立即就医信号（拨打 120 或去急诊）**

- [ ] 疼痛剧烈难忍
- [ ] 发热，或一阵冷一阵热、寒战

**来源**

- NHS: Kidney stones, symptoms: https://www.nhs.uk/conditions/kidney-stones/symptoms/
- StatPearls: Acute Renal Colic: https://www.ncbi.nlm.nih.gov/sites/books/NBK431091/

## 6. 骨、关节和肌肉

### 腰椎间盘突出症（`lumbar-disc-herniation`）

**立即就医信号（拨打 120 或去急诊）**

- [ ] 两条腿都出现坐骨神经痛
- [ ] 双腿麻木或无力很重，或越来越重
- [ ] 会阴部或肛门周围发麻
- [ ] 排尿困难、尿不出来或控制不住小便
- [ ] 感觉不到便意或控制不住大便

**来源**

- NHS: Sciatica: https://www.nhs.uk/conditions/sciatica/
- Murphy DR et al. Pain patterns and descriptions in patients with radicular pain: Does the pain necessarily follow a specific dermatome? (2009): https://pmc.ncbi.nlm.nih.gov/articles/PMC2753622/

## 疼痛类型

### 放射痛（`radiating-pain`）

**需确认的说明**

- [ ] 研究稿的中文定义按《神经病学》教材表述改写，教材原文未在线核对；现定义和机制按 NHS、默沙东页面重写。
- [ ] mechanism 未写“神经根受压后异常放电”：Murphy 2009 指出这一教科书说法缺少数据支持。现写法只说症状出现在受累神经根的分布区（默沙东颈椎间盘突出症页）。
- [ ] 删除了研究稿例子“梨状肌综合征”：本次打开的来源没有写到。
- [ ] pattern.travelSec 按本阶段动画表定为 1.5 秒（原种子文件为 2.4 秒），只是演示速度，不代表真实时间。

**来源**

- NHS: Sciatica: https://www.nhs.uk/conditions/sciatica/
- 默沙东诊疗手册大众版：下背部痛: https://www.msdmanuals.cn/home/Bone-Joint-and-Muscle-Disorders/Low-Back-and-Neck-Pain/Low-Back-Pain
- 默沙东诊疗手册专业版：腰椎间盘突出症: https://www.msdmanuals.cn/professional/Musculoskeletal-and-Connective-Tissue-Disorders/Neck-and-Back-Pain/Lumbar-Disc-Herniation
- 默沙东诊疗手册专业版：颈椎间盘突出症: https://www.msdmanuals.cn/professional/Musculoskeletal-and-Connective-Tissue-Disorders/Neck-and-Back-Pain/Cervical-Disc-Herniation
- Murphy DR et al. Pain patterns and descriptions in patients with radicular pain: Does the pain necessarily follow a specific dermatome? (2009): https://pmc.ncbi.nlm.nih.gov/articles/PMC2753622/
- Wikipedia: Referred pain: https://en.wikipedia.org/wiki/Referred_pain

### 牵涉痛（`referred-pain`）

**需确认的说明**

- [ ] IASP 术语表没有收录 referred pain 的正式定义（Wikipedia 也这样说）。
- [ ] 删除了研究稿各器官对应的脊髓节段编号（如心脏 T1–T5）：来自教材记忆，没有在线来源核对。
- [ ] 删除了“按压牵涉区通常不会加重疼痛”：本次打开的来源没有这一说法。
- [ ] 删除了例子“髋关节病变（膝部痛）”：没有来源。例子“脾破裂时左肩痛（Kehr 征）”Wikipedia 支持，为控制在 4 条内未列入，可按需加回。
- [ ] 胆囊和肝变体：Wikipedia 与默沙东写胆囊痛牵涉到右肩胛，默沙东另写膈肌受刺激时肩痛。研究稿“经膈神经传到右肩”的解释本次来源没有明说，未写入；请医生确认 targets 中的 shoulder-r。
- [ ] 胃和十二指肠变体：默沙东写的是十二指肠后壁溃疡穿透到胰腺时痛放射到背部，不是所有溃疡；把它归为牵涉痛并画到 upper-back 是编辑归类。
- [ ] 阑尾变体：默沙东把阑尾归入中肠，中肠来源的内脏痛在脐周；把它称作牵涉痛是编辑归类。
- [ ] 心脏变体 targets 没有包含颈部、背部；默沙东大众版写心梗的痛也可传到背部、咽喉和牙齿。

**来源**

- Wikipedia: Referred pain: https://en.wikipedia.org/wiki/Referred_pain
- 默沙东诊疗手册专业版：急性腹痛: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Acute-Abdominal-Pain
- 默沙东诊疗手册专业版：胸痛: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Symptoms-of-Cardiovascular-Disorders/Chest-Pain
- 默沙东诊疗手册大众版：急性冠状动脉综合征: https://www.msdmanuals.cn/home/Heart-and-Blood-Vessel-Disorders/Coronary-Artery-Disease/Acute-Coronary-Syndromes-Unstable-Angina-and-Heart-Attack-Myocardial-Infarction
- 默沙东诊疗手册专业版：消化性溃疡: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Gastritis-and-Peptic-Ulcer-Disease/Peptic-Ulcer-Disease
- NHS: Appendicitis: https://www.nhs.uk/conditions/appendicitis/

### 扩散痛（`spreading-pain`）

**需确认的说明**

- [ ] “扩散痛”是国内《神经病学》教材中与局部痛、放射痛、牵涉痛并列的分类，没有对应的英文标准术语，IASP 也无此条；定义按教材通行说法改写，教材原文未核对。
- [ ] mechanism 用默沙东“中枢敏化使痛超出原来区域”来解释扩散痛，这是编辑上的对应，请医生确认是否贴切。
- [ ] 删除了研究稿例子“三叉神经某一支受刺激扩散到同侧其他分支”“手指外伤扩散到整个手和前臂”“牙痛扩散到同侧耳、颞部”：本次打开的来源都没有写到。默沙东牙髓炎页只写患者难以确定是哪颗牙、会混淆上下颌但不会混淆左右侧。

**来源**

- 默沙东诊疗手册专业版：牙髓炎: https://www.msdmanuals.cn/professional/Dental-Disorders/Common-Dental-Disorders/Pulpitis
- 默沙东诊疗手册专业版：神经性疼痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Neuropathic-Pain

### 压痛（`tenderness`）

**需确认的说明**

- [ ] 研究稿引用《诊断学》第9版腹部检查章节，未在线核对；现改用默沙东页面。
- [ ] 删除了例子“急性胆囊炎 Murphy 征”和“消化性溃疡上腹压痛”：本次没有打开支持它们的页面。

**来源**

- 默沙东诊疗手册专业版：阑尾炎: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Appendicitis
- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain
- 默沙东诊疗手册大众版：急性病毒性肝炎概述: https://www.msdmanuals.cn/home/Liver-and-Gallbladder-Disorders/Hepatitis/Overview-of-Acute-Viral-Hepatitis
- 默沙东诊疗手册专业版：胸痛: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Symptoms-of-Cardiovascular-Disorders/Chest-Pain
- 默沙东诊疗手册专业版：泌尿系结石: https://www.msdmanuals.cn/professional/Genitourinary-Disorders/Urinary-Calculi/Urinary-Calculi

### 反跳痛（`rebound-tenderness`）

**需确认的说明**

- [ ] 研究稿引用《诊断学》第9版，未在线核对；现由 Wikipedia、默沙东支持。
- [ ] 删除了例子“宫外孕破裂腹腔出血”：本次打开的来源没有写到。
- [ ] Wikipedia 提到近年有人质疑反跳痛在压痛之外的附加诊断价值；正文只保留“没有反跳痛不能排除阑尾炎”。

**来源**

- Wikipedia: Blumberg's sign: https://en.wikipedia.org/wiki/Blumberg%27s_sign
- NHS: Appendicitis: https://www.nhs.uk/conditions/appendicitis/
- 默沙东诊疗手册专业版：急性腹痛: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Acute-Abdominal-Pain
- 默沙东诊疗手册专业版：阑尾炎: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Appendicitis

### 叩击痛（`percussion-tenderness`）

**需确认的说明**

- [ ] 研究稿引用《诊断学》第9版，未在线核对；现由 Wikipedia 与默沙东支持。
- [ ] 删除了例子“肝脓肿、肝炎：肝区叩击痛”和“脊柱结核、椎体骨折：棘突叩击痛”：没有找到并打开支持它们的页面（默沙东椎体压缩性骨折页只写骨折处压痛，没有叩击痛）。如需加回请提供来源。
- [ ] mechanism“敲击的力作用在肿胀或发炎的肾上引起疼痛”是对 Wikipedia“肾发炎时叩击该处引出疼痛”和默沙东“按压使肿胀的肾受压加重”的概括，请医生确认。

**来源**

- Wikipedia: Costovertebral angle tenderness: https://en.wikipedia.org/wiki/Costovertebral_angle_tenderness
- Wikipedia: Costovertebral angle: https://en.wikipedia.org/wiki/Costovertebral_angle
- 默沙东诊疗手册专业版：泌尿系结石: https://www.msdmanuals.cn/professional/Genitourinary-Disorders/Urinary-Calculi/Urinary-Calculi

### 绞痛（`colic`）

**需确认的说明**

- [ ] 种子文件原引用 StatPearls: Acute Renal Colic，本次访问被 NCBI 验证页拦截，未能打开，已移除；原 mechanism 中“输尿管蠕动牵拉管壁牵张感受器”“肾包膜撑开带来背景钝痛”两句随之删除。
- [ ] “每一阵痛对应一次管壁收缩”是根据默沙东“内脏痛主要对扩张和肌肉收缩起反应”和“阵发性绞痛”所做的概括，请医生确认。
- [ ] 默沙东泌尿系结石页写一次发作持续 20～60 分钟；动画 periodSec 8 秒是压缩后的演示值，不代表临床时长。
- [ ] 研究稿提出“胆绞痛多为持续性而非真正阵发”；本次打开的默沙东急性腹痛页把胆绞痛和肾绞痛一起列为阵发性绞痛。请医生确认胆绞痛是否保留在例子中。

**来源**

- 默沙东诊疗手册专业版：泌尿系结石: https://www.msdmanuals.cn/professional/Genitourinary-Disorders/Urinary-Calculi/Urinary-Calculi
- NHS: Kidney stones, symptoms: https://www.nhs.uk/conditions/kidney-stones/symptoms/
- 默沙东诊疗手册专业版：急性腹痛: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Acute-Abdominal-Pain
- 默沙东诊疗手册大众版：肠梗阻: https://www.msdmanuals.cn/home/Digestive-Disorders/Gastrointestinal-Emergencies/Intestinal-Obstruction

### 胀痛（`distending-pain`）

**需确认的说明**

- [ ] “胀痛”是中文临床描述用语，没有对应的英文标准术语，IASP 无此条；定义按国内教材通行说法改写，教材原文未核对。
- [ ] 把肝炎的右上腹痛归为胀痛是编辑归类：默沙东只写右上腹（肝区）疼痛、肝可能增大和有触痛，没有说“胀”。研究稿“肝包膜被撑紧”的说法本次来源没有写到，未写入。
- [ ] 删除了例子“急性尿潴留（下腹胀痛）”“高血压（头胀痛）”“青光眼急性发作（眼胀痛）”：本次没有打开支持它们的页面。

**来源**

- 默沙东诊疗手册专业版：急性腹痛: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Acute-Abdominal-Pain
- 默沙东诊疗手册大众版：急性病毒性肝炎概述: https://www.msdmanuals.cn/home/Liver-and-Gallbladder-Disorders/Hepatitis/Overview-of-Acute-Viral-Hepatitis
- 默沙东诊疗手册大众版：肠梗阻: https://www.msdmanuals.cn/home/Digestive-Disorders/Gastrointestinal-Emergencies/Intestinal-Obstruction

### 刺痛（`stabbing-pain`）

**需确认的说明**

- [ ] 刺痛和锐痛的区分是中文临床描述习惯：NHS 和默沙东把胸膜炎的痛写作 sharp/锐痛，没有用 stabbing。把胸膜炎放在刺痛下是编辑归类。
- [ ] 默沙东带状疱疹页出疹前的“刺痛”可能对应英文 tingling（麻刺感），不一定是针扎样痛，请医生确认是否保留此例。
- [ ] 删除了研究稿“脏层和壁层胸膜互相摩擦”的解释：打开的来源没有写到。删除了例子“肋间神经痛”“原发性针刺样头痛”：没有找到并打开支持页面（ICHD-3 未打开）。
- [ ] “Aδ 纤维”改写为“传得快的神经纤维”。急诊条件取自 NHS 胸膜炎页的 999 指征。

**来源**

- NHS: Pleurisy: https://www.nhs.uk/conditions/pleurisy/
- 默沙东诊疗手册大众版：病毒性胸膜炎: https://www.msdmanuals.cn/home/Lung-and-Airway-Disorders/Pleural-and-Mediastinal-Disorders/Viral-Pleuritis
- 默沙东诊疗手册专业版：胸痛: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Symptoms-of-Cardiovascular-Disorders/Chest-Pain
- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain
- 默沙东诊疗手册大众版：带状疱疹: https://www.msdmanuals.cn/home/Infections/Herpesvirus-Infections/Shingles

### 烧灼痛（`burning-pain`）

**需确认的说明**

- [ ] 删除了“细小的无髓 C 纤维受损后异常放电”的具体说法，改为“受损神经自己发出异常信号”（默沙东神经性疼痛页：外周神经向中枢发送异位痛觉信号）。
- [ ] IASP 的 causalgia（灼性神经痛）条目写的是神经外伤后的持续烧灼痛，在此作为神经源性烧灼痛的佐证。
- [ ] 删除了例子“复杂性区域疼痛综合征”以控制在 4 条内；默沙东神经性疼痛页列有此病，可按需加回。

**来源**

- 默沙东诊疗手册专业版：胸痛: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Symptoms-of-Cardiovascular-Disorders/Chest-Pain
- 默沙东诊疗手册专业版：消化性溃疡: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Gastritis-and-Peptic-Ulcer-Disease/Peptic-Ulcer-Disease
- 默沙东诊疗手册专业版：神经性疼痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Neuropathic-Pain
- IASP: Terminology: https://www.iasp-pain.org/resources/terminology/

### 钝痛（`dull-pain`）

**需确认的说明**

- [ ] 把腰肌扭伤、劳损列为钝痛例子是编辑归类：默沙东下背部痛页说这类局部痛可以持续，也可以是间歇性的剧痛，没有用“钝痛”。
- [ ] 删除了例子“慢性胃炎”“骨转移瘤”：没有打开支持页面。
- [ ] 研究稿引用的《神经痛解剖学图解》PDF 和 physiotutors 页面本次未重新打开，已改用默沙东。

**来源**

- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain
- 默沙东诊疗手册专业版：急性腹痛: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Acute-Abdominal-Pain
- 默沙东诊疗手册大众版：下背部痛: https://www.msdmanuals.cn/home/Bone-Joint-and-Muscle-Disorders/Low-Back-and-Neck-Pain/Low-Back-Pain

### 锐痛（`sharp-pain`）

**需确认的说明**

- [ ] “锐痛”“刀割样痛”是中文临床描述用语；默沙东把壁腹膜受刺激的痛写作“锐痛，定位明确”。
- [ ] 删除了“病人能用一根手指指出位置”：打开的来源没有这一说法，改为“通常能指出痛在哪里”。删除了例子“骨折”：没有打开支持页面。
- [ ] “腹部剧痛要拨打 120 或去急诊”取自 NHS 阑尾炎页的 999 指征（severe abdominal pain）。

**来源**

- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain
- 默沙东诊疗手册专业版：急性腹痛: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Acute-Abdominal-Pain
- 默沙东诊疗手册大众版：消化性溃疡病: https://www.msdmanuals.cn/home/Digestive-Disorders/Gastritis-and-Peptic-Ulcer-Disease/Peptic-Ulcer-Disease
- 默沙东诊疗手册专业版：胸痛: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Symptoms-of-Cardiovascular-Disorders/Chest-Pain
- NHS: Appendicitis: https://www.nhs.uk/conditions/appendicitis/

### 撕裂样痛（`tearing-pain`）

**需确认的说明**

- [ ] 删除了“一开始就达到最剧烈程度”和“伴濒死感”：默沙东只写突然发生的剧烈撕裂样痛，没有这两点。
- [ ] 动画路径 chest-center → upper-back → lower-back 表示痛随夹层移动；默沙东只说疼痛从起始部位向其他位置迁移，没有给具体路线，路线是编辑示意。
- [ ] 只有一个例子：本次来源中撕裂样痛只用于主动脉夹层。

**来源**

- 默沙东诊疗手册专业版：主动脉夹层: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Diseases-of-the-Aorta-and-Its-Branches/Aortic-Dissection
- 默沙东诊疗手册专业版：胸痛: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Symptoms-of-Cardiovascular-Disorders/Chest-Pain

### 搏动性痛（`throbbing-pain`）

**需确认的说明**

- [ ] 动画 pattern.bpm 75 按心跳频率闪动。Mo 等 2013（单病例）及其引用的早期研究发现，主观“跳痛”频率约每分钟 44–48 次，明显慢于心率，且两者不同步。请决定动画是否保留按心率跳动，或改为更慢的节律。
- [ ] 删除了研究稿“在封闭空间（指头、牙髓）化脓时尤为明显”，以及例子“牙髓炎、牙周脓肿”“化脓性指头炎、甲沟炎”“高血压后枕部搏动性痛”：本次打开的来源没有写到（默沙东牙痛、牙髓炎页都没有说搏动性）。
- [ ] 研究稿引用的 ICHD-3 偏头痛页未打开，改用默沙东偏头痛页（写明偏头痛典型为搏动性或跳痛）。

**来源**

- 默沙东诊疗手册专业版：偏头痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Headache/Migraine
- Mo J, Maizels M, Ding M, Ahn AH. Does throbbing pain have a brain signature? Pain (2013): https://pmc.ncbi.nlm.nih.gov/articles/PMC3679361
- 默沙东诊疗手册专业版：截肢后疼痛: https://www.msdmanuals.cn/professional/Special-Subjects/Limb-Prosthetics/Pain-Following-Amputation

### 电击样痛（`lancinating-pain`）

**需确认的说明**

- [ ] 研究稿引用的 ICHD-3 三叉神经痛页与 PMC8461413 综述本次未打开；“几秒到 2 分钟”改由默沙东三叉神经痛页支持。
- [ ] 删除了“相邻神经纤维之间串电”的机制：打开的来源没有写到。
- [ ] 删除了例子“脊髓痨闪电样痛”“坐骨神经痛的射击样痛”“带状疱疹后神经痛的阵发痛”：没有找到支持页面（NHS 坐骨神经痛页只写锐痛和烧灼痛）。
- [ ] 默沙东写三叉神经痛最常累及上颌支，页面没有写 V3；动画路径 face-jaw → temple 请医生确认。

**来源**

- 默沙东诊疗手册专业版：三叉神经痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Neuro-Ophthalmologic-and-Cranial-Nerve-Disorders/Trigeminal-Neuralgia
- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain
- 默沙东诊疗手册专业版：神经性疼痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Neuropathic-Pain
- Wikipedia: Phantom pain: https://en.wikipedia.org/wiki/Phantom_pain

### 压榨性痛（`crushing-pain`）

**需确认的说明**

- [ ] 删除了“病人常用整个拳头而不是一个手指来指示位置”和“乳酸、腺苷等缺氧代谢产物刺激”：打开的来源没有写到。
- [ ] 研究稿未核对的“心梗超过 30 分钟”没有写入；默沙东只说心梗的痛持续更久。
- [ ] 删除了例子“主动脉瓣狭窄”：没有打开支持页面。
- [ ] 默沙东大众版提到女性更常描述为烧灼感，心绞痛不一定表现为压榨感；可考虑在页面上提示。

**来源**

- 默沙东诊疗手册专业版：胸痛: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Symptoms-of-Cardiovascular-Disorders/Chest-Pain
- 默沙东诊疗手册大众版：心绞痛: https://www.msdmanuals.cn/home/Heart-and-Blood-Vessel-Disorders/Coronary-Artery-Disease/Stable-Angina
- 默沙东诊疗手册大众版：急性冠状动脉综合征: https://www.msdmanuals.cn/home/Heart-and-Blood-Vessel-Disorders/Coronary-Artery-Disease/Acute-Coronary-Syndromes-Unstable-Angina-and-Heart-Attack-Myocardial-Infarction

### 隐痛（`vague-pain`）

**需确认的说明**

- [ ] “隐痛”是中文临床描述用语，没有对应的英文标准术语，IASP 无此条。默沙东中文版疼痛概述用“隐隐作痛”描述细纤维传导的慢痛，消化性溃疡页列有“隐痛”。
- [ ] 把肠易激综合征列为隐痛例子是编辑归类：默沙东只把它列为慢性或反复腹痛的原因，没有说是隐痛。
- [ ] 删除了例子“慢性肝炎”“慢性盆腔炎”“部分早期肿瘤”：没有打开支持页面（默沙东慢性腹痛页提到老年人更多见胃癌等，但没有说表现为隐痛）。
- [ ] 就医信号取自默沙东慢性腹痛页的警示体征。

**来源**

- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain
- 默沙东诊疗手册大众版：消化性溃疡病: https://www.msdmanuals.cn/home/Digestive-Disorders/Gastritis-and-Peptic-Ulcer-Disease/Peptic-Ulcer-Disease
- 默沙东诊疗手册大众版：慢性腹痛和反复发作性腹痛: https://www.msdmanuals.cn/home/Digestive-Disorders/Symptoms-of-Digestive-Disorders/Chronic-Abdominal-Pain-and-Recurring-Abdominal-Pain

### 酸痛（`aching-pain`）

**需确认的说明**

- [ ] “酸痛”是中文特有的描述词，IASP 无直接对应术语；英文近似词为 aching 或 soreness。
- [ ] 删除了研究稿“代谢产物堆积使痛觉感受器敏化”：Wikipedia 延迟性肌肉酸痛条目指出乳酸学说已基本被否定。
- [ ] 删除了例子“腰肌劳损”“纤维肌痛”：本次没有打开写明其为酸痛的页面。默沙东流感页用词是“肌肉疼痛”“全身疼痛”，归为酸痛是编辑归类。

**来源**

- Wikipedia: Delayed onset muscle soreness: https://en.wikipedia.org/wiki/Delayed_onset_muscle_soreness
- 默沙东诊疗手册大众版：流行性感冒（流感）: https://www.msdmanuals.cn/home/Infections/Respiratory-Virus-Infections/Influenza-Flu

### 转移性痛（`migratory-shifting-pain`）

**需确认的说明**

- [ ] 转移所需时间各来源写法不同：默沙东和 NHS 都写“几个小时后”；研究稿“6 到 8 小时左右”没有写入。
- [ ] “先是内脏痛、后是壁腹膜痛”的解释由默沙东急性腹痛页（中肠内脏痛在脐周；壁腹膜痛锐而定位明确）和阑尾炎页（阑尾腔阻塞导致扩张和炎症）合并得出，阑尾炎页本身没有写这一顺序，请医生确认。
- [ ] 删除了“经 T10 节段牵涉”：节段编号没有在线来源。
- [ ] 只有一个例子：本次来源中转移性痛只用于阑尾炎。

**来源**

- 默沙东诊疗手册专业版：阑尾炎: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Appendicitis
- 默沙东诊疗手册专业版：急性腹痛: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Acute-Abdominal-Pain
- NHS: Appendicitis: https://www.nhs.uk/conditions/appendicitis/

### 游走性痛（`wandering-pain`）

**需确认的说明**

- [ ] 用户把“游走性痛”与“转移性痛”列在一起；二者临床含义不同，这里分为两条。
- [ ] 删除了例子“部分病毒感染后关节痛”和“中医语境中的行痹”：前者本次没有来源（默沙东多关节痛页没有把病毒感染与游走性联系起来），后者不是疾病。
- [ ] 新增例子“播散性淋球菌感染”：默沙东多关节痛页把它和风湿热一起列为游走性关节炎的原因。

**来源**

- 默沙东诊疗手册专业版：风湿热: https://www.msdmanuals.cn/professional/Pediatrics/Miscellaneous-Bacterial-Infections-in-Infants-and-Children/Rheumatic-Fever
- 默沙东诊疗手册专业版：多关节痛: https://www.msdmanuals.cn/professional/Musculoskeletal-and-Connective-Tissue-Disorders/Pain-in-and-Around-Joints/Pain-in-Multiple-Joints

### 牵拉痛（`traction-pain`）

**需确认的说明**

- [ ] 删除了直腿抬高试验的角度区间：默沙东页面没有给角度，研究稿的数值来自教材记忆。
- [ ] 删除了例子“肠系膜被牵拉（手术或肠扭转）”“肩周炎（上举、外旋时痛）”“颈神经根受压时臂丛牵拉试验阳性”：没有打开支持页面（默沙东颈椎间盘突出症页没有提臂丛牵拉试验）。
- [ ] 把牵拉痛作为与其他类型并列的一种疼痛类型是编辑分类，来源只把它作为检查时诱发神经根痛的方法来写。

**来源**

- 默沙东诊疗手册专业版：腰椎间盘突出症: https://www.msdmanuals.cn/professional/Musculoskeletal-and-Connective-Tissue-Disorders/Neck-and-Back-Pain/Lumbar-Disc-Herniation

### 痉挛痛（`cramping-pain`）

**需确认的说明**

- [ ] 删除了研究稿骨骼肌抽筋的机制“肌肉缺血、代谢产物堆积并压迫痛觉感受器”：默沙东肌肉痉挛页没有解释机制。
- [ ] 删除了“收缩时肌肉变硬”：默沙东页面没有写到。
- [ ] 删除了例子“低钙、低镁引起的手足搐搦”“肠痉挛”：没有打开支持页面。低钙、低镁作为抽筋原因保留在 mechanism 中（默沙东支持）。

**来源**

- 默沙东诊疗手册专业版：肌肉痉挛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Symptoms-of-Neurologic-Disorders/Muscle-Cramps
- 默沙东诊疗手册专业版：痛经: https://www.msdmanuals.cn/professional/Gynecology-and-Obstetrics/Abnormal-Uterine-Bleeding/Dysmenorrhea

### 神经病理性痛（`neuropathic-pain`）

**需确认的说明**

- [ ] 删除了“双足对称、袜套样分布”和“蚁走感”：本次来源没有写到。
- [ ] 例子“糖尿病周围神经病（脚烧灼痛）”中的“脚”是配合动画区域的编辑选择：默沙东只写多发性神经病通常范围广泛，并把烧灼痛列为神经病理性痛的典型表现。
- [ ] 研究稿引用的《神经痛解剖学图解》PDF 本次未重新打开。

**来源**

- IASP: Terminology: https://www.iasp-pain.org/resources/terminology/
- 默沙东诊疗手册专业版：神经性疼痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Neuropathic-Pain
- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain

### 痛觉超敏（`allodynia`）

**需确认的说明**

- [ ] 研究稿例子“带状疱疹后神经痛：衣服碰到皮肤就痛”改为带状疱疹出疹期：默沙东大众版写的是皮疹处轻触即剧痛，没有说后遗神经痛期。
- [ ] 删除了“偏头痛发作时梳头痛”的具体描述：默沙东偏头痛页没有写；Wikipedia 只列出偏头痛与痛觉超敏相关。
- [ ] 删除了“只传触觉的粗纤维信号在脊髓里接到痛觉通路”中关于粗纤维的说法：Wikipedia 没有点名 Aβ 纤维，只说脊髓环路改变后非痛觉输入可进入痛觉通路。

**来源**

- IASP: Terminology: https://www.iasp-pain.org/resources/terminology/
- Wikipedia: Allodynia: https://en.wikipedia.org/wiki/Allodynia
- 默沙东诊疗手册大众版：带状疱疹: https://www.msdmanuals.cn/home/Infections/Herpesvirus-Infections/Shingles
- 默沙东诊疗手册专业版：神经性疼痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Neuropathic-Pain

### 痛觉过敏（`hyperalgesia`）

**需确认的说明**

- [ ] 删除了研究稿例子中的“晒伤”：Wikipedia 痛觉过敏条目没有提晒伤（Wikipedia 痛觉超敏条目把晒伤后衣物摩擦痛作为痛觉超敏的例子）。
- [ ] 研究稿动画说明中的“2 倍/1.4 倍”放大系数没有临床依据；本阶段 pattern 不含该参数。

**来源**

- IASP: Terminology: https://www.iasp-pain.org/resources/terminology/
- Wikipedia: Hyperalgesia: https://en.wikipedia.org/wiki/Hyperalgesia
- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain

### 幻肢痛（`phantom-limb-pain`）

**需确认的说明**

- [ ] 研究稿注明“皮层重组、神经瘤”机制按记忆改写；现由 Wikipedia Phantom pain 与默沙东截肢后疼痛页支持。Wikipedia 说明这些都是理论，重组与疼痛程度的关系是相关而非已证实的因果。
- [ ] 动画用 colic（一阵阵）表现：Wikipedia 写幻肢痛可在几秒到几分钟内时有时无，也可以持续存在并阵发加重。

**来源**

- 默沙东诊疗手册专业版：截肢后疼痛: https://www.msdmanuals.cn/professional/Special-Subjects/Limb-Prosthetics/Pain-Following-Amputation
- Wikipedia: Phantom pain: https://en.wikipedia.org/wiki/Phantom_pain
- 默沙东诊疗手册专业版：神经性疼痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Neuropathic-Pain

## 体征

### 血压（`blood-pressure`）

分段依据：分段依据：《中国高血压防治指南（2024 年修订版）》的诊室血压分级；低血压一档用美国心脏协会的常用界值，高血压急症按中国指南和美国心脏协会的共同说法。

**分段与感受**

- [ ] 低血压（偏低）：收缩压 < 90 或舒张压 < 60。感受：头晕、恶心、乏力、晕倒、头痛、视物模糊、心慌、颈部或背部酸痛、意识混乱
- [ ] 正常血压（正常）：收缩压 < 120 且舒张压 < 80。感受：通常没有感觉
- [ ] 正常高值（偏高）：收缩压 120–139 和/或舒张压 80–89。感受：通常没有感觉
- [ ] 1 级高血压（轻度）（高）：收缩压 140–159 和/或舒张压 90–99。感受：通常没有感觉、少数人有头痛、视物模糊或胸痛
- [ ] 2 级高血压（中度）（高）：收缩压 160–179 和/或舒张压 100–109。感受：通常没有感觉、少数人有头痛、视物模糊或胸痛
- [ ] 3 级高血压（重度）（高）：收缩压 ≥ 180 和/或舒张压 ≥ 110。感受：可能没有感觉、头痛、胸闷、鼻出血、烦躁不安
- [ ] 高血压急症（危急）：血压突然明显升高（通常收缩压 > 180 和/或舒张压 > 120），并出现下面这些症状。感受：头痛、胸痛、背痛、气短、麻木或无力、视物改变、说话困难、恶心呕吐、意识模糊或抽搐

**需确认的说明**

- [ ] 中国指南阈值核对的是指南幻灯版（第 38 页分级表、诊断标准页、要点 3A 测量步骤、第 11 章高血压急症定义），托管在第三方 OSS 链接上；《中华高血压杂志》全文未打开。请确认幻灯版与期刊正文一致。
- [ ] bands『低血压 < 90/60』来自美国心脏协会，中国指南幻灯版未见低血压数值界值。
- [ ] bands『3 级高血压』的感受（头痛、胸闷、鼻出血、烦躁不安）取自中国指南对『高血压亚急症』的描述（血压显著升高但无靶器官损害），把它放在 3 级是编辑归类，请确认。
- [ ] bands『1、2 级高血压』的『少数人有头痛、视物模糊或胸痛』来自 NHS，属编辑归类到这两级。
- [ ] bands『高血压急症』的症状合并了美国心脏协会的列表和中国指南『可疑高血压急症评价表』中的头痛、恶心呕吐、胸/背痛；原调研写的『一侧肢体麻木或无力』『剧烈头痛』『意识模糊』在已打开的来源中没有逐字出现，改成了『麻木或无力』『头痛』，删去了『意识模糊』。
- [ ] 已删除：原调研家庭血压『早晚各测，每次 2–3 遍，连续 7 天，去掉第 1 天取后 6 天平均』的方案，幻灯版只写『连续 5–7 天』，未见具体方案。
- [ ] 已删除：三星手表『光学传感器（PPG）推算血压』的原理说明和『2026 年 3 月 31 日起在美国推出』，三星支持页未写原理和上市日期；该页一处还写美国不能用此功能监测血压，与正文矛盾，在国内是否提供也未核实。measuresDirectly 设为 false 是基于『需袖带校准』的编辑判断。
- [ ] 已删除：华为 WATCH D2『准确性数据主要来自厂商』一句（未打开准确性资料）；Apple 高血压通知『2025 年 9 月获 FDA 510(k)』（未查 FDA 数据库）；『Apple 健康 App 血压记录』单独一条（并入高血压通知说明）。
- [ ] Apple 高血压通知：支持页写明 Series 12 和 Ultra 4 在部分地区仍在等待监管批准，但没有写『不给出血压数值』；『不测血压』是根据支持页只描述通知、不描述读数得出的。
- [ ] regions 映射（低血压的颈背痛 -> neck、upper-back；心慌 -> chest-center；鼻出血 -> face-jaw）为编辑归类。

**来源**

- 中国高血压防治指南（2024年修订版）（中华高血压杂志 2024;32(7)，指南幻灯版）: https://umed.oss-cn-hangzhou.aliyuncs.com/other/guideline_2024.pdf
- 新华网：《中国高血压防治指南（2024年修订版）》正式发布: https://www.news.cn/health/20240812/32ac2d4a596d4efa91f468040022103d/c.html
- American Heart Association: Understanding Blood Pressure Readings: https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings
- American Heart Association: Low Blood Pressure - When Blood Pressure Is Too Low: https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/low-blood-pressure-when-blood-pressure-is-too-low
- MSD Manual Professional Edition: Orthostatic Hypotension: https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/orthostatic-hypotension
- 默沙东诊疗手册大众版：高血压: https://www.msdmanuals.cn/home/heart-and-blood-vessel-disorders/high-blood-pressure/high-blood-pressure
- NHS: High blood pressure (hypertension): https://www.nhs.uk/conditions/high-blood-pressure/
- Apple Support: Hypertension notifications on Apple Watch: https://support.apple.com/117296
- Apple: watchOS Feature Availability: https://www.apple.com/watchos/feature-availability/
- Apple（中国大陆）：比较 Apple Watch 机型: https://www.apple.com.cn/watch/compare/
- 华为：HUAWEI WATCH D2 腕部血压记录仪: https://consumer.huawei.com/cn/wearables/watch-d2/
- Samsung US Support: Galaxy Watch blood pressure measurement: https://www.samsung.com/us/support/answer/ANS10010530/

### 心率（`heart-rate`）

分段依据：分段依据：美国国家医学图书馆 MedlinePlus 的成人静息心率范围（60–100 次/分，训练有素的运动员 40–60 次/分），快慢的界值与美国心脏协会一致。

**分段与感受**

- [ ] 静息心率偏慢（非运动员）（偏低）：静息时 < 60。感受：乏力、头晕、意识混乱、晕倒或快要晕倒、气短、运动时容易累、胸痛
- [ ] 训练有素的运动员（正常）：静息 40–60。感受：通常没有感觉
- [ ] 成人正常静息心率（正常）：静息 60–100。感受：通常没有感觉
- [ ] 静息心率偏快（偏高）：静息时 > 100。感受：心跳很快，可能一阵一阵、胸口扑腾或怦怦跳、颈部搏动明显、乏力、胸部不适、呼吸困难、头晕、出汗、晕倒或快要晕倒、恶心

**需确认的说明**

- [ ] bands 中运动员 40–60 和非运动员 < 60 两档有重叠，按来源原样保留；美国心脏协会说运动员『有时』低于 60，没有说一定没有问题。
- [ ] bands『静息心率偏快』的感受来自美国心脏协会对室上性和室性心动过速的症状列表，没有区分类型；『偏慢』的感受来自美国心脏协会心动过缓页。
- [ ] 已删除：原调研『< 40 次/分或伴症状时需就医』的分档（未找到来源）；Apple 高/低心率通知『静止至少 10 分钟后』的触发条件和 120/40 次/分示例阈值（本次打开的 Apple 支持页未写）。
- [ ] 已删除：『其他智能手表/手环（华为、小米、Garmin、Fitbit）』一条和『剧烈运动、佩戴松动、纹身、低温时误差增大』的说法，未打开来源。
- [ ] 已删除：『上臂式电子血压计测压时显示脉率』一条和指夹式血氧仪『房颤时脉率可能低于真实心率（脉搏短绌）』，未找到来源。
- [ ] regions 映射（正常心率的摸脉位置 wrist-hand-l、throat；心慌 -> chest-center、chest-l；颈部搏动 -> throat）为编辑归类。

**来源**

- MedlinePlus: Pulse: https://medlineplus.gov/ency/article/003399.htm
- American Heart Association: Tachycardia - Fast Heart Rate: https://www.heart.org/en/health-topics/arrhythmia/about-arrhythmia/tachycardia--fast-heart-rate
- American Heart Association: Bradycardia - Slow Heart Rate: https://www.heart.org/en/health-topics/arrhythmia/about-arrhythmia/bradycardia--slow-heart-rate
- Apple Support: Heart health notifications on your Apple Watch: https://support.apple.com/en-us/120276
- MedlinePlus: Pulse Oximetry: https://medlineplus.gov/lab-tests/pulse-oximetry/

### 心律（房颤）（`heart-rhythm`）

分段依据：分段依据：Apple Watch 心电图 App 的结果分类（窦性心律、房颤）和 NHS 房颤页的症状与急救提示。

**分段与感受**

- [ ] 窦性心律（正常）：心跳规整，心率 50–100 次/分。感受：通常没有感觉
- [ ] 心房颤动（房颤）（高）：心跳不规律；心电图 App 判为房颤。感受：部分人没有任何感觉、脉搏不规律、突然心慌：心跳快、扑腾、漏跳，持续几秒到几分钟、心率超过 100 次/分、疲倦、运动吃力、胸痛或胸闷、气短、头晕或快要晕倒
- [ ] 房颤伴急症症状（危急）：心跳快或不规律，同时出现下面任一症状。感受：胸痛、气短、出汗、恶心或呕吐、晕倒或头晕、剧烈头痛、一侧身体无力或麻木、视物模糊或看不见、意识混乱或说话困难

**需确认的说明**

- [ ] bands 用的是 Apple 心电图 App 的分类和 NHS 症状，不是医学指南的分级；『窦性心律 50–100 次/分』取自 Apple 对结果的说明。
- [ ] bands『房颤伴急症症状』整体取自 NHS 的拨打急救条件；原调研的『房颤并发脑卒中』一档改为这一档，删去了『一侧面部下垂』（NHS 该页未列）。
- [ ] 已删除：心电图 App 和心律不齐通知『FDA 2018 年 De Novo 许可』（未查 FDA 数据库）。
- [ ] 已删除：『其他品牌手表 ECG/PPG 房颤提示（华为、Samsung、Fitbit、Withings）』和『带房颤筛查的上臂式血压计』两条，未打开来源。
- [ ] 已删除：『心电图上 P 波消失』等心电图定义，未打开来源。
- [ ] regions 映射（脉搏不规律 -> wrist-hand-l；一侧无力麻木 -> whole-body；视物模糊 -> eye）为编辑归类。

**来源**

- NHS: Atrial fibrillation: https://www.nhs.uk/conditions/atrial-fibrillation/
- Apple Support: Take an ECG with the ECG app on Apple Watch: https://support.apple.com/en-us/120278
- Apple Support: Heart health notifications on your Apple Watch: https://support.apple.com/en-us/120276
- Apple Support: Track your AFib History with Apple Watch: https://support.apple.com/en-us/108375
- Apple: watchOS Feature Availability: https://www.apple.com/watchos/feature-availability/
- Apple（中国大陆）：比较 Apple Watch 机型: https://www.apple.com.cn/watch/compare/

### 血氧饱和度（`spo2`）

分段依据：分段依据：美国国家医学图书馆 MedlinePlus 脉搏血氧检测页（正常 95%–100%，≤ 92% 联系医生，≤ 88% 立即就医）。

**分段与感受**

- [ ] 需要立即就医（危急）：≤ 88%。感受：嘴唇、指甲或脸发青发紫、呼吸困难或气短、胸痛或胸闷、心跳快
- [ ] 偏低，联系医生（偏低）：89%–92%。感受：嘴唇、指甲或脸发青发紫、呼吸困难或气短、胸痛或胸闷、心跳快
- [ ] 低于正常范围（偏低）：93%–94%。感受：无
- [ ] 正常（正常）：95%–100%。感受：通常没有感觉

**需确认的说明**

- [ ] bands『93%–94% 低于正常范围』是根据 MedlinePlus『正常 95%–100%』推出来的，来源没有给这一档单独的处理建议，feelings 留空；请医生决定是否补充处理建议。
- [ ] 已删除：原调研『91%–94% 偏低』分档、『≤ 90% 低氧血症』和『< 85% 严重低氧』分档（WHO 手册未打开，91–94 与 < 85 无统一出处），改用 MedlinePlus 的 92% 和 88% 两个处理界值。
- [ ] 已删除：低氧感受中的『头痛』『烦躁或意识模糊』『嗜睡』，MedlinePlus 只列了发绀、气短、胸痛胸闷、心跳快。
- [ ] 已删除：『其他智能手表/戒指，反射式 PPG，准确性低于指夹式』一条，未打开来源。
- [ ] Apple 血氧 App measuresDirectly 设为 true（光学测量血氧本身），但 Apple 声明非医疗用途；请确认这样标注是否合适。
- [ ] regions 映射（发绀 -> face-jaw、wrist-hand；胸闷心跳快 -> chest-center、chest-l）为编辑归类。

**来源**

- MedlinePlus: Pulse Oximetry: https://medlineplus.gov/lab-tests/pulse-oximetry/
- Apple Support: How to use the Blood Oxygen app on Apple Watch: https://support.apple.com/en-us/120358
- Apple: watchOS Feature Availability: https://www.apple.com/watchos/feature-availability/
- Apple（中国大陆）：比较 Apple Watch 机型: https://www.apple.com.cn/watch/compare/

### 体温（`body-temperature`）

分段依据：分段依据：《诊断学》教材以口腔温度划分的发热分度；低体温一档用 NHS 的界值（体温低于 35℃）。

**分段与感受**

- [ ] 低体温（危急）：体温 < 35.0。感受：打寒战、皮肤苍白、发冷、发干、嘴唇或皮肤发青发灰、疲倦、严重时口齿不清、呼吸变慢、意识混乱
- [ ] 正常（口温）（正常）：36.3–37.2。感受：通常没有感觉
- [ ] 低热（偏高）：口温 37.3–38.0。感受：感觉发热或发冷、打寒战
- [ ] 中等度热（高）：口温 38.1–39.0。感受：胸口或后背摸起来比平时热、忽冷忽热或打寒战、出汗、皮肤发热发红
- [ ] 高热（高）：口温 39.1–41.0。感受：胸口或后背摸起来比平时热、忽冷忽热或打寒战、出汗、皮肤发热发红
- [ ] 超高热（危急）：口温 > 41.0。感受：胸口或后背摸起来比平时热、皮肤发热发红

**需确认的说明**

- [ ] 发热分度来源是掌阅上的《诊断学》（詹华奎 主编）电子书章节，页面未显示版次和出版社；原调研引用的人卫第 9 版《诊断学》原文未取得。两者数值一致，请确认引用哪本教材。
- [ ] bands『低体温 < 35℃』来自 NHS，指的是体温而非口温，和其余各档的口温口径不同；severity 设为 critical 是因为 NHS 建议怀疑低体温时直接去急诊。
- [ ] bands 发热各档的感受来自 NHS 对 38℃ 及以上发烧的描述，分配到中等度热、高热、超高热是编辑归类；低热一档用的是 NHS『低于 38℃ 也可能发烧』那句。
- [ ] 已删除：原调研各档的『乏力』『头痛』『全身肌肉酸痛』『口干』『心跳加快』『呼吸加快』『烦躁』『儿童热性惊厥』，以及超高热的『谵妄、意识障碍、抽搐』，已打开的来源未列。超高热 severity 设为 critical 属编辑判断，请医生确认并考虑补回神经系统症状。
- [ ] 已删除：『额温、耳温受环境与操作影响较大』和『智能戒指（如 Oura）夜间皮肤温度偏差』，未打开来源。
- [ ] 苹果功能可用性页面未单独列出手腕温度；国行比较页列有『手腕温度感应』。

**来源**

- 《诊断学》（詹华奎 主编）：发热（掌阅电子书）: https://s.zhangyue.com/read?bid=13013882&cid=36
- NHS: Hypothermia: https://www.nhs.uk/conditions/hypothermia/
- NHS: High temperature (fever) in adults: https://www.nhs.uk/symptoms/fever-in-adults/
- Apple Support: Track your nightly wrist temperature changes with Apple Watch: https://support.apple.com/en-us/102674
- Apple Support: Track your overnight and daytime vitals with Apple Watch: https://support.apple.com/120142
- Apple: watchOS Feature Availability: https://www.apple.com/watchos/feature-availability/

### 血糖（`blood-glucose`）

分段依据：分段依据：中华医学会《中国糖尿病防治指南（2024 版）》的糖代谢状态分类（采用 WHO 1999 标准）、糖尿病诊断标准和低血糖分级，数值为静脉血浆葡萄糖。

**分段与感受**

- [ ] 3 级低血糖（严重）（危急）：不看具体数值：出现意识或行为改变，需要别人帮助处理。感受：神志改变、抽搐、昏迷
- [ ] 2 级低血糖（偏低）：< 3.0。感受：心悸、出汗、手抖、头晕、神志改变、思考和判断变慢
- [ ] 1 级低血糖（用降糖药的糖尿病患者）（偏低）：3.0–3.9（不含 3.9）。感受：心悸、焦虑、出汗、头晕、手抖、饥饿感
- [ ] 正常空腹血糖（正常）：空腹 3.9–6.1（不含 6.1），且糖负荷后 2 小时 < 7.8。感受：通常没有感觉
- [ ] 空腹血糖受损（糖尿病前期）（偏高）：空腹 6.1–7.0（不含 7.0），且糖负荷后 2 小时 < 7.8。感受：无
- [ ] 糖尿病（高）：空腹 ≥ 7.0；或糖负荷后 2 小时 ≥ 11.1；或有典型症状时随机血糖 ≥ 11.1。感受：烦渴、喝水多、尿多、吃得多、不明原因体重下降、视力模糊
- [ ] 高血糖危象（酮症酸中毒、高渗状态）（危急）：血糖明显升高（高渗状态 ≥ 33.3；酮症酸中毒时血糖常 ≥ 11.1 并有酮体升高）。感受：食欲差、恶心呕吐、腹痛、头痛、烦躁、嗜睡、呼吸深而大，呼气有烂苹果味、严重时尿少、皮肤发干、意识不清

**需确认的说明**

- [ ] 中国糖尿病指南全文 PDF 托管在 files.sciconf.cn，已打开并核对表 2（糖代谢状态分类）、表 3（诊断标准）、低血糖分级表、DKA 和 HHS 诊断标准。
- [ ] bands 低血糖各级的感受：指南只把症状分成交感神经兴奋（心悸、焦虑、出汗、头晕、手抖、饥饿感）和中枢神经症状（神志改变、认知障碍、抽搐、昏迷），没有按级别对应；按级别分配是编辑归类。
- [ ] bands『高血糖危象』的界值：高渗状态 ≥ 33.3 是指南诊断标准之一；酮症酸中毒的诊断还需要血酮/尿酮和血 pH 或碳酸氢根，这里只写了血糖部分。原调研写的『酮症酸中毒血糖常 > 13.9』已改为指南的 ≥ 11.1。
- [ ] 已删除：『非糖尿病者低血糖诊断线 < 2.8』，来源只有澎湃号转载的公众号文章，本次打开的 2024 版指南中没找到这一界值。请医生确认是否补回。
- [ ] 已删除：『mg/dL = mmol/L × 18』的换算和 ADA 低血糖分级的 mg/dL 数值（ADA 资料本次未打开；指南分级与 ADA 一致）。
- [ ] 已删除：低血糖『夜间噩梦、晨起头痛』『面色苍白』和糖尿病『多数早期无感觉』，未在已打开来源中找到。
- [ ] 已删除：CGM 品牌名（Dexcom、FreeStyle Libre、硅基动感、三诺）和『组织间液比血糖滞后几分钟』，未打开来源。
- [ ] 空腹血糖受损一档 feelings 留空：来源未描述感受。
- [ ] regions 映射（口渴 -> throat；尿多 -> suprapubic；饥饿 -> epigastrium；呼吸深大 -> chest-center）为编辑归类。

**来源**

- 中华医学会糖尿病学分会：中国糖尿病防治指南（2024版）（中华糖尿病杂志 2025;17(1):16-139）: https://files.sciconf.cn/master/50/33230/202501/20250120111901_47273.pdf
- FDA: Do Not Use Smartwatches or Smart Rings to Measure Blood Glucose Levels (Safety Communication, 2024-02-21): https://www.fda.gov/medical-devices/safety-communications/do-not-use-smartwatches-or-smart-rings-measure-blood-glucose-levels-fda-safety-communication

### 呼吸频率（`respiratory-rate`）

分段依据：分段依据：美国国家医学图书馆 MedlinePlus 的成人静息呼吸频率（12–20 次/分）。

**分段与感受**

- [ ] 呼吸过慢（偏低）：静息时 < 12。感受：头晕、极度疲倦、活动时很快就累、气短、无力、胸痛、意识混乱
- [ ] 正常（正常）：静息 12–20。感受：通常没有感觉
- [ ] 呼吸过快（偏高）：静息时 > 20。感受：呼吸又快又浅
- [ ] 呼吸过快伴危险信号（危急）：呼吸快，同时出现下面任一情况。感受：皮肤、指甲、牙龈、嘴唇或眼周发青发灰、胸痛、每次吸气时胸壁往里凹、发热、呼吸费力、以前从没这样快过、症状越来越重

**需确认的说明**

- [ ] bands『呼吸过慢 < 12』：MedlinePlus 只给了正常范围 12–20；克利夫兰医学中心说低于正常范围（如 18–50 岁低于 12）可能是呼吸过慢，但它把呼吸过慢定义为『相对年龄和活动水平异常地慢』，没有固定界值。
- [ ] bands『呼吸过快伴危险信号』取自 MedlinePlus 的拨打急救条件。
- [ ] 已删除：原调研『> 24–30 次/分常提示病情较重』（早期预警评分切点，未找到来源）和呼吸过速感受中的『说话断续』『颈部辅助呼吸肌用力』。
- [ ] 已删除：Apple 呼吸频率『通过加速度计估计』（Apple 页面未写原理）和支持机型列表（未在已打开页面核对）；『其他手表、戒指、床垫式睡眠监测』一条，未打开来源。
- [ ] 已删除：『常见于镇静药、颅内压增高』，克利夫兰页面未列镇静药；改为该页列出的病因。
- [ ] Apple 呼吸频率 measuresDirectly 设为 true 是编辑判断（它记录的是呼吸次数本身，但原理未公开）。
- [ ] regions 映射为编辑归类。

**来源**

- MedlinePlus: Rapid shallow breathing: https://medlineplus.gov/ency/article/007198.htm
- Cleveland Clinic: Bradypnea: https://my.clevelandclinic.org/health/symptoms/24832-bradypnea
- Apple Support: Track your sleep with Apple Watch: https://support.apple.com/guide/watch/track-your-sleep-apd830528336/26/watchos/26
- Apple Support: Track your overnight and daytime vitals with Apple Watch: https://support.apple.com/120142

### 心率变异性（`hrv`）

分段依据：不分人群界值：HRV 因人而异，并随年龄下降，按克利夫兰医学中心的说明只和自己过去的数值比较。

**分段与感受**

- [ ] 和自己的基线比较（正常）：没有统一的正常值；看自己一段时间的趋势。感受：HRV 本身没有感觉

**需确认的说明**

- [ ] 克利夫兰医学中心页面给出了 24 小时记录的心跳间期标准差（SDNN）参考值：< 50 ms 不健康，50–100 ms 受损，> 100 ms 健康。手表的短时读数与 24 小时记录不同，本条未采用这组数值；请医生判断是否以说明形式补充。
- [ ] 已删除：unit 中『Apple 使用 SDNN，多数其他品牌使用 RMSSD』，已打开的 Apple 页面未写算法。
- [ ] 已删除：『Garmin、华为、Oura、WHOOP 等用 HRV 推算压力或恢复分数』一条，未打开来源。
- [ ] 已删除：『常与饮酒、生病初期同时出现』，克利夫兰页面未提饮酒和生病。
- [ ] Apple HRV measuresDirectly 设为 true 是编辑判断；克利夫兰页面说腕戴设备通常不够灵敏。
- [ ] 单一 band 的 severity 设为 normal 只表示『比较方法』，不代表任何读数正常。

**来源**

- Cleveland Clinic: Heart Rate Variability (HRV): https://my.clevelandclinic.org/health/symptoms/21773-heart-rate-variability-hrv
- Apple Support: Track your overnight and daytime vitals with Apple Watch: https://support.apple.com/120142

### 睡眠呼吸暂停（`sleep-breathing`）

分段依据：分段依据：默沙东诊疗手册专业版的阻塞性睡眠呼吸暂停严重程度分级（AHI）。

**分段与感受**

- [ ] 未达到诊断标准（正常）：AHI < 5。感受：通常没有感觉
- [ ] 轻度（偏高）：AHI 5–15（不含 15）。感受：打鼾、睡醒后仍觉得没休息好、白天疲倦、犯困
- [ ] 中度（高）：AHI 15–30。感受：打鼾响亮、睡眠中憋醒、喘气，或同床的人看到呼吸停顿、难以维持睡眠、白天困倦、注意力不集中、早上起来嗓子痛、口干或头痛
- [ ] 重度（高）：AHI > 30。感受：打鼾响亮、睡眠中憋醒、喘气，或同床的人看到呼吸停顿、难以维持睡眠、白天困倦、注意力不集中、早上起来嗓子痛、口干或头痛

**需确认的说明**

- [ ] AHI 分级原调研引用 AASM（未打开），现改为默沙东专业版；默沙东写法为轻度 ≥ 5 且 < 15、中度 ≥ 15 且 ≤ 30、重度 > 30，本条按此写。中国成人 OSA 指南未打开。
- [ ] bands 各级感受：默沙东列的是 OSA 的一般症状，没有按严重程度对应；轻、中、重各档的分配是编辑归类。『AHI < 5 未达到诊断标准』是由诊断界值推出的。
- [ ] 重度 severity 设为 high 而非 critical：重度 OSA 本身不属于急症，属编辑判断。
- [ ] 已删除：『夜尿增多』『开车开会时也会睡着』『夜间血氧反复下降』『晨起血压高』『心悸』，默沙东该页未列。
- [ ] 已删除：Apple 通知『30 天内至少 10 晚升高时通知』的说法，Apple 页面实际写的是每 30 天至少戴表睡 10 晚，以及『持续』升高时通知；已按 Apple 原文改写。
- [ ] 已删除：『Samsung Galaxy Watch 睡眠呼吸暂停功能，2024 年获 FDA De Novo 授权』（来自记忆，未核实）；Apple 通知『FDA 2024 年 9 月许可』（未查 FDA 数据库）；『夜间连续记录型指夹血氧仪（ODI）』一条（未找到来源）。
- [ ] regions 映射为编辑归类。

**来源**

- 默沙东诊疗手册专业版：阻塞性睡眠呼吸暂停: https://www.msdmanuals.cn/professional/pulmonary-disorders/sleep-apnea/obstructive-sleep-apnea
- Apple Support: Sleep apnoea notifications on Apple Watch: https://support.apple.com/en-gb/120031
- Apple: watchOS Feature Availability: https://www.apple.com/watchos/feature-availability/
- Apple（中国大陆）：比较 Apple Watch 机型: https://www.apple.com.cn/watch/compare/

### 体重与体重指数（`body-weight`）

分段依据：分段依据：国家卫生行业标准 WS/T 428—2013《成人体重判定》的 BMI 分类。

**分段与感受**

- [ ] 低体重（偏低）：BMI < 18.5。感受：无
- [ ] 正常体重（正常）：18.5 ≤ BMI < 24.0。感受：通常没有感觉
- [ ] 超重（偏高）：24.0 ≤ BMI < 28.0。感受：无
- [ ] 肥胖（高）：BMI ≥ 28.0。感受：气短、活动不便、非常疲倦、关节痛和背痛、打鼾、情绪低落

**需确认的说明**

- [ ] BMI 和腰围界值核对的是国家卫生健康委卫生标准网的科普海报（2025 年世界标准日），海报注明参考 WS/T 428—2013；标准原文未打开。
- [ ] bands『肥胖』的感受来自 NHS 肥胖页，原调研的『长期可致膝痛、腰痛、打鼾、活动后气短』大体一致；把『关节痛』映射到 knee 是编辑归类。
- [ ] bands『低体重』『超重』feelings 留空：已删除原调研低体重的『乏力、怕冷、易疲劳』，未找到来源；超重没有来源描述感受。
- [ ] 已删除：『智能体脂秤（生物电阻抗估计体脂率，受饮水、进食、出汗影响大）』和『带电极的智能秤（如 Withings Body Scan）』两条，未打开可靠来源。
- [ ] 原调研写『超重 24.0–27.9』，标准写法是 24.0 ≤ BMI < 28.0，已按标准写法。

**来源**

- 国家卫生健康委卫生标准网：健康体重管理相关标准（含 WS/T 428—2013《成人体重判定》）: https://wsbz.nhc.gov.cn/wsbzw/upload/news/0c786e8e45394fdb9e471f02bf48cbcc.pdf
- NHS: Obesity: https://www.nhs.uk/conditions/obesity/
