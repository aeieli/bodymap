# 医学审核清单

本文件由 `node scripts/content/medical-review.mjs` 从 `src/content/` 生成，不要手改。内容改动后重新生成。

请审核医生逐条确认：每条打勾表示内容正确、适合给普通读者看；不正确的请在条目后写明改法。“需确认的说明”是编写时记录的存疑点，不在网站上显示；“立即就医信号”和“尽快就医”会原样显示在疾病页上。

共 47 种疾病、70 个症状、56 项检查、26 种疼痛类型、10 项体征。

每种病的挂号科室、常做检查和紧急程度按国内门诊习惯填写，来源依据写在该病的“需确认的说明”里；没有写依据的，是编写时按常规做法填的，请重点核对。

## 1. 心脏和血管

### 高血压（`hypertension`）

**需确认的说明**

- [ ] redFlags：研究稿的三条（突然胸痛不缓解；胸痛伴出汗、恶心、头晕或气短；胸痛向手臂、颈部、下巴、上腹或背部扩散）抄自 NHS 高血压页上“可能是心脏病发作”的 999 框，属于心梗信号，已全部删除，换成高血压急症信号。
- [ ] redFlags 第 1、2 条依据 AHA 高血压危象页：血压高于 180/120 且有胸痛、气短、背痛、麻木、无力、视力变化或说话困难时拨打 911。
- [ ] redFlags 第 3 条依据默沙东大众版：收缩压 ≥180 和/或舒张压 ≥120 并有器官损伤时为高血压急症，症状含恶心呕吐、气短、躁动、异常头痛，严重时意识模糊、抽搐、昏迷，需在医院紧急治疗。默沙东没有直接写“呼叫急救”，“拨打 120”是按 AHA 的 911 建议推及，请医生确认。
- [ ] signs 阈值：采用 NHS 数字（诊室 140/90，家庭 135/85）。默沙东大众版按美国 2017 指南把 130/80 起算为 1 级高血压。请医生确认与国内指南口径是否一致。
- [ ] seeDoctorSoon 第 1 条来自 AHA（无症状的 180/120 以上，复测仍高，尽快联系医生，通常不需住院）；第 2、3 条来自 NHS 的 111 紧急建议框。
- [ ] regions：去掉研究稿的 whole-body；只保留 head（头痛）和 eye（视物模糊）。NHS 提到少数人胸痛，但未加 chest-center，以免读者从胸痛部位查到高血压，这是编辑决定。
- [ ] pain 留空：来源说高血压通常没有症状。
- [ ] exams 依据默沙东大众版诊断部分：多日测量血压、动态血压、心电图、血液和尿液检查；眼底检查未列入。departments：部分医院单设高血压科。

**症状（会出现在症状查病的结果里）**

- [ ] 头痛：少数人头痛；多数人没有任何不适，只能靠量血压发现
- [ ] 看东西模糊：少数人看东西模糊

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：心血管内科
- [ ] 常做检查（常先做的在前）：诊室和家庭血压测量、24 小时动态血压、心电图、血生化、尿常规

**立即就医信号（拨打 120 或去急诊）**

- [ ] 血压在 180/120 毫米汞柱以上，同时胸痛、气短或背痛
- [ ] 血压在 180/120 以上，同时手脚麻木或无力、看东西突然变化，或说话困难
- [ ] 血压在 180/120 以上，同时出现异常的剧烈头痛、恶心呕吐、烦躁不安、意识模糊或抽搐

**尽快就医**

- [ ] 血压超过 180/120 但没有任何不适：至少休息 1 分钟后再量一次，仍然这么高就尽快联系医生调整用药
- [ ] 经常头痛或看东西模糊
- [ ] 胸痛时有时无

**来源**

- NHS: High blood pressure (hypertension): https://www.nhs.uk/conditions/high-blood-pressure/
- 默沙东诊疗手册大众版：高血压: https://www.msdmanuals.cn/home/heart-and-blood-vessel-disorders/high-blood-pressure/high-blood-pressure
- American Heart Association: Hypertensive crisis, when you should call 911 for high blood pressure: https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/hypertensive-crisis-when-you-should-call-911-for-high-blood-pressure

### 冠心病心绞痛（`angina`）

**需确认的说明**

- [ ] redFlags：研究稿“发作比以往更频繁、更久，或在静息时出现（可能是不稳定型心绞痛）”在 NHS 页属于 111 紧急建议而不是 999，已移到 seeDoctorSoon；NHS 页没有“不稳定型心绞痛”一词，已去掉。医生可能认为静息发作应列为急症，请确认。
- [ ] redFlags 第 2 条（第二次用药后 5 分钟仍有症状）出自 NHS 心绞痛治疗子页，已加为来源。NHS 写的是 GTN（硝酸甘油喷剂或片剂），国内常用舌下含服硝酸甘油片，用法以医嘱为准。
- [ ] pain 为编辑归类：crushing-pain 对应 NHS “tightness, squeezing or pressure”，dull-pain 对应 “like a dull ache”，radiating-pain 对应 999 框里的 “spreads to your left or right arm, neck, jaw, shoulder, stomach or back”。
- [ ] regions：去掉研究稿的 chest-l（来源只写 chest）；加 shoulder-r 和 arm-r（来源写 shoulders 和 left or right arm）。来源写 neck；本站 neck 区域是颈后，心脏牵涉的颈部痛在颈前，改用 throat（颈前）区域，请确认。epigastrium 和 upper-back 只出自 999 框的扩散部位。
- [ ] pain：来源只写痛“扩散到”颈、下巴、肩、手臂、背。按本站定义（放射痛＝神经根受压沿神经传开；牵涉痛＝内脏病变痛在远处体表），心脏引起的这些部位痛归为牵涉痛，替换了 radiating-pain。请确认。
- [ ] urgency 为 soon：指休息几分钟就缓解的典型心绞痛；新出现、加重或休息不缓解的胸痛按 redFlags 去急诊。exams 依据默沙东大众版：心电图、负荷试验、超声心动图、CT 冠脉造影、冠脉造影。

**症状（会出现在症状查病的结果里）**

- [ ] 胸痛：胸口发紧、像被挤压，或闷闷的钝痛；多在活动、激动或受冷时发作，休息几分钟就停
- [ ] 胸闷
- [ ] 肩膀痛：痛可传到肩膀
- [ ] 胳膊或手痛：痛可传到手臂，多为左臂
- [ ] 脸痛：下巴或颈部也可能痛
- [ ] 气短
- [ ] 恶心呕吐
- [ ] 头晕
- [ ] 出汗多

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：心血管内科
- [ ] 常做检查（常先做的在前）：心电图、运动负荷试验、心脏超声、冠状动脉 CTA、冠状动脉造影

**立即就医信号（拨打 120 或去急诊）**

- [ ] 已确诊心绞痛，休息或用药后胸痛仍不停止（不要自己开车去医院）
- [ ] 用硝酸甘油：第一次无效，5 分钟后再用一次，第二次用后 5 分钟仍有症状
- [ ] 突然胸痛或胸口不适一直不消失，感觉像挤压、压迫、烧灼或消化不良
- [ ] 胸痛扩散到左臂或右臂、颈部、下巴、肩膀、上腹或背部
- [ ] 胸痛同时出汗、恶心、头晕眼花或气短

**尽快就医**

- [ ] 怀疑自己有心绞痛
- [ ] 胸痛或其他心绞痛症状时有时无
- [ ] 已确诊心绞痛，但发作比以前更重、更频繁、持续更久，或在休息时也发作

**来源**

- NHS: Angina: https://www.nhs.uk/conditions/angina/
- NHS: Angina treatment: https://www.nhs.uk/conditions/angina/treatment/
- 默沙东诊疗手册大众版：冠心病心绞痛: https://www.msdmanuals.cn/home/Heart-and-Blood-Vessel-Disorders/Coronary-Artery-Disease/Stable-Angina

### 急性心肌梗死（心脏病发作）（`myocardial-infarction`）

**需确认的说明**

- [ ] redFlags：按 NHS 心脏病发作症状页的 999 框重写。研究稿“胸痛伴大汗、气短、晕厥或面色苍白发灰”拆成来源写法（严重呼吸困难；嘴唇或皮肤苍白、发青、发灰；晕倒无反应）。
- [ ] seeDoctorSoon：NHS 把“胸痛同时恶心呕吐”和“胸痛同时心跳异常”放在 111 紧急建议而不是 999。医生可能认为胸痛伴呕吐应列为急症，请确认。
- [ ] pain：删去研究稿的 referred-pain，来源只写“扩散/放射”，没有区分牵涉痛。burning-pain 是对 NHS “indigestion-like… a burning feeling in your chest” 的归类；crushing-pain 对应 “crushing or squeezing”。
- [ ] regions：去掉 chest-l（来源写胸部正中）。epigastrium 依据默沙东“少数表现为腹痛，可能被误认为消化不良”。来源写 neck；本站 neck 区域是颈后，心脏牵涉的颈部痛在颈前，改用 throat（颈前）区域，请确认。
- [ ] signs 第 5 条：默沙东写糖尿病患者也属于更可能无胸痛的人群，未写进正文以保持简短，医生可考虑加回。
- [ ] 默沙东写怀疑心脏病发作时应立即呼叫急救并嚼服阿司匹林；NHS 写有阿司匹林可服 300mg（过敏者不服）。这是处置建议，未放进字段，是否在页面写阿司匹林请医生决定。
- [ ] pain：来源只写痛“扩散到”手臂、颈、下巴、背。按本站定义归为牵涉痛（心脏→左肩、左臂内侧、下颌），替换了 radiating-pain。请确认。
- [ ] exams 依据默沙东大众版：心电图最先做，同时抽血查肌钙蛋白并复查，再按需做超声心动图和冠脉造影。

**症状（会出现在症状查病的结果里）**

- [ ] 胸痛：胸口正中像被重物压住，比心绞痛重、更久，休息或用硝酸甘油也不缓解
- [ ] 胳膊或手痛：多传到左臂，少数右臂
- [ ] 脸痛：可传到颈部和下巴
- [ ] 后背痛：可传到背部
- [ ] 气短
- [ ] 出汗多
- [ ] 恶心呕吐
- [ ] 烧心反酸：有的人像消化不良，胸口烧灼、发胀

**就诊**

- [ ] 紧急程度：立即（拨打 120 或去急诊）
- [ ] 挂号科室（按先后）：急诊科、心血管内科
- [ ] 常做检查（常先做的在前）：心电图、肌钙蛋白、心脏超声、冠状动脉造影

**立即就医信号（拨打 120 或去急诊）**

- [ ] 胸口发紧或像被挤压的痛（立即拨打 120，不要自己开车去医院）
- [ ] 胸痛扩散到手臂、颈部或下巴
- [ ] 呼吸非常困难：大口喘气、像被噎住，或说不出话
- [ ] 嘴唇或皮肤苍白、发青或发灰
- [ ] 病人晕倒、叫不醒或反应不正常；没有正常呼吸时立即开始心肺复苏

**尽快就医**

- [ ] 突然比平时更喘
- [ ] 胸痛同时恶心或呕吐
- [ ] 胸痛同时感到心跳很快、很慢、漏跳或扑腾

**来源**

- NHS: Heart attack symptoms: https://www.nhs.uk/conditions/heart-attack/symptoms/
- 默沙东诊疗手册大众版：急性冠脉综合征（心脏病发作；心肌梗死；不稳定型心绞痛）: https://www.msdmanuals.cn/home/heart-and-blood-vessel-disorders/coronary-artery-disease/acute-coronary-syndromes-unstable-angina-and-heart-attack-myocardial-infarction

### 心房颤动（房颤）（`atrial-fibrillation`）

**需确认的说明**

- [ ] signs：研究稿“摸脉搏时快慢不齐、强弱不一”中的“强弱不一”来源没有写，已删去，改为 NHS 的 “pulse is not steady”。
- [ ] seeDoctorSoon：NHS 把这三条标为“非紧急，看全科医生”，本站放进 seeDoctorSoon。
- [ ] redFlags 第 3 条：卒中信号出自 NHS 房颤页 999 框本身（剧烈头痛、一侧无力或麻木、视物模糊或失明、意识混乱或说话困难），与原稿一致，措辞按来源补全。
- [ ] pain：crushing-pain 是对 NHS “chest pain or tightness” 的归类；房颤胸痛不是特征性表现，是否保留请医生确认。
- [ ] regions：去掉研究稿的 chest-l，来源只写 chest。
- [ ] exams：24 小时动态心电图不在默沙东大众版房颤诊断部分，列入是因为它是发现阵发性房颤的常规办法，请确认。

**症状（会出现在症状查病的结果里）**

- [ ] 心慌：心跳不规则，常超过每分钟 100 次
- [ ] 乏力
- [ ] 气短
- [ ] 头晕：头晕，或像要晕倒
- [ ] 胸闷：有的人胸痛或胸口发紧

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：心血管内科
- [ ] 常做检查（常先做的在前）：心电图、24 小时动态心电图、心脏超声、甲状腺功能

**立即就医信号（拨打 120 或去急诊）**

- [ ] 心跳快或不规则，同时胸痛、气短、出汗、恶心或呕吐
- [ ] 心跳快或不规则，同时晕倒、头晕或跌倒
- [ ] 心跳快或不规则，同时剧烈头痛、一侧脸或身体无力或麻木、看不清或失明、意识混乱或说话困难（可能是卒中）

**尽快就医**

- [ ] 怀疑自己有房颤
- [ ] 心慌反复出现或越来越重
- [ ] 已确诊房颤，但治疗后症状没有改善

**来源**

- NHS: Atrial fibrillation: https://www.nhs.uk/conditions/atrial-fibrillation/
- 默沙东诊疗手册大众版：心房颤动（房颤）: https://www.msdmanuals.cn/home/Heart-and-Blood-Vessel-Disorders/Abnormal-Heart-Rhythms/Atrial-Fibrillation-and-Atrial-Flutter

### 主动脉夹层（`aortic-dissection`）

**需确认的说明**

- [ ] sources：研究稿把 NHS 肋软骨炎页列为来源，该页与主动脉夹层无关，已删去，换成 MedlinePlus 主动脉夹层页（写明出现症状或剧烈胸痛时拨打 911 或去急诊）。NHS 没有主动脉夹层专页（/conditions/aortic-dissection/ 返回 404）。
- [ ] redFlags 第 2 条：研究稿“走路不稳、看不清或说话困难”在所读来源中没有逐项列出，改为来源写法：晕厥、气短（MedlinePlus），中风样表现（MedlinePlus “stroke symptoms”；默沙东“中风”和“肢体无法移动”）。
- [ ] pain：按规则只保留 tearing-pain（移动的痛包含在撕裂样痛内），删去研究稿的游走性痛和放射痛。MedlinePlus 另写 “sharp, stabbing”，未单独列为 sharp-pain 或 stabbing-pain。
- [ ] regions：epigastrium 是对来源“腹痛”的编辑归类；lower-back 对应默沙东“下背痛”。
- [ ] signs 第 4 条：两臂血压不同是医生检查所见，读者自己察觉不到。
- [ ] icd11：统计表没有单独的“主动脉夹层”总码，BD50 是“主动脉瘤或夹层”，夹层按部位细分为 BD50.0–BD50.2。
- [ ] exams：默沙东写胸片通常最先做，CT 血管造影最常用；心电图不在其诊断部分，列在首位是因为急诊胸痛都先做心电图排除心梗，请确认。
- [ ] departments：A 型夹层多由心脏大血管外科（心外科）手术，B 型多由血管外科处理；这里只列血管外科，请确认科室名称。

**症状（会出现在症状查病的结果里）**

- [ ] 胸痛：突然剧烈的撕裂样痛，多在胸骨后
- [ ] 后背痛：两侧肩胛骨之间剧痛
- [ ] 腰痛：痛顺着撕裂方向往腹部和腰背移动
- [ ] 晕倒
- [ ] 气短

**就诊**

- [ ] 紧急程度：立即（拨打 120 或去急诊）
- [ ] 挂号科室（按先后）：急诊科、血管外科
- [ ] 常做检查（常先做的在前）：心电图、胸片、主动脉 CTA、心脏超声

**立即就医信号（拨打 120 或去急诊）**

- [ ] 突然出现剧烈的撕裂样或刀割样胸痛或背痛
- [ ] 胸痛或背痛同时晕倒、气短，或出现像中风的表现，比如手脚突然无力或不能动

**来源**

- 默沙东诊疗手册大众版：主动脉夹层: https://www.msdmanuals.cn/home/heart-and-blood-vessel-disorders/diseases-of-the-aorta-and-its-branches/aortic-dissection
- MedlinePlus: Aortic dissection: https://medlineplus.gov/ency/article/000181.htm

### 下肢深静脉血栓（`deep-vein-thrombosis`）

**需确认的说明**

- [ ] pain：删去研究稿的 distending-pain。来源写的是 “throbbing pain” 和 “swelling”，肿胀不是疼痛性质，“胀痛”属编辑推断。
- [ ] signs 第 4 条：研究稿“长时间卧床”改为来源写的“卧床 3 天以上”；补上激素替代治疗。NHS 还列了既往血栓、癌症、心衰、静脉曲张、易栓症、炎症性肠病、脱水等，为简短未列出。
- [ ] regions：来源写 “calf or thigh”，本站大腿只有 thigh-back，映射为编辑归类。NHS 还提到症状偶见于手臂，少数人只有下腹痛（盆腔静脉血栓），本条未收。
- [ ] seeDoctorSoon 来自 NHS“预约紧急全科门诊或拨打 111”框；孕妇另需联系产科。
- [ ] exams 依据默沙东大众版：多普勒超声确诊，有时先查 D-二聚体。
- [ ] departments：国内也常由介入科诊治；出现气短或胸痛（疑似肺栓塞）时去急诊，见 redFlags。

