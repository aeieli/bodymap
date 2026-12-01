# bodymap 实施计划

子站：`bodymap.safafish.com`（Cloudflare Workers 静态资源，照 safafish `deploy/tastedna-worker` 的做法，但不需要 D1 和 Worker 脚本）。

技术栈：Astro（静态输出，每个疾病、每种疼痛一个页面，便于收录）+ TypeScript + three.js（只在 3D 视图里加载）+ zod（构建时校验内容数据）+ vitest。

## 数据形状

所有内容和 3D 之间只通过 `RegionId` 连接。

- `Region`：身体表面的一个部位。`anchor` 是模型坐标系里的表面点，`radius` 是高亮半径，`skin` 是对应的体表分区节点名，`deep` 是该部位下面要显示的器官、肌肉、骨骼、神经节点名。`skin`、`deep` 写在 `src/domain/region-binding.json`，`anchor`、`radius` 由脚本从模型算出写进 `src/domain/region-anchors.json`；`regions.ts` 只维护中英文名和朝向。换模型只改绑定文件再重跑脚本。
- `PainType`：疼痛术语。`animation` 是一个按 `kind` 区分的联合类型（`steady`、`pulse`、`colic`、`radiate`、`referred`、`migrate`、`tender`、`rebound`、`lancinate`、`squeeze`、`burn`、`spread`），每种只带自己需要的字段。
- `Disease`：疾病。引用 `RegionId[]`、`PainTypeId[]`、`VitalId[]`。
- `Vital`：测量指标（血压、心率、血氧……），分段 `bands`，每段对应感受、部位和能测它的设备。
- `evaluate(animation, regions, t, input) -> HotSpot[]`：纯函数，把动画规格和时间变成一组发光点（位置、半径、强度、颜色）。渲染层只消费 `HotSpot[]`，可单测。

## Stage 1: 骨架与动画内核
**Goal**: Astro 项目、内容 schema、`evaluate()`、Cloudflare 部署配置。
**Success Criteria**: `npm run build` 产出 `dist/`；`npm test` 通过；`wrangler.jsonc` 指向 `bodymap.safafish.com`，未部署。
**Tests**: 每种 `kind` 至少一条行为测试（放射痛的峰值随时间沿路径移动；绞痛强度有周期；反跳痛在松开时强度高于按下时；牵涉痛同时点亮源器官和远处皮肤）。schema 拒绝引用不存在的 `RegionId`。
**Status**: Complete

## Stage 2: 3D 模型管线
**Goal**: 从开源解剖模型生成一个网页用的 GLB（皮肤、主要肌群、骨骼、主要器官、坐骨神经，节点有名字），以及可重跑的转换脚本。
**Success Criteria**: GLB 压缩后不超过 15 MB；`regions.ts` 的每个 `anchor` 落在皮肤表面附近（脚本校验）；页脚有许可证署名。
**Tests**: 校验脚本检查所需节点名都存在、每个 anchor 到皮肤的距离小于阈值。
**Status**: Complete。模型拆成 `body-core.glb`（1.88 MB）和 `muscles.glb`（2.04 MB），流程、预算和许可见 `docs/model-pipeline.md`。页脚署名留给 Stage 4。

## Stage 2b: 女性模型
**Goal**: 供“男 / 女”切换用的女性人体：`public/models/female/` 下的 `body-core.glb`（体表、骨骼、器官含子宫卵巢输卵管、神经含坐骨神经）和 `muscles.glb`，女性锚点与绑定，`src/domain/models.ts` 按性别登记模型文件。
**Success Criteria**: 来源只用 CC0 / CC BY / CC BY-SA；`npm run check:model` 同时校验男女两个模型（节点名、锚点到各自体表 ≤ 2 cm、预算、LICENSE、内耳和女性外生殖器不出现）；管线重跑后 `git status` 不变；预览图里器官在盆腔内、没有部件露出体表。
**Tests**: `check-model.test.ts` 的女性绑定缺节点、女性锚点离体表两个失败用例；`models.test.ts` 检查文件存在、两个模型覆盖所有部位、女性下腹部位含子宫和卵巢、女性锚点前后左右方向正确。
**Status**: Complete。女性体表和盆腔、泌尿器官取自 HRA VH_F（CC BY 4.0），其余为 Z-Anatomy 经薄板样条拟合，合成文件按 CC BY-SA 4.0 发布。调研见 `research/female-model.md`，流程见 `docs/model-pipeline.md` 的 Female model 一节，预览图在 `docs/img/female/`。疼痛短片仍只有男性版本。

