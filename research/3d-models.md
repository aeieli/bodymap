# 3D 人体解剖模型选型调研

调研日期：2026-12-01。用途：中文医学科普静态网站，three.js 前端，计划以 Cloudflare 静态资源部署。站点需要一个三维人体，并按疼痛类型（放射痛、压痛、绞痛等）和常见疾病高亮、动画显示相关部位。

标注约定：
- **[已核实]**：本次在所注 URL 或文件里直接读到，或在本机用 Blender 实测。
- **[推断]**：根据已核实的信息推出，或来自既有知识，没有逐字核对。

本文不是法律意见。许可证条款的解读都标为 [推断]。

---

## 1. 结论

**主方案**：直接使用 Z-Anatomy 官方 Blender 文件（`Z-Anatomy/Models-of-human-anatomy` 里的 `Z-Anatomy.zip`），用本文第 6 节的 Blender 无头脚本导出一个带命名节点的 GLB。本次已实测跑通 [已核实]：

| 指标 | 实测结果 |
|---|---|
| 输出文件 | 单个 GLB，Draco 压缩，**3.68 MB** |
| 三角面 | 748,083（肌肉 388,886 / 骨骼 182,185 / 体表分区 72,316 / 器官 67,550 / 神经 37,146） |
| 命名节点 | 1,089 个，每个节点带 `extras.za_name`（Z-Anatomy 英文原名）和 `extras.system` |
| 覆盖 | 体表 124 个分区（左右分开，共 248 个）、277 块骨、497 块肌肉、27 个器官、40 段神经（含左右坐骨神经和臂丛全部分段） |
| 渲染检查 | 在 Blender 里重新导入后渲染正面图，肌肉、骨骼、神经位置正确，肌肉按 20% 减面后形状正常 |

只有这个来源同时满足四项要求：全身肌肉逐块拆分、骨骼、腹腔器官、**坐骨神经和臂丛**。BodyParts3D 的任何版本都没有坐骨神经（见第 3.2 节）。

**备选方案**：BodyParts3D 4.0（DBCLS 官方，现为 **CC BY 4.0**，没有相同方式共享要求）负责体表、骨骼、肌肉和器官，神经部分单独处理：
- 从 Z-Anatomy 只导出神经，单独放一个 `nerves.glb`，以 CC BY-SA 4.0 发布；或者
- 本站自己沿骨骼标志点画管道（自有作品，许可证由本站决定）。

这样相同方式共享的范围只限于神经文件。代价有三点：要自己合并 FMA 名称表，官方下载包是 99% 减面版，体表没有 Z-Anatomy 那样的解剖分区。

**不推荐**：
- 直接拿 `nqwrc/3d-anatomy` 现成的 GLB。该仓库声明整体按 CC BY-NC-SA 4.0 分发 [已核实]。
- HRA（人体参考图谱）。许可证是 CC BY 4.0，但基本没有肌肉，单个 GLB 有 242 MB。
- Sketchfab。没有找到可核实的 CC BY 全身分块肌肉模型。

---

## 2. 候选对比表