**症状（会出现在症状查病的结果里）**

- [ ] 腿痛：一条腿一跳一跳地痛，多在小腿
- [ ] 腿肿：同一条腿肿，痛处皮肤发红或颜色变深

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：血管外科
- [ ] 常做检查（常先做的在前）：D-二聚体、下肢静脉超声

**立即就医信号（拨打 120 或去急诊）**

- [ ] 腿痛、腿肿的同时出现气短或胸痛：血栓可能已到肺部（肺栓塞），会危及生命

**尽快就医**

- [ ] 怀疑自己有下肢深静脉血栓

**来源**

- NHS: Deep vein thrombosis (DVT): https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/
- 默沙东诊疗手册大众版：下肢深静脉血栓: https://www.msdmanuals.cn/home/Heart-and-Blood-Vessel-Disorders/Venous-Disorders/Deep-Vein-Thrombosis-DVT

## 2. 肺和气道

### 普通感冒（急性上呼吸道感染）（`common-cold`）

**需确认的说明**

- [ ] redFlags：研究稿把“喘不上气或胸痛”列为红旗，NHS 感冒页把它放在“非紧急，看全科医生”框里，已移到 seeDoctorSoon。NHS 感冒页没有 999 框，故 redFlags 为空。
- [ ] signs 第 3 条：研究稿“低热”改为“发热”，NHS 写的是 high temperature。
- [ ] seeDoctorSoon 全部来自 NHS“非紧急，看全科医生”框。
- [ ] pain：aching-pain 对应 NHS “aching muscles”；嗓子痛未归入任何疼痛类型。
- [ ] vitals：body-temperature，因为来源以发热天数和体温很高作为就医信号。
- [ ] departments：很多医院要求发热的人先到发热门诊，所以列入 fever-clinic，请确认。exams：默沙东写凭症状诊断，通常不需要化验。

**症状（会出现在症状查病的结果里）**

- [ ] 鼻塞流涕
- [ ] 嗓子痛：嗓子痛，声音可能变哑
- [ ] 咳嗽
- [ ] 发热：可能发热
- [ ] 全身酸痛
- [ ] 闻不到或尝不出味道：可能尝不出味道、闻不到气味

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：全科医学科、呼吸内科、发热门诊
- [ ] 常做检查（常先做的在前）：医生查体

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 发热超过 3 天
- [ ] 症状加重，或 10 天后仍没有好转
- [ ] 体温很高，或一阵冷一阵热、发抖
- [ ] 气短或胸痛
- [ ] 咳嗽超过 3 周
- [ ] 有糖尿病或心、肺、肾的长期疾病，或免疫力低下（如正在化疗）

**来源**

- NHS: Common cold: https://www.nhs.uk/conditions/common-cold/
- 默沙东诊疗手册大众版：普通感冒（急性上呼吸道感染）: https://www.msdmanuals.cn/home/Infections/Respiratory-Virus-Infections/Common-Cold

### 肺炎（`pneumonia`）

**需确认的说明**

- [ ] pain：删去研究稿的 stabbing-pain。NHS 和默沙东大众版都只写“胸痛”，没有描述性质；胸膜性痛常被归为刺痛，但所读来源不支持。保留 aching-pain（NHS “an aching body”）。
- [ ] regions：chest-l 和 chest-r 是编辑归类，来源只写“胸痛”，没有写哪一侧。
- [ ] vitals：respiratory-rate 依据默沙东“婴幼儿有时仅表现为呼吸加快”；spo2 依据默沙东把“血中氧含量低”列为严重并发症。
- [ ] seeDoctorSoon：NHS 111/紧急全科框还写了“咳嗽已持续至多 3 周”，措辞含糊，未收。第 4 条出自 NHS 治疗部分。
- [ ] departments：列入发热门诊的理由同普通感冒，请确认。

**症状（会出现在症状查病的结果里）**

- [ ] 咳嗽：常咳黄色或绿色的痰
- [ ] 发热
- [ ] 气短
- [ ] 呼吸有哨音（哮鸣）：呼吸时可能有喘鸣声
- [ ] 胸痛：吸气或咳嗽时胸痛
- [ ] 全身酸痛
- [ ] 乏力
- [ ] 没胃口
- [ ] 突然糊涂：老年人常突然糊涂

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：呼吸内科、发热门诊
- [ ] 常做检查（常先做的在前）：医生查体、胸片、血常规、胸部 CT

**立即就医信号（拨打 120 或去急诊）**

- [ ] 呼吸非常困难：像被噎住、大口喘气，或说不出话
- [ ] 皮肤、嘴唇或舌头苍白、发青或出现花斑
- [ ] 咳血
- [ ] 突然糊涂，比如不知道自己在哪
- [ ] 婴儿叫不醒，或全身发软

**尽快就医**

- [ ] 咳出黄色或绿色的痰
- [ ] 胸痛时有时无，或在呼吸、咳嗽时出现
- [ ] 感到气短
- [ ] 在家服抗生素 2 到 3 天后仍不见好转

**来源**

- NHS: Pneumonia: https://www.nhs.uk/conditions/pneumonia/
- 默沙东诊疗手册大众版：肺炎概述: https://www.msdmanuals.cn/home/lung-and-airway-disorders/pneumonia/overview-of-pneumonia

### 支气管哮喘（`asthma`）

**需确认的说明**

- [ ] redFlags：研究稿“呼吸极度困难：立即拨打 120”在 NHS 999 框里没有单列，999 框写的是发作中加重、用到最大剂量仍不好转、没带吸入剂，已按此改写，“加重”包含原稿的意思。
- [ ] redFlags 第 2 条的吸入次数出自 NHS（蓝色缓解剂每 30–60 秒 1 下最多 10 下；AIR/MART 吸入剂每 1–3 分钟 1 下最多 6 下，本条未写）。NHS 还写叫救护车后 10 分钟未到可按同样最大剂量再用一次。国内常用药物与用法请医生确认。
- [ ] seeDoctorSoon：第 1 条来自 NHS 紧急全科建议；第 2、3 条来自“非紧急，看全科医生”框。
- [ ] pain：crushing-pain 是对 NHS “your chest feeling tight” 的归类，请确认。
- [ ] exams：呼出气一氧化氮（FeNO）不在默沙东大众版诊断部分，依据国内哮喘诊治常规列入，请确认。urgency 为 routine：指症状时有时无、尚未确诊的情况；急性发作见 redFlags。

**症状（会出现在症状查病的结果里）**

- [ ] 呼吸有哨音（哮鸣）：时有时无，夜里和清晨可能更重
- [ ] 咳嗽
- [ ] 气短
- [ ] 胸闷

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：呼吸内科
- [ ] 常做检查（常先做的在前）：肺功能检查、呼出气一氧化氮

**立即就医信号（拨打 120 或去急诊）**

- [ ] 哮喘发作时，任何时候感觉在加重
- [ ] 按发作时的用法用够最大次数的缓解吸入剂后仍不好转（蓝色缓解吸入剂每 30 到 60 秒吸 1 下，最多 10 下；或按医生给的哮喘行动计划）
- [ ] 哮喘发作时身边没有吸入剂

**尽快就医**

- [ ] 哮喘发作过后，即使已经好了，也要在 2 天内看医生
- [ ] 有哮喘症状，或治疗不见效、吸入剂越用越频繁
- [ ] 症状影响日常活动，或夜里把人憋醒

**来源**

- NHS: Asthma: https://www.nhs.uk/conditions/asthma/
- 默沙东诊疗手册大众版：支气管哮喘: https://www.msdmanuals.cn/home/Lung-and-Airway-Disorders/Asthma/Asthma

### 慢性阻塞性肺疾病（慢阻肺）（`copd`）

**需确认的说明**

- [ ] redFlags：删去研究稿的“胸口发紧发沉，或痛向手臂、背部、颈部、下巴扩散”。NHS 慢阻肺页的 999 框确实列了这两项，但它们是心脏病发作的信号（见心肌梗死条目），不是慢阻肺本身的急症。医生可能希望加回，因慢阻肺患者心脏病风险高。
- [ ] redFlags：研究稿“咳血、腿肿痛或心慌（需尽快就医）”不是急症，已移出。咳血放进 seeDoctorSoon；“一条腿痛或肿”（深静脉血栓信号）和“心慌”（心律问题）虽在 NHS 111 框里，但属于其他疾病，已删去，医生可考虑加回。
- [ ] seeDoctorSoon：“比平时更喘”“咳血”来自 NHS 111/紧急全科框；第 3 条来自“非紧急，看全科医生”框。
- [ ] vitals：spo2 依据默沙东“慢阻肺患者血氧含量较低……通常用脉搏血氧测定法监测”。
- [ ] exams 依据默沙东大众版：胸片和肺功能是基本检查，胸部 CT 帮助判断肺气肿。

**症状（会出现在症状查病的结果里）**

- [ ] 气短：活动时或活动后气短，多年逐渐加重
- [ ] 咳嗽：咳嗽老不好、有痰

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：呼吸内科
- [ ] 常做检查（常先做的在前）：肺功能检查、胸片、胸部 CT

**立即就医信号（拨打 120 或去急诊）**

- [ ] 呼吸非常困难：大口喘气、像被噎住，或说不出话
- [ ] 嘴唇或皮肤非常苍白、发青或发灰
- [ ] 突然糊涂，比如不知道自己在哪

**尽快就医**

- [ ] 比平时更喘
- [ ] 咳血
- [ ] 咳嗽 3 周或更久，或胸部反复感染

**来源**

- NHS: Chronic obstructive pulmonary disease (COPD): https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/
- 默沙东诊疗手册大众版：慢性阻塞性肺疾病: https://www.msdmanuals.cn/home/lung-and-airway-disorders/chronic-obstructive-pulmonary-disease-copd/chronic-obstructive-pulmonary-disease-copd

## 3. 消化道

### 胃炎（`gastritis`）

**需确认的说明**

- [ ] pain 留空：NHS 和默沙东都只写“疼痛”或“不适”，没有描述疼痛性质。研究稿原标“胀痛”，依据是“胀气、饱胀”，那是饱胀感，不是疼痛性质，已删除。
- [ ] regions 用 epigastrium：依据默沙东“上腹不适、疼痛”。NHS 只写 tummy pain，没有写具体部位。
- [ ] signs 删除“酸、辣、油腻食物和碳酸饮料可能加重”：本次所读 NHS 和默沙东胃炎页面都没有这一说法。
- [ ] signs 新增“不少人没有任何症状”：依据默沙东“胃炎通常无症状”。
- [ ] 研究稿 redFlags 第 4 条（吃一点就饱、体重下降、吞咽痛、持续呕吐）原本就标“需尽快就医”，已移到 seeDoctorSoon，对应 NHS 紧急预约全科医生或 111 的条目。
- [ ] exams：默沙东写多数人不需要检查，诊断不清或治疗无效时做胃镜；幽门螺杆菌呼气试验按国内常规列在首位，请确认。

**症状（会出现在症状查病的结果里）**

- [ ] 上腹痛（胃痛）：上腹痛或不适
- [ ] 腹胀：饱胀，常伴消化不良
- [ ] 没胃口
- [ ] 恶心呕吐

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：消化内科
- [ ] 常做检查（常先做的在前）：幽门螺杆菌呼气试验、胃镜

**立即就医信号（拨打 120 或去急诊）**

- [ ] 呕出鲜红的血，或呕吐物像咖啡渣
- [ ] 大便发黑、发黏、气味很臭
- [ ] 突然出现剧烈的腹痛或胸痛

**尽快就医**

- [ ] 没有胃口，或吃一点就饱
- [ ] 没有刻意减肥，体重却在下降
- [ ] 摸着肚子里像有肿块
- [ ] 吞咽时疼痛或咽不下去
- [ ] 反复呕吐

**来源**

- NHS: Gastritis: https://www.nhs.uk/conditions/gastritis/
- 默沙东诊疗手册大众版：胃炎: https://www.msdmanuals.cn/home/digestive-disorders/gastritis-and-peptic-ulcer-disease/gastritis

### 消化性溃疡（胃溃疡、十二指肠溃疡）（`peptic-ulcer`）

**需确认的说明**

- [ ] redFlags 删除“头晕、晕倒”：默沙东把昏厥列为出血的表现之一，但没有说要急诊；NHS 999 列表里没有这一条。医生如认为应保留，需要一个写明急诊的来源。
- [ ] 研究稿 redFlags“反复呕吐、饭后腹胀（梗阻）”移到 seeDoctorSoon：NHS 把“反复呕吐”列为紧急预约全科医生或 111。
- [ ] redFlags“肚子剧痛”“一按肚子就很痛”对应 NHS 999 列表。默沙东写穿孔时痛迅速扩散到全腹，伴压痛和反跳痛，需立即手术。
- [ ] pain 删除“压痛”：按肚子痛在 NHS 是急症信号，多见于穿孔这类并发症，不是溃疡本身的痛。新增 aching-pain（酸痛），依据默沙东“咬痛、灼烧感、隐痛或酸痛”。
- [ ] signs 删除“油腻、辛辣、咖啡和晚上吃得太晚可能加重”：本次所读 NHS 和默沙东页面都没有这一说法。
- [ ] signs“上午十点左右开始痛、两三个小时后又痛”来自默沙东，只适用于十二指肠溃疡；默沙东说胃溃疡规律性较差，进食可能减轻也可能加重疼痛。
- [ ] exams 依据默沙东大众版：胃镜加活检，同时查幽门螺杆菌；症状典型时也可能先按溃疡治疗。

**症状（会出现在症状查病的结果里）**

- [ ] 上腹痛（胃痛）：烧灼痛、隐痛或酸痛；十二指肠溃疡常空腹时痛，吃东西或用抗酸药后缓解
- [ ] 烧心反酸
- [ ] 腹胀
- [ ] 恶心呕吐
- [ ] 睡不好：夜里会痛醒
- [ ] 呕血或黑便：呕血或黑便要立即就医

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：消化内科
- [ ] 常做检查（常先做的在前）：胃镜、幽门螺杆菌呼气试验

**立即就医信号（拨打 120 或去急诊）**

- [ ] 呕出鲜红的血，或呕吐物像咖啡渣
- [ ] 大便带血，或发黑、发黏、气味很臭
- [ ] 肚子剧痛
- [ ] 一按肚子就很痛
- [ ] 突然开始的胸痛

**尽快就医**

- [ ] 腹痛越来越重，或一直不好
- [ ] 没有胃口，或吃一点就饱
- [ ] 没有刻意减肥，体重却在下降
- [ ] 摸着肚子里像有肿块
- [ ] 吞咽时疼痛或咽不下去
- [ ] 反复呕吐
- [ ] 总是觉得很累

**来源**

- NHS: Stomach ulcer: https://www.nhs.uk/conditions/stomach-ulcer/
- 默沙东诊疗手册大众版：消化性溃疡: https://www.msdmanuals.cn/home/digestive-disorders/gastritis-and-peptic-ulcer-disease/peptic-ulcer-disease

### 急性阑尾炎（`appendicitis`）

**需确认的说明**

- [ ] pain 反跳痛：研究稿未核实，NHS 页面没有。已由默沙东大众版支持，原文意思是医生按压右下腹有触痛，松手后疼痛急剧增加。这是医生查体时的体征，读者自己通常无法判断。
- [ ] redFlags 第 1 条：NHS 999 列表写的是“腹部剧痛”；“痛一度减轻后变成满肚子剧痛”来自同一页面对阑尾破裂的描述，两者合并成一条。
- [ ] seeDoctorSoon 两条来自 NHS 紧急预约全科医生或 111 的条目。
- [ ] 默沙东指出有典型症状的人不到一半，老人和孕妇的痛和压痛常不明显。
- [ ] exams 依据默沙东大众版：先查腹部，拿不准时做 CT 或超声（儿童优先超声），白细胞常升高但不能确诊。

**症状（会出现在症状查病的结果里）**

- [ ] 肚脐周围痛：痛常从肚脐周围开始
- [ ] 右下腹痛：几小时后移到右下腹并加重，按下再松手时更痛
- [ ] 恶心呕吐
- [ ] 没胃口
- [ ] 发热
- [ ] 腹泻：也可能腹泻
- [ ] 便秘：也可能便秘
- [ ] 突然糊涂：老人可能突然糊涂

**就诊**

- [ ] 紧急程度：立即（拨打 120 或去急诊）
- [ ] 挂号科室（按先后）：急诊科、普外科
- [ ] 常做检查（常先做的在前）：医生查体、腹部超声、腹部 CT、血常规

**立即就医信号（拨打 120 或去急诊）**

- [ ] 腹部剧痛，包括痛一度减轻后又变成满肚子剧痛、一动就痛（阑尾可能已破裂）
- [ ] 意识混乱，皮肤发花或比平时苍白（可能是败血症）
- [ ] 呼吸困难

**尽快就医**

- [ ] 腹痛逐渐加重，或一直不消
- [ ] 腹痛转移到右下腹

**来源**

- NHS: Appendicitis: https://www.nhs.uk/conditions/appendicitis/
- 默沙东诊疗手册大众版：阑尾炎: https://www.msdmanuals.cn/home/digestive-disorders/gastrointestinal-emergencies/appendicitis

### 胃食管反流病（烧心、反酸）（`gerd`）

**需确认的说明**