## Stage 3: 内容数据
**Goal**: 约 20 种疼痛术语、约 40 种常见病、约 9 项生命体征，来源于 `research/` 下的调研，转成 `src/content/` 下经 schema 校验的数据。
**Success Criteria**: 构建时 schema 全部通过；每条都有来源链接；文字为转述而非照抄。
**Tests**: schema 校验；交叉引用检查（部位、疼痛类型、体征、章节）；每个章节至少一种病；`docs/medical-review.md` 与内容同步。
**Status**: Complete。26 种疼痛、47 种病、10 项体征。`scripts/content/match-msd.mjs` 生成默沙东链接，`scripts/content/check-copying.mjs` 检查是否照抄中文来源，`scripts/content/medical-review.mjs` 生成给医生的审核清单。上线前需医生按清单审核。

## Stage 3b: 症状、科室与检查
**Goal**: 双向查询的数据：从症状查可能的病、挂哪个科、常做哪些检查；从病查它的症状。疾病自带画在自己部位上的疼痛动画。
**Success Criteria**: `src/content/symptoms.json`、`src/content/exams.json`、`src/domain/departments.ts` 经 schema 校验；每种病至少一个症状、一个科室、一项检查；`loadContent().index` 提供症状、科室、检查、疼痛类型到疾病的反查。
**Tests**: 未知的症状、科室、检查 id 被拒；没有病使用的症状被拒；疾病疼痛动画只用该病自己的部位；疼痛动画的种类与疼痛类型一致；`urgency` 为 emergency 当且仅当急诊排第一，且必须有 redFlags；反查索引与疾病引用一一对应。
**Status**: Complete。70 个症状、23 个科室、56 项检查。疾病的 `pain` 取代存储的 `painTypes`；页面直接读 `pain`；`patternRegions` 移到 `src/domain/pattern-regions.ts`。`signs` 保留，放诱因、病程、易患人群等不属于症状的内容。

## Stage 4: 页面与视觉
**Goal**: 首页（人体 + 部位点选）、疼痛类型页（动画演示）、疾病页（部位、疼痛动画、识别要点、急症信号）、体征页（数值 → 感受 → 设备）。白、天蓝医疗配色，移动端可用，`prefers-reduced-motion` 降级。
**Success Criteria**: 在 Chrome 里实际打开每类页面，动画正常，无控制台错误；Lighthouse 性能可接受。
**Tests**: 浏览器验收截图。
**Status**: In Progress。4a 三维查看器已完成：`src/client/viewer/`、`src/components/BodyViewer.astro`、`/dev/pain-gallery/`，说明见 `docs/viewer.md`。页面尚未接入。

## Stage 5: 搜索引擎收录
**Goal**: 让百度、Google、Bing、搜狗、360 都能收录：按搜索问法建的症状、科室、检查页，结构化数据，sitemap 和 robots，分享图，信任信息，构建后检查。真正部署、注册站长平台和推送需要用户操作。
**Success Criteria**: `npm test`、`npm run check`、`npm run build`、`npm run check:pages` 通过；静态 HTML 含正文和 JSON-LD；每个公开页面在 sitemap 里、离首页不超过三次点击。
**Tests**: 落地页数据（`src/lib/landing.test.ts`）、标题描述长度与唯一性、JSON-LD 形状、sitemap、lastmod、`check:pages` 每条规则的反例（`scripts/seo/site-rules.test.ts`）、分享图尺寸和大小、百度推送的节流与停止条件。
**Status**: Complete。70 个症状页、23 个科室页、56 个检查页和三个目录页、关于本站页；共 242 个公开网址。说明和上线后要做的事见 `docs/seo.md`，页面截图在 `docs/img/seo/`。