| 候选 | 许可证（仓库原文） | 格式 | 部件命名 | 规模 | 最后更新 | 能否得到 ≤15 MB、带命名节点的 GLB |
|---|---|---|---|---|---|---|
| **Z-Anatomy 官方模型**<br>github.com/Z-Anatomy/Models-of-human-anatomy | "All the code and content shared by 'Z-Anatomy' is under Creative Commons Attribution-ShareAlike 4.0 International License" [已核实] | `.blend`（Blender 应用模板，压缩包里是 `Startup.blend`） | 英文解剖名，左右用 `.l` / `.r` 后缀，例如 `Sciatic nerve.l`、`Kidney.r` [已核实] | zip 86.7 MB，解压后 306.8 MB；4,569 个网格、951 条曲线、1,660 个文字标签；基础网格约 410 万三角面 [已核实] | 仓库每天有自动提交，最近一次 2026-11-29；`Z-Anatomy.zip` 最后一次改动在 2024-06-07；包内 blend 文件日期 2023-05-02 [已核实] | **容易，已实测**：3.68 MB / 74.8 万三角面 / 1,089 个节点 |
| **LluisV/Z-Anatomy**（Unity 应用）<br>github.com/LluisV/Z-Anatomy | README 写 CC BY-SA 4.0；`Resources/Models/License.txt` 列出与官方相同的署名清单 [已核实] | 按系统分的 FBX，共 9 个 | 与官方 blend 相同 [推断] | FBX 合计约 232 MB（心血管 64.9 MB、神经 53.9 MB、骨骼 41.3 MB、肌肉 37.3 MB、内脏 18.4 MB 等）[已核实] | 仓库最后提交 2024-12-25；FBX 目录最后提交 2023-03-18 [已核实] | 可以，但模型比官方 blend 旧（Readme 原话："These models may not be up to date"）[已核实]。优先用官方 blend |
| **nqwrc/3d-anatomy**（three.js 成品）<br>github.com/nqwrc/3d-anatomy | 原话："the work as distributed is **CC BY-NC-SA 4.0**"，原因是包含内耳和肾两个非商用部件；并说明去掉这两部分后，其余可按 CC BY-SA 4.0 再分发 [已核实] | 7 个按系统分的 GLB（Draco） | 节点名会被改写，所以每个节点在 `extras.za_name` 里存 Z-Anatomy 原名 [已核实] | 7 个 GLB 合计约 19 MB；2,827 个结构 [已核实] | 2026-09-21 [已核实] | 文件本身不建议直接用（NC 许可）。它的导出方法、`tools/optimise-models.mjs`、NOTICE 写法值得参考 |
| **BodyParts3D（DBCLS 官方）**<br>dbarchive.biosciencedbc.jp/en/bodyparts3d/ | 官方许可页原文："The license for this database is specified in the Creative Commons Attribution 4.0 International."，页面最后更新 2025/02/27 [已核实] | OBJ（zip） | FMA ID + 英文名，例如 `FMA7205 Left kidney` [已核实] | `isa_BP3D_4.0_obj_99.zip` 136 MB、`partof_BP3D_4.0_obj_99.zip` 62 MB，均为 99% 减面版 [已核实] | 4.0 版 | 中等难度：要自己按 FMA 表分组、命名。**没有坐骨神经** |
| **dbcls/bp3d**<br>github.com/dbcls/bp3d | 仓库没有 license 字段 [已核实] | 服务器端代码（Perl/VTK 安装说明），不含模型 | — | — | 2025-12-22 | 不适用 |
| **Kevin-Mattheus-Moerman/BodyParts3D**<br>github.com/Kevin-Mattheus-Moerman/BodyParts3D | 代码 MIT；模型按旧的 CC BY-SA 2.1 JP 标注 [已核实] | 二进制 STL | `FMA<ID>.stl`，另有 FMA 与英文名对照表 [已核实] | 3.0 版（20110915），1,523 个部件 [已核实] | 2026-11-13 | 中等难度。3.0 版周围神经只有视神经 [已核实]，不推荐 |
| **olivercase/body_parts_3d_api**<br>github.com/olivercase/body_parts_3d_api | 代码 MIT；数据按 CC BY-SA 2.1 JP 标注（早于 DBCLS 改为 CC BY 4.0 的说明）[已核实] | OBJ（Git LFS） | `FJ…_BP…_FMA…_<英文名>.obj` [已核实] | 4.3 版全分辨率，3,210 个网格，865 万面，618 MB [已核实] | 2026-09-12 | 4.3 版最完整。神经有臂丛（仅左侧）、正中神经、桡神经、尺神经等，**没有坐骨神经、没有腰骶丛** [已核实] |
| **slorksmo/Human-Atlas**<br>github.com/slorksmo/Human-Atlas | 代码 MIT；`public/ATTRIBUTION.md` 写明男性模型取自 BodyParts3D 4.0，按 CC BY 4.0；女性模型取自 HRA v1.10，CC BY 4.0 [已核实] | 自定义二进制分块 | FMA 概念 | 男性：2,234 个结构，228.8 万三角面，约 34 MB；女性：约 37 MB [已核实] | 2026-11-18 | 它的 ATTRIBUTION.md 可以作为 CC BY 4.0 署名写法的范例 |
| **jixiangying/anatomy**（中文）<br>github.com/jixiangying/anatomy | 代码 MIT；数据按 CC BY-SA 2.1 标注 [已核实] | BodyParts3D 4.0 99% 版 OBJ | FJ ID，中英双语名称由 AI 生成，README 自己说明可能不准 [已核实] | 仓库约 140 MB | 2026-03-18 | 中文名称不建议直接用于医学科普 |
| **Dean-Song-1/z-anatomy-**（Z-Anatomy 中文标签版）<br>github.com/Dean-Song-1/z-anatomy- | CC BY-SA 4.0 [已核实] | Z-Anatomy 模板 zip，87 MB | 增加简体中文标签。README 原话："中文标签显示对应词典自动化生成，可能有部分与指示部位不恰当" [已核实] | 87 MB | 2026-03-23 | 模型与官方相同；中文名只能作参考 |
| **HRA / HuBMAP 3D 参考器官**<br>cdn.humanatlas.io、3d.nih.gov/entries/3DPX-021022 | NIH 3D 条目 "Body, Male" 标注 CC-BY，链接到 CC BY 4.0 [已核实] | GLB | 英文器官名 | 男性 united v1.10 GLB 241.6 MB，女性 374.5 MB（只查了文件头，没有下载）[已核实] | 2026-06-10 [已核实] | 难：女性版肌肉只有眼部和膝部 [已核实，据 slorksmo 的说明]；男性版大概也一样 [推断]。适合以后用来补器官 |
| **Open Anatomy（SPL）**<br>openanatomy.org | 首页没有许可证说明；只查到膝关节图谱写的是 "3D Slicer License section B" [已核实] | Slicer / glTF | 分区段 | 6 个局部图谱：胸、脑、肝、内耳、膝、腹部 [已核实] | — | 不适用：没有全身模型，没有成套肌肉和周围神经 |
| **Sketchfab** | 搜索没有找到可核实的 CC BY 全身分块肌肉模型；找到的要么是 CC BY-NC，要么是付费商店商品 [已核实，仅限搜索结果] | — | — | — | — | 不作为备选 |

