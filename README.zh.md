# 面向中国大陆可用的材料

一份匈牙利文、英文和简体中文的指南，用于准备可能在中国大陆阅读或传播、与中国合作方或学生一起使用、或作为中文版本发布的教学、研究和软件材料。离线检查器按照指南所作的区分进行筛查。

这不是法律意见。它不描述某一个具体产品。

**作者：** Dr. habil. Nagy Gábor Dániel（纳吉·加博尔·达尼埃尔），社会学家、经济学家，塞格德大学。  
指南中的来源于2026年12月12日核对。

草稿的准备得到了人工智能的协助，作者审阅并定稿。

- [English](README.md)
- [Magyar](README.hu.md)

## 指南

| | 阅读 | PDF | DOCX |
| --- | --- | --- | --- |
| 简体中文 | [docs/zh/GUIDE.md](docs/zh/GUIDE.md) | [exports/zh/GUIDE.pdf](exports/zh/GUIDE.pdf) | [exports/zh/GUIDE.docx](exports/zh/GUIDE.docx) |
| English | [docs/en/GUIDE.md](docs/en/GUIDE.md) | [exports/en/GUIDE.pdf](exports/en/GUIDE.pdf) | [exports/en/GUIDE.docx](exports/en/GUIDE.docx) |
| Magyar | [docs/hu/GUIDE.md](docs/hu/GUIDE.md) | [exports/hu/GUIDE.pdf](exports/hu/GUIDE.pdf) | [exports/hu/GUIDE.docx](exports/hu/GUIDE.docx) |

HTML 在 `docs/html/` 下。指南把规则、测量和解释性风险分开，并为论述注明日期和链接。三个附录分别记录所报道的2013年通报（9号文件，非官方译文，不是制定法）、GreatFire 在2026年12月12日页面上显示的内容，以及中国官方文本对国际联网所说的话。这些官方文本不使用“Great Firewall”这一说法。

在装有 `python-docx`、WeasyPrint，以及 `scripts/export_guides.py` 所用 Noto 与 Droid 字体的机器上，可从 Markdown 重新生成 HTML、PDF 和 DOCX：

```bash
python3 scripts/export_guides.py
```

## 检查器

检查器在您面前的这台机器上运行。网页不上传文件，命令行工具不打开网络连接。

**在浏览器中。** 打开 `checker/web/index.html`（Chrome 或 Edge 会加载本地模块；在 GitHub Pages 上，同一页面通过 HTTPS 提供）。选择文件或文件夹，或粘贴一段文字。界面可在 Magyar、English 和中文之间切换。报告可导出为 Markdown、JSON 或 HTML。

**在命令行中。** 需要 Node.js 20 或更新版本：

```bash
node checker/cli/scan.mjs checker/samples --format md --lang zh
node checker/cli/scan.mjs path/to/course --format json --out report.json
node checker/cli/scan.mjs path/to/course --fail-on high
```

`--lang` 为 `en`、`hu` 或 `zh`。它读取文本、Markdown、HTML、JSON、源代码，以及 DOCX、PPTX 和简单 PDF 中的文字。图片会被跳过。大于 2 MB 的文件会被跳过。

**一条命中表示什么。** `rule` 表示正在说明一部已公布的文件。`measurement` 是可达性观察。`interpretive` 表示应当由人阅读该句。三者都不是对该文件违法的认定。

**减少误报。** 模式使用词边界，因此 cryptographic 不是虚拟货币，exit code 也不是退出叙述。已经读过的行可以在末尾写上 `china-proof-allow: topic.taiwan` 或 `china-proof-allow: *`。默认允许清单会排除 `docs/`、`exports/`、`checker/rules/` 和 README，因为这些文件会写出它们所讲解的主题。加上 `--no-allowlist` 即可看到它们。

**规则。** 编辑 `checker/rules/build.mjs` 后运行 `node checker/rules/build.mjs`。这会刷新 `checker/rules/rules.json`、`checker/rules/allowlist.json` 和 `checker/web/rules-data.js`。每条规则都有严重程度、状态、理由、建议改法和注明日期的来源，并有三种语言。

**样例与测试。**

```bash
npm test
```

`checker/samples/clean-methods.md` 应当保持安静。`lecture-mixed.md`、`app.js`、`handout.docx`、`slides.pptx` 和 `notes.pdf` 应当被检出。

## Pages

`.github/workflows/pages.yml` 在推送到 `main` 之后，发布由 `node scripts/build-site.mjs` 根据仓库里已有指南生成的目录站：各节卡片、三个附录、下载和检查器。默认语言是匈牙利文。地址是：

https://ngdgabi.github.io/china-proof-materials/

该工作流通过 `github-pages` 环境请求部署。地址会在这项任务于 `main` 上成功之后才可打开。

首页有一张作者卡片，每个目录页和检查器共用页脚。两者都读取 `creator.json`。新增一种自愿支持方式，就是在 `support` 里加一个对象（`label`、`url`，可选 `icon`）。`url` 为 `null` 时是占位；以后填上地址，构建就会画出对应的二维码。`icon` 对应 `checker/web/brand-icons.mjs` 里的一个标记（见 `THIRD_PARTY_LOGOS.md`）。新增个人链接，就是在 `links` 里加一个对象。只显示文字的标识可以放进 `textIds`（`label`、`value`，可选 `lead`）。肖像文件是 `checker/web/creator/gabor-daniel-nagy-instagram-512.webp`。服务条款和隐私声明在 `docs/legal/{hu,en,zh}/`。改完这个文件后运行 `node scripts/build-site.mjs`，检查器里的副本才会跟上。

指南中图的来源行是：Source: own editing with AI assistance.
