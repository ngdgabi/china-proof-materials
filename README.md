# China-proof materials

A guide, in Hungarian, English, and simplified Chinese, for preparing teaching, research, and software materials that may be read or distributed in mainland China, used with Chinese partners or students, or published as a Chinese-language edition. An offline checker screens text against the same distinctions the guide draws.

This is not legal advice. It does not describe a particular product.

**Author:** Dr. habil. Gábor Dániel Nagy, sociologist-economist, University of Szeged.  
Sources in the guide were checked on 12 December 2026.

AI assisted in preparing the draft and the author reviewed and finalised it.

- [Magyar útmutató a használathoz](README.hu.md)
- [中文使用说明](README.zh.md)

## The guide

| | Read | PDF | DOCX |
| --- | --- | --- | --- |
| English | [docs/en/GUIDE.md](docs/en/GUIDE.md) | [exports/en/GUIDE.pdf](exports/en/GUIDE.pdf) | [exports/en/GUIDE.docx](exports/en/GUIDE.docx) |
| Magyar | [docs/hu/GUIDE.md](docs/hu/GUIDE.md) | [exports/hu/GUIDE.pdf](exports/hu/GUIDE.pdf) | [exports/hu/GUIDE.docx](exports/hu/GUIDE.docx) |
| 简体中文 | [docs/zh/GUIDE.md](docs/zh/GUIDE.md) | [exports/zh/GUIDE.pdf](exports/zh/GUIDE.pdf) | [exports/zh/GUIDE.docx](exports/zh/GUIDE.docx) |

The same HTML is under `docs/html/`. Each claim that states a rule, a measurement, or an interpretive risk is dated and linked in the guide. The three labels are kept apart on purpose. Three appendices record the reported 2013 communiqué (Document 9, unofficial translation, not a statute), what GreatFire displayed on 12 December 2026, and what official PRC texts say about international networking. Those official texts do not use the expression “Great Firewall”.

Regenerate the HTML, PDF, and DOCX from the Markdown, on a machine with `python-docx` and WeasyPrint and the Noto and Droid fonts used by `scripts/export_guides.py`:

```bash
python3 scripts/export_guides.py
```

## The checker

The checker runs entirely on the machine in front of you. The page does not upload files, and the command-line tool does not open a network connection.

**In a browser.** Open `checker/web/index.html` (Chrome or Edge will load the local modules; on GitHub Pages the same page is served over HTTPS). Choose files or a folder, or paste a passage. Switch the interface among Magyar, English, and 中文. Export the report as Markdown, JSON, or HTML.

**On the command line.** Node.js 20 or newer:

```bash
node checker/cli/scan.mjs checker/samples --format md --lang en
node checker/cli/scan.mjs path/to/course --format json --out report.json
node checker/cli/scan.mjs path/to/course --fail-on high
```

`--lang` is `en`, `hu`, or `zh`. It reads text, Markdown, HTML, JSON, source code, and the text inside DOCX, PPTX, and simple PDFs. Images are skipped. Files larger than 2 MB are skipped.

**What a finding means.** `rule` means a published instrument is being described. `measurement` means an access observation. `interpretive` means a person should read the sentence. None of the three is a determination that the file is unlawful.

**Noise.** Patterns use word boundaries, so `cryptographic` is not virtual currency and `exit code` is not an exit narrative. A line you have read can end with `china-proof-allow: topic.taiwan` or `china-proof-allow: *`. The default allow-list suppresses `docs/`, `exports/`, `checker/rules/`, and the READMEs, because those files name the topics they teach. Pass `--no-allowlist` to see them.

**Rules.** Edit `checker/rules/build.mjs`, then run `node checker/rules/build.mjs`. That refreshes `checker/rules/rules.json`, `checker/rules/allowlist.json`, and `checker/web/rules-data.js`. Each rule carries a severity, a status, a rationale, a suggested fix, and dated sources in the three languages.

**Samples and tests.**

```bash
npm test
```

`checker/samples/clean-methods.md` is meant to stay quiet. `checker/samples/lecture-mixed.md`, `app.js`, `handout.docx`, `slides.pptx`, and `notes.pdf` are meant to be found.

## Pages

`.github/workflows/pages.yml` publishes, on a push to `main`, the catalog built by `node scripts/build-site.mjs` from the guides already in the repository: section cards, the three appendices, downloads, and the checker. Hungarian is the landing language. The site URL is:

https://ngdgabi.github.io/china-proof-materials/

The workflow asks GitHub to deploy with the `github-pages` environment. The address answers after that job has succeeded on `main`.

The home page has a creator card, and every catalog page and the checker share a footer. Both read `creator.json`. A new voluntary support method is another object in `support` (`label`, `url`, optional `icon`). A `url` of `null` is a placeholder tile; when a url is added, the build draws its QR code. `icon` names a mark in `checker/web/brand-icons.mjs` (see `THIRD_PARTY_LOGOS.md`). A profile link is another object in `links`. An extra text-only id can go in `textIds` (`label`, `value`, optional `lead`). The portrait is `checker/web/creator/gabor-daniel-nagy-instagram-512.webp`. Terms and the privacy notice are `docs/legal/{hu,en,zh}/`. Run `node scripts/build-site.mjs` after editing so the checker’s copy stays in step.

## Layout

```
docs/en|hu|zh/GUIDE.md     guide source
docs/html/                 guide HTML
exports/                   guide PDF and DOCX
checker/engine/            scanner, shared by the page and the CLI
checker/rules/             editable rules and the generated JSON
checker/web/               offline page
checker/cli/scan.mjs       folder scan
checker/samples/           demonstration files
checker/test/              node:test
scripts/export_guides.py   Markdown to HTML, DOCX, PDF
scripts/build-site.mjs     Pages assembly
creator.json               creator card and footer (links, support)
```

The diagram in the guide is marked: Source: own editing with AI assistance.