另外打开过但没有深入评估的仓库：`JohanBellander/BodyExplorer`（基于 BodyParts3D 和 Z-Anatomy 的肌肉浏览器，没有许可证文件）、`Grypa-JJ/anatomy-atlas-3d`、`DrMuratAltun/anatomi-simulatoru`（两者都基于 Z-Anatomy，license 字段为 Other）[已核实]。

---

## 3. 关键事实

### 3.1 Z-Anatomy 的许可证构成

官方 README 和 `License.txt` 列出的署名清单如下 [已核实]：

```
"BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan"
"Z-Anatomy - The libre 3D atlas of anatomy - CC-BY-SA 4.0"
"Brainder" and "White matter" from the University of Washington
"Cranial Nerves and Foramina - by University of Dundee, CAHID - CC-BY 4.0"
"Anatomy of the Inner Ear - by University of Dundee School of Medicine - CC-BY-NC-SA 4.0"
"Kidney - by Lissie Cowley - CC-BY-NC 4.0"
DEFINITIONS: "Wikipedia - CC-BY-SA 3.0"
```

对本站的影响：

1. **内耳**是非商用许可。导出时必须排除；第 6 节的脚本已经用正则 `NC_EXCLUDE` 排除。本站本来也用不到内耳。
2. **肾**：清单里有一项 CC BY-NC 的肾模型。本次核对了 Z-Anatomy 里的 `Kidney.l` 和 `Kidney.r`，它们与 BodyParts3D 4.3 的肾几何一致 [已核实]：
   - `Kidney.l`：2,982 面、1,493 顶点，包围盒 57.54 × 40.59 × 105.95 mm。BodyParts3D `FJ3145 Left kidney` 的 OBJ 文件头写的是 Bounds (32.84, −100.19, 984.49)–(90.38, −59.59, 1090.44) mm，即 57.54 × 40.59 × 105.95 mm，2,982 面、1,497 顶点。
   - `Kidney.r`：1,163 顶点，与 BodyParts3D `Right kidney` 的 1,163 顶点相同。

   所以这两个肾网格来自 BodyParts3D，不是那个 NC 肾模型 [推断，依据是尺寸和面数完全吻合]。NC 肾模型可能只用作参考，也可能在别的对象里（例如肾内部结构）[推断]。导出时只保留 `Kidney.l` 和 `Kidney.r` 这两个对象名，不导出其他带 kidney 的内部结构。
3. **脑**（Brainder、White matter）没有写明许可证，本站不导出脑。
4. **定义文本**来自 Wikipedia（CC BY-SA 3.0），本站不用，自己写中文说明。
5. **BodyParts3D 的许可证已经变了**：Z-Anatomy 仍写 "CC-BY-SA 2.1 Japan"，但 DBCLS 官方许可页现在写的是 CC BY 4.0，指定的署名原文为 "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International" [已核实]。Z-Anatomy 自己的加工（例如坐骨神经曲线、体表分区）仍然是 CC BY-SA 4.0，所以从 Z-Anatomy 导出的 GLB 整体仍按 CC BY-SA 4.0 发布 [推断]。

