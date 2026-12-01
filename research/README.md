# research

Notes and data gathered while planning the site: the 3D model survey (`3d-models.md`, `female-model.md`), the home medical manual tables of contents (`manual-toc.md`), and the first drafts of the disease, pain type and vital sign lists (`*.json`).

`msd-index.py` builds `msd-index.json`, a directory of MSD Manual section, chapter and topic titles with links to msdmanuals.cn, from the MSD Manual offline app packages. The index is MSD's material, so it is not published in this repository and `msd-index.json` is git-ignored. To rebuild it locally, download the packages into `research/samples/msd` (see the script's docstring) and run:

```sh
python3 -I research/msd-index.py research/samples/msd
```

`scripts/content/match-msd.mjs` reads that local file to suggest MSD links for each disease.
