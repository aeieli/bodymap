# BodyMap · 身体信号图鉴

A free website that explains common symptoms on a 3D human body: https://bodymap.safafish.com

![Home page](docs/img/pages/home-1440.jpg)

- **Tap where it hurts.** Click a place on a male or female 3D body (front, back or side) to see the symptoms and common illnesses found there.
- **Pick the pain by how it feels, not by its name.** Animated demos show what words such as colic, referred pain or radiating pain describe on the body. Users choose the one that looks like theirs; the medical term is shown only as small secondary text.
- **From symptom to illness and back.** Each illness lists its warning signs, when to see a doctor, which hospital department to visit and the usual tests. Each symptom lists the illnesses it may point to.
- **Body readings.** What blood pressure, heart rate, blood oxygen and other readings mean, and which of them an Apple Watch or a home device can measure.

It is health education, not diagnosis. Every page says when to see a doctor or go to an emergency department.

## Run it

Requires Node 24 (see `.nvmrc`).

```sh
npm ci
npm run dev          # http://localhost:4321
npm test             # unit tests (vitest)
npm run check        # astro check + tsc
npm run build        # static site in dist/
npm run check:pages  # titles, canonicals, structured data and links of every built page
```

The site is static (Astro) and the 3D body is rendered with three.js. The built `dist/` can be served by any static host; the production site runs on Cloudflare Workers static assets (`wrangler.jsonc`).

## How it is built

| Topic | Document |
| --- | --- |
| 3D model pipeline (Blender, Z-Anatomy, BodyParts3D, HRA) | [docs/model-pipeline.md](docs/model-pipeline.md) |
| The 3D viewer, highlights and picking | [docs/viewer.md](docs/viewer.md) |
| Pre-rendered pain animation clips | [docs/clips.md](docs/clips.md) |
| Languages (English at `/`, Chinese at `/zh/`) and adding one | [docs/i18n.md](docs/i18n.md) |
| Search engine optimisation | [docs/seo.md](docs/seo.md) |
| Medical content review checklist | [docs/medical-review.md](docs/medical-review.md) |
| Plan and open work | [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) |

Chinese content lives in `src/content/*.json`, other languages in `src/content/i18n/<lang>/`, interface text in `src/i18n/ui/<lang>/`. Content is validated by the zod schemas in `src/domain/schema.ts`. Body regions (`src/domain/regions.ts`) are the only link between the content and the 3D model.

`scripts/model/` needs the source models, which are not in this repository: download them as described in `docs/model-pipeline.md` into `research/samples/` (git-ignored). `scripts/content/match-msd.mjs` needs a local MSD Manual directory index that is not published here; see `research/README.md`.

## Contributing

Corrections to the medical content are the most valuable contribution. Please cite a public source (NHS, a national health authority, a medical society guideline or a textbook) in the issue or pull request. Do not paste text from the MSD Manual or other copyrighted references; write it in your own words.

## License

Noncommercial. The code is under [PolyForm Noncommercial 1.0.0](LICENSES/PolyForm-Noncommercial-1.0.0.md), the written content under [CC BY-NC-SA 4.0](LICENSES/CC-BY-NC-SA-4.0.txt), and the 3D models and renders under [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) as their sources require. See [LICENSE.md](LICENSE.md) for which file is under which license.

---

## 中文说明

身体信号图鉴是一个免费的医学科普网站：在三维人体上点哪里不舒服，用动画选“最像的痛法”，就能看到可能相关的常见病、该挂哪个科、通常做哪些检查；也可以从疾病反查症状。网站只做科普，不能代替医生诊断。

本地运行见上文 “Run it”。许可：代码为 PolyForm Noncommercial 1.0.0，文字内容为 CC BY-NC-SA 4.0，均不允许商用；三维模型及其渲染图按来源要求为 CC BY-SA 4.0。详见 [LICENSE.md](LICENSE.md)。

欢迎纠正医学内容，请附公开来源，并用自己的话写，不要粘贴默沙东诊疗手册等受版权保护的原文。