## Stage 4b: 真实页面
**Goal**: 按 `docs/design/*.dc.html`（Claude Design 画布 https://claude.ai/artifact/7SooUadXHiC2G9mZPwNzdz 的导出）实现首页、按症状查、疾病页、疼痛词典、目录、身体数值页。设计稿里所有 2D 人体剪影都换成 three.js 实时渲染的 3D 模型。查询流程只用大白话和动画，医学术语只作小字。版权收进 © 图标弹层。
**Success Criteria**: 每类页面桌面和手机在 Chrome 里截图对照设计；控制台无错误；一页只有一个 WebGL 渲染器；减少动态效果时降级。
**Status**: Complete。路由：首页、按症状查（四步流程）、47 个疾病页、疼痛词典首页和 26 个术语页、疾病目录、身体数值首页和 10 个数值页、版权与来源页、404。疼痛类型有 `plain` 大白话和 `pickable` 查询卡片；排序、查询流程、搜索、点选部位、性别筛选是 `src/domain` 里的纯函数并有测试。页面截图在 `docs/img/pages/`。`npm run check:pages` 检查构建后的每页标题、描述、h1、标题层级和链接文字。男/女切换已做内容筛选；女性模型文件放进 `public/models/female/` 后视图自动换模型，在此之前显示“女性模型制作中”。

## Stage 4c: 预渲染 3D 动画片段
**Goal**: 用同一套 3D 引擎离线渲染每种疼痛的循环短片（WebM/MP4 + 海报帧）和人体海报图，供卡片、缩略图和首屏占位使用。
**Success Criteria**: 一条命令重新生成全部片段；每段不超过 200 KB；清单文件被 schema 校验。
**Status**: Complete（`npm run clips:build`，说明见 `docs/clips.md`）

## Stage 6: 三维细节打磨
**Goal**: 女性模型真正接入查看器；发光只落在自己的身体分段上；全身视图里高亮够大够亮；男性模型也不显示外生殖器；搜索里的症状结果先进症状页；重新渲染全部预渲染图。
**Success Criteria**: 选“女”后热点、取景、按压点、点选部位都落在女性身体上，切换不留空白帧、不泄漏显存；侧腰发光不再点亮手臂；首页和查询第一步的全身视图里每个高亮半径不小于约 20 CSS px；`check:model` 断言两个模型都没有外生殖器节点；`npm test`、`npm run check`、`npm run check:model`、`npm run build`、`npm run check:pages` 通过；Chrome 里截图验收。
**Tests**: 两个性别的部位都解析、盆腔部位锚点男女不同、女性一体皮肤上点选下腹部位；分段规则对代表节点的判定、侧腰热点的遮罩不含手臂；最小屏幕半径的纯函数；`check:model` 的外生殖器反例；搜索结果链接。
**Status**: In Progress。
- 6.1 女性模型接入：查看器、hub、点选和 `evaluate()` 用 `regionsFor(sex)` 和 `MODELS[sex]`；去掉“女性模型制作中”；切换时旧画面淡出；没有查看器显示的身体把几何体移出显存。Complete。
- 6.1b 按症状查第 1 步：部位名称跟着三维人体的朝向走（正面、背面、左侧、右侧，`regionsForView`），另一面的部位留在下方一行，点了会把人体转过去；点选部位后右侧（手机上是底部面板）立即显示这个部位常见的不适和可能有关的病，列表收起，“换个部位”重新打开，状态在 `finder-flow` 的 `regionList` 里；选中时部位的光先涨一下再常亮，悬停提示移到指针上方、选中后隐藏；首页点人体进入带面板的第 1 步。膝部的 `side` 改为 front（只绑定了膝前皮肤）。Complete。