- [ ] redFlags 删除研究稿第 3 条“胸口烧灼伴出汗、气短、向手臂下巴扩散时，先按心脏急症处理”：这是编者依据 NHS 心梗页加的，属于急性心肌梗死的急症信号，不是反流病的。NHS 反流页没有 999 条目，默沙东反流页也没有急诊条目。建议页面用链接指向本站急性心肌梗死条目，是否在反流条目加一句提示由医生决定。
- [ ] redFlags 现为空：所读两个来源都没有反流病本身需要急诊的情况。
- [ ] seeDoctorSoon：“症状加重”NHS 写联系全科医生或 111；“食物卡在喉咙、经常呕吐、体重不明原因下降”NHS 列在“看全科医生”下，没有标紧急，因为属于报警表现而收录，请医生确认分级。
- [ ] regions 删除 epigastrium：来源描述的是胸骨后烧灼和嘴里发酸，没有写上腹痛。throat 依据声音嘶哑、咳嗽和食物卡在喉咙。
- [ ] 默沙东提到反流损伤食管后可出血（呕血、黑便），但没写就医时机，未收录。
- [ ] exams：默沙东写症状典型时不必检查，可直接治疗；诊断不清或治疗无效时先做胃镜，再考虑食管 pH 监测。

**症状（会出现在症状查病的结果里）**

- [ ] 烧心反酸：胸骨后烧灼、嘴里发酸；饭后、躺下或弯腰时更明显
- [ ] 咳嗽：反复咳嗽
- [ ] 嗓子痛：声音嘶哑
- [ ] 腹胀：打嗝、腹胀
- [ ] 恶心呕吐

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：消化内科
- [ ] 常做检查（常先做的在前）：胃镜、24 小时食管 pH 监测

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 症状一直在加重
- [ ] 吞咽时觉得食物卡在喉咙
- [ ] 经常呕吐
- [ ] 体重不明原因下降

**来源**

- NHS: Heartburn and acid reflux: https://www.nhs.uk/conditions/heartburn-and-acid-reflux/
- 默沙东诊疗手册大众版：胃食管反流病: https://www.msdmanuals.cn/home/digestive-disorders/esophageal-and-swallowing-disorders/gastroesophageal-reflux-disease-gerd

### 肠易激综合征（`ibs`）

**需确认的说明**

- [ ] 研究稿 redFlags 四条（体重下降、便血、腹部硬块、气短心慌苍白）全部移到 seeDoctorSoon：NHS 列为紧急预约全科医生或 111，没有 999 条目。
- [ ] regions：默沙东写“通常位于下腹部”，映射为 llq、rlq、suprapubic 是编辑分类。删除 periumbilical，来源没提脐周。
- [ ] pain：colic 和 dull-pain 来自默沙东“钝痛或绞痛”，NHS 写 pain or cramps。删除“胀痛”：来源把腹胀写成胀满不适，不是疼痛性质。
- [ ] signs 删除“两者交替”的说法：本次所读 NHS 页面只分别列出腹泻和便秘。
- [ ] 默沙东：发热、便血、体重下降、呕吐不是肠易激的常见表现，45 岁以上或有这些表现时医生会进一步检查。
- [ ] exams：大便常规和潜血不在默沙东大众版列表中，按国内常规列入；肠镜用于 45 岁以上或有便血、消瘦等报警症状的人。

**症状（会出现在症状查病的结果里）**

- [ ] 下腹痛：多在下腹，饭后加重，排便后减轻
- [ ] 腹胀
- [ ] 腹泻
- [ ] 便秘

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：消化内科
- [ ] 常做检查（常先做的在前）：医生查体、血常规、大便常规和潜血、肠镜

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 体重明显下降，找不到原因
- [ ] 肛门出血，或血性腹泻
- [ ] 肚子里摸到硬块或鼓起
- [ ] 气短、心慌，皮肤比平时苍白

**来源**

- NHS: Irritable bowel syndrome (IBS) symptoms: https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/symptoms/
- 默沙东诊疗手册大众版：肠易激综合征: https://www.msdmanuals.cn/home/digestive-disorders/irritable-bowel-syndrome-ibs/irritable-bowel-syndrome-ibs

## 4. 肝、胆和胰

### 胆囊结石与急性胆囊炎（`gallstones-cholecystitis`）

**需确认的说明**

- [ ] pain 删除“绞痛”：中文习惯叫“胆绞痛”，但 NHS 胆结石页写的是持续性剧痛（constant），不是一阵一阵。如医生认为应保留“胆绞痛”这个中文名称，可在正文说明它指持续性痛。
- [ ] pain sharp-pain 来自 NHS 胆囊炎页 sudden, sharp pain。radiating-pain：NHS 写 spreads towards your right shoulder，临床上常归为牵涉痛；本条按来源用词归为放射痛，删除了研究稿的“牵涉痛”，请医生确认。tenderness 来自 NHS 胆囊炎页对压痛和墨菲征的描述。
- [ ] regions upper-back：NHS 只写“痛从肚子扩散到背部”（急症信号），没说上背还是下背，归为 upper-back 是编辑分类。
- [ ] redFlags 删除“尿色深、大便发白”：本次所读两个 NHS 页面的急症列表里都没有。
- [ ] NHS 胆囊炎页把“突然剧烈腹痛”写成尽快看全科医生或 111，胆结石页写成拨打 999；本条按更紧急的处理。
- [ ] vitals body-temperature：体温很高是急症信号之一。
- [ ] pain：来源写痛向右肩扩散。按本站定义归为牵涉痛（胆囊→右肩、右肩胛），替换了 radiating-pain。请确认。
- [ ] urgency 为 emergency：典型发作是突然的剧烈腹痛，正是本条 redFlags 第一条，所以急诊在前；症状缓解后再到肝胆外科或消化内科复诊。exams 依据默沙东胆结石页，急性胆囊炎的检查未单独核对。

**症状（会出现在症状查病的结果里）**

- [ ] 右上腹痛：右侧肋骨下方剧痛，持续半小时到几个小时，深吸气时更痛
- [ ] 上腹痛（胃痛）：也可在上腹正中
- [ ] 肩膀痛：痛向右肩方向扩散
- [ ] 恶心呕吐
- [ ] 发热：胆囊炎常发热
- [ ] 出汗多
- [ ] 没胃口
- [ ] 皮肤和眼白发黄：有时出现

**就诊**

- [ ] 紧急程度：立即（拨打 120 或去急诊）
- [ ] 挂号科室（按先后）：急诊科、肝胆外科、消化内科
- [ ] 常做检查（常先做的在前）：腹部超声、血常规、血生化、腹部 CT

**立即就医信号（拨打 120 或去急诊）**

- [ ] 突然出现剧烈腹痛
- [ ] 腹痛向背部扩散，同时呕吐
- [ ] 体温很高，或一阵冷一阵热、发抖
- [ ] 皮肤或眼白发黄

**尽快就医**

- [ ] 腹痛持续超过 30 分钟

**来源**

- NHS: Gallstones: https://www.nhs.uk/conditions/gallstones/
- NHS: Acute cholecystitis: https://www.nhs.uk/conditions/acute-cholecystitis/
- 默沙东诊疗手册大众版：胆囊结石与急性胆囊炎: https://www.msdmanuals.cn/home/Liver-and-Gallbladder-Disorders/Gallbladder-and-Bile-Duct-Disorders/Gallstones

### 急性胰腺炎（`acute-pancreatitis`）

**需确认的说明**

- [ ] pain 新增 sharp-pain：研究稿认为没有对应词，只标了放射痛；本站 sharp-pain 定义为“锐痛（刀割样痛）”，正好对应 NHS sharp or knife-like。
- [ ] regions 删除 luq：NHS 写“肚子一侧”，没说左侧。
- [ ] regions upper-back：NHS 写 back，没分上背和下背，归为 upper-back 是编辑分类。
- [ ] vitals heart-rate：心跳快是 NHS 999 条件之一；body-temperature：发热是 NHS 紧急预约或 111 的条件。
- [ ] 只开了 NHS 一个来源；默沙东大众版急性胰腺炎页未打开。
- [ ] pain：来源写痛扩散到背部。按本站定义归为牵涉痛（胰腺→背部），替换了 radiating-pain。请确认。
- [ ] exams 依据默沙东大众版：血淀粉酶和脂肪酶，首次发作都做腹部超声查胆石，重症做 CT。
- [ ] departments：胆源性胰腺炎常转肝胆外科，酒精性等多在消化内科住院，请确认顺序。

**症状（会出现在症状查病的结果里）**

- [ ] 上腹痛（胃痛）：突然刀割样剧痛，持续不退；身体前倾或抱膝时减轻
- [ ] 侧腰痛：痛可扩散到两侧腰部
- [ ] 后背痛：痛可扩散到背部
- [ ] 恶心呕吐
- [ ] 发热

**就诊**

- [ ] 紧急程度：立即（拨打 120 或去急诊）
- [ ] 挂号科室（按先后）：急诊科、消化内科、肝胆外科
- [ ] 常做检查（常先做的在前）：血淀粉酶和脂肪酶、腹部超声、腹部 CT、血常规、血生化

**立即就医信号（拨打 120 或去急诊）**

- [ ] 突然剧烈腹痛，并且痛向背部扩散
- [ ] 突然剧烈腹痛，伴腹胀一直不消或反复出现
- [ ] 突然剧烈腹痛，伴心跳很快或呼吸困难
- [ ] 突然剧烈腹痛，肚脐周围、腰部或大腿外上侧皮肤发青，像淤青

**尽快就医**

- [ ] 突然剧烈腹痛，一直不消或反复发作
- [ ] 突然剧烈腹痛，伴发热，或一阵冷一阵热、发抖

**来源**

- NHS: Acute pancreatitis: https://www.nhs.uk/conditions/acute-pancreatitis/
- 默沙东诊疗手册大众版：急性胰腺炎: https://www.msdmanuals.cn/home/Digestive-Disorders/Pancreatitis/Acute-Pancreatitis

## 5. 肾和尿路

### 肾结石（肾绞痛）（`kidney-stone`）

**需确认的说明**

- [ ] 研究稿 redFlags 两条（剧痛难忍、发热寒战）移到 seeDoctorSoon：NHS 列为紧急预约全科医生或 111，没有 999 条目。临床上结石合并感染发热可能需要急诊，请医生确认是否应升为急症信号；升级需要一个写明急诊的来源。
- [ ] signs 血尿：研究稿未核实，NHS 页面没有。已由默沙东大众版小知识页“尿色深或血尿”支持。
- [ ] pain colic：NHS 写痛 come and go，剧痛和较轻的痛交替；默沙东写“非常严重，并且反复发作”。归为绞痛是编辑分类。
- [ ] 默沙东尿路结石主页面（/home/kidney-and-urinary-tract-disorders/stones-in-the-urinary-tract/...）本次访问返回 404，改用小知识页。
- [ ] pain：来源写痛从腰侧向下传到腹股沟。按本站定义归为牵涉痛（肾和输尿管→下腹、腹股沟），替换了 radiating-pain。请确认。
- [ ] exams 依据默沙东大众版：尿液分析，CT 最准，超声无辐射可替代。
- [ ] urgency 为 soon，departments 把急诊放第二：绞痛剧烈时多数人直接去急诊。本病 redFlags 为空，请医生考虑补充（例如绞痛同时发热寒战，或尿量明显减少）。
- [ ] pain：绞痛和牵涉痛都画在左侧（flank-l 传到 groin），因为模型的 groin 区域在身体左侧。

**症状（会出现在症状查病的结果里）**

- [ ] 侧腰痛：一侧侧腰或腰背一阵阵剧痛，可向下传到大腿根
- [ ] 尿频尿多：尿频
- [ ] 尿液浑浊或带血：尿浑浊、颜色深或带血
- [ ] 恶心呕吐

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：泌尿外科、急诊科
- [ ] 常做检查（常先做的在前）：尿常规、泌尿系超声、泌尿系 CT 平扫

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 痛得非常厉害
- [ ] 发热，或一阵冷一阵热、发抖

**来源**

- NHS: Kidney stones: https://www.nhs.uk/conditions/kidney-stones/
- 默沙东诊疗手册大众版：小知识：尿路结石（肾结石）: https://www.msdmanuals.cn/home/quick-facts-kidney-and-urinary-tract-disorders/stones-in-the-urinary-tract/stones-in-the-urinary-tract-kidney-stones
- 默沙东诊疗手册大众版：肾结石（肾绞痛）: https://www.msdmanuals.cn/home/Urinary-Tract-Disorders/Stones-in-the-Urinary-Tract/Stones-in-the-Urinary-Tract

### 尿路感染（膀胱炎、肾盂肾炎）（`uti`）

**需确认的说明**

- [ ] redFlags 只保留 NHS 999 条目（意识混乱、嗜睡、说话困难）；研究稿第 2 条（尿血、迅速加重、48 小时不好转）移到 seeDoctorSoon。
- [ ] seeDoctorSoon 新增“体温很高或很低、发抖”和高风险人群条目，均来自 NHS 紧急预约全科医生或 111 列表。
- [ ] vitals body-temperature：体温异常是 NHS 紧急就医条件，肾脏感染常伴发热。
- [ ] 只开了 NHS 一个来源。
- [ ] exams 依据默沙东大众版“膀胱感染”页，尿路感染总论页没有诊断部分。泌尿系超声只用于男性、儿童、反复感染或疑似肾脏受累的人。
- [ ] departments：女性单纯膀胱炎在全科、泌尿外科或肾内科都可以看；肾盂肾炎多在肾内科，请确认。

**症状（会出现在症状查病的结果里）**

- [ ] 尿痛：排尿时痛或烧灼
- [ ] 尿频尿多：尿频、尿急，起夜增多
- [ ] 尿液浑浊或带血
- [ ] 下腹痛：下腹痛
- [ ] 侧腰痛：肋骨下方腰侧痛并发热，可能已是肾脏感染
- [ ] 发热
- [ ] 乏力
- [ ] 突然糊涂：老人或体弱的人可能糊涂、烦躁

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：泌尿外科、肾内科
- [ ] 常做检查（常先做的在前）：尿常规、尿培养、泌尿系超声

**立即就医信号（拨打 120 或去急诊）**

- [ ] 本人或孩子意识混乱、昏昏欲睡或说话困难

**尽快就医**

- [ ] 尿里带血，或腰背、侧腹疼痛
- [ ] 症状迅速加重、48 小时不见好，或反复发作
- [ ] 体温很高或很低，或发抖
- [ ] 65 岁及以上、15 岁及以下、男性、孕妇、糖尿病患者、插导尿管或免疫力低下的人出现尿路感染症状

**来源**

- NHS: Urinary tract infections (UTIs): https://www.nhs.uk/conditions/urinary-tract-infections-utis/
- 默沙东诊疗手册大众版：膀胱感染: https://www.msdmanuals.cn/home/Infections/Urinary-Tract-Infections-UTIs/Bladder-Infection

## 6. 骨、关节和肌肉

### 腰椎间盘突出症（坐骨神经痛）（`lumbar-disc-herniation`）

**需确认的说明**

- [ ] pain：原研究的“电击样痛”(lancinating-pain) 已删除，NHS 坐骨神经痛页只写 sharp, burning pain down the back of the leg，未写电击样。
- [ ] pain：“放射痛”(radiating-pain) 是对 NHS 原文“痛从臀部沿腿后侧往下”的归类，来源未用 radiating 一词，请医生确认。
- [ ] signs：原研究第 4 条“腿痛常比腰痛重”已删除，所读两页 NHS 均无此说法。
- [ ] redFlags：原“严重外伤后出现的腰痛”改为“严重事故（如车祸）之后”，按 NHS Slipped disc 页 999 框原文。新增“排便失控/感觉不到便意”，来自 NHS Sciatica 页 999 框。
- [ ] seeDoctorSoon：这些条目在 NHS 原文属于 Non-urgent advice: See a GP，不是 111/急诊。
- [ ] exams 依据默沙东大众版：MRI 或 CT 确定突出部位，有时加神经传导和肌电图。departments：有脊柱外科的医院可直接挂脊柱外科。

**症状（会出现在症状查病的结果里）**

- [ ] 腿痛：臀部和一条腿后侧痛，常到脚；尖锐或烧灼样
- [ ] 腰痛
- [ ] 手脚发麻：腿脚发麻、像针扎
- [ ] 手脚无力：腿没力气
- [ ] 大小便控制不住或排不出：大小便失控或排不出是急症

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：骨科、脊柱外科、疼痛科
- [ ] 常做检查（常先做的在前）：医生查体、腰椎 MRI、肌电图和神经传导检查

**立即就医信号（拨打 120 或去急诊）**

- [ ] 两条腿都出现坐骨神经痛
- [ ] 两条腿无力或发麻，而且很重或越来越重，或一条、两条腿失去感觉
- [ ] 生殖器周围、肛门周围发麻
- [ ] 排尿困难、尿不出来，或控制不住小便，而且平时不是这样
- [ ] 感觉不到便意，或控制不住大便，而且平时不是这样
- [ ] 严重事故（如车祸）之后出现的腰痛

**尽快就医**

- [ ] 在家处理几周仍不见好，或越来越重，或已影响日常活动
- [ ] 腰痛同时发高烧，或忽冷忽热、发抖
- [ ] 腰痛同时体重不明原因下降，或背上出现肿块
- [ ] 腰痛到夜里更重

**来源**

- NHS: Sciatica: https://www.nhs.uk/conditions/sciatica/
- NHS: Slipped disc: https://www.nhs.uk/conditions/slipped-disc/
- 默沙东诊疗手册大众版：腰椎间盘突出症（坐骨神经痛）: https://www.msdmanuals.cn/home/Bone-Joint-and-Muscle-Disorders/Low-Back-and-Neck-Pain/Herniated-Disc

### 颈椎病（`cervical-spondylosis`）

**需确认的说明**

