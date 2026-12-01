# 医学审核清单

本文件由 `node scripts/content/medical-review.mjs` 从 `src/content/` 生成，不要手改。内容改动后重新生成。

请审核医生逐条确认：每条打勾表示内容正确、适合给普通读者看；不正确的请在条目后写明改法。“需确认的说明”是编写时记录的存疑点，不在网站上显示；“立即就医信号”和“尽快就医”会原样显示在疾病页上。

共 3 种疾病、26 种疼痛类型、2 项体征。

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

分段依据：美国心脏协会血压分级

**分段与感受**

- [ ] 正常（美国心脏协会分级）（正常）：收缩压 < 120 且舒张压 < 80。感受：通常没有感觉
- [ ] 血压偏高（偏高）：收缩压 120–129 且舒张压 < 80。感受：通常没有感觉
- [ ] 高血压 1 期（高）：收缩压 130–139 或舒张压 80–89。感受：通常没有感觉
- [ ] 高血压 2 期（高）：收缩压 ≥ 140 或舒张压 ≥ 90。感受：通常没有感觉
- [ ] 高血压急症（危急）：收缩压 > 180 和/或舒张压 > 120，并伴有症状。感受：胸痛、气短、背痛、麻木或无力、视物改变、说话困难

**来源**

- American Heart Association: Understanding Blood Pressure Readings: https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings
- Apple Support: Hypertension notifications on your Apple Watch: https://support.apple.com/117296

### 心率（`heart-rate`）

分段依据：成人静息心率

**分段与感受**

- [ ] 训练有素的运动员（正常）：静息 40–60。感受：无
- [ ] 成人正常静息心率（正常）：静息 60–100。感受：无
- [ ] 静息心率持续偏快（偏高）：静息时持续 > 100。感受：无
- [ ] 静息心率持续偏慢（非运动员）（偏低）：静息时持续 < 60。感受：无

**来源**

- MedlinePlus: Pulse: https://medlineplus.gov/ency/article/003399.htm
- Apple Support: Heart health notifications on your Apple Watch: https://support.apple.com/en-us/120276
