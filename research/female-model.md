# 女性人体模型选型调研

调研日期：2026-12-01。用途：bodymap 主模型加“男 / 女”切换，需要一个可以在公开商业网站上使用的女性人体（体表、骨骼、器官含子宫卵巢输卵管、神经含坐骨神经）。只接受 CC0、CC BY、CC BY-SA，不接受 NC、ND。

标注约定（与 `research/3d-models.md` 相同）：
- **[已核实]**：本次在所注 URL 或文件里直接读到，或在本机用 Blender / Node 实测。
- **[推断]**：根据已核实的信息推出，或来自既有知识，没有逐字核对。

本文不是法律意见。许可证条款的解读都标为 [推断]。

---

## 1. 结论

采用组合方案，已经做成 `public/models/female/`（第 4 节）：

| 部分 | 来源 | 许可证 |
|---|---|---|
| 女性体表、髋骨、骶骨、尾骨、子宫、卵巢、输卵管、膀胱、肾、输尿管 | HRA（Human Reference Atlas）3D 参考器官，女性 VH_F 系列 | CC BY 4.0 |
| 其余骨骼、其余内脏、神经（含坐骨神经）、肌肉 | Z-Anatomy（男性），用薄板样条形变放进上面的女性体表 | CC BY-SA 4.0 |

合成后的文件按 CC BY-SA 4.0 发布，署名见 `public/models/female/LICENSE.txt`。

选 HRA 而不是 MakeHuman 做体表，原因是 HRA 的女性体表和女性盆腔器官、骨盆来自同一具身体（Visible Human Female），HRA 已经把它们放在同一坐标系里 [已核实，见 2.1]。子宫、卵巢放在哪里不用我们估计。MakeHuman 的女性体表是 CC0，但里面没有器官，盆腔器官还得另找来源再拟合进去。

---

## 2. 候选

### 2.1 HRA 3D 参考器官（女性 VH_F）——采用

- 器官清单来自 HRA API `https://apps.humanatlas.io/api/v1/reference-organs`，共 81 条，其中女性的包括：skin、pelvis、uterus、left/right ovary、left/right fallopian tube、urinary bladder、left/right kidney、left/right ureter、heart、lung、liver、spleen、pancreas、large/small intestine、intervertebral disk、left/right knee、sternum、manubrium、trachea、larynx、left/right mammary gland 等 [已核实]。没有胃、胆囊、阑尾，没有上肢骨和颅骨，没有周围神经 [已核实，按清单]。
- 许可证：`https://lod.humanatlas.io/ref-organ/skin-female/v1.5` 的数据集元数据写 `"license": "https://creativecommons.org/licenses/by/4.0/"` [已核实]。本次下载的 12 个器官，各自的 `graph.json`（如 `https://cdn.humanatlas.io/digital-objects/ref-organ/uterus-female/v1.2/graph.json`）都写 CC BY 4.0，作者 Kristen Browne、Heidi Schlehlein，发布方 HuBMAP [已核实]。NIH 3D 上的同一批模型（例如子宫 `https://3d.nih.gov/entries/3DPX-020996`）也链接到 CC BY 4.0 [已核实]。
- 数据来源：`hubmapconsortium/ccf-releases` 的 v2.0 说明（`markdown/ref-organs/3d-vh-f-skin.md`、`3d-vh-f-pelvis.md`）写 "created using data from the Visible Human Female, provided by the National Library of Medicine" [已核实]。同仓库 v2.0 的 `3d-vh-f-uterus.md` 却写 "Visible Human Male"，与文件名 VH_F 矛盾，应是笔误 [推断]。NIH 3D 子宫条目写 "Visible Human Dataset" [已核实]。
- Visible Human 数据本身：NLM 页面 `https://www.nlm.nih.gov/research/visible/getting_data.html` 写 "As of July 2019, the NLM Data License has been replaced by Terms and Conditions" [已核实]。`https://www.nlm.nih.gov/databases/download/terms_and_conditions.html` 要求再分发者写明 "Courtesy of the U.S. National Library of Medicine"，并且不得暗示 NLM 认可 [已核实]。这条是否约束 HRA 的派生模型不确定，署名里照写，成本为零 [推断]。
- 坐标：HRA 场景 API `https://apps.humanatlas.io/api/v1/scene?sex=female` 给每个女性参考器官的变换矩阵都是单位矩阵 [已核实]，即各 GLB 已在同一身体坐标系里。本机把体表、骨盆、子宫、卵巢、输卵管、膀胱一起导入 Blender 渲染，骨盆和器官落在体表内的盆腔位置 [已核实]。
- 实测（Blender 5.2）[已核实]：
  - `3d-vh-f-skin.glb` 16.0 MB，一个网格 266,696 三角面，身高 1.658 m，双臂外展约 45°（A 字姿势），x 轴向身体左侧，+z 向前。
  - `3d-vh-f-pelvis.glb` 1.6 MB：左右髂骨、坐骨、耻骨各分骨皮质和骨松质，加骶骨、尾骨。
  - `3d-vh-f-uterus.glb` 1.0 MB：前壁、后壁、宫体、宫底、宫颈等 10 个网格，整体约 5.2 × 4.7 × 5.9 cm。
  - 卵巢各约 420 三角面，约 1.2 × 2.4 × 1.1 cm；输卵管分壶腹、伞、峡、漏斗四段。
  - 椎间盘文件有 C2 到 "sixth lumbar" 的椎间盘，即这具身体有 6 个腰椎。
  - 膝文件实际包含整根股骨、胫骨、腓骨和髌骨。