- [ ] icd11：ICD-11 统计表没有“颈椎病/cervical spondylosis”标题，按颈椎间盘退变 FA80.0–FA80.3 归类。
- [ ] pain：原研究“酸痛”“放射痛”已删除，NHS 页只写 pain or stiffness，未描述疼痛性质。曾尝试打开默沙东颈椎病页面（两个地址均 404），未能补充。
- [ ] regions：arm-l-inner、arm-r、upper-back 依据的是 NHS 紧急就医框里的“手臂针刺感”“两肩胛之间痛”，这是编辑把就医信号当作发病部位的归类。
- [ ] redFlags：原研究把“颈痛突然剧烈、手臂或腿无力发沉、两肩胛之间痛”混在 redFlags 里，NHS 原文属于 urgent GP / 111，已移到 seeDoctorSoon。卒中迹象一条在本病 NHS 页的 999 框中，予以保留。
- [ ] signs：原研究“神经受压时手臂发麻”中的“神经受压”机制在 NHS 页未写，已改为只描述症状。
- [ ] exams：颈椎 X 光片不在默沙东诊断部分（只写 MRI 和 CT），按国内常规列入，请确认。
- [ ] pain：新增 radiating-pain（颈→肩→手臂），依据 signs 里“一侧手臂像针扎一样发麻”和放射痛条目的颈椎神经根变体，请确认。

**症状（会出现在症状查病的结果里）**

- [ ] 脖子痛：脖子和肩膀痛或发僵，时轻时重
- [ ] 发僵、活动受限
- [ ] 肩膀痛
- [ ] 头痛：头痛常从后脖子开始
- [ ] 胳膊或手痛：一侧手臂痛
- [ ] 手脚发麻：一侧手臂像针扎一样发麻，出现时要尽快就医
- [ ] 后背痛：两块肩胛骨之间痛

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：骨科、脊柱外科、康复医学科
- [ ] 常做检查（常先做的在前）：医生查体、颈椎或腰椎 X 光片、颈椎 MRI

**立即就医信号（拨打 120 或去急诊）**

- [ ] 新出现走路困难
- [ ] 大小便失控
- [ ] 手突然变得不协调，比如扣不上扣子
- [ ] 出现卒中迹象：一侧脸下垂，两只手臂不能同时抬起并保持住，说话含糊或说不清

**尽快就医**

- [ ] 颈部突然剧痛，或痛得越来越快、越来越重
- [ ] 手臂或腿发沉、没有力气
- [ ] 颈部或手臂痛，同时一侧手臂像针扎一样发麻
- [ ] 两块肩胛骨之间痛
- [ ] 颈痛或发僵几周不好，或一活动就更痛

**来源**

- NHS: Cervical spondylosis: https://www.nhs.uk/conditions/cervical-spondylosis/
- 默沙东诊疗手册大众版：颈椎病: https://www.msdmanuals.cn/home/Brain-Spinal-Cord-and-Nerve-Disorders/Spinal-Cord-Disorders/Cervical-Spondylosis

### 肩周炎（冻结肩）（`frozen-shoulder`）

**需确认的说明**

- [ ] redFlags：原研究“肩痛伴胸闷、出汗、气短时按心脏急症处理”是编者补充，NHS 冻结肩页没有任何 999/急诊框，已删除。若医生认为左肩痛需提示心梗，应放在心梗词条或全站急症页。
- [ ] pain：原研究“钝痛”已删除，NHS 页未描述疼痛性质。
- [ ] seeDoctorSoon：NHS 原文属于 Non-urgent advice: See a GP。
- [ ] exams 和 departments 没有文献来源：默沙东没有对应页，NHS 页不讲诊断。按国内常规以查体为主，X 光和肌骨超声用于排除其他原因；也可挂运动医学科。请确认。

**症状（会出现在症状查病的结果里）**

- [ ] 肩膀痛：夜里可能更重
- [ ] 发僵、活动受限：肩膀发僵，抬不起来
- [ ] 睡不好：肩痛影响睡觉

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：骨科、康复医学科、疼痛科
- [ ] 常做检查（常先做的在前）：医生查体、关节 X 光片、肌骨超声

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 肩痛和发僵一直不好
- [ ] 痛得手臂和肩膀很难活动

**来源**

- NHS: Frozen shoulder: https://www.nhs.uk/conditions/frozen-shoulder/

### 膝骨关节炎（`knee-osteoarthritis`）

**需确认的说明**

- [ ] redFlags：原研究“关节突然红、肿、热并伴发热”是编者补充，骨关节炎两页 NHS 均无急症框，已删除。NHS 化脓性关节炎页把这组表现列为 urgent GP / 111（不是 999），因此改放 seeDoctorSoon，并注明是关节感染而非骨关节炎本身。
- [ ] pain：原研究“酸痛”已删除，来源未描述；保留“压痛”，对应 NHS 症状页 joint tenderness。
- [ ] signs：原研究“多见于 45 岁以上”和“用得越多越痛”已删除，NHS 两页均未给出年龄界限，只说风险随年龄增加；痛与活动的关系改为 NHS 原意“时好时坏，与活动量和天气有关”以及“膝盖走路时最痛”。
- [ ] seeDoctorSoon 第 1 条：NHS 原文是正文“症状持续应看 GP”，不是紧急框。
- [ ] exams 依据默沙东大众版：症状、查体和 X 光即可诊断，抽血和关节液只用于排除其他病。

**症状（会出现在症状查病的结果里）**

- [ ] 关节痛：膝盖痛，走路、上下楼梯和坡时明显
- [ ] 发僵、活动受限：一段时间不动后发僵，早上僵不超过 30 分钟
- [ ] 关节红肿：膝盖可能肿

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：骨科、风湿免疫科、康复医学科
- [ ] 常做检查（常先做的在前）：医生查体、关节 X 光片

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 骨关节炎的症状持续存在
- [ ] 一个关节突然剧痛，关节周围肿、皮肤颜色变了、难以活动，或关节痛同时发烧、忽冷忽热发抖：可能是关节感染（化脓性关节炎），要尽快就医

**来源**

- NHS: Osteoarthritis: https://www.nhs.uk/conditions/osteoarthritis/
- NHS: Osteoarthritis symptoms: https://www.nhs.uk/conditions/osteoarthritis/symptoms/
- NHS: Septic arthritis: https://www.nhs.uk/conditions/septic-arthritis/
- 默沙东诊疗手册大众版：膝骨关节炎: https://www.msdmanuals.cn/home/Bone-Joint-and-Muscle-Disorders/Joint-Disorders/Osteoarthritis-OA

### 痛风（`gout`）

**需确认的说明**

- [ ] redFlags：原研究把“高热或寒战（可能是关节感染）”列为急症信号，NHS 痛风页没有 999/急诊框，原文属于 urgent GP / 111，已移到 seeDoctorSoon。
- [ ] seeDoctorSoon 第 3 条：默沙东大众版原文为“应致电医生或前往急诊科”，介于尽快就医与急诊之间，编辑放在 seeDoctorSoon，请医生决定是否升为 redFlags。
- [ ] pain：“压痛”是对默沙东“活动或触到关节时疼痛更难忍受”的归类。
- [ ] signs：“常在夜里发作”来自默沙东大众版；默沙东写最初几次发作持续 7 至 10 天，NHS 写 1 到 2 周，正文采用 NHS 数字。
- [ ] exams：默沙东以关节液里找到尿酸盐结晶为确诊依据，血尿酸单独不能诊断；按国内就诊顺序把血尿酸放首位，请确认。departments：国内痛风在风湿免疫科和内分泌科都看，部分医院有痛风专病门诊。urgency 为 soon：指急性发作。

**症状（会出现在症状查病的结果里）**

- [ ] 关节痛：关节突然剧痛，常在夜里发作
- [ ] 脚痛：最常见在大脚趾根部
- [ ] 关节红肿：关节红、肿、发热，碰一下就很痛

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：风湿免疫科、内分泌科
- [ ] 常做检查（常先做的在前）：血尿酸、关节穿刺抽液、肌骨超声、关节 X 光片

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 第一次出现痛风症状
- [ ] 关节痛和肿越来越重，同时发高烧或忽冷忽热发抖，或恶心、吃不下东西：可能是关节内感染
- [ ] 体温超过 38.3°C、寒战，或出现虚弱、呕吐、皮疹、气短等严重症状

**来源**

- NHS: Gout: https://www.nhs.uk/conditions/gout/
- 默沙东诊疗手册大众版：痛风: https://www.msdmanuals.cn/home/bone-joint-and-muscle-disorders/gout-and-calcium-pyrophosphate-arthritis/gout

### 足底筋膜炎（`plantar-fasciitis`）

**需确认的说明**

- [ ] pain：原研究“刺痛”已删除，NHS 页未描述疼痛性质。
- [ ] signs：原研究危险因素中的“小腿紧”已删除，NHS 页未列。
- [ ] redFlags：原研究把“脚刺痛麻木或有糖尿病”放在 redFlags 并注明非急诊，NHS 原文属于 Non-urgent advice: See a GP，已移到 seeDoctorSoon。
- [ ] exams 依据默沙东大众版：足部查体，有时拍 X 光。
- [ ] departments：有足踝外科的医院可直接挂足踝外科。

**症状（会出现在症状查病的结果里）**

- [ ] 脚痛：脚跟和足弓痛，早上下床或休息后刚走路时最痛

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：骨科、康复医学科
- [ ] 常做检查（常先做的在前）：医生查体、关节 X 光片

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 自己处理 2 周仍不见好
- [ ] 脚有刺麻感或失去感觉
- [ ] 有糖尿病，同时脚痛

**来源**

- NHS: Plantar fasciitis: https://www.nhs.uk/conditions/plantar-fasciitis/
- 默沙东诊疗手册大众版：足底筋膜炎: https://www.msdmanuals.cn/home/Bone-Joint-and-Muscle-Disorders/Foot-and-Ankle-Problems/Plantar-Fasciitis

### 网球肘（肱骨外上髁炎）（`tennis-elbow`）

**需确认的说明**

- [ ] pain：原研究“放射痛”已删除，NHS 只说肘外侧痛和前臂痛，未说放射。“压痛”对应 NHS tenderness。
- [ ] regions：前臂只用 arm-r 表示是沿用研究的编辑归类；网球肘左右都可能发生，arm-l-inner 是上臂内侧，不对应网球肘的外侧，故未加。请确认区域划分。
- [ ] redFlags：NHS 页没有 999/急诊框，为空。
- [ ] exams：默沙东只写查体（抗阻伸腕时肘外侧痛），未提影像。

**症状（会出现在症状查病的结果里）**

- [ ] 胳膊或手痛：肘关节外侧痛，提东西、握东西、拧手腕时更痛
- [ ] 睡不好：重的影响睡觉

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：骨科、康复医学科、疼痛科
- [ ] 常做检查（常先做的在前）：医生查体

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 休息并自己护理至少 2 周后，肘部仍然痛

**来源**

- NHS: Tennis elbow: https://www.nhs.uk/conditions/tennis-elbow/
- 默沙东诊疗手册大众版：网球肘（肱骨外上髁炎）: https://www.msdmanuals.cn/home/Injuries-and-Poisoning/Sports-Injuries/Lateral-Epicondylitis

### 腰肌劳损与非特异性腰痛（`low-back-strain`）

**需确认的说明**

- [ ] signs：原研究第 3 条“痛局限在腰部、不向腿部放射时多为肌肉问题”是编者归纳，NHS 页没有此说法，已删除。
- [ ] pain：原研究“酸痛”“钝痛”已删除，NHS 页未描述疼痛性质。
- [ ] redFlags：原研究“发热寒战、突然剧痛或快速加重”在 NHS 属 urgent GP / 111，“体重不明下降”属 See a GP，均移到 seeDoctorSoon。新增 NHS 999 框中的性功能变化一条。
- [ ] seeDoctorSoon：前两条为 NHS urgent GP / 111，后三条为 NHS Non-urgent See a GP。
- [ ] exams：默沙东写没有警示症状时通常不需要检查，大多 6 周内好转。

**症状（会出现在症状查病的结果里）**

- [ ] 腰痛：多在下腰部，通常几周内好转

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：骨科、康复医学科、疼痛科
- [ ] 常做检查（常先做的在前）：医生查体

**立即就医信号（拨打 120 或去急诊）**

- [ ] 腰痛同时两条腿都痛、刺麻、无力或发麻
- [ ] 生殖器或肛门周围没有感觉
- [ ] 大小便出现变化，比如排尿困难，或尿裤子、拉裤子
- [ ] 性生活时阴茎或阴道的感觉变了，或突然不能勃起、不能达到高潮
- [ ] 腰痛同时胸痛
- [ ] 严重事故（如车祸）之后出现的腰痛

**尽快就医**

- [ ] 腰痛同时发热、忽冷忽热发抖或全身不舒服
- [ ] 腰痛突然剧烈，或很快加重
- [ ] 体重不明原因下降，背上有肿块或背的形状变了
- [ ] 休息不缓解，或夜里更重；打喷嚏、咳嗽、排便时更痛
- [ ] 在家处理几周仍不好，或痛在上背部两肩之间而不是下腰部

**来源**

- NHS: Back pain: https://www.nhs.uk/conditions/back-pain/
- 默沙东诊疗手册大众版：腰肌劳损与非特异性腰痛: https://www.msdmanuals.cn/home/Bone-Joint-and-Muscle-Disorders/Low-Back-and-Neck-Pain/Low-Back-Pain

### 肋软骨炎（`costochondritis`）

**需确认的说明**

- [ ] icd11：WHO 2024-01 统计表中找不到 costochondritis 或 Tietze 的标题，未填编码；最接近 ME81 肌肉骨骼性胸痛。
- [ ] redFlags：三条都是 NHS 肋软骨炎页 999 框原有内容，但分别对应心肌梗死、肺栓塞、主动脉夹层，不是肋软骨炎本身的急症。保留是因为来源把它们放在本病页面用于排除；若全站规则要求只留本病自身急症，应删除并改由胸痛总入口承担。
- [ ] pain：原研究“刺痛”(stabbing-pain) 改为“锐痛”(sharp-pain)，NHS 原文为 sharp pain。“压痛”对应“按压胸口中间或肋骨时痛”。
- [ ] signs：原研究“胸骨两旁、肋骨与胸骨连接处痛”已删除，NHS 页未写具体解剖位置，只写胸前或侧胸。
- [ ] regions：chest-center 依据“按压胸口中间时痛”，属编辑归类。
- [ ] exams 和 departments 没有文献来源：默沙东没有对应页，NHS 页只说胸痛要先排除心脏病和肺栓塞。先看全科或心内科排除心脏问题，是编辑判断，请确认。urgency 为 soon，理由相同。

**症状（会出现在症状查病的结果里）**

- [ ] 胸痛：胸前或侧胸尖锐的痛，按压胸骨旁或肋骨时痛，深呼吸和活动上身时更痛

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：全科医学科、心血管内科、骨科
- [ ] 常做检查（常先做的在前）：医生查体、心电图、胸片

**立即就医信号（拨打 120 或去急诊）**

- [ ] 胸痛突然开始，或向手臂、脖子、下巴扩散，或胸口发紧：可能是心肌梗死
- [ ] 胸痛同时呼吸困难、心跳很快或咳血：可能是肺栓塞
- [ ] 胸部或背部突然剧痛，像里面被撕开，伴气短、走路、看东西或说话困难：可能是主动脉夹层

**尽快就医**

- [ ] 觉得自己可能是肋软骨炎时，也要尽快就医，先排除更严重的胸痛原因

**来源**

- NHS: Costochondritis: https://www.nhs.uk/conditions/costochondritis/

## 7. 脑、脊髓和神经

### 偏头痛（`migraine`）

**需确认的说明**

- [ ] regions：原研究的 temple、forehead 已删除，NHS 页只写“常在头的一侧”。eye 依据视觉先兆（闪光、锯齿线），是编辑归类，不是眼痛。
- [ ] redFlags：NHS 偏头痛页 999 框只写“高烧并有脑膜炎症状”，未举例；“脖子发硬、按压不褪色的皮疹”取自 NHS 脑膜炎页症状列表，供读者识别。
- [ ] seeDoctorSoon：前三条为 NHS urgent GP / 111，最后一条为 Non-urgent See a GP。
- [ ] regions：新增 temple，让搏动性痛画在一侧太阳穴（偏头痛常在头的一侧）。
- [ ] exams：默沙东写没有检查能证实偏头痛，靠症状和神经系统查体；头颅 MRI 只用于新出现或与以往不同的头痛。

**症状（会出现在症状查病的结果里）**

- [ ] 头痛：常在头的一侧一跳一跳地痛，活动时加重，持续 4 小时到 3 天；怕光、怕声音
- [ ] 恶心呕吐
- [ ] 看东西模糊：发作前可有先兆：眼前锯齿线或闪光
- [ ] 手脚发麻：先兆也可以是发麻或针刺感
- [ ] 头晕

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：神经内科
- [ ] 常做检查（常先做的在前）：医生查体、头颅 MRI

**立即就医信号（拨打 120 或去急诊）**

- [ ] 突然出现的极剧烈头痛
- [ ] 说话困难，或记不住事
- [ ] 看不见东西、视物模糊或重影
- [ ] 嗜睡或意识混乱
- [ ] 抽搐
- [ ] 高烧，同时有脑膜炎表现，比如脖子发硬、身上出现用玻璃杯按压也不褪色的皮疹
- [ ] 一侧手臂或腿、或一侧脸无力或不能动
- [ ] 近期头部受过伤

**尽快就医**

- [ ] 一次发作超过 72 小时
- [ ] 先兆持续超过 1 小时
- [ ] 怀孕期间或刚生完孩子时出现偏头痛
- [ ] 发作很重、越来越重、比平时持续更久，或每周超过一次