### Stage 6 剩余工作（已收敛到 master）
- 已完成并合入：女性模型接入（锚点、绑定、点选随性别切换）；第一步部位列表随正面/背面切换，点选部位后立即显示该部位常见不适和可能的病。
- 未完成：光晕按身体分段遮罩（防止腰侧光晕照亮手臂），半成品补丁在 `docs/wip/stage6-glow-segments-wip.patch`，在 master 上 `git apply` 后继续；全身视图光晕最小屏幕尺寸；男性外生殖器隐藏；顶部搜索的症状结果跳到 /symptom/[id]/；重新渲染片段和分享图。

## Stage 7: 多语言骨架（英文根路径 + 简体中文）
**Goal**: 英文页面在根路径 `/`，简体中文移到 `/zh/`；以后加法、西、德、日、韩只需加一套文案和内容文件。和 safafish.com 主站一致：不按浏览器语言自动跳转，只在浏览器语言与当前页不同且该语言有对应页时，在顶部弹出提示条（文案用目标语言），点链接或关闭都记住选择。
**Success Criteria**:
- 语言注册表一处定义（`en` 默认，`zh`；预留 `fr` `es` `de` `ja` `ko`），路由、hreflang、sitemap、提示条都从它派生。
- 每页 `<html lang>`、canonical 指向本语言网址，`<link rel="alternate" hreflang>` 列出全部语言版本和 `x-default`（英文）；sitemap 每条带 `xhtml:link` 互指。
- 界面文字进按语言分的词典；疾病、症状、疼痛类型、身体数值、检查的正文按语言放覆盖文件（中文是源，其他语言按 id 覆盖文本字段），缺一条翻译测试就失败。
- 英文内容是按来源重写的英文，不是逐字机翻；医学审核清单标注为待审。
- 搜索的别名按语言提供；结构化数据、OG 标题、页面标题、描述按语言输出。
- `check:pages` 覆盖两种语言全部页面；百度推送脚本只推 `/zh/`。
**Tests**: 语言注册表派生的路由齐全；每个内容 id 在每种已启用语言都有全部文本字段；hreflang 互指且对称；提示条逻辑（偏好、已选、无对应页不弹）的单元测试；浏览器里英文根页、中文页、提示条实测。
**Status**: Complete。
- 结构：语言注册表 `src/i18n/locales.ts`；界面词典 `src/i18n/ui/<语言>/*.ts`（中文为源，`Dict = typeof zh`，缺键 `npm run check` 和 `src/i18n/ui.test.ts` 都会失败）；内容覆盖 `src/content/i18n/<语言>/*.json`，由 `src/i18n/content.ts` 套在中文记录上，缺 id、缺字段、列表长度不符、非中文页用 msdmanuals.cn 链接、大白话超长都会让构建和测试失败；标题描述 `src/i18n/seo/<语言>.ts`；页面在 `src/pages/[...lang]/`。加语言的步骤见 `docs/i18n.md`。
- 英文内容：47 种病、70 个症状、26 种疼痛、10 项数值、56 项检查全部有英文；默沙东链接换成 msdmanuals.com 同路径页面，`scripts/content/map-msd-en.mjs` 逐个确认存在（`research/msd-en-map.json`，165 个全部存在）。`docs/medical-review.md` 末尾列出全部英文，标为待医生审核；译者存疑处在 `docs/i18n.md`。
- 提示条：`src/i18n/suggest.ts`（纯函数，有测试）+ `src/client/lang.ts`；与 safafish.com 同一个 localStorage 键 `safafish_lang`。页头有语言菜单，切换时保留查询参数。
- SEO：每页 `<html lang>`、本语言 canonical、hreflang（含 x-default→英文）、`og:locale`；sitemap 按语言和类型拆分，每条带 `xhtml:link`；`check:pages` 按语言检查长度、html lang、hreflang 互指、跨语言链接；百度推送只推 `/zh/`。共 484 个公开网址。
- 浏览器实测（Chrome，1440 和 390）：中文浏览器打开英文页出提示条，关闭后刷新和换页都不再出现；点提示条进中文页并保留查询参数；英文浏览器在中文页看到英文提示条；法语浏览器不出提示条；按症状查四步在两种语言下走通，链接和地址都留在本语言；16 个页面无横向溢出、无控制台错误。中文页可见文字与改动前逐页比对一致（唯一差别是疼痛术语页面包屑原来误显示分组 id，已修正）。
- 未做：分享图仍是中文一套，两种语言共用，按语言渲染放到 Stage 9；身体数值的分段和设备沿用中国指南和国内设备，英文页是否改用 NHS/AHA 口径待医学审核决定；英文未经医生审核。

