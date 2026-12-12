#!/usr/bin/env node
/**
 * Assemble the GitHub Pages site from the committed guide HTML,
 * the exports, and the offline checker. No network.
 */

import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(root, "site");

rmSync(site, { recursive: true, force: true });
mkdirSync(site, { recursive: true });

cpSync(join(root, "docs", "html"), join(site, "guide"), { recursive: true });
cpSync(join(root, "exports"), join(site, "exports"), { recursive: true });
cpSync(join(root, "checker", "web"), join(site, "checker", "web"), { recursive: true });
cpSync(join(root, "checker", "engine"), join(site, "checker", "engine"), { recursive: true });

const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>China-proof materials</title>
<style>
  body { margin: 0; background: #f6f3ec; color: #1c1915;
    font-family: "Iowan Old Style", Palatino, "Songti SC", "Noto Serif CJK SC", serif; }
  main { width: min(740px, calc(100% - 2rem)); margin: 2.5rem auto 3rem; }
  h1 { font-weight: 600; letter-spacing: -0.02em; font-size: 2rem; }
  a { color: #1f4d3a; }
  ul { padding-left: 1.2rem; }
  .lang { margin: 1.4rem 0; }
  footer { color: #5c564c; font-size: 0.95rem; }
</style>
</head>
<body>
<main>
  <h1>China-proof materials</h1>
  <p>A guide, in three languages, for preparing teaching, research, and software materials that may be used in mainland China, together with an offline checker. Not legal advice.</p>
  <p>Útmutató három nyelven, és egy hálózat nélküli ellenőrző, olyan oktatási, kutatási és szoftveranyagokhoz, amelyeket a szárazföldi Kínában használhatnak. Nem jogi tanács.</p>
  <p>一份三种语言的指南，以及一个不联网的检查器，用于准备可能在中国大陆使用的教学、研究和软件材料。不是法律意见。</p>
  <div class="lang">
    <h2>Guide</h2>
    <ul>
      <li><a href="./guide/en/index.html">English</a> · <a href="./exports/en/GUIDE.pdf">PDF</a> · <a href="./exports/en/GUIDE.docx">DOCX</a></li>
      <li><a href="./guide/hu/index.html">Magyar</a> · <a href="./exports/hu/GUIDE.pdf">PDF</a> · <a href="./exports/hu/GUIDE.docx">DOCX</a></li>
      <li><a href="./guide/zh/index.html">简体中文</a> · <a href="./exports/zh/GUIDE.pdf">PDF</a> · <a href="./exports/zh/GUIDE.docx">DOCX</a></li>
    </ul>
    <h2>Checker</h2>
    <ul>
      <li><a href="./checker/web/index.html">Open the offline checker</a></li>
    </ul>
  </div>
  <footer>
    <p>Dr. habil. Gábor Dániel Nagy, University of Szeged. Sources checked 12 December 2026.</p>
    <p>AI assisted in preparing the draft and the author reviewed and finalised it.</p>
  </footer>
</main>
</body>
</html>
`;

writeFileSync(join(site, "index.html"), page);
const marker = readFileSync(join(site, "checker", "web", "index.html"), "utf8");
if (!marker.includes("app.mjs")) {
  throw new Error("checker page was not copied");
}
console.log("site ready");