**来源**

- NHS: Migraine: https://www.nhs.uk/conditions/migraine/
- NHS: Meningitis: https://www.nhs.uk/conditions/meningitis/
- 默沙东诊疗手册大众版：偏头痛: https://www.msdmanuals.cn/home/Brain-Spinal-Cord-and-Nerve-Disorders/Headaches/Migraines

### 紧张型头痛（`tension-headache`）

**需确认的说明**

- [ ] regions：原研究的 forehead、temple、occiput 已删除，NHS 页写“头两侧、脸或脖子”，相应改为 head、face-jaw、neck。
- [ ] pain：“压榨性痛”(crushing-pain) 是对 NHS“像有东西压在头上或箍紧”的归类，按研究文件的映射规则（压迫感 -> crushing-pain）。
- [ ] redFlags：原研究“视力模糊或吃东西时下巴痛”在 NHS 属 urgent GP / 111，已移到 seeDoctorSoon。新增 NHS 999 框中的说话或记忆问题、视力丧失、嗜睡或意识混乱、高烧伴脑膜炎表现、眼白发红。NHS 另有 12 岁以下儿童的专门条目，本词条未收录。
- [ ] signs：原研究“和偏头痛不同：不跳痛，一般不伴恶心、怕光怕声”在 NHS 原文是 See a GP 的提示，已改写后放入 seeDoctorSoon。
- [ ] redFlags：“脖子发硬、按压不褪色的皮疹”取自 NHS 脑膜炎页。
- [ ] exams：默沙东写没有特异检查，依据头痛描述和查体诊断。

**症状（会出现在症状查病的结果里）**

- [ ] 头痛：头两侧痛，像有一圈东西箍住头；碰头皮时更痛
- [ ] 脖子痛：脖子也可能痛
- [ ] 脸痛：脸也可能痛

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：神经内科
- [ ] 常做检查（常先做的在前）：医生查体

**立即就医信号（拨打 120 或去急诊）**

- [ ] 头部受伤后出现头痛
- [ ] 突然出现的极剧烈头痛
- [ ] 突然说话困难或记忆出问题
- [ ] 看不见东西
- [ ] 嗜睡或意识混乱
- [ ] 高烧，同时有脑膜炎表现，比如脖子发硬、身上出现用玻璃杯按压也不褪色的皮疹
- [ ] 头痛同时眼白发红

**尽快就医**

- [ ] 剧烈头痛，同时吃东西时下巴痛、视物模糊或重影、头皮触痛，或手脚发麻无力
- [ ] 一周头痛几次或很重，吃止痛药、放松都不管用
- [ ] 痛在头的一侧或前额且一跳一跳，或伴恶心呕吐、怕光怕声：可能是偏头痛等其他类型的头痛

**来源**

- NHS: Tension headaches: https://www.nhs.uk/conditions/tension-headaches/
- NHS: Meningitis: https://www.nhs.uk/conditions/meningitis/
- 默沙东诊疗手册大众版：紧张型头痛: https://www.msdmanuals.cn/home/Brain-Spinal-Cord-and-Nerve-Disorders/Headaches/Tension-Type-Headaches

### 脑卒中（中风）（`stroke`）

**需确认的说明**

- [ ] redFlags：按 FAST（脸、手臂、说话、拨打急救的时间）重写，并加 NHS 999 框原文“24 小时内出现过、即使已停止”。原研究“记下发病时间”已删除，NHS 页未写。NHS 写“不要自己开车去急诊”，可放在全站急症页的通用提示里。
- [ ] regions：eye 依据“一只或两只眼睛看不清”，whole-body 依据“一侧身体无力或发麻”，均属编辑归类。
- [ ] exams 依据默沙东大众版：立即做头颅 CT 或 MRI，同时测血糖，再做心电图等查找病因。

**症状（会出现在症状查病的结果里）**

- [ ] 一侧脸歪或不能动：一侧脸下垂，笑不起来
- [ ] 手脚无力：一侧手臂或身体无力，两只手臂不能同时抬起
- [ ] 手脚发麻：一侧身体发麻
- [ ] 说话不清：口齿不清，或想不出词
- [ ] 看东西模糊：一只或两只眼睛看不清或看不见
- [ ] 突然糊涂
- [ ] 头晕：头晕或摔倒
- [ ] 头痛：剧烈头痛
- [ ] 恶心呕吐

**就诊**

- [ ] 紧急程度：立即（拨打 120 或去急诊）
- [ ] 挂号科室（按先后）：急诊科、神经内科
- [ ] 常做检查（常先做的在前）：头颅 CT、头颅 MRI、血糖和糖化血红蛋白、心电图

**立即就医信号（拨打 120 或去急诊）**

- [ ] 一侧脸下垂，笑不起来
- [ ] 两只手臂不能都抬起并保持住
- [ ] 说话含糊不清或语无伦次
- [ ] 过去 24 小时内出现过卒中表现，即使现在已经消失，也要拨打 120

**来源**

- NHS: Stroke symptoms: https://www.nhs.uk/conditions/stroke/symptoms/
- 默沙东诊疗手册大众版：脑卒中（中风）: https://www.msdmanuals.cn/home/Brain-Spinal-Cord-and-Nerve-Disorders/Stroke/Overview-of-Stroke

### 三叉神经痛（`trigeminal-neuralgia`）

**需确认的说明**

- [ ] pain：原研究“刺痛”(stabbing-pain) 改为“锐痛”(sharp-pain)，NHS 原文为 sharp shooting pain；“电击样痛”对应 like having an electric shock。
- [ ] signs：原研究诱因中的“转头”和部位中的“脸颊”已删除，NHS 页未写。
- [ ] redFlags：NHS 页没有 999/急诊框，为空。seeDoctorSoon 为 NHS 正文“See a GP”，不是紧急框。
- [ ] exams 依据默沙东大众版：凭特征性疼痛诊断，头颅 MRI 查看有没有血管或肿瘤压迫神经。
- [ ] pain：去掉 sharp-pain。它的动画是持续的锐痛，与几秒钟一阵的发作不符，尖锐感已由电击样痛表达。请确认。
- [ ] departments：需要手术（微血管减压）时转神经外科。

**症状（会出现在症状查病的结果里）**

- [ ] 脸痛：一侧脸下半部突然过电样剧痛，每次几秒到 2 分钟；洗脸、吃饭、刷牙或一阵风都可能引发

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：神经内科、疼痛科
- [ ] 常做检查（常先做的在前）：医生查体、头颅 MRI

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 脸经常痛或一直痛，要去看医生；普通止痛药可能无效，最好先请牙医排除牙齿问题

**来源**

- NHS: Trigeminal neuralgia: https://www.nhs.uk/conditions/trigeminal-neuralgia/
- 默沙东诊疗手册大众版：三叉神经痛: https://www.msdmanuals.cn/home/Brain-Spinal-Cord-and-Nerve-Disorders/Cranial-Nerve-Disorders/Trigeminal-Neuralgia

### 带状疱疹（`herpes-zoster`）

**需确认的说明**

- [ ] redFlags：NHS 带状疱疹页没有 999/急诊框。原研究“皮疹在眼睛或鼻子上，或视力有变化”在 NHS 属 urgent GP / 111，已移到 seeDoctorSoon；“出疹后尽早（最好 3 天内）用抗病毒药”是治疗建议，不是急症信号，已移到 seeDoctorSoon。
- [ ] pain：原研究“烧灼痛”“刺痛”已删除。NHS 写 tingling or painful，默沙东大众版写“疼痛、刺痛或发痒”，这里的“刺痛”是 tingling（刺麻），不是本站的 stabbing-pain。若医生认为应标 neuropathic-pain 或 burning-pain，需另找来源。
- [ ] regions：原研究 upper-back 已删除，NHS 写胸部和腹部，默沙东写躯干；腹部未单独标区域，由 skin-dermatome 覆盖。face-jaw、eye 依据 NHS“也可出现在脸、眼睛”。
- [ ] signs：原研究“水疱发痒、再结痂”中的“痒”和“结痂”在本次所读页面未确认，已改为只写红斑和水疱（NHS blotches，默沙东水疱）。
- [ ] exams：默沙东写一侧皮区出现典型水疱即可诊断，一般不需检查。
- [ ] departments：累及眼或耳时需看眼科或耳鼻喉科（默沙东治疗部分）。urgency 为 soon：抗病毒药最好在出疹 3 天内开始，见 seeDoctorSoon。

**症状（会出现在症状查病的结果里）**

- [ ] 一侧皮肤带状疼痛：出疹前 2 到 3 天，身体一侧一片皮肤先刺麻、疼或痒
- [ ] 皮疹和水疱：随后同一片皮肤成片红斑和水疱，只在一侧
- [ ] 皮肤瘙痒

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：皮肤科、疼痛科
- [ ] 常做检查（常先做的在前）：医生查体

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 怀疑带状疱疹时尽快看医生；出疹后 3 天内开始用抗病毒药效果最好，超过 3 天可能无效
- [ ] 皮疹长在眼睛或鼻子上，或视力有变化
- [ ] 怀孕；哺乳期且皮疹在乳房上；免疫力严重低下，比如正在化疗；17 岁及以下

**来源**

- NHS: Shingles: https://www.nhs.uk/conditions/shingles/
- 默沙东诊疗手册大众版：带状疱疹: https://www.msdmanuals.cn/home/infections/herpesvirus-infections/shingles

### 带状疱疹后神经痛（`postherpetic-neuralgia`）

**需确认的说明**

- [ ] pain：原研究“刺痛”(stabbing-pain) 改为“锐痛”(sharp-pain)，NHS 原文为 aching, burning or sharp pain；新增“酸痛”(aching-pain)。“痛觉超敏”(allodynia) 是对 NHS“轻碰、轻压或温度变化就痛”的归类，来源未用该术语。
- [ ] regions：原研究 chest-l、chest-r、upper-back 已删除，NHS 页只写“原来出疹的地方”，用 skin-dermatome 表示。
- [ ] redFlags：NHS 页没有 999/急诊框，为空。seeDoctorSoon 为 Non-urgent See a GP。
- [ ] exams：默沙东写根据症状和查体即可诊断。

**症状（会出现在症状查病的结果里）**

- [ ] 一侧皮肤带状疼痛：原来出疹的地方酸痛、烧灼或尖锐的痛，轻轻一碰也痛
- [ ] 皮肤瘙痒：也可能发痒，或皮肤没有感觉

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：疼痛科、皮肤科
- [ ] 常做检查（常先做的在前）：医生查体

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 得过带状疱疹后，原来出疹的地方一直痛、不见好

**来源**

- NHS: Post-herpetic neuralgia: https://www.nhs.uk/conditions/post-herpetic-neuralgia/
- 默沙东诊疗手册大众版：带状疱疹后神经痛: https://www.msdmanuals.cn/home/Infections/Herpesvirus-Infections/Postherpetic-Neuralgia

### 腕管综合征（`carpal-tunnel-syndrome`）

**需确认的说明**

- [ ] pain：原研究“刺痛”(stabbing-pain) 已删除，NHS 的 tingling/pins and needles 和默沙东的“刺痛”指刺麻感，不是刺痛这一疼痛类型。新增“酸痛”(aching-pain)，对应 NHS an ache or pain。“烧灼痛”来自默沙东大众版夜间“烧灼样疼痛”。
- [ ] redFlags：原研究“症状加重或不消退时就医”不是急症信号，已移到 seeDoctorSoon；两个来源都没有急诊指征。
- [ ] regions：默沙东提到少数人前臂也有烧灼和刺麻感，未加 arm 区域。
- [ ] exams 依据默沙东大众版：查手和腕，有时做神经传导检查，考虑手术时做超声或 MRI。
- [ ] departments：不少医院由手外科诊治。

**症状（会出现在症状查病的结果里）**

- [ ] 手脚发麻：拇指、食指、中指发麻或刺麻，夜里更重，甩甩手能缓解
- [ ] 胳膊或手痛：手指、手或手臂酸痛
- [ ] 手脚无力：拇指无力、抓握困难
- [ ] 睡不好：夜里麻醒

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：骨科、神经内科
- [ ] 常做检查（常先做的在前）：医生查体、肌电图和神经传导检查、肌骨超声

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 症状越来越重或一直不消退，或在家处理无效

**来源**

- NHS: Carpal tunnel syndrome: https://www.nhs.uk/conditions/carpal-tunnel-syndrome/
- 默沙东诊疗手册大众版：腕管综合征: https://www.msdmanuals.cn/home/bone-joint-and-muscle-disorders/hand-disorders/carpal-tunnel-syndrome

### 面神经炎（贝尔面瘫）（`bells-palsy`）

**需确认的说明**

- [ ] redFlags：唯一一条来自 NHS 面瘫页 999 框，NHS 明说这是卒中信号，不是面瘫本身的急症；保留是因为一侧脸下垂是两者共同的首发表现，读者需要先排除卒中。
- [ ] redFlags：原研究“72 小时内开始治疗效果最好”是治疗建议，NHS 属 urgent GP / 111，已移到 seeDoctorSoon。
- [ ] signs：“耳后疼痛”改为默沙东大众版的说法（面瘫前数小时到一两天出现）。NHS 页只在长期面瘫的后遗问题中提到耳后痛。painTypes 仍为空，来源未描述疼痛性质。
- [ ] signs：默沙东写面肌无力通常在数小时内出现、48 到 72 小时达到最重，NHS 写几天内；正文采用 NHS 说法，请医生确认。
- [ ] urgency 为 soon：激素治疗最好在起病 72 小时内开始。departments：神经内科和耳鼻喉科都看。exams：默沙东写通常凭症状诊断，病因不清时才做头颅 CT 或 MRI。

**症状（会出现在症状查病的结果里）**

- [ ] 一侧脸歪或不能动：一侧脸几天内变得无力或不能动，眼睛难闭上
- [ ] 耳朵痛：面瘫前几小时到一两天常先耳后痛
- [ ] 眼睛痒、干或流泪：眼睛发干或流泪
- [ ] 闻不到或尝不出味道：味觉丧失

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：神经内科、耳鼻喉科
- [ ] 常做检查（常先做的在前）：医生查体、头颅 MRI

**立即就医信号（拨打 120 或去急诊）**

- [ ] 一侧脸下垂、两只手臂不能同时抬起并保持住、说话含糊不清：这些可能是卒中

**尽快就医**

- [ ] 出现面瘫症状要尽快就医，72 小时内开始治疗效果更好
- [ ] 3 周后症状仍不见好转，要再去看医生

**来源**

- NHS: Bell's palsy: https://www.nhs.uk/conditions/bells-palsy/
- 默沙东诊疗手册大众版：贝尔氏麻痹: https://www.msdmanuals.cn/home/brain-spinal-cord-and-nerve-disorders/cranial-nerve-disorders/bell-palsy

## 8. 激素和代谢

### 2 型糖尿病（`type-2-diabetes`）

**需确认的说明**

- [ ] redFlags 第 1 条（高渗高血糖状态）是新加的，依据默沙东大众版：HHS 最常见于 2 型糖尿病，主要表现为精神变化，从意识模糊到困倦、昏迷，必须住院治疗。
- [ ] redFlags 第 2 条：研究稿“呼气有烂苹果味”改为来源写法“水果味、像洗甲水”（NHS “pear drop sweets or nail polish remover”，默沙东“水果味，像洗甲水”）。国内教材常说“烂苹果味”，用哪种说法请医生决定。NHS 写酮症酸中毒主要见于 1 型，也可见于需要用胰岛素的 2 型患者。
- [ ] redFlags 第 3 条与 seeDoctorSoon 第 2 条的酮体数值出自 NHS 酮症酸中毒页，只对用胰岛素、会自测血酮的人有意义。
- [ ] signs 第 5 条：研究稿“40 岁以上（亚裔 25 岁以上）……应筛查”改为 NHS 原意，NHS 写的是风险较高的人群（含 25 岁以上华人），不是筛查年龄。国内筛查起始年龄请医生确认。
- [ ] regions：加 eye（视物模糊）。
- [ ] exams 依据默沙东大众版：空腹血糖、糖化血红蛋白或口服葡萄糖耐量试验。

**症状（会出现在症状查病的结果里）**

- [ ] 口渴
- [ ] 尿频尿多：尿比平时多
- [ ] 乏力
- [ ] 没减肥却变瘦
- [ ] 看东西模糊
- [ ] 皮肤瘙痒：阴部瘙痒，或反复霉菌感染

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：内分泌科
- [ ] 常做检查（常先做的在前）：血糖和糖化血红蛋白

**立即就医信号（拨打 120 或去急诊）**

- [ ] 口渴、尿多，同时变得糊涂、嗜睡甚至叫不醒（可能是高渗高血糖状态，多见于 2 型糖尿病）
- [ ] 口渴、尿多，同时肚子痛、恶心呕吐、呼吸比平时深快，或呼出的气有水果味、像洗甲水的气味（可能是糖尿病酮症酸中毒）
- [ ] 用胰岛素的人测得血酮超过 3 mmol/L，或尿酮 2+ 以上

**尽快就医**

- [ ] 怀疑自己或孩子有 2 型糖尿病，或属于高风险人群
- [ ] 用胰岛素的人：血糖高且用了胰岛素降不下来；血酮 0.6 到 1.5 mmol/L 且感觉不适；或血酮 1.6 到 3 mmol/L，即使没有不适

**来源**