## Stage 7b: 体验剪枝
**Goal**: 按“复杂留给系统”的八条，在 1440 和 390、中英文下把每类页面用一遍，删掉或收起用不上的部分，系统能判断的不再留给人。
**Success Criteria**: 每条发现在浏览器里复查已解决；无控制台错误、无横向滚动；`npx vitest run`、`npm run check`、`npm run build`、`npm run check:pages` 通过。
**Tests**: `src/lib/blood-pressure.test.ts`（读数解析、按 2024 中国指南分档、两数不同档取高档、分档顺序与内容一致）；`src/domain/search.test.ts`（英文问句去掉疑问词后再查）。
**Status**: Complete（分支 `ux-prune`，未合并）。
- 首页：删“四种查法”、眉题和长导语；人体卡片不再每 4 秒自动轮换；首屏有大搜索框时顶栏搜索框隐藏；同一设备只出一个标签；“血压高了什么感觉”答高血压那一档；视图按钮和其他查看器一样放左下。
- 按症状查：每步只有一个前进按钮，没选时是“跳过”，选了是“下一步 / 看结果”；部位面板去掉会跳出流程的症状链接和“直接看可能的病”；第 2 步痛法按所选部位的病排序，用不上的收进“其他痛法（n）”；结果不再显示“符合 0 项”；已选部位再点一次取消；手机上步骤标题不再被吸顶步骤条挡住，页面标题只留给读屏；顶部导航合并为一个“按症状查”。
- 搜索：英文问句（what is colic）整句查不到时去掉疑问词再查；输入血压读数（150/95）直接给出所在分段，点开血压页并选中该段。血压页有两格输入，自动选中分段，两数不同档时说明按高的一档算。
- 疾病页：标题行只留紧急程度；三维说明在手机上放到人体下方，医生术语可点进词典；删去重复的痛法卡片、症状行的第二个链接和“没有设备能测”的空栏；手机上挂号科室、检查和急症信号紧跟人体。
- 其他：疾病目录去掉占三分之二条目的红点和方法说明，筛选框写明“在这页里筛选”；科室页删去四段解释列表怎么读的文字；身体数值导语删去方法说明，分段依据移到来源旁，“感觉出现在”放到人体下方，手机上设备表改为卡片；疼痛词典导航统一为一种样式，手机上横条滚到当前词条。
- 外部顾问：Gemini 4 Neon 看了发现清单和截图。采纳：合并顶部导航的“按部位查”和“按症状查”、标题行去掉身体系统、删去疾病页重复的痛法卡片、首页血压卡片答高血压、两格血压输入、结果卡片“看这个病”位置固定并显示命中的疼痛类症状、视图按钮位置统一、目录筛选框改名。否决：把 0 项吻合的结果折叠起来（会把急症藏起来）；按“常见程度”而不是紧急程度排序（属于医学安全判断，不在本次范围）；在手机查询流程里隐藏底部导航；删去血压页的三维人体；把检查说明折叠成可展开。
- 代码评审：GPT-6.2 Astra 评审了 diff，修了血压解析（小数、范围、全角）、`/find/?q=150/95`、`what's colic`、部位面板到完整列表的入口、点同一处取消、重排丢焦点、疾病页阅读顺序、手机设备卡片的标签、第 1 步缩略图。
- 未做：`/find/?q=` 以外的入口不认体温、心率等单个数值；疾病页“还要知道”和症状说明有重复，属内容数据；部位面板和结果按紧急程度排序，急症排在前面，是否调整待医学审核决定。