**CC BY-SA 4.0 对网站的要求** [推断，依据 CC BY-SA 4.0 第 3 条]：

- 给出作者、许可证名称和链接，并说明做过修改。
- 改编后的 GLB 要以 CC BY-SA 4.0（或兼容许可证）发布，访客可以直接下载这个 GLB。
- 不能用加密、混淆等技术手段限制别人行使许可证给的权利。Draco 压缩不算限制，因为解码器是公开的。
- 网站自己的 JS、CSS 和中文文案是独立作品，不受相同方式共享约束。前提是它们没有嵌入模型数据。建议把 GLB 放在单独文件里，不要内联进 JS 包。

### 3.2 坐骨神经只能从 Z-Anatomy 拿到

| 来源 | 坐骨神经 | 臂丛 |
|---|---|---|
| BodyParts3D 3.0 `parts_list_e.txt` | 无。周围神经只有 optic nerve [已核实] | 无 |
| BodyParts3D 4.0 `isa_element_parts.txt` | 无 [已核实] | 无（"brachial" 只匹配到动脉）[已核实] |
| BodyParts3D 4.3 `MANIFEST.csv`（olivercase） | 无 [已核实] | 只有左侧，按 superior/middle/inferior trunk 和 lateral/medial/posterior cord 分段 [已核实] |
| Z-Anatomy `Startup.blend` | `Sciatic nerve.l` / `.r`（CURVE 对象）[已核实] | 左右完整，roots / trunks / divisions / cords 共 13 段 × 2 [已核实] |

Z-Anatomy 的神经和大部分血管是 **Curve 对象**，不是网格。导出前必须转成网格；第 6 节的脚本用 `new_from_object` 处理了这一步。坐骨神经的管径 = bevel_depth 0.5 mm × 控制点半径 1–12，所以沿长度在约 0.5–6 mm 之间变化 [已核实]。网页上如果嫌细，可以在转网格前把 `bevel_depth` 乘 2–3。

### 3.3 Z-Anatomy 里有、对本站有用的结构名（均已在导出的 GLB 里核实）

- **体表**：Z-Anatomy 没有单张"皮肤"网格，体表由 124 种解剖分区拼成，大多分左右，共 256 个网格。腹部九分区齐全，正好对应腹痛定位 [已核实]：`Epigastric region`、`Hypochondriac region`、`Umbilical region`、`Lateral region of abdomen`、`Inguinal region`、`Hypogastric region`。另有 `Lumbar region`、`Sacral region`、`Gluteal region`、`Posterior region of thigh`、`Posterior region of leg`、`Pectoral region`、`Presternal region`、`Scapular region`、`Interscapular region` 等。放射痛（坐骨神经痛：腰→臀→大腿后侧→小腿）和牵涉痛（心绞痛：胸骨后→左臂内侧）都可以按体表分区逐个点亮。
- **器官**：`Liver`、`Gallbladder`、`Stomach`、`Duodenum`、`Jejunum`（Curve 对象，小肠整体）、`Ascending colon`、`Transverse colon`、`Descending colon`、`Sigmoid colon`、`Vermiform appendix`、`Kidney.l/.r`、`Ureter.l/.r`、`Urinary bladder`、`Pancreas`、`Oesophagus`、`Trachea`，左右肺共 5 叶，心脏由 `Left/Right atrium`、`Left/Right ventricle` 组成 [已核实]。`Spleen` 在 "6: Lymphoid organs" 集合里，试导出时没有收进来，正式脚本要加上 [已核实]。Z-Anatomy 里没有名为 Ileum、Caecum、Rectum、Heart 的整体网格 [已核实，按名称搜索]。网页上"心脏"由 4 个腔室节点组合而成。
- **肌肉**：左右分开，名称如 `Gluteus maximus muscle.l`、`Rectus abdominis muscle.l`；`Diaphragm` 归在肌肉系统 [已核实]。
- **骨骼**：如 `Femur.l` [已核实]。

---

## 4. 网站页脚署名文本

页脚放短版本，链接到 `/credits` 页面放完整版本。

**页脚（中文）：**

> 三维人体模型改编自 [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy)（The libre 3D atlas of anatomy，[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)）。原始几何数据：BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International。本站对模型做了筛选、减面、重命名和格式转换；改编后的模型文件 [body.glb](/models/body.glb) 以 CC BY-SA 4.0 发布。

**`/credits` 页面（逐字保留上游要求的署名串）：**