- NHS: Type 2 diabetes symptoms: https://www.nhs.uk/conditions/type-2-diabetes/symptoms/
- NHS: Diabetic ketoacidosis: https://www.nhs.uk/conditions/diabetic-ketoacidosis/
- 默沙东诊疗手册大众版：糖尿病急性并发症: https://www.msdmanuals.cn/home/Hormonal-and-Metabolic-Disorders/Diabetes-Mellitus-and-Low-Blood-Sugar-Hypoglycemia/Acute-Complications-of-Diabetes-Mellitus
- 默沙东诊疗手册大众版：2 型糖尿病: https://www.msdmanuals.cn/home/Hormonal-and-Metabolic-Disorders/Diabetes-Mellitus-and-Low-Blood-Sugar-Hypoglycemia/Type-2-Diabetes-Mellitus

### 甲状腺功能亢进症（甲亢）（`hyperthyroidism`）

**需确认的说明**

- [ ] redFlags 依据默沙东大众版的甲状腺危象：危及生命的急症，症状为发热、极度虚弱、坐立不安、情绪波动、意识模糊甚至昏迷、脉搏极快或心律失常，通常需在重症监护病房治疗。研究稿“高热、极度烦躁”改为来源写法“发热、坐立不安”。NHS 症状页没有急症框。
- [ ] regions：研究稿用 neck，但本站 neck 是颈后，甲状腺肿在颈前，改为 throat。这是编辑映射，请确认。
- [ ] signs 第 3 条老年人表现依据默沙东“淡漠型”甲亢：无力、糊涂、沉默寡言、抑郁，最常见的是体重减轻和疲乏。
- [ ] seeDoctorSoon：NHS 写“有症状或体征时看全科医生”，未标紧急程度。
- [ ] vitals：heart-rate（心跳快）和 body-weight（体重下降）。默沙东写老年人更易出现房颤，未加 heart-rhythm，医生可考虑。
- [ ] exams：甲状腺超声不在默沙东诊断部分，按国内常规列入；摄碘率或核素扫描用于区分病因。请确认。

**症状（会出现在症状查病的结果里）**

- [ ] 心慌：心跳快或不规则，常伴手抖
- [ ] 出汗多：怕热、出汗多
- [ ] 没减肥却变瘦：吃得多却变瘦
- [ ] 乏力：总觉得累、肌肉无力
- [ ] 睡不好：紧张烦躁、睡不好
- [ ] 脖子肿或有包块：脖子前面肿大
- [ ] 眼睛痒、干或流泪：眼睛发红发干，或眼球突出

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：内分泌科
- [ ] 常做检查（常先做的在前）：甲状腺功能、甲状腺超声、甲状腺摄碘率或核素扫描

**立即就医信号（拨打 120 或去急诊）**

- [ ] 发热、极度虚弱、坐立不安，同时脉搏极快或心跳不规则（可能是甲状腺危象）
- [ ] 甲亢患者出现意识模糊、神志改变或昏迷

**尽快就医**

- [ ] 有上面这些甲亢症状或体征（可以先把症状列下来给医生看）

**来源**

- NHS: Overactive thyroid (hyperthyroidism) symptoms: https://www.nhs.uk/conditions/overactive-thyroid-hyperthyroidism/symptoms/
- 默沙东诊疗手册大众版：甲状腺功能亢进症: https://www.msdmanuals.cn/home/Hormonal-and-Metabolic-Disorders/Thyroid-Gland-Disorders/Hyperthyroidism

## 9. 血液

### 缺铁性贫血（`iron-deficiency-anaemia`）

**需确认的说明**

- [ ] redFlags：删去研究稿的“所读来源未列急症信号；黑便或呕血按消化道出血处理”。这条是编者补充，NHS 缺铁性贫血页没有急症框，且黑便、呕血是消化道出血（胃炎、溃疡条目）的红旗，不是贫血本身的。医生可考虑在页面上加一句指向溃疡条目。
- [ ] seeDoctorSoon：NHS 标为“非紧急，看全科医生”。
- [ ] NHS 少见症状里还有不宁腿综合征，未收。
- [ ] exams：大便潜血、胃镜和肠镜用于找失血原因，默沙东在治疗部分写到要找出血来源。departments：月经量多的人还需看妇科。

**症状（会出现在症状查病的结果里）**

- [ ] 乏力
- [ ] 气短
- [ ] 心慌
- [ ] 脸色苍白
- [ ] 头痛

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：血液科、消化内科
- [ ] 常做检查（常先做的在前）：血常规、铁蛋白和血清铁、大便常规和潜血、胃镜、肠镜

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 怀疑自己有缺铁性贫血

**来源**

- NHS: Iron deficiency anaemia: https://www.nhs.uk/conditions/iron-deficiency-anaemia/
- 默沙东诊疗手册大众版：缺铁性贫血: https://www.msdmanuals.cn/home/Blood-Disorders/Anemia/Iron-Deficiency-Anemia

## 10. 耳鼻喉

### 良性阵发性位置性眩晕（耳石症）（`bppv`）

**需确认的说明**

- [ ] redFlags 和 seeDoctorSoon 取自 NHS 眩晕总页，适用于各种原因的眩晕。这些信号提示眩晕可能不是耳石症（例如卒中），不是耳石症本身的表现；默沙东耳石症页明确说耳石症不引起听力下降或耳鸣。请医生确认在本条目下的表述。
- [ ] signs 诱发动作：研究稿未核实，现由默沙东大众版支持（枕上转头、翻身、弯腰、仰头够高处）。
- [ ] signs 发作时长改为“几秒到几分钟”：依据默沙东耳石症页；研究稿“几秒到几小时”是 NHS 对所有眩晕的描述。
- [ ] regions 删除 ear：耳石症源自内耳，但读者不会在耳部感到症状，signs 也不提耳朵。
- [ ] exams 依据默沙东大众版：变位试验（Dix-Hallpike）确认。
- [ ] departments：国内眩晕在耳鼻喉科和神经内科都看，部分医院设眩晕门诊。

**症状（会出现在症状查病的结果里）**

- [ ] 天旋地转（眩晕）：翻身、转头、弯腰或仰头时突然天旋地转，每次几秒到几分钟
- [ ] 恶心呕吐

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：耳鼻喉科、神经内科
- [ ] 常做检查（常先做的在前）：变位试验

**立即就医信号（拨打 120 或去急诊）**

- [ ] 眩晕同时看东西重影，或看不见
- [ ] 眩晕同时听力下降
- [ ] 眩晕同时说话困难
- [ ] 眩晕同时手臂或腿无力、发麻或刺痛
- [ ] 人叫不醒

**尽快就医**

- [ ] 眩晕伴剧烈头痛
- [ ] 眩晕伴呕吐，或非常恶心
- [ ] 眩晕伴体温很高，或一阵冷一阵热、发抖

**来源**

- NHS: Vertigo: https://www.nhs.uk/conditions/vertigo/
- 默沙东诊疗手册大众版：良性阵发性位置性眩晕: https://www.msdmanuals.cn/home/ear-nose-and-throat-disorders/inner-ear-disorders/benign-paroxysmal-positional-vertigo

### 急性中耳炎（`acute-otitis-media`）

**需确认的说明**

- [ ] 研究稿 redFlags 全部移到 seeDoctorSoon：NHS 列为紧急预约全科医生或 111，没有 999 条目；默沙东耳痛页也只写有警示体征时“尽快去看医生”。
- [ ] NHS 页面的症状是各类耳部感染通用的，没有单列中耳炎。
- [ ] pain distending-pain：NHS 写 pressure or fullness inside the ear，默沙东写鼓膜后压力升高引起疼痛；归为胀痛是编辑分类。
- [ ] 默沙东耳痛页提到感染少数会扩散到耳后乳突骨（乳突炎），警示体征包括耳后红肿；本条用“耳朵周围肿”覆盖。
- [ ] 默沙东急性中耳炎大众版页面本次访问返回 404，改用耳痛症状页。
- [ ] exams 依据默沙东大众版：耳镜检查。
- [ ] departments：儿童可挂儿科或小儿耳鼻喉科。urgency 为 soon：多数 3 天内好转，但孩子耳痛发热通常当天或次日就诊。

**症状（会出现在症状查病的结果里）**

- [ ] 耳朵痛：耳朵里面痛、发堵，可能流出液体；婴幼儿会揉或拽耳朵
- [ ] 听不清、耳朵发闷：听不清
- [ ] 发热

**就诊**

- [ ] 紧急程度：尽快（一两天内）
- [ ] 挂号科室（按先后）：耳鼻喉科
- [ ] 常做检查（常先做的在前）：耳镜检查

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 全身不舒服
- [ ] 体温很高，或一阵冷一阵热、发抖
- [ ] 耳朵周围肿
- [ ] 耳朵流液
- [ ] 听力有变化，或新出现听力下降
- [ ] 恶心呕吐、头晕，或嗓子痛得厉害
- [ ] 1 岁以下孩子两只耳朵都痛
- [ ] 有糖尿病，或心、肺、肾、神经系统疾病，或免疫力低下

**来源**

- NHS: Ear infections: https://www.nhs.uk/conditions/ear-infections/
- 默沙东诊疗手册大众版：耳痛: https://www.msdmanuals.cn/home/ear-nose-and-throat-disorders/symptoms-of-ear-disorders/earache
- 默沙东诊疗手册大众版：急性中耳炎: https://www.msdmanuals.cn/home/Ear-Nose-and-Throat-Disorders/Middle-Ear-Disorders/Otitis-Media-Acute

### 急性扁桃体炎（`tonsillitis`）

**需确认的说明**

- [ ] pain 删除“刺痛”：NHS 只写嗓子痛和吞咽困难，没有描述疼痛性质；研究稿也标为编辑归类。
- [ ] regions 删除 neck：本站 neck 指颈后，扁桃体炎肿大的淋巴结在颈前和两侧，不对应。
- [ ] redFlags 来自 NHS 999 列表，NHS 说明这些是扁桃体周围脓肿的信号；NHS 还提醒不要自己开车去急诊。
- [ ] seeDoctorSoon 两条来自 NHS 111 条目，研究稿没有。
- [ ] 只开了 NHS 一个来源。
- [ ] departments：列入发热门诊的理由同普通感冒。exams 依据默沙东大众版：查看咽喉，必要时取咽拭子查链球菌。

**症状（会出现在症状查病的结果里）**

- [ ] 嗓子痛：扁桃体红肿，可有脓点或白斑
- [ ] 吞咽困难
- [ ] 发热
- [ ] 脖子肿或有包块：脖子上的淋巴结肿大、疼痛
- [ ] 耳朵痛
- [ ] 头痛

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：耳鼻喉科、全科医学科、发热门诊
- [ ] 常做检查（常先做的在前）：医生查体、咽拭子检测

**立即就医信号（拨打 120 或去急诊）**

- [ ] 嗓子痛得厉害，并且迅速加重
- [ ] 口腔和喉咙里面肿起来
- [ ] 说话困难、张不开嘴，或咽不下东西
- [ ] 呼吸困难

**尽快就医**

- [ ] 扁桃体上有脓点
- [ ] 嗓子痛到很难吃饭喝水

**来源**

- NHS: Tonsillitis: https://www.nhs.uk/conditions/tonsillitis/
- 默沙东诊疗手册大众版：急性扁桃体炎: https://www.msdmanuals.cn/home/Ear-Nose-and-Throat-Disorders/Mouth-and-Throat-Disorders/Throat-Infection

### 鼻窦炎（`sinusitis`）

**需确认的说明**

- [ ] redFlags 新增两条，来自默沙东大众版：感染扩散到眼周可引起视力改变或眼周肿胀；少数扩散到脑（脑膜炎）引起剧烈头痛和意识模糊。默沙东原意是“应立即让医生诊断”，没有直接写“急诊”。本站写成拨打 120 或去急诊，请医生确认。
- [ ] 眼周肿胀在 NHS 里也是普通症状（脸颊、眼周或额头肿痛），所以 redFlags 写的是“红肿明显或视力有变化”，与普通的眼周肿胀如何区分请医生把关。
- [ ] 颈部发硬（颈项强直）：所读 NHS 和默沙东页面都没有，未收录。
- [ ] 研究稿 redFlags 唯一一条（全身很差、止痛药无效）移到 seeDoctorSoon：NHS 列为紧急预约全科医生或 111。
- [ ] pain 删除“胀痛”：来源写疼痛、肿胀和压痛，没有写胀痛。
- [ ] signs“躺下或前倾时加重”来自默沙东。
- [ ] exams：默沙东写主要凭症状诊断，鼻内镜和鼻窦 CT 用于慢性或有并发症的情况。

**症状（会出现在症状查病的结果里）**

- [ ] 脸痛：脸颊、眼周或额头痛，按着痛；躺下或前倾时加重
- [ ] 鼻塞流涕：鼻涕黄绿
- [ ] 闻不到或尝不出味道
- [ ] 头痛
- [ ] 发热
- [ ] 听不清、耳朵发闷：耳朵发胀

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：耳鼻喉科
- [ ] 常做检查（常先做的在前）：医生查体、鼻内镜、鼻窦 CT

**立即就医信号（拨打 120 或去急诊）**

- [ ] 眼睛周围红肿明显，或视力有变化
- [ ] 剧烈头痛，同时意识模糊

**尽快就医**

- [ ] 全身情况很差
- [ ] 止痛药不管用，或症状加重
- [ ] 免疫力低下，例如正在化疗

**来源**

- NHS: Sinusitis (sinus infection): https://www.nhs.uk/conditions/sinusitis-sinus-infection/
- 默沙东诊疗手册大众版：鼻窦炎: https://www.msdmanuals.cn/home/ear-nose-and-throat-disorders/nose-and-sinus-disorders/sinusitis

## 11. 眼

### 急性闭角型青光眼（`acute-angle-closure-glaucoma`）

**需确认的说明**

- [ ] signs 删除“容易被误当成胃病或偏头痛”：编者补充，所读 NHS 和默沙东页面都没有。
- [ ] signs 删除“一只眼”：两个来源都没说单眼。
- [ ] pain 删除“胀痛”：NHS 写 intense eye pain，默沙东写剧烈眼痛，都没描述性质。新增 tenderness，来自 NHS tenderness around the eyes。
- [ ] regions 删除 forehead：来源只写头痛，没写额部。
- [ ] redFlags：NHS 写突然出现青光眼症状时拨打 999 或去急诊；默沙东写急性闭角型青光眼属于眼科急症。NHS 提醒类似症状也可见于葡萄膜炎或眼外伤。
- [ ] exams 依据默沙东青光眼总论页（不是急性闭角型专页）：眼压、房角镜等；裂隙灯为眼科常规检查。departments：大医院有眼科急诊，可直接去。

**症状（会出现在症状查病的结果里）**

- [ ] 眼睛痛：突然剧烈眼痛，眼睛周围按着痛
- [ ] 眼睛红
- [ ] 看东西模糊：看亮光周围有彩虹圈，视力可突然下降
- [ ] 头痛
- [ ] 恶心呕吐

**就诊**

- [ ] 紧急程度：立即（拨打 120 或去急诊）
- [ ] 挂号科室（按先后）：急诊科、眼科
- [ ] 常做检查（常先做的在前）：眼压测量、裂隙灯检查、房角镜检查

**立即就医信号（拨打 120 或去急诊）**

- [ ] 突然出现眼痛、眼红、视物模糊、亮光周围彩虹圈、头痛或恶心呕吐；不要自己开车去医院

**来源**

- NHS: Glaucoma: https://www.nhs.uk/conditions/glaucoma/
- 默沙东诊疗手册大众版：青光眼: https://www.msdmanuals.cn/home/eye-disorders/glaucoma/glaucoma

### 结膜炎（红眼病）（`conjunctivitis`）

**需确认的说明**

- [ ] 研究稿 redFlags 全部移到 seeDoctorSoon：NHS 列为紧急预约全科医生或 111，没有 999 条目。
- [ ] pain burning-pain：NHS 写眼睛 burn or feel gritty，指烧灼感，归为烧灼痛是编辑分类。
- [ ] signs“一般不会真正眼痛”改写为“眼痛不是常见表现，可能说明是更严重的眼病”：NHS 没有直接说结膜炎不痛，而是把眼痛列为可能有更严重眼病的信号。
- [ ] 只开了 NHS 一个来源。
- [ ] exams 依据默沙东大众版：通常凭症状和裂隙灯检查即可诊断。

**症状（会出现在症状查病的结果里）**

- [ ] 眼睛红
- [ ] 眼睛痒、干或流泪：眼痒、流泪、像进了沙子，分泌物粘在睫毛上

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：眼科
- [ ] 常做检查（常先做的在前）：医生查体、裂隙灯检查

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 眼睛痛
- [ ] 怕光
- [ ] 视力有变化，比如看到波浪线或闪光
- [ ] 眼睛非常红（一只或两只）
- [ ] 出生不到 30 天的婴儿眼睛红、有黏性分泌物

**来源**

- NHS: Conjunctivitis: https://www.nhs.uk/conditions/conjunctivitis/
- 默沙东诊疗手册大众版：结膜炎（红眼病）: https://www.msdmanuals.cn/home/Eye-Disorders/Conjunctival-and-Scleral-Disorders/Infectious-Conjunctivitis

## 12. 女性健康

### 痛经（`dysmenorrhea`）

**需确认的说明**

- [ ] pain 用 cramping-pain（痉挛痛）替换研究稿的“绞痛”：NHS 写 painful cramps，描述的是子宫收缩引起的抽筋样痛，请医生确认。sharp-pain 和 dull-pain 来自 NHS a sharp pain or a dull ache。
- [ ] regions 未加大腿：本站只有 thigh-back，与“扩散到大腿”不对应。
- [ ] seeDoctorSoon 第 1 条是 NHS 紧急预约全科医生或 111 条目；其余四条 NHS 列在“看全科医生”下（非紧急），因可能提示其他疾病而收录，请医生确认分级。
- [ ] icd11：GA34.3 不区分原发与继发痛经（研究稿原注）。
- [ ] 只开了 NHS 一个来源。
- [ ] pain：去掉 referred-pain。模型里没有子宫，牵涉痛画不出源器官；扩散到腰背由 lower-back 上的钝痛表示。请确认。
- [ ] exams 依据默沙东大众版：盆腔检查和盆腔超声；育龄女性还会做妊娠试验，本站未单列。