## Stage 8: 部位细分与内容扩充
**Goal**: 背部不再只有两个区；人体模型里已有、但没有部位使用的皮肤分区补成部位；补上目前空着或只有一种病的部位的常见病。
**Success Criteria**:
- 新部位（初定）：肩胛部、背中段（肩胛下）、脊柱正中、骶尾部、膝后（腘窝）、大腿前侧、小腿前侧（胫前）、前臂、乳房、髋部。男性模型绑定已有皮肤分区，女性模型按锚点。
- 新增约 20 种病，优先背部本身的痛（肌肉劳损/肌筋膜痛、强直性脊柱炎、骨质疏松椎体骨折、肋间神经痛、落枕、尾骨痛、肺栓塞等）和左上腹、太阳穴、后脑勺、足跟、腹股沟等单薄部位；中文和英文同时写。
**Tests**: 每个部位至少 2 种病；点选测试覆盖新部位（两种性别、正背面）；内容 schema 与覆盖率测试。
**Status**: Complete（数据在分支 `stage8-data`，界面在分支 `finder-course`）。
- 新部位 9 个：`breast` 乳房、`scapula` 肩胛骨、`mid-back` 背中间（肩胛骨下面）、`forearm` 小臂、`sacrum` 尾巴骨（骶尾部）、`hip` 胯骨外侧、`thigh-front` 大腿前面、`knee-back` 膝盖后面（腿弯）、`shin` 小腿前面。男性模型各绑一块原来没用的体表分区，锚点和女性锚点用原有脚本生成，绑定表见 `docs/model-pipeline.md`。
- 脊柱正中不单设部位：Z-Anatomy 的 `vertebral_region` 是从肩胛顶到骶骨顶的一条窄带，一个部位只有一个锚点，单设会让颈、胸、腰的毛病都亮在背中间。这条带改为上背、背中间、下背三个部位共用的 `pick` 带，点在哪个高度就选哪个部位；以前点到带的两端会选成后脖子和尾巴骨。
- 新部位自动进入按症状查第 1 步的部位分组（`REGION_GROUPS`），中英文名称在 `terms.ts`。后背痛、腿痛、胳膊或手痛、手脚发麻、关节痛这几个症状加上了对应的新部位。
- 新增 29 种病（中英文同写，待医生审核，已进 `docs/medical-review.md`）。背部：`back-muscle-strain`、`ankylosing-spondylitis`、`osteoporotic-vertebral-fracture`、`intercostal-neuralgia`、`torticollis`、`coccydynia`。胸和乳房：`pulmonary-embolism`、`mastitis`、`breast-pain`。头：`subarachnoid-haemorrhage`、`cluster-headache`、`giant-cell-arteritis`。肚子和大腿根：`gastroenteritis`、`constipation`、`diverticulitis`、`ruptured-spleen`、`functional-dyspepsia`、`acute-hepatitis`、`inguinal-hernia`、`testicular-torsion`。腿、手臂和皮肤：`hip-osteoarthritis`、`greater-trochanteric-pain`、`achilles-tendinopathy`、`bakers-cyst`、`hamstring-injury`、`shin-splints`、`meralgia-paraesthetica`、`repetitive-strain-injury`、`cellulitis`。新增 8 个症状、13 项检查和 `skin`（皮肤）章节。每个部位至少 2 种病（`content-index.test.ts`）。
- 共 76 种病。22 种病的 `pain` 为空（来源没写疼痛性质），改用疾病层级的 `course`（见下文“疾病层级的病程”）。

### Stage 8 追加：疼痛程度、起病方式、持续时间

**Goal**: 按症状查在「怎么个痛法」之后加一步「有多痛、怎么开始的、痛了多久」，三项都可以选「说不清」跳过。

**界面**（日常说法在前，术语只作小字）：
- 有多痛：0–10 滑杆，三段按影响生活描述。0–3「还能正常做事，只是分心」；4–6「影响干活和睡觉」；7–10「什么都做不了，坐不住也躺不住」。不用 Wong-Baker 表情（有版权）；要表情就自己画。三维动画的亮度和脉动幅度跟随所选程度。
- 怎么开始的：几秒到几分钟内就到最痛 / 几个小时里越来越重 / 几天以上慢慢出现。
- 痛了多久：不到一小时 / 几个小时 / 几天（不到一周） / 一周以上 / 一个月以上反复。