- 不足：子宫和卵巢偏小，因为原身体是 59 岁女性 [推断：Visible Human Female 捐献者年龄来自既有知识，本次没有核对]。没有手臂和头部骨骼，没有神经。

### 2.2 MakeHuman / MPFB——可用，未采用

- `https://static.makehumancommunity.org/about/license.html` 写 "All core assets are shared under Creative Commons, CC0"，并说明 MPFB 源码是 GPL、MakeHuman 源码是 AGPL，这些许可只管源码不管资源 [已核实]。基础网格和女性体形 target 属于 core assets，导出的女性体表可以按 CC0 使用 [推断]。
- 没有器官，没有骨骼几何（只有绑定骨架），盆腔器官要另外拟合，所以不如 HRA。以后如果需要更年轻、更标准的女性体形，可以用 MakeHuman 体表替换 HRA 体表，盆腔器官仍用 HRA，再用本次的样条方法拟合 [推断]。

### 2.3 BodyParts3D——只有男性

- DBCLS 说明页 `https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html` 写 "a three-dimensional whole-body model for an adult human male" [已核实]。没有女性数据。

### 2.4 NIH 3D

- NIH 3D 上的女性器官（子宫 3DPX-020996、左卵巢 3DPX-020979、右卵巢 3DPX-020980）是 HRA 的同一批模型，收在 "Human Reference Atlas 3D Reference Object Library" 合集里 [已核实，子宫条目页面]。不是独立来源。

### 2.5 Sketchfab CC BY 模型——可用，未采用

用 Sketchfab API 搜索可下载、CC BY 的模型（`https://api.sketchfab.com/v3/search?type=models&downloadable=true&license=by&q=...`），找到 [已核实，仅搜索结果和单条元数据]：
- "Female human pelvis"（tomomahoney，uid 9c4180fe752e4340a2ea90d5a8ad2bf3）：CC Attribution，可下载，151 万面，说明写来自 The Cancer Imaging Archive 的 CT。只有骨盆。
- "Female Reproductive System"（stanfordedtech；Adele.Keane）、"Female Reproductive and Urinary Systems"、"Female Reproductive Organs- Whole"（cvallance01）、"Bony Pelvis and Pelvic Organs from MRI"（audreybyrd）等：搜索结果标为 CC BY。