**症状（会出现在症状查病的结果里）**

- [ ] 经期腹痛：月经前后下腹一阵阵抽筋样痛，可以是锐痛或钝痛，一般不超过 3 天
- [ ] 腰痛：可扩散到腰背和大腿

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：妇科
- [ ] 常做检查（常先做的在前）：医生查体、妇科超声

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 盆腔痛或经期痛很重、比平时重，吃止痛药也不管用
- [ ] 月经变得更痛、量更多或不规律
- [ ] 两次月经之间出血
- [ ] 肚子肿胀、没胃口，或体重不明原因下降
- [ ] 同房、排尿或排便时疼痛

**来源**

- NHS: Period pain: https://www.nhs.uk/conditions/period-pain/
- 默沙东诊疗手册大众版：痛经: https://www.msdmanuals.cn/home/Women-s-Health-Issues/Menstrual-Disorders-and-Abnormal-Uterine-Bleeding/Menstrual-Cramps

## 13. 睡眠

### 阻塞性睡眠呼吸暂停（`obstructive-sleep-apnoea`）

**需确认的说明**

- [ ] redFlags：研究稿写的是“所读来源未列急症信号；有典型表现时就医评估”，这不是红旗，已删去，redFlags 为空。NHS 和默沙东都没有急症框。
- [ ] seeDoctorSoon：NHS 标为“非紧急，看全科医生”。
- [ ] NHS 提醒：确诊且白天过度嗜睡的人，在症状控制前不应开车（英国 DVLA 规定）；默沙东也提醒驾驶和操作机械的风险。未放进字段，是否在页面提示及国内规定请确认。
- [ ] regions：去掉研究稿的 throat。默沙东提到有人醒来嗓子痛或口干，但未写进 signs。
- [ ] vitals：sleep-breathing 依据默沙东对呼吸暂停低通气指数（AHI）和睡眠监测的说明；spo2 依据默沙东“血液中氧气水平会显著降低”。
- [ ] exams 依据默沙东大众版：家庭便携睡眠监测或睡眠实验室多导睡眠图。
- [ ] departments：很多医院设睡眠医学中心，也可挂呼吸内科或耳鼻喉科。

**症状（会出现在症状查病的结果里）**

- [ ] 打鼾、睡觉憋气：鼾声很响，睡觉时呼吸停住又恢复，伴喘气或呛醒
- [ ] 白天犯困
- [ ] 睡不好：夜里常醒，本人常不知道
- [ ] 头痛：早上醒来头痛

**就诊**

- [ ] 紧急程度：普通门诊
- [ ] 挂号科室（按先后）：呼吸内科、耳鼻喉科
- [ ] 常做检查（常先做的在前）：睡眠呼吸监测

**立即就医信号**：无。请确认此病确实没有需要列出的急症信号。

**尽快就医**

- [ ] 睡觉时呼吸停住又恢复，或有喘气、呛醒的声音（看医生时可以带上见过你睡觉情况的人）
- [ ] 白天总是非常困

**来源**

- NHS: Sleep apnoea: https://www.nhs.uk/conditions/sleep-apnoea/
- 默沙东诊疗手册大众版：睡眠呼吸暂停: https://www.msdmanuals.cn/home/Lung-and-Airway-Disorders/Sleep-Apnea/Sleep-Apnea

## 症状

别名是读者搜索时可能输入的说法，请确认没有会把人引错方向的词。

- [ ] 头痛（疼痛）：别名 头疼、脑袋疼、偏头疼、头胀痛、太阳穴疼
- [ ] 胸痛（疼痛）：别名 胸口痛、胸口疼、胸疼、心脏疼、前胸疼
- [ ] 上腹痛（胃痛）（疼痛）：别名 胃疼、胃痛、心口痛、心窝疼、肚子疼
- [ ] 右上腹痛（疼痛）：别名 右肋下疼、右边肋骨下面疼、肝区疼、肚子疼
- [ ] 肚脐周围痛（疼痛）：别名 肚脐疼、脐周疼、肚子疼
- [ ] 右下腹痛（疼痛）：别名 右下边肚子疼、右小腹疼、肚子疼
- [ ] 下腹痛（疼痛）：别名 小肚子疼、小腹疼、肚子下面疼、肚子疼
- [ ] 侧腰痛（疼痛）：别名 腰子疼、侧腰疼、肾区疼、腰眼疼、大腿根疼、腹股沟疼
- [ ] 腰痛（疼痛）：别名 腰疼、腰酸、后腰疼、腰酸背痛、闪了腰
- [ ] 后背痛（疼痛）：别名 背疼、后背疼、肩胛骨中间疼、两肩中间疼
- [ ] 脖子痛（疼痛）：别名 脖子疼、颈椎疼、后脖子疼、落枕
- [ ] 肩膀痛（疼痛）：别名 肩膀疼、肩疼、肩周疼
- [ ] 胳膊或手痛（疼痛）：别名 胳膊疼、胳膊肘疼、手腕疼、手疼、手指疼、左胳膊疼
- [ ] 腿痛（疼痛）：别名 腿疼、大腿后面疼、小腿疼、屁股疼、坐骨神经痛
- [ ] 关节痛（疼痛）：别名 关节疼、膝盖疼、骨节疼、大脚趾疼
- [ ] 脚痛（疼痛）：别名 脚疼、脚后跟疼、脚底疼、早上下床脚疼
- [ ] 脸痛（疼痛）：别名 脸疼、面部疼、腮帮子疼、颧骨疼
- [ ] 一侧皮肤带状疼痛（疼痛）：别名 皮肤刺痛、皮肤烧着疼、一碰皮肤就疼、蛇缠腰、缠腰龙
- [ ] 经期腹痛（疼痛）：别名 痛经、来月经肚子疼、大姨妈疼、例假疼
- [ ] 全身酸痛（全身感觉）：别名 浑身疼、浑身酸痛、肌肉酸痛、骨头疼
- [ ] 发热（全身感觉）：别名 发烧、体温高、低烧、高烧、发冷发抖
- [ ] 乏力（全身感觉）：别名 累、没劲、浑身无力、没精神、容易累、疲劳
- [ ] 出汗多（全身感觉）：别名 冒冷汗、出虚汗、大汗、怕热
- [ ] 头晕（全身感觉）：别名 头昏、头晕眼花、发晕、头重脚轻
- [ ] 天旋地转（眩晕）（全身感觉）：别名 眩晕、房子在转、一翻身就晕、一躺下就晕
- [ ] 晕倒（全身感觉）：别名 昏倒、晕过去、眼前一黑、晕厥
- [ ] 突然糊涂（全身感觉）：别名 意识模糊、犯糊涂、说胡话、认不清人、叫不醒
- [ ] 没减肥却变瘦（全身感觉）：别名 变瘦、体重下降、掉秤、消瘦
- [ ] 口渴（全身感觉）：别名 老想喝水、口干、喝水多
- [ ] 咳嗽（呼吸与心跳）：别名 咳痰、干咳、老咳嗽、咳黄痰
- [ ] 气短（呼吸与心跳）：别名 喘不过气、呼吸困难、憋气、气促、上不来气、喘
- [ ] 呼吸有哨音（哮鸣）（呼吸与心跳）：别名 喘鸣、喘的时候有响声、嗓子里有哨声
- [ ] 胸闷（呼吸与心跳）：别名 胸口发紧、胸口堵、胸口压得慌、憋闷
- [ ] 心慌（呼吸与心跳）：别名 心跳快、心悸、心里扑腾、心跳不齐、心脏乱跳、漏跳
- [ ] 恶心呕吐（消化）：别名 想吐、反胃、呕吐、吐了、干呕
- [ ] 烧心反酸（消化）：别名 烧心、反酸、泛酸、吐酸水、胃灼热、嘴里发酸
- [ ] 腹胀（消化）：别名 肚子胀、胀气、消化不良、吃一点就饱、饱胀、打嗝
- [ ] 没胃口（消化）：别名 不想吃饭、食欲差、吃不下、胃口差
- [ ] 腹泻（消化）：别名 拉肚子、拉稀、跑肚、水样便
- [ ] 便秘（消化）：别名 拉不出、大便干、解大便费劲、排便困难
- [ ] 呕血或黑便（消化）：别名 吐血、大便发黑、柏油样便、便血、呕吐物像咖啡渣
- [ ] 吞咽困难（消化）：别名 咽不下、吞东西卡、咽东西费劲
- [ ] 尿痛（泌尿）：别名 尿尿疼、小便疼、排尿烧灼、尿道疼
- [ ] 尿频尿多（泌尿）：别名 老想上厕所、尿多、夜尿多、尿急、起夜多
- [ ] 尿液浑浊或带血（泌尿）：别名 尿血、尿红、尿浑、尿里有血、尿色深
- [ ] 大小便控制不住或排不出（泌尿）：别名 尿裤子、憋不住尿、尿不出来、拉裤子、尿失禁
- [ ] 看东西模糊（头面与五官）：别名 眼花、视物模糊、看不清、突然看不见、眼前闪光、重影
- [ ] 眼睛红（头面与五官）：别名 红眼、眼睛充血、眼白发红
- [ ] 眼睛痛（头面与五官）：别名 眼睛疼、眼眶疼、眼珠疼
- [ ] 眼睛痒、干或流泪（头面与五官）：别名 眼睛痒、眼屎多、眼睛磨、眼睛干、流眼泪、眼里像有沙子
- [ ] 耳朵痛（头面与五官）：别名 耳朵疼、耳根疼、耳后疼、耳朵流水、耳朵流脓
- [ ] 听不清、耳朵发闷（头面与五官）：别名 耳背、耳朵听不见、耳朵闷、耳朵堵、耳朵发胀
- [ ] 嗓子痛（头面与五官）：别名 喉咙痛、嗓子疼、咽痛、咽东西疼、嗓子哑
- [ ] 鼻塞流涕（头面与五官）：别名 鼻子堵、流鼻涕、打喷嚏、鼻涕黄、鼻子不通气
- [ ] 闻不到或尝不出味道（头面与五官）：别名 闻不到味、尝不出味、没味觉、嘴里没味
- [ ] 一侧脸歪或不能动（头面与五官）：别名 嘴歪、口眼歪斜、面瘫、眼睛闭不上、流口水
- [ ] 说话不清（头面与五官）：别名 口齿不清、大舌头、说不出话、想不起词
- [ ] 脖子肿或有包块（头面与五官）：别名 脖子粗、脖子有包、淋巴结肿大、甲状腺肿
- [ ] 皮疹和水疱（皮肤）：别名 起疹子、起水疱、长水泡、起红疹
- [ ] 皮肤瘙痒（皮肤）：别名 皮肤痒、身上痒、私处痒
- [ ] 皮肤和眼白发黄（皮肤）：别名 黄疸、眼白发黄、皮肤发黄
- [ ] 脸色苍白（皮肤）：别名 面色苍白、没血色、嘴唇发白
- [ ] 腿肿（手脚与关节）：别名 小腿肿、脚肿、腿胀、一条腿肿
- [ ] 关节红肿（手脚与关节）：别名 关节肿、关节发红发烫、脚趾肿
- [ ] 发僵、活动受限（手脚与关节）：别名 僵硬、发僵、胳膊抬不起来、活动不开、晨僵、脖子转不动
- [ ] 手脚发麻（手脚与关节）：别名 手麻、脚麻、发麻、针扎感、刺麻、没知觉
- [ ] 手脚无力（手脚与关节）：别名 没力气、手没劲、腿发软、拿不住东西、半身不遂
- [ ] 打鼾、睡觉憋气（睡眠）：别名 打呼噜、呼噜大、憋醒、呛醒、睡着不喘气
- [ ] 白天犯困（睡眠）：别名 嗜睡、白天想睡、打瞌睡、睡不醒
- [ ] 睡不好（睡眠）：别名 失眠、睡不着、夜里醒、夜里疼醒、半夜醒

## 检查项目

“说明”会原样显示在网站上。

- [ ] 医生查体：医生问清症状，再看、听、按压和活动相关部位；不少病这样就能判断，不一定要做仪器检查。（有创：否；有辐射：否）
- [ ] 血常规：抽一管血，数红细胞、白细胞和血小板，看有没有感染或贫血。（有创：否；有辐射：否）
- [ ] 血生化：抽一管血，看肝功能、肾功能、血脂和电解质等指标。（有创：否；有辐射：否）
- [ ] 血糖和糖化血红蛋白：空腹或喝糖水后抽血测血糖；糖化血红蛋白反映最近两三个月的平均血糖。（有创：否；有辐射：否）
- [ ] 血尿酸：抽血测尿酸，长期偏高是痛风的基础。（有创：否；有辐射：否）
- [ ] 铁蛋白和血清铁：抽血看身体存的铁够不够，判断贫血是不是缺铁造成的。（有创：否；有辐射：否）
- [ ] 甲状腺功能：抽血测甲状腺激素和促甲状腺激素，看甲状腺是不是工作过度或不足。（有创：否；有辐射：否）
- [ ] 肌钙蛋白：抽血测心肌受损时漏到血里的蛋白，用来判断是不是心肌梗死，常隔几小时复查一次。（有创：否；有辐射：否）
- [ ] D-二聚体：抽血看体内有没有血栓在形成和溶解；结果正常时基本可以排除血栓。（有创：否；有辐射：否）
- [ ] 血淀粉酶和脂肪酶：抽血测胰腺分泌的消化酶，胰腺发炎时会明显升高。（有创：否；有辐射：否）
- [ ] 尿常规：留一点尿，看里面有没有白细胞、红细胞、蛋白和糖。（有创：否；有辐射：否）
- [ ] 尿培养：把尿液里的细菌培养出来，确定是哪种细菌、用哪种抗生素有效。（有创：否；有辐射：否）
- [ ] 大便常规和潜血：留一点大便，看有没有肉眼看不出的出血和感染迹象。（有创：否；有辐射：否）
- [ ] 咽拭子检测：用棉签在咽喉处轻擦取样，查链球菌或流感病毒等。（有创：否；有辐射：否）
- [ ] 心电图：在胸口和手脚贴上电极，几分钟内记下心脏的电活动，看心律和有没有心肌缺血。（有创：否；有辐射：否）
- [ ] 24 小时动态心电图：随身带一个小记录仪一到几天，捕捉偶尔才发作的心律异常。（有创：否；有辐射：否）
- [ ] 运动负荷试验：在跑步机或功率车上逐渐加大运动量，同时记录心电图，看运动时心脏是否缺血。（有创：否；有辐射：否）
- [ ] 心脏超声：用超声看心脏的大小、瓣膜和收缩力。（有创：否；有辐射：否）
- [ ] 冠状动脉 CTA：静脉打入造影剂后做 CT，看给心脏供血的冠状动脉有没有变窄。（有创：否；有辐射：是）
- [ ] 冠状动脉造影：从手腕或大腿根的动脉送一根导管到心脏，注入造影剂拍片，需要时当场放支架。（有创：是；有辐射：是）
- [ ] 诊室和家庭血压测量：在医院和家里分几天多次量血压，按平均值判断是不是高血压。（有创：否；有辐射：否）
- [ ] 24 小时动态血压：戴一个会自动充气的袖带一整天，记录白天和夜里的血压。（有创：否；有辐射：否）
- [ ] 下肢静脉超声：用超声查看腿部深静脉里有没有血栓。（有创：否；有辐射：否）
- [ ] 主动脉 CTA：静脉打入造影剂后做 CT，看主动脉壁有没有撕开、撕到哪里。（有创：否；有辐射：是）
- [ ] 胸片：拍一张胸部 X 光片，看肺里有没有炎症或积液、心脏大不大。（有创：否；有辐射：是）
- [ ] 胸部 CT：用 CT 一层层扫描胸部，比胸片看得更细。（有创：否；有辐射：是）
- [ ] 肺功能检查：对着仪器用力吹气，测肺能呼出多少气、呼得多快；常在吸入扩张气道的药前后各测一次。（有创：否；有辐射：否）
- [ ] 呼出气一氧化氮：对着仪器平稳呼一口气，看气道里过敏性炎症的程度。（有创：否；有辐射：否）
- [ ] 胃镜：从嘴里送进一根带摄像头的软管，直接看食管、胃和十二指肠，可同时取一小块组织化验。（有创：是；有辐射：否）
- [ ] 肠镜：从肛门送进一根带摄像头的软管，看完整段大肠，可同时取组织或切掉息肉。（有创：是；有辐射：否）
- [ ] 幽门螺杆菌呼气试验：喝下或吞下一小份试剂，过一会儿往袋子里吹气，查胃里有没有幽门螺杆菌。（有创：否；有辐射：否）
- [ ] 24 小时食管 pH 监测：经鼻子放一根细管到食管里留一天，记录胃酸反上来的次数和时间。（有创：是；有辐射：否）
- [ ] 腹部超声：用超声看肝、胆、胰、脾等腹部器官，查胆结石首选它。（有创：否；有辐射：否）
- [ ] 腹部 CT：一层层扫描腹部，常需要静脉打造影剂（增强 CT），能看清阑尾、胰腺和周围组织。（有创：否；有辐射：是）
- [ ] 泌尿系超声：用超声看肾、输尿管和膀胱，能发现结石和肾积水。（有创：否；有辐射：否）
- [ ] 泌尿系 CT 平扫：不打造影剂的 CT，找泌尿系结石最准。（有创：否；有辐射：是）
- [ ] 头颅 CT：几分钟就能做完的头部 CT，能很快看出有没有脑出血。（有创：否；有辐射：是）
- [ ] 头颅 MRI：用磁场给大脑成像，显示早期脑梗死和神经受压比 CT 清楚；没有辐射，但时间较长、噪声大。（有创：否；有辐射：否）
- [ ] 颈椎 MRI：用磁场成像看颈椎间盘、脊髓和神经根有没有受压。（有创：否；有辐射：否）
- [ ] 腰椎 MRI：用磁场成像看腰椎间盘有没有突出、神经有没有被压。（有创：否；有辐射：否）
- [ ] 颈椎或腰椎 X 光片：拍脊柱的 X 光片，看骨质增生、椎间隙变窄和排列是否正常。（有创：否；有辐射：是）
- [ ] 关节 X 光片：拍膝、肩、脚等部位的 X 光片，看关节间隙和骨头的变化。（有创：否；有辐射：是）
- [ ] 肌骨超声：用超声看肌腱、筋膜和关节腔有没有增厚、积液或结晶。（有创：否；有辐射：否）
- [ ] 关节穿刺抽液：用针从肿痛的关节里抽出少量液体，在显微镜下找尿酸盐结晶或细菌。（有创：是；有辐射：否）
- [ ] 肌电图和神经传导检查：用电极和细针测神经传导的速度和肌肉的电活动，判断神经在哪一段受压或受损。（有创：是；有辐射：否）
- [ ] 变位试验：医生扶你快速躺下并把头转向一侧，看会不会诱发眩晕和特有的眼球跳动。（有创：否；有辐射：否）
- [ ] 甲状腺超声：用超声看甲状腺的大小、血流和有没有结节。（有创：否；有辐射：否）
- [ ] 甲状腺摄碘率或核素扫描：口服或注射少量放射性示踪剂，看甲状腺吸收碘的多少和分布。（有创：否；有辐射：是）
- [ ] 睡眠呼吸监测：睡一晚时身上贴着传感器，记录呼吸、血氧和睡眠，算出每小时呼吸暂停几次。（有创：否；有辐射：否）
- [ ] 眼压测量：用仪器测眼球里面的压力，青光眼急性发作时会明显升高。（有创：否；有辐射：否）
- [ ] 裂隙灯检查：用一束窄光配合显微镜，看眼睛前部的结膜、角膜、前房和晶状体。（有创：否；有辐射：否）
- [ ] 房角镜检查：把一个特制镜片轻贴在眼球表面，看眼内液体流出的通道是不是关上了。（有创：否；有辐射：否）
- [ ] 耳镜检查：用带灯的小镜子看耳道和鼓膜，中耳炎时鼓膜发红、向外鼓。（有创：否；有辐射：否）
- [ ] 鼻内镜：把一根细镜子伸进鼻腔，看鼻窦开口有没有脓液和堵塞。（有创：是；有辐射：否）
- [ ] 鼻窦 CT：用 CT 看鼻窦里有没有积液和堵塞，多用于久治不好或要手术时。（有创：否；有辐射：是）
- [ ] 妇科超声：经腹部或阴道做超声，看子宫和卵巢有没有肌瘤、囊肿或子宫内膜异位。（有创：否；有辐射：否）