**内容字段**（每个疾病的 pain 条目）：`severity: { min, max }`（典型 0–10 范围）、`onset: 'sudden' | 'hours' | 'gradual'`、`duration: (分档 id)[]`。中文和英文与 Stage 8 新增疾病一起写，之后由 Stage 9 翻译。

**排序与安全**：
- 吻合的条目加分排前；不吻合只降序，不排除。
- 程度低绝不降低紧急程度。紧急程度仍由危险信号决定，老人和糖尿病患者心梗可能只有轻微不适。
- 「突然开始 + 7 分以上」且部位在头、胸、背、腹，直接弹出急诊提示（主动脉夹层、蛛网膜下腔出血、心梗、肺栓塞、睾丸扭转等），不论排序结果。

**Tests**：排序吻合加分、不吻合不排除；跳过时结果与现在一致；急诊提示的触发与不触发；程度低时紧急程度不变；schema 要求每个疾病 pain 条目都有这三个字段；浏览器实测这一步在手机和桌面、两种语言下可用且能返回修改。

**Status**：Complete（数据和纯函数在分支 `stage8-data`，界面在分支 `finder-course`）。

已有的（`src/domain`）：
- `types.ts`：`ONSETS`（`sudden` `hours` `gradual`）、`DURATIONS`（`minutes` 不到一小时、`hours` 几个小时、`days` 几天（不到一周，原为 1–3 天，3 天到一周没有档可选）、`weeks` 一周以上、`months` 一个月以上反复）、`PAIN_LEVEL_MAX`、`PainCourse`；每个 `DiseasePain` 都带 `severity`、`onset`、`duration`，schema 必填。
- `finder.ts`：`FinderQuery` 多了可选的 `level`（0–10）、`onset`、`duration`，跳过就不写这个键。`rankDiseases` 的结果多了 `course`（每问 `match` / `mismatch` / `null`）和 `score`（每个匹配 10 分，每问吻合 +3、不吻合 −3）。三问只调整顺序，不增减结果；全部跳过时顺序与以前完全相同；低于急症典型范围的程度不算不吻合。比较时优先用用户选的疼痛类型对应的条目。网址参数是 `level=`、`onset=`、`dur=`，`parseFinderQuery` 丢掉不在刻度上的值，`finderHref` 写回。
- `pain-course.ts`：`painLevelBand(level)` 给出滑杆三段（`mild` 0–3、`moderate` 4–6、`severe` 7–10）；`emergencyNotice({ region, level, onset }, diseases)` 在「几分钟内到最痛 + 7 分以上」且部位属于头颈、胸、背腰、肚子四组时返回 `{ area, diseases }`（该区域的急症病，按性别过滤后传入），否则 `null`；没选部位时也会弹，`area` 为 `null`。
- 文案：`terms.painLevel`、`terms.onset`、`terms.duration`（中英文）。

界面要做的：
- `finder-flow.ts` 在 `pain` 和 `symptoms` 之间加一步（例如 `course`），三问各有「说不清」；「跳过」清掉三问。`FlowState` 继承 `FinderQuery`，三问自然进网址。
- `src/pages/[...lang]/find/index.astro` 生成精简疾病数据时，`pain` 要带上 `severity`、`onset`、`duration`，否则排序不会用到三问（`FinderDisease` 里这三项是可选的）。
- 滑杆 0–10，显示 `painLevelBand` 对应的说法；三维动画亮度和脉动幅度随程度变化。
- 每次三问变化都调用 `emergencyNotice`，有结果就在结果上方显示急诊提示（拨打 120 / 急诊），列出 `diseases` 的链接；提示不受排序影响。
- 结果卡片可以用 `course` 标出「和你说的痛法相符」。