```
3D 模型
- "Z-Anatomy - The libre 3D atlas of anatomy - CC-BY-SA 4.0"
  https://github.com/Z-Anatomy/Models-of-human-anatomy
  作者：Gauthier Kervyn（设计、3D、解剖）、Marcin Zielinski（Blender 插件）、
        Kousaku Okubo（原始模型 BodyParts3D）
- "BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan"
  （Z-Anatomy 要求的原文署名）
  BodyParts3D, © The Database Center for Life Science licensed under
  CC Attribution 4.0 International（DBCLS 官方当前署名）
  https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
  Mitsuhashi N, et al. BodyParts3D: 3D structure database for anatomical concepts.
  Nucleic Acids Res. 2009;37:D782-5. https://doi.org/10.1093/nar/gkn613

本站所做修改：只保留体表分区、骨骼、肌肉、部分内脏器官和部分周围神经；
去掉文字标签和肌肉附着点标记；神经曲线转为网格；按系统减面（肌肉 20%、
骨骼 30%、体表与器官 60%、神经 50%）；节点改名为 ASCII 标识，原名保存在
glTF extras.za_name；坐标转为 glTF Y 轴向上；Draco 压缩。
改编后的模型文件以 CC BY-SA 4.0 发布：https://creativecommons.org/licenses/by-sa/4.0/
未使用 Z-Anatomy 中的内耳（CC BY-NC-SA）、脑（Brainder / White matter）
和 Wikipedia 定义文本。

软件：three.js（MIT）、Draco 解码器（Apache-2.0）
```

把模型和三维渲染图放在一起展示时，两条上游署名串都要出现。这一点与 nqwrc/3d-anatomy 的 NOTICE 做法一致 [已核实其 NOTICE 原文："Both strings must appear wherever the models, or renderings derived from them, are redistributed."]。另外把 `License.txt` 原件和 GLB 放在同一目录 [推断：nqwrc 是这样做的]。

---

## 5. 面数预算和节点命名

### 5.1 预算

| 系统 | Z-Anatomy 原始（关闭细分） | 减面比例 | 试导出结果 |
|---|---|---|---|
| 体表分区 | 124,348 | 0.6 | 72,316 |
| 骨骼 | 599,959 | 0.3 | 182,185 |
| 肌肉（去掉滑囊、筋膜、腱鞘等） | 2,148,911（全部） | 0.2 | 388,886 |
| 器官（27 个） | — | 0.6 | 67,550 |
| 神经（40 段） | — | 0.5 | 37,146 |
| **合计** | | | **748,083 三角面 → 3.68 MB** |

以上数字全部来自本次实测 [已核实]。

建议：
- 首屏单文件控制在 80 万三角面、6 MB 以内。现在 3.68 MB，离 15 MB 上限还有很大余量。
- 腹直肌、腹外斜肌在 0.2 比例下表面有轻微碎纹 [已核实，见渲染图]，躯干肌肉可单独提到 0.3。
- 移动端低配机可以再出一份肌肉 0.1 的版本 [推断]。
- 也可以拆成 `body-core.glb`（体表、骨骼、器官、神经，约 36 万面）和 `muscles.glb`（按需加载）。
- Cloudflare 静态资源单文件上限 25 MiB [推断，未在本次核对]，现有文件远低于这个上限。

### 5.2 节点命名

- 节点名：小写英文，非字母数字字符改为 `_`，左右后缀改为 `_L` / `_R`，例如 `sciatic_nerve_L`、`epigastric_region_R`、`vermiform_appendix`。原因：three.js 的 `GLTFLoader` 会处理节点名，空格变下划线，`.` 等保留字符会被去掉 [推断，来自 three.js `PropertyBinding.sanitizeNodeName`；nqwrc README 也提到名称被改写，但它归因于导出器]。Z-Anatomy 原名里的 `.l` / `.r` 不能直接当 ID 用。
- `extras.za_name`：Z-Anatomy 英文原名，作为稳定 ID 用于校对。
- `extras.system`：`skin` / `skeleton` / `muscle` / `organ` / `nerve`，用于图层开关。
- 中文名单独维护一个 `names.zh.json`，键为节点名，只收本站实际用到的 100–200 个结构，由人工审校。不要用 AI 生成的中文名表（jixiangying 和 Dean-Song-1 的 README 都说明各自的中文名可能不准）[已核实]。

### 5.3 疼痛动画需要的节点（第一批）