## 疼痛类型

### 放射痛（`radiating-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：往远处传；卡片两行：从一处开始 / 顺着往下传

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

大白话（查询页给普通人看的说法，请确认没有说错）：痛在别处；卡片两行：病在身体里面 / 痛却在远处皮肤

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

大白话（查询页给普通人看的说法，请确认没有说错）：晕开一大片；卡片两行：从一点开始 / 慢慢向四周晕开

**需确认的说明**

- [ ] “扩散痛”是国内《神经病学》教材中与局部痛、放射痛、牵涉痛并列的分类，没有对应的英文标准术语，IASP 也无此条；定义按教材通行说法改写，教材原文未核对。
- [ ] mechanism 用默沙东“中枢敏化使痛超出原来区域”来解释扩散痛，这是编辑上的对应，请医生确认是否贴切。
- [ ] 删除了研究稿例子“三叉神经某一支受刺激扩散到同侧其他分支”“手指外伤扩散到整个手和前臂”“牙痛扩散到同侧耳、颞部”：本次打开的来源都没有写到。默沙东牙髓炎页只写患者难以确定是哪颗牙、会混淆上下颌但不会混淆左右侧。

**来源**

- 默沙东诊疗手册专业版：牙髓炎: https://www.msdmanuals.cn/professional/Dental-Disorders/Common-Dental-Disorders/Pulpitis
- 默沙东诊疗手册专业版：神经性疼痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Neuropathic-Pain

### 压痛（`tenderness`）

大白话（查询页给普通人看的说法，请确认没有说错）：一按就痛；卡片两行：按一按 / 那一处特别痛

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

大白话（查询页给普通人看的说法，请确认没有说错）：松手更痛；卡片两行：按下去痛 / 一松手更痛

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

大白话（查询页给普通人看的说法，请确认没有说错）：一敲就痛；卡片两行：轻轻敲一下 / 里面就痛

**需确认的说明**

- [ ] 研究稿引用《诊断学》第9版，未在线核对；现由 Wikipedia 与默沙东支持。
- [ ] 删除了例子“肝脓肿、肝炎：肝区叩击痛”和“脊柱结核、椎体骨折：棘突叩击痛”：没有找到并打开支持它们的页面（默沙东椎体压缩性骨折页只写骨折处压痛，没有叩击痛）。如需加回请提供来源。
- [ ] mechanism“敲击的力作用在肿胀或发炎的肾上引起疼痛”是对 Wikipedia“肾发炎时叩击该处引出疼痛”和默沙东“按压使肿胀的肾受压加重”的概括，请医生确认。

**来源**

- Wikipedia: Costovertebral angle tenderness: https://en.wikipedia.org/wiki/Costovertebral_angle_tenderness
- Wikipedia: Costovertebral angle: https://en.wikipedia.org/wiki/Costovertebral_angle
- 默沙东诊疗手册专业版：泌尿系结石: https://www.msdmanuals.cn/professional/Genitourinary-Disorders/Urinary-Calculi/Urinary-Calculi

### 绞痛（`colic`）

大白话（查询页给普通人看的说法，请确认没有说错）：一阵一阵；卡片两行：一阵一阵 / 紧了又松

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

大白话（查询页给普通人看的说法，请确认没有说错）：胀着痛；卡片两行：胀胀的 / 像被撑着

**需确认的说明**

- [ ] “胀痛”是中文临床描述用语，没有对应的英文标准术语，IASP 无此条；定义按国内教材通行说法改写，教材原文未核对。
- [ ] 把肝炎的右上腹痛归为胀痛是编辑归类：默沙东只写右上腹（肝区）疼痛、肝可能增大和有触痛，没有说“胀”。研究稿“肝包膜被撑紧”的说法本次来源没有写到，未写入。
- [ ] 删除了例子“急性尿潴留（下腹胀痛）”“高血压（头胀痛）”“青光眼急性发作（眼胀痛）”：本次没有打开支持它们的页面。

**来源**

- 默沙东诊疗手册专业版：急性腹痛: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Acute-Abdominal-Pain
- 默沙东诊疗手册大众版：急性病毒性肝炎概述: https://www.msdmanuals.cn/home/Liver-and-Gallbladder-Disorders/Hepatitis/Overview-of-Acute-Viral-Hepatitis
- 默沙东诊疗手册大众版：肠梗阻: https://www.msdmanuals.cn/home/Digestive-Disorders/Gastrointestinal-Emergencies/Intestinal-Obstruction

### 刺痛（`stabbing-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：像针扎；卡片两行：像针扎 / 一下一下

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

大白话（查询页给普通人看的说法，请确认没有说错）：像火烧；卡片两行：像火烧 / 又热又辣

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

大白话（查询页给普通人看的说法，请确认没有说错）：闷闷的痛；卡片两行：发沉发闷 / 说不清哪一点

**需确认的说明**

- [ ] 把腰肌扭伤、劳损列为钝痛例子是编辑归类：默沙东下背部痛页说这类局部痛可以持续，也可以是间歇性的剧痛，没有用“钝痛”。
- [ ] 删除了例子“慢性胃炎”“骨转移瘤”：没有打开支持页面。
- [ ] 研究稿引用的《神经痛解剖学图解》PDF 和 physiotutors 页面本次未重新打开，已改用默沙东。

**来源**

- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain
- 默沙东诊疗手册专业版：急性腹痛: https://www.msdmanuals.cn/professional/Gastrointestinal-Disorders/Acute-Abdomen-and-Surgical-Gastroenterology/Acute-Abdominal-Pain
- 默沙东诊疗手册大众版：下背部痛: https://www.msdmanuals.cn/home/Bone-Joint-and-Muscle-Disorders/Low-Back-and-Neck-Pain/Low-Back-Pain

### 锐痛（`sharp-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：像刀割；卡片两行：尖尖的痛 / 能指出在哪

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

大白话（查询页给普通人看的说法，请确认没有说错）：像被撕开；卡片两行：突然像被撕开 / 痛得非常厉害

**需确认的说明**

- [ ] 删除了“一开始就达到最剧烈程度”和“伴濒死感”：默沙东只写突然发生的剧烈撕裂样痛，没有这两点。
- [ ] 动画路径 chest-center → upper-back → lower-back 表示痛随夹层移动；默沙东只说疼痛从起始部位向其他位置迁移，没有给具体路线，路线是编辑示意。
- [ ] 只有一个例子：本次来源中撕裂样痛只用于主动脉夹层。

**来源**

- 默沙东诊疗手册专业版：主动脉夹层: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Diseases-of-the-Aorta-and-Its-Branches/Aortic-Dissection
- 默沙东诊疗手册专业版：胸痛: https://www.msdmanuals.cn/professional/Cardiovascular-Disorders/Symptoms-of-Cardiovascular-Disorders/Chest-Pain

### 搏动性痛（`throbbing-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：一跳一跳；卡片两行：一跳一跳 / 跟着心跳

**需确认的说明**

- [ ] 动画 pattern.bpm 75 按心跳频率闪动。Mo 等 2013（单病例）及其引用的早期研究发现，主观“跳痛”频率约每分钟 44–48 次，明显慢于心率，且两者不同步。请决定动画是否保留按心率跳动，或改为更慢的节律。
- [ ] 删除了研究稿“在封闭空间（指头、牙髓）化脓时尤为明显”，以及例子“牙髓炎、牙周脓肿”“化脓性指头炎、甲沟炎”“高血压后枕部搏动性痛”：本次打开的来源没有写到（默沙东牙痛、牙髓炎页都没有说搏动性）。
- [ ] 研究稿引用的 ICHD-3 偏头痛页未打开，改用默沙东偏头痛页（写明偏头痛典型为搏动性或跳痛）。

**来源**

- 默沙东诊疗手册专业版：偏头痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Headache/Migraine
- Mo J, Maizels M, Ding M, Ahn AH. Does throbbing pain have a brain signature? Pain (2013): https://pmc.ncbi.nlm.nih.gov/articles/PMC3679361
- 默沙东诊疗手册专业版：截肢后疼痛: https://www.msdmanuals.cn/professional/Special-Subjects/Limb-Prosthetics/Pain-Following-Amputation

### 电击样痛（`lancinating-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：像过电；卡片两行：像过电 / 一闪就过去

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

大白话（查询页给普通人看的说法，请确认没有说错）：压着闷；卡片两行：像石头压着 / 闷、喘不上气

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

大白话（查询页给普通人看的说法，请确认没有说错）：隐隐的痛；卡片两行：隐隐约约 / 能忍，时有时无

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

大白话（查询页给普通人看的说法，请确认没有说错）：发酸发沉；卡片两行：酸酸的、沉沉的 / 一动更明显

**需确认的说明**

- [ ] “酸痛”是中文特有的描述词，IASP 无直接对应术语；英文近似词为 aching 或 soreness。
- [ ] 删除了研究稿“代谢产物堆积使痛觉感受器敏化”：Wikipedia 延迟性肌肉酸痛条目指出乳酸学说已基本被否定。
- [ ] 删除了例子“腰肌劳损”“纤维肌痛”：本次没有打开写明其为酸痛的页面。默沙东流感页用词是“肌肉疼痛”“全身疼痛”，归为酸痛是编辑归类。

**来源**

- Wikipedia: Delayed onset muscle soreness: https://en.wikipedia.org/wiki/Delayed_onset_muscle_soreness
- 默沙东诊疗手册大众版：流行性感冒（流感）: https://www.msdmanuals.cn/home/Infections/Respiratory-Virus-Infections/Influenza-Flu

### 转移性痛（`migratory-shifting-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：换了地方；卡片两行：一开始在别处 / 后来换了地方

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

大白话（查询页给普通人看的说法，请确认没有说错）：到处换地方；卡片两行：这里刚好 / 那里又痛

**需确认的说明**

- [ ] 用户把“游走性痛”与“转移性痛”列在一起；二者临床含义不同，这里分为两条。
- [ ] 删除了例子“部分病毒感染后关节痛”和“中医语境中的行痹”：前者本次没有来源（默沙东多关节痛页没有把病毒感染与游走性联系起来），后者不是疾病。
- [ ] 新增例子“播散性淋球菌感染”：默沙东多关节痛页把它和风湿热一起列为游走性关节炎的原因。

**来源**

- 默沙东诊疗手册专业版：风湿热: https://www.msdmanuals.cn/professional/Pediatrics/Miscellaneous-Bacterial-Infections-in-Infants-and-Children/Rheumatic-Fever
- 默沙东诊疗手册专业版：多关节痛: https://www.msdmanuals.cn/professional/Musculoskeletal-and-Connective-Tissue-Disorders/Pain-in-and-Around-Joints/Pain-in-Multiple-Joints

### 牵拉痛（`traction-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：一拉就痛；卡片两行：一拉一扯 / 就痛起来

**需确认的说明**

- [ ] 删除了直腿抬高试验的角度区间：默沙东页面没有给角度，研究稿的数值来自教材记忆。
- [ ] 删除了例子“肠系膜被牵拉（手术或肠扭转）”“肩周炎（上举、外旋时痛）”“颈神经根受压时臂丛牵拉试验阳性”：没有打开支持页面（默沙东颈椎间盘突出症页没有提臂丛牵拉试验）。
- [ ] 把牵拉痛作为与其他类型并列的一种疼痛类型是编辑分类，来源只把它作为检查时诱发神经根痛的方法来写。

**来源**

- 默沙东诊疗手册专业版：腰椎间盘突出症: https://www.msdmanuals.cn/professional/Musculoskeletal-and-Connective-Tissue-Disorders/Neck-and-Back-Pain/Lumbar-Disc-Herniation

### 痉挛痛（`cramping-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：像抽筋；卡片两行：像抽筋 / 猛地缩紧

**需确认的说明**

- [ ] 删除了研究稿骨骼肌抽筋的机制“肌肉缺血、代谢产物堆积并压迫痛觉感受器”：默沙东肌肉痉挛页没有解释机制。
- [ ] 删除了“收缩时肌肉变硬”：默沙东页面没有写到。
- [ ] 删除了例子“低钙、低镁引起的手足搐搦”“肠痉挛”：没有打开支持页面。低钙、低镁作为抽筋原因保留在 mechanism 中（默沙东支持）。

**来源**

- 默沙东诊疗手册专业版：肌肉痉挛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Symptoms-of-Neurologic-Disorders/Muscle-Cramps
- 默沙东诊疗手册专业版：痛经: https://www.msdmanuals.cn/professional/Gynecology-and-Obstetrics/Abnormal-Uterine-Bleeding/Dysmenorrhea

### 神经病理性痛（`neuropathic-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：又烧又麻；卡片两行：又烧又麻 / 有时像过电

**需确认的说明**

- [ ] 删除了“双足对称、袜套样分布”和“蚁走感”：本次来源没有写到。
- [ ] 例子“糖尿病周围神经病（脚烧灼痛）”中的“脚”是配合动画区域的编辑选择：默沙东只写多发性神经病通常范围广泛，并把烧灼痛列为神经病理性痛的典型表现。
- [ ] 研究稿引用的《神经痛解剖学图解》PDF 本次未重新打开。

**来源**

- IASP: Terminology: https://www.iasp-pain.org/resources/terminology/
- 默沙东诊疗手册专业版：神经性疼痛: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Neuropathic-Pain
- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain

### 痛觉超敏（`allodynia`）

大白话（查询页给普通人看的说法，请确认没有说错）：轻碰也痛；卡片两行：轻轻一碰 / 也会痛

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

大白话（查询页给普通人看的说法，请确认没有说错）：痛被放大；卡片两行：本来有点痛 / 现在痛得多

**需确认的说明**

- [ ] 删除了研究稿例子中的“晒伤”：Wikipedia 痛觉过敏条目没有提晒伤（Wikipedia 痛觉超敏条目把晒伤后衣物摩擦痛作为痛觉超敏的例子）。
- [ ] 研究稿动画说明中的“2 倍/1.4 倍”放大系数没有临床依据；本阶段 pattern 不含该参数。

**来源**

- IASP: Terminology: https://www.iasp-pain.org/resources/terminology/
- Wikipedia: Hyperalgesia: https://en.wikipedia.org/wiki/Hyperalgesia
- 默沙东诊疗手册专业版：疼痛概述: https://www.msdmanuals.cn/professional/Neurologic-Disorders/Pain/Overview-of-Pain

### 幻肢痛（`phantom-limb-pain`）

大白话（查询页给普通人看的说法，请确认没有说错）：没了的地方痛；卡片两行：截掉的手脚 / 好像还在痛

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