界面（分支 `finder-course`）：
- 流程五步：部位、痛法、程度与病程（`course`）、伴随情况、结果。`finder-flow.ts` 加了 `setLevel`、`pickOnset`、`pickDuration`；再点已选的一项或点“说不清”就取消，跳过清掉三问；跳过的答案是不存在的键，不进网址也不进排序。左侧步骤条和手机横条都能回到这一步修改，手机横条会滚到当前一步。
- 有多痛：0–10 滑杆，没答时不显示圆点，下方三段说法，所选一段高亮；键盘方向键、拖动、点横条都能选。旁边的三维人体只亮所选部位，亮度和呼吸快慢由 `courseGlow(region, level)` 决定（0 分 0.25 亮度、4 秒一呼吸，10 分全亮、1.4 秒），没选部位时不显示人体。
- 急诊提示：`emergencyNotice` 有结果时，在“怎么开始的”下面和结果列表上方各显示一块，列出该区域的急症并链接到疾病页，说明现在去急诊或拨打急救电话；不弹窗，不挡操作。出现时读屏会读一遍。提示出现时结果上方原来的通用红色提醒不再重复。
- 结果卡片：吻合的程度、起病、持续时间作为高亮标签显示，“符合你选的 n 项”把它们算进去；不吻合的只影响排序，不显示，任何结果都不会因三问被隐藏。
- `find/index.astro` 的精简疾病数据带上每条 `pain` 的病程和疾病层级的 `course`；`FinderDisease` 里这些字段改为必填，漏传会类型报错。
- “已选：部位名”在电脑上给右上角的男/女切换留出位置、长名字换行；手机上底部面板标题已写部位名，人体上的这个标签在面板打开时隐藏。

疾病层级的病程：
- `Disease.course`（`severity`、`onset`、`duration`），schema 要求 `pain` 为空时必须有、`pain` 不空时不能有，校验规则与疼痛条目相同。排序时，有疼痛条目用条目，没有就用 `course`。
- 22 种病按各自列出的英文来源（NHS 各病页、AHA 高血压危象页，共 24 页）填写，范围放宽，未写的部分为编者估计；每条病的审核说明写了依据，`docs/medical-review.md` 每条病下有“整个病的病程（估计值，待医生审核）”。蛛网膜下腔出血 5–10 分、突然、不到一小时/几个小时/几天；骨质疏松性椎体骨折 2–9 分、突然、几个小时起；背部肌肉劳损 2–8 分、几个小时里加重。
- 待医生确认：面瘫起病按 NHS“几天里出现”选了 gradual（临床上常是几小时）；脑卒中、高血压、2 型糖尿病、疝气的程度范围是 0–10（来源说可能没有症状，也可能很重），这样程度一项对它们总是吻合。

浏览器实测（Chrome，playwright，1440 和 390，中英文）：下背 + 往远处传 + 6 分 + 慢慢出现 + 一周以上，结果首位腰椎间盘突出症，卡片标出三项吻合；头 + 9 分 + 突然，问题页和结果页都出现急诊提示（心梗、脑卒中、急性闭角型青光眼、蛛网膜下腔出血）；三问全部跳过时结果与只带部位和痛法的网址完全相同；从结果回到这一步改答案再回到结果；无控制台错误，无横向滚动。

## Stage 9: 法、西、德、日、韩
**Goal**: 在 Stage 7 骨架上加 `fr` `es` `de` `ja` `ko` 五种语言的界面词典和内容覆盖文件，OG 分享图按语言渲染。
**Success Criteria**: 覆盖率测试对 7 种语言全绿；每种语言抽查疾病页、按症状查、疼痛词典在浏览器里显示正常（含 CJK 与长德语词换行）；医学审核清单按语言列出待审。
**Tests**: 覆盖率测试、`check:pages`、浏览器抽查。
**Status**: Not Started

## Stage 10: 主站入口
**Goal**: safafish.com 首页和 apps 页加 bodymap 入口（safaweb 仓库，按 lipet/shapeup 的写法和主站各语言版本）。主站 sitemap 按主站规则不收子域网址。
**Success Criteria**: 主站自带检查通过；各语言版本链接到 bodymap 对应语言首页；主站部署要等 bodymap 各语言上线后，由用户点头。
**Status**: In Progress（safaweb 分支 `bodymap-link`）