| 场景 | 节点 |
|---|---|
| 坐骨神经痛（放射痛） | `sciatic_nerve_L/R`、`tibial_nerve_*`、`common_fibular_nerve_*`、`lumbar_region_*`、`gluteal_region_*`、`posterior_region_of_thigh_*`、`posterior_region_of_leg_*` |
| 颈椎病 / 臂丛（放射痛） | `roots_of_brachial_plexus_*`、`*_trunk_of_brachial_plexus_*`、`*_cord_of_brachial_plexus_*`、`median_nerve_*`、`ulnar_nerve_*`、`radial_nerve_*` |
| 阑尾炎（转移性右下腹痛） | `epigastric_region_*` → `umbilical_region_*` → `inguinal_region_R`，加 `vermiform_appendix` |
| 胆绞痛 / 胆囊炎 | `gallbladder`、`liver`、`hypochondriac_region_R`、`scapular_region_R`（牵涉痛） |
| 肾绞痛 / 输尿管结石 | `kidney_*`、`ureter_*`、`urinary_bladder`、`lumbar_region_*`、`lateral_region_of_abdomen_*`、`inguinal_region_*` |
| 胃痛 / 胰腺炎 | `stomach`、`duodenum`、`pancreas`、`epigastric_region_*` |
| 心绞痛（牵涉痛） | `left_atrium`、`right_atrium`、`left_ventricle`、`right_ventricle`、`presternal_region_*`、`pectoral_region_L`、`medial_bicipital_groove_L`、`anterior_region_of_forearm_L` |
| 肌肉压痛 | 例如 `gluteus_maximus_muscle_*`、`rectus_abdominis_muscle_*`、腰背肌群 |

沿神经的"放射"动画需要一个沿长度方向的参数。两种做法 [推断]：

1. 转网格前在曲线上打开 "Generate UVs"，只给神经导出 UV（`export_texcoords=True`），在着色器里用 u 坐标推进高亮。
2. 不导出 UV，在 three.js 里把神经顶点投影到它的主轴上，算出 0–1 的弧长参数。

---

## 6. 转换流程

### 6.1 获取源文件（约 87 MB）

```bash
mkdir -p research/samples/z-anatomy-official && cd research/samples/z-anatomy-official
curl -L -o Z-Anatomy.zip https://github.com/Z-Anatomy/Models-of-human-anatomy/raw/master/Z-Anatomy.zip
unzip -o Z-Anatomy.zip "Z-Anatomy/Startup.blend"   # 只解压 blend，不解压 __init__.py 和 Anatomy-shortcuts.py
```

blend 文件里有 3,839 个文本块和一个 `z-anatomy.py` 脚本。打开时必须加 `--disable-autoexec`；Blender 会输出 `scripts disabled ... skipping 'z-anatomy.py'` [已核实]。

### 6.2 Blender 无头导出（Blender 5.2.0 实测，约 40 秒）

```bash
/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --disable-autoexec \
  research/samples/z-anatomy-official/Z-Anatomy/Startup.blend \
  --python za_export.py -- public/models/body.glb research/body_report.json
```

脚本做的事：
1. 关闭所有 Subdivision 修改器，取基础网格。
2. 按集合前缀（`1:` 骨骼、`4:` 肌肉、`5:`/`8:` 器官、`7:` 神经、`9:` 体表分区）和正则筛选对象。
3. 去掉文字标签（`.j` / `.g` / `.i` 后缀）、肌肉附着点（`.o*` / `.e*` 后缀）、毛发、内耳。
4. 用 `new_from_object` 取出应用修改器后的网格（曲线同时转成网格），复制世界矩阵，去掉层级。
5. 每个系统一个共享材质，按系统加 Decimate 修改器。
6. 删除源场景，导出 Draco GLB。

Blender 5.2 的 glTF 导出参数名是 `export_texcoords`（带 s）；用旧名 `export_texcoord` 会报错 [已核实]。