没有采用，原因：这些模型各自独立，没有放在全身里，拟合进女性体表的误差比 HRA 大；下载要 Sketchfab 账号 [推断，本次没有尝试下载]；逐个核对作者署名和来源影像的许可也更麻烦。

搜索还列出 University of Dundee 的 "Ligaments of the Female Pelvis"，是 CC BY-NC-SA 4.0，不能用 [已核实，搜索结果摘要]。

### 2.6 GitHub

- `gh search repos "anatomy female"` 只返回一个没有许可证、没有说明的仓库 `Xcelsama/Absolute-anatomy-female-files` [已核实]，不能用。
- `gh search code "VH_F_uterus"` 找到几个同样从 HRA 取女性器官的项目（`yahorbarkouski/bodylang`、`MervinR07/open-anatomy-3d`、`minh27ten/atlas-giai-phau-nguoi-3d`）[已核实，只看了搜索结果]，说明 HRA 是常见做法；没有评估它们的成品文件。`research/3d-models.md` 已记录 `slorksmo/Human-Atlas` 的女性模型取自 HRA v1.10。

---

## 3. 拟合方法与近似之处

Z-Anatomy 的骨骼、器官、神经、肌肉都是男性的。做法：在男女两个身体上用同一套规则量出约 690 对对应点，解一个三维薄板样条（核函数 |r|，带 1e-4 平滑），用它移动 Z-Anatomy 的所有顶点 [已核实，`scripts/model/female_fit.py`]。对应点包括：

- 每节椎间盘的中心和左右、前缘（VH_F 有 6 个腰椎，腰段按沿脊柱的比例配对）；
- 髋骨、骶骨、胸骨体、胸骨柄、左右肺、心、肝、脾、肾的中心和六个轴向极值点；
- 股骨、胫骨的近端内外侧、远端和中段，髌骨中心；
- 头部体表的横截面；手臂从肩关节到指尖的中心线；手掌的长、宽、厚方向；五根手指从指尖到掌指关节；足的趾尖、足跟、前足内外缘和踝；
- 大腿、小腿、上臂、前臂一圈体表点，躯干两侧和背面的体表点（躯干正面不取，免得乳房和腹部脂肪把肋骨和内脏往前拉）。

近似之处：
- 骨骼形状是男性的，只是被移动、缩放到女性的位置。骨盆例外，用的是 HRA 女性骨盆。
- 胸腹器官（肝、胃、肠、肺、心等）形状是男性的，按 HRA 女性对应器官的位置和大小摆放；胃、胆囊、阑尾、十二指肠在 HRA 里没有对应器官，跟着周围的点移动。
- 肌肉是男性肌肉拉进女性体表，形状接近“没有脂肪的女性”，不是女性真实肌肉 [推断]。
- 拟合后仍有部分顶点露出体表：拉回前最多约 1.5 cm（髂胫束、手指、尺神经等）。导出时把露出体表或离体表不到 3 mm 的 Z-Anatomy 顶点移到体表内 3 mm；露出超过 3 cm 时导出报错 [已核实，`export_female.py`]。导出后再查，任何部件露出体表都不超过 1 mm [已核实]。
- 外生殖器：女性体表在会阴处是平滑曲面，没有外生殖器细节 [已核实，渲染检查]。Z-Anatomy 的外生殖器（男性皮肤分区 `urogenital_region_L/R` 等）不进女性文件。

锚点没有按身高比例搬运。按身高比例搬运再吸附到最近体表时，`wrist-hand-l` 落在髋部（x=0.203 m），离女性的手 21 cm [已核实，本机计算]，因为男女手臂姿势不同。改为用同一个样条搬运，再吸附到最近体表、外推 5 mm。

---

## 4. 产出

见 `docs/model-pipeline.md` 的 “Female model” 一节。预览图在 `docs/img/female/`。