```python
# Blender headless pilot: Z-Anatomy Startup.blend -> one web GLB with named nodes.
# Run: Blender --background --factory-startup --disable-autoexec Startup.blend \
#        --python za_export_pilot.py -- OUT.glb REPORT.json
import bpy, json, re, sys

argv = sys.argv[sys.argv.index("--") + 1:]
OUT_GLB, OUT_REPORT = argv[0], argv[1]

LABEL = re.compile(r"\.(j|g|i|e[lr]?|o\d*[lr]?)$")   # text labels, insertion markers
DROP_MUSCLE = re.compile(r"bursa|fascia|sheath|retinacul|aponeuros|tendinous|synovial", re.I)
DROP_REGION = re.compile(r"hair|eyelash|eyebrow", re.I)
ORGANS = re.compile(r"^(Liver|Gallbladder|Stomach|Duodenum|Jejunum|Oesophagus|Pancreas|Spleen|"
                    r"Ascending colon|Transverse colon|Descending colon|Sigmoid colon|Rectum|"
                    r"Vermiform appendix|Kidney\.[lr]|Ureter\.[lr]|Urinary bladder|Trachea|"
                    r"(Superior|Middle|Inferior) lobe of (left|right) lung|"
                    r"(Left|Right) (atrium|ventricle))$")
NERVES = re.compile(r"^(Sciatic nerve|Femoral nerve|Tibial nerve|Common fibular nerve|"
                    r"Median nerve|Ulnar nerve|Radial nerve|Musculocutaneous nerve|Axillary nerve)\.[lr]$"
                    r"|brachial plexus", re.I)
# Inner ear is CC BY-NC-SA upstream: never export it.
NC_EXCLUDE = re.compile(r"cochlea|vestibul|semicircular|labyrinth", re.I)

GROUPS = [  # (system, collection prefix, keep(name) -> bool, decimate ratio)
    ("skin",     "9:", lambda n: not DROP_REGION.search(n), 0.6),
    ("skeleton", "1:", lambda n: True, 0.30),
    ("muscle",   "4:", lambda n: not DROP_MUSCLE.search(n), 0.20),
    ("organ",    "8:", lambda n: bool(ORGANS.match(n)), 0.6),
    ("organ",    "5:", lambda n: bool(ORGANS.match(n)), 0.6),
    ("nerve",    "7:", lambda n: bool(NERVES.search(n)), 0.5),
]
COLORS = {"skin": (0.93, 0.78, 0.68, 1), "skeleton": (0.92, 0.89, 0.80, 1),
          "muscle": (0.72, 0.23, 0.20, 1), "organ": (0.75, 0.45, 0.40, 1),
          "nerve": (0.95, 0.85, 0.30, 1)}

def slug(name):
    side = ""
    m = re.search(r"\.([lr])$", name)
    if m:
        side, name = "_" + m.group(1).upper(), name[:-2]
    return re.sub(r"[^a-z0-9]+", "_", name.lower()).strip("_") + side

for o in bpy.data.objects:                      # base meshes, no subdivision
    for md in getattr(o, "modifiers", []):
        if md.type == "SUBSURF":
            md.show_viewport = False
dg = bpy.context.evaluated_depsgraph_get()
dg.update()

mats = {}
for sysname, rgba in COLORS.items():
    m = bpy.data.materials.new("mat_" + sysname)
    m.diffuse_color = rgba
    m.use_nodes = True
    m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = rgba
    mats[sysname] = m

export_coll = bpy.data.collections.new("WEB_EXPORT")
bpy.context.scene.collection.children.link(export_coll)
originals = list(bpy.data.objects)
made, used_ids, report = [], set(), {}
for o in originals:
    if o.type not in ("MESH", "CURVE") or LABEL.search(o.name) or NC_EXCLUDE.search(o.name):
        continue
    for sysname, prefix, keep, ratio in GROUPS:
        if not any(c.name.startswith(prefix) for c in o.users_collection) or not keep(o.name):
            continue
        ev = o.evaluated_get(dg)
        me = bpy.data.meshes.new_from_object(ev)
        if me is None or len(me.polygons) <= 1:
            break
        me.materials.clear()
        me.materials.append(mats[sysname])
        nid = slug(o.name)
        while nid in used_ids:
            nid += "_x"
        used_ids.add(nid)
        no = bpy.data.objects.new(nid, me)
        no.matrix_world = o.matrix_world.copy()
        no["za_name"] = o.name
        no["system"] = sysname
        if ratio < 1 and len(me.polygons) > 200:
            d = no.modifiers.new("dec", "DECIMATE")
            d.ratio = ratio
        export_coll.objects.link(no)
        made.append(no)
        report.setdefault(sysname, []).append(o.name)
        break

bpy.data.batch_remove([o for o in originals])   # drop the source scene
for c in list(bpy.data.collections):
    if c != export_coll:
        bpy.data.collections.remove(c)

dg = bpy.context.evaluated_depsgraph_get()
tris = {}
for no in made:
    m = no.evaluated_get(dg).to_mesh()
    m.calc_loop_triangles()
    tris[no["system"]] = tris.get(no["system"], 0) + len(m.loop_triangles)
    no.evaluated_get(dg).to_mesh_clear()

bpy.ops.export_scene.gltf(
    filepath=OUT_GLB, export_format="GLB", export_apply=True, export_extras=True,
    export_texcoords=False, export_yup=True,
    export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7,
    export_draco_position_quantization=14, export_draco_normal_quantization=10)

json.dump({"objects": {k: len(v) for k, v in report.items()}, "tris": tris,
           "total_tris": sum(tris.values()), "names": report}, open(OUT_REPORT, "w"), indent=1)
print("DONE", OUT_GLB, tris)
```

正式版本相对上面的试导出脚本要改的地方：
- `GROUPS` 里加 `("organ", "6:", lambda n: n == "Spleen", 0.6)`。
- 神经正则里加 `Lumbosacral plexus` 等。
- 躯干肌肉的减面比例单独设为 0.3。

### 6.3 检查

```bash
# 不需要任何依赖：读 GLB 的 JSON 块，确认节点数、关键节点名和 extras
python3 -I - public/models/body.glb <<'EOF'
import json, struct, sys
b = open(sys.argv[1], 'rb').read(); n = struct.unpack('<I', b[12:16])[0]
j = json.loads(b[20:20+n]); names = {x['name'] for x in j['nodes']}
need = {'sciatic_nerve_L','sciatic_nerve_R','vermiform_appendix','gallbladder','kidney_L',
        'liver','stomach','urinary_bladder','left_ventricle','femur_L','epigastric_region_L'}
print(len(j['nodes']), 'nodes; missing:', need - names, j.get('extensionsUsed'))
EOF
```

本次试导出的结果：1,089 个节点，missing 为空集，`extensionsUsed = ['KHR_draco_mesh_compression']` [已核实]。

如果想改用 meshopt 压缩或做进一步优化，可以用 gltf-transform。但它的 `optimize` 默认会合并、展平节点 [推断]，必须关掉，否则节点名会丢：

```bash
npx @gltf-transform/cli inspect public/models/body.glb
npx @gltf-transform/cli optimize body_raw.glb body.glb \
  --compress meshopt --join false --flatten false --instance false --palette false --simplify false
# 运行前先用 --help 确认这些开关在当前版本里存在 [推断]
```

### 6.4 three.js 加载

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
const draco = new DRACOLoader().setDecoderPath('/draco/');   // 把 three 自带的解码器复制到 public/draco/
const gltf = await new GLTFLoader().setDRACOLoader(draco).loadAsync('/models/body.glb');
const byId = new Map();
gltf.scene.traverse(o => { if (o.isMesh) byId.set(o.name, o); });
// 每种材质由同一系统的所有网格共享：高亮某个部位前先 clone 它的材质，结束后还原
```

材质共享和"改一个网格前先克隆材质"的做法，来自 nqwrc/3d-anatomy 的 README [已核实]。

---

## 7. 本次下载和产生的文件

所有下载都放在 `research/samples/` 下，每个来源一个目录，只当数据读取。

| 路径 | 内容 |
|---|---|
| `samples/z-anatomy-official/Z-Anatomy.zip`、`Z-Anatomy/Startup.blend` | 官方模型，87 MB / 307 MB |
| `samples/nqwrc-3d-anatomy/systems.json`、`License.txt` | 2,827 个结构名索引 |
| `samples/bodyparts3d-moerman/parts_list_e.txt`、`release_3.0_e.html` | BodyParts3D 3.0 部件表 |
| `samples/bodyparts3d-4.0-dbcls/isa_parts_list_e.txt`、`isa_element_parts.txt` | BodyParts3D 4.0 部件表 |
| `samples/bodyparts3d-4.3-olivercase/MANIFEST.csv`、`left_kidney_FJ3145.obj` | 4.3 版清单，以及用于核对肾来源的单个 OBJ |

试导出产物（GLB、报告、渲染图）在会话临时目录里，没有放进项目目录。按第 6 节命令可以重新生成。

## 8. 参考链接（均已打开）

- https://github.com/Z-Anatomy/Models-of-human-anatomy
- https://github.com/LluisV/Z-Anatomy
- https://github.com/nqwrc/3d-anatomy
- https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
- https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html
- https://github.com/dbcls/bp3d
- https://github.com/Kevin-Mattheus-Moerman/BodyParts3D
- https://github.com/olivercase/body_parts_3d_api
- https://github.com/slorksmo/Human-Atlas
- https://github.com/jixiangying/anatomy
- https://github.com/Dean-Song-1/z-anatomy-
- https://3d.nih.gov/entries/3DPX-021022
- https://3d.nih.gov/collections/40
- https://openanatomy.org/
