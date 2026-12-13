#!/usr/bin/env node
/**
 * Build the static catalog site from the guides already in the repo.
 * No network. No extra packages. Used by the GitHub Pages workflow.
 */

import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { creatorBlockHtml, creatorCardHtml } from "../checker/web/creator-view.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(root, "site");
const assetDir = join(root, "scripts", "site");
let creatorData = null;

function loadCreator() {
  return JSON.parse(readFileSync(join(root, "creator.json"), "utf8"));
}

function syncCreatorFiles(creator) {
  writeFileSync(
    join(root, "checker", "web", "creator-data.js"),
    `export const CREATOR = ${JSON.stringify(creator, null, 2)};\n`,
  );
  const indexPath = join(root, "checker", "web", "index.html");
  const html = readFileSync(indexPath, "utf8");
  const block = creatorBlockHtml(creator, "en", "./creator/gabor-daniel-nagy-instagram-512.webp", { here: "../../" });
  if (!html.includes("<!-- creator:begin -->") || !html.includes("<!-- creator:end -->")) {
    throw new Error("checker/web/index.html is missing creator mount markers");
  }
  const next = html.replace(
    /<!-- creator:begin -->[\s\S]*?<!-- creator:end -->/,
    `<!-- creator:begin -->\n${block}\n<!-- creator:end -->`,
  );
  writeFileSync(indexPath, next);
}

const LANGS = [
  { id: "hu", html: "hu", file: "docs/hu/GUIDE.md", home: "", label: "Magyar" },
  { id: "en", html: "en", file: "docs/en/GUIDE.md", home: "en/", label: "English" },
  { id: "zh", html: "zh-Hans", file: "docs/zh/GUIDE.md", home: "zh/", label: "中文" },
];

const UI = {
  hu: {
    brand: "Katalógus",
    kicker: "Szegedi Tudományegyetem",
    search: "Keresés a címben és a leírásban",
    searchLabel: "Keresés",
    category: "Téma",
    format: "Formátum",
    all: "Mind",
    empty: "Nincs a szűrésnek megfelelő tétel.",
    toc: "A lapon",
    home: "Katalógus",
    theme: "Világos vagy sötét",
    skip: "Ugrás a tartalomra",
    open: "Olvasás",
    pdf: "PDF",
    docx: "DOCX",
    checker: "Ellenőrző",
    downloads: "Letöltések",
    cats: {
      reading: "Olvasás",
      scope: "Hatókör",
      regulation: "Szabályozás",
      content: "Tartalom",
      practice: "Gyakorlat",
      sources: "Források",
      appendix: "Függelék",
      tool: "Eszköz",
      download: "Letöltés",
    },
  },
  en: {
    brand: "Catalogue",
    kicker: "University of Szeged",
    search: "Search titles and descriptions",
    searchLabel: "Search",
    category: "Topic",
    format: "Format",
    all: "All",
    empty: "No item matches these filters.",
    toc: "On this page",
    home: "Catalogue",
    theme: "Light or dark",
    skip: "Skip to content",
    open: "Read",
    pdf: "PDF",
    docx: "DOCX",
    checker: "Checker",
    downloads: "Downloads",
    cats: {
      reading: "Reading",
      scope: "Scope",
      regulation: "Regulation",
      content: "Content",
      practice: "Practice",
      sources: "Sources",
      appendix: "Appendix",
      tool: "Tool",
      download: "Download",
    },
  },
  zh: {
    brand: "目录",
    kicker: "塞格德大学",
    search: "按标题和简介搜索",
    searchLabel: "搜索",
    category: "主题",
    format: "格式",
    all: "全部",
    empty: "没有符合筛选条件的条目。",
    toc: "本页",
    home: "目录",
    theme: "浅色或深色",
    skip: "跳到正文",
    open: "阅读",
    pdf: "PDF",
    docx: "DOCX",
    checker: "检查器",
    downloads: "下载",
    cats: {
      reading: "阅读",
      scope: "范围",
      regulation: "监管",
      content: "内容",
      practice: "实践",
      sources: "来源",
      appendix: "附录",
      tool: "工具",
      download: "下载",
    },
  },
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineTokens(text) {
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const tokens = [];
  let pos = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > pos) tokens.push(["text", text.slice(pos, match.index)]);
    const chunk = match[0];
    if (chunk.startsWith("**")) tokens.push(["bold", chunk.slice(2, -2)]);
    else if (chunk.startsWith("`")) tokens.push(["code", chunk.slice(1, -1)]);
    else {
      const [label, url] = chunk.slice(1, -1).split("](");
      tokens.push(["link", label, url]);
    }
    pos = match.index + chunk.length;
  }
  if (pos < text.length) tokens.push(["text", text.slice(pos)]);
  return tokens;
}

function inlineHtml(text) {
  return inlineTokens(text).map((token) => {
    if (token[0] === "text") return escapeHtml(token[1]);
    if (token[0] === "bold") return `<strong>${escapeHtml(token[1])}</strong>`;
    if (token[0] === "code") return `<code>${escapeHtml(token[1])}</code>`;
    const rel = /^https?:\/\//.test(token[2]) ? ` rel="noopener"` : "";
    return `<a href="${escapeHtml(token[2])}"${rel}>${escapeHtml(token[1])}</a>`;
  }).join("");
}

function plain(text) {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function clip(text, max = 180) {
  const clean = plain(text);
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > 80 ? cut.slice(0, space) : cut).trim()}…`;
}

function parseBlocks(markdown) {
  const lines = markdown.split(/\r?\n/);
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }
    if (line.startsWith("```")) {
      const buf = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) { buf.push(lines[i]); i += 1; }
      i += 1;
      blocks.push({ type: "code", text: buf.join("\n") });
      continue;
    }
    if (line.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) { rows.push(lines[i]); i += 1; }
      blocks.push({ type: "table", rows: parseTable(rows) });
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2] });
      i += 1;
      continue;
    }
    const buf = [line];
    i += 1;
    while (i < lines.length && lines[i].trim() && !lines[i].startsWith("#") && !lines[i].startsWith("|") && !lines[i].startsWith("```")) {
      buf.push(lines[i]);
      i += 1;
    }
    blocks.push({ type: "paragraph", text: buf.map((part) => part.trim()).join(" ") });
  }
  return blocks;
}

function parseTable(rows) {
  const parsed = [];
  for (const row of rows) {
    const cells = row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
    if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    parsed.push(cells);
  }
  return parsed;
}

function isSourceLine(text) {
  const value = plain(text);
  return value.startsWith("Forrás:") || value.startsWith("Source:") || value.startsWith("来源：") || value.startsWith("来源:");
}

function blocksToHtml(blocks) {
  return blocks.map((block) => {
    if (block.type === "heading") {
      const id = anchor(block.text);
      return `<h${block.level} id="${id}">${inlineHtml(block.text)}</h${block.level}>`;
    }
    if (block.type === "paragraph") {
      const klass = isSourceLine(block.text) ? " source" : "";
      return `<p class="${klass.trim()}">${inlineHtml(block.text)}</p>`;
    }
    if (block.type === "code") return `<pre>${escapeHtml(block.text)}</pre>`;
    if (block.type === "table") {
      const [head, ...body] = block.rows;
      if (!head) return "";
      const th = head.map((cell) => `<th>${inlineHtml(cell)}</th>`).join("");
      const tr = body.map((row) => `<tr>${row.map((cell) => `<td>${inlineHtml(cell)}</td>`).join("")}</tr>`).join("");
      return `<table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>`;
    }
    return "";
  }).join("\n");
}

function anchor(text) {
  return plain(text).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 80);
}

function sectionId(title) {
  const numbered = title.match(/^(\d+)(?:\.(\d+))?\b/);
  if (numbered) return numbered[2] ? `s${numbered[1]}-${numbered[2]}` : `s${numbered[1]}`;
  const appendix = title.match(/^(?:Appendix|附录)\s+([ABC])\b/i) || title.match(/^([ABC])\.\s*függelék/i);
  if (appendix) return `app-${appendix[1].toLowerCase()}`;
  return null;
}

function categoryOf(id) {
  if (id.startsWith("app-")) return "appendix";
  if (id === "checker") return "tool";
  if (id === "downloads") return "download";
  const major = Number(id.slice(1).split("-")[0]);
  if (major === 1) return "scope";
  if (major === 2) return "regulation";
  if (major === 3) return "content";
  if (major === 4 || major === 5) return "practice";
  if (major === 6) return "tool";
  if (major === 7) return "sources";
  return "reading";
}

function splitGuide(markdown) {
  const blocks = parseBlocks(markdown);
  const preface = [];
  const sections = [];
  let current = null;
  for (const block of blocks) {
    if (block.type === "heading" && block.level === 1) {
      preface.push(block);
      continue;
    }
    if (block.type === "heading" && block.level === 2) {
      current = { id: sectionId(block.text), title: block.text, blocks: [], children: [] };
      if (!current.id) throw new Error(`No id for heading: ${block.text}`);
      sections.push(current);
      continue;
    }
    if (!current) {
      preface.push(block);
      continue;
    }
    if (block.type === "heading" && block.level === 3) {
      current.children.push({ id: sectionId(block.text), title: block.text, blocks: [] });
      if (!current.children.at(-1).id) throw new Error(`No id for heading: ${block.text}`);
      continue;
    }
    const child = current.children.at(-1);
    if (child) child.blocks.push(block);
    else current.blocks.push(block);
  }
  return { preface, sections };
}

function firstParagraph(blocks) {
  const found = blocks.find((block) => block.type === "paragraph" && !isSourceLine(block.text));
  return found ? found.text : "";
}

function flatten(guide) {
  const items = [];
  for (const section of guide.sections) {
    const own = firstParagraph(section.blocks) || firstParagraph(section.children[0]?.blocks || []);
    items.push({
      id: section.id,
      title: plain(section.text || section.title),
      rawTitle: section.title,
      description: clip(own || section.title),
      cat: categoryOf(section.id),
      blocks: section.blocks,
      children: section.children,
    });
    for (const child of section.children) {
      items.push({
        id: child.id,
        title: plain(child.title),
        rawTitle: child.title,
        description: clip(firstParagraph(child.blocks) || child.title),
        cat: categoryOf(child.id),
        blocks: child.blocks,
        children: [],
      });
    }
  }
  return items;
}

function prefaceBits(preface) {
  const h1 = preface.find((block) => block.type === "heading" && block.level === 1);
  const paragraphs = preface.filter((block) => block.type === "paragraph");
  const meta = paragraphs.filter((block) => /^\*\*/.test(block.text)).map((block) => plain(block.text));
  const prose = paragraphs.filter((block) => !/^\*\*/.test(block.text));
  return {
    title: h1 ? plain(h1.text) : "",
    dek: prose[0] ? prose[0].text : "",
    note: prose[1] ? prose[1].text : "",
    meta,
  };
}

function themeBoot() {
  return `<script>
try {
  var t = localStorage.getItem("cpm-theme");
  if (!t && matchMedia("(prefers-color-scheme: dark)").matches) t = "dark";
  if (t) document.documentElement.dataset.theme = t;
} catch (e) {}
</script>`;
}

function langSwitch(current, here, slug, legalId) {
  const links = LANGS.map((lang) => {
    let path;
    if (legalId) path = lang.id === "hu" ? `${here}legal/${legalId}/index.html` : `${here}${lang.home}legal/${legalId}/index.html`;
    else if (!slug) path = lang.id === "hu" ? `${here}index.html` : `${here}${lang.home}index.html`;
    else if (lang.id === "hu") path = `${here}read/${slug}/index.html`;
    else path = `${here}${lang.home}read/${slug}/index.html`;
    const currentAttr = lang.id === current ? ` aria-current="page"` : "";
    return `<a href="${path}"${currentAttr} hreflang="${lang.html}">${lang.label}</a>`;
  });
  return `<nav class="seg" aria-label="Language">${links.join("")}</nav>`;
}

function shell({ lang, title, body, here, slug, legalId, footNote }) {
  const ui = UI[lang];
  const home = lang === "hu" ? `${here}index.html` : `${here}${LANGS.find((item) => item.id === lang).home}index.html`;
  if (!creatorData) throw new Error("creator.json was not loaded");
  const block = creatorBlockHtml(creatorData, lang, `${here}checker/web/creator/gabor-daniel-nagy-instagram-512.webp`, { here });
  const legal = footNote ? `<div class="wrap legal">${footNote}</div>` : "";
  return `<!DOCTYPE html>
<html lang="${LANGS.find((item) => item.id === lang).html}" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<link rel="stylesheet" href="${here}assets/catalog.css">
${themeBoot()}
</head>
<body>
<a class="skip" href="#content">${escapeHtml(ui.skip)}</a>
<header class="bar">
  <div class="wrap bar-inner">
    <a class="brand" href="${home}"><small>${escapeHtml(ui.kicker)}</small>${escapeHtml(ui.brand)}</a>
    <div class="bar-actions">
      ${langSwitch(lang, here, slug, legalId)}
      <button type="button" class="icon-btn" id="theme-toggle" data-label="${escapeHtml(ui.theme)}" aria-pressed="false">Aa</button>
    </div>
  </div>
</header>
${body}
<footer class="site-footer"><div class="wrap">${block}</div>${legal}</footer>
<script src="${here}assets/theme.js"></script>
</body>
</html>
`;
}

let mediaManifest = null;

function loadMedia() {
  if (!mediaManifest) {
    mediaManifest = JSON.parse(readFileSync(join(root, "assets/catalog/manifest.json"), "utf8"));
  }
  return mediaManifest;
}

function webpSize(file) {
  const buf = readFileSync(file);
  const tag = buf.toString("ascii", 12, 16);
  if (tag === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
  if (tag === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  if (tag === "VP8L") {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return { width: 640, height: 480 };
}

function mediaItem(slug) {
  return loadMedia().items.find((item) => item.slug === slug) || null;
}

function illusTag({ here, file, file2x, alt, eager, className }) {
  const base = `${here}media/illustrations/`;
  const dims = webpSize(join(root, "assets/catalog/illustrations", file));
  let srcset = "";
  if (file2x) {
    const retina = webpSize(join(root, "assets/catalog/illustrations", file2x));
    if (retina.width !== dims.width) {
      srcset = ` srcset="${base}${file} ${dims.width}w, ${base}${file2x} ${retina.width}w" sizes="(max-width: 720px) 92vw, 300px"`;
    }
  }
  const loading = eager ? "" : ` loading="lazy"`;
  return `<img class="${className || "thumb"}" src="${base}${file}"${srcset} width="${dims.width}" height="${dims.height}" alt="${escapeHtml(alt)}"${loading} decoding="async">`;
}

function photoTag(photo, lang, here, className, eager) {
  const file = photo.file.replace(/^photos\//, "");
  const dims = webpSize(join(root, "assets/catalog/photos", file));
  const loading = eager ? "" : ` loading="lazy"`;
  return `<img class="${className || "photo"}" src="${here}media/photos/${file}" width="${dims.width}" height="${dims.height}" alt="${escapeHtml(photo.alt[lang])}"${loading} decoding="async">`;
}

function creditLine(photo, lang) {
  const labels = {
    hu: ["Fotó", "forrás"],
    en: ["Photo", "source"],
    zh: ["照片", "来源"],
  }[lang];
  const sep = lang === "zh" ? "：" : ": ";
  return `<li>${labels[0]}${sep}${escapeHtml(photo.photographer)}, <a href="${escapeHtml(photo.licenceUrl)}" rel="noopener">${escapeHtml(photo.licence)}</a>, <a href="${escapeHtml(photo.sourceUrl)}" rel="noopener">${labels[1]}</a></li>`;
}

function homeVisuals(lang, here) {
  const media = loadMedia();
  const header = media.headerImages["app-a"];
  const byId = Object.fromEntries(media.photos.map((photo) => [photo.id, photo]));
  const collage = ["mountains", "tea", "lattice"].map((id) => byId[id]);
  const strip = [
    ["reading", "lattice"],
    ["regulation", "mountains"],
    ["content", "bamboo"],
    ["practice", "tea"],
    ["appendix", "guilin"],
  ];
  const collageHtml = `<div class="hero-collage">
    ${illusTag({ here, file: header.file, file2x: header.file2x, alt: header.alt[lang], eager: true, className: "hero-illu", width: 1280, height: 720 })}
    ${photoTag(collage[0], lang, here, "shot shot-mountains", true)}
    ${photoTag(collage[1], lang, here, "shot shot-tea", true)}
    ${photoTag(collage[2], lang, here, "shot shot-lattice", true)}
  </div>`;
  const stripHtml = `<div class="photo-strip">${strip.map(([cat, id]) => `<figure data-photo="${id}">${photoTag(byId[id], lang, here, "strip-photo", true)}<figcaption>${escapeHtml(UI[lang].cats[cat])}</figcaption></figure>`).join("")}</div>`;
  const credits = `<section class="media-credits">
    <p class="illus-credit">${escapeHtml(media.credit[lang])}</p>
    <p>${escapeHtml(media.photoCreditNote[lang])}</p>
    <ul>${media.photos.map((photo) => creditLine(photo, lang)).join("")}</ul>
  </section>`;
  return { collageHtml, stripHtml, credits };
}

function cardFigure(slug, lang, here, href) {
  const item = mediaItem(slug);
  if (!item) return "";
  return `<a class="card-figure" href="${href}">${illusTag({ here, file: item.image, file2x: item.image2x, alt: item.alt[lang], className: "thumb" })}</a>`;
}

function catalogPage(lang, guide, items, extra) {
  const ui = UI[lang];
  const bits = prefaceBits(guide.preface);
  const here = lang === "hu" ? "" : "../";
  const visuals = homeVisuals(lang, here);
  const cards = [];
  let lastCat = "creator";
  for (const item of [...items, ...extra]) {
    if (item.cat !== lastCat) {
      cards.push(`<h2 class="section-head" data-section="${escapeHtml(item.cat)}">${escapeHtml(ui.cats[item.cat])}</h2>`);
      lastCat = item.cat;
    }
    const formats = item.formats.join(",");
    const href = item.href;
    cards.push(`<article class="card" data-item data-cat="${item.cat}" data-formats="${formats}" data-search="${escapeHtml(`${item.title} ${item.description} ${ui.cats[item.cat]}`)}">
      ${cardFigure(item.id, lang, here, href)}
      <p class="kicker">${escapeHtml(ui.cats[item.cat])}</p>
      <h2><a href="${href}">${escapeHtml(item.title)}</a></h2>
      <p class="desc">${escapeHtml(item.description)}</p>
      <div class="badges">
        ${item.formats.map((format) => `<span class="badge">${escapeHtml(format.toUpperCase())}</span>`).join("")}
        <span class="badge">HU · EN · ZH</span>
      </div>
    </article>`);
  }
  const cardHtml = cards.join("\n");
  const lead = creatorCardHtml(creatorData, lang, `${here}checker/web/creator/gabor-daniel-nagy-instagram-512.webp`);
  const catButtons = ["all", ...new Set(["creator", ...items.map((item) => item.cat), ...extra.map((item) => item.cat)])].map((cat) => {
    const label = cat === "all" ? ui.all : ui.cats[cat];
    const pressed = cat === "all" ? "true" : "false";
    return `<button type="button" class="chip" data-filter="cat" data-value="${cat}" aria-pressed="${pressed}">${escapeHtml(label)}</button>`;
  }).join("");
  const formatButtons = ["all", "html", "pdf", "docx"].map((format) => {
    const label = format === "all" ? ui.all : format.toUpperCase();
    return `<button type="button" class="chip" data-filter="format" data-value="${format}" aria-pressed="${format === "all" ? "true" : "false"}">${escapeHtml(label)}</button>`;
  }).join("");
  const body = `<main id="content">
  <div class="wrap hero">
    <div class="hero-layout">
      <div class="hero-copy">
        <h1>${escapeHtml(bits.title)}</h1>
        <p class="dek">${inlineHtml(bits.dek)}</p>
        <p class="meta">${inlineHtml(bits.note)}</p>
        ${bits.meta.map((line) => `<p class="meta">${escapeHtml(line)}</p>`).join("\n        ")}
      </div>
      ${visuals.collageHtml}
    </div>
    <div class="tools">
      <label class="group-label" for="catalog-search">${escapeHtml(ui.searchLabel)}</label>
      <input class="search" id="catalog-search" type="search" placeholder="${escapeHtml(ui.search)}">
      <div class="chips" role="group" aria-label="${escapeHtml(ui.category)}"><span class="group-label">${escapeHtml(ui.category)}</span>${catButtons}</div>
      <div class="chips" role="group" aria-label="${escapeHtml(ui.format)}"><span class="group-label">${escapeHtml(ui.format)}</span>${formatButtons}</div>
    </div>
  </div>
  <div class="wrap">${visuals.stripHtml}</div>
  <div class="wrap grid" data-catalog>
    <h2 class="section-head" data-section="creator">${escapeHtml(ui.cats.creator)}</h2>
    ${lead}
    ${cardHtml}
  </div>
  <p class="wrap empty" id="catalog-empty" hidden>${escapeHtml(ui.empty)}</p>
  <div class="wrap">${visuals.credits}</div>
</main>
<script src="${here}assets/catalog.js"></script>`;
  const footNote = `${bits.meta.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}<p>${inlineHtml(bits.note)}</p>`;
  return shell({ lang, title: bits.title, body, here, footNote });
}

function detailPage(lang, item, homeHref, exportPrefix, metaLines = []) {
  const ui = UI[lang];
  const parts = [...item.blocks];
  const htmlBits = [blocksToHtml(item.blocks)];
  const toc = [];
  if (item.rawTitle) toc.push(`<a href="#${anchor(item.rawTitle)}">${escapeHtml(plain(item.rawTitle))}</a>`);
  for (const child of item.children || []) {
    htmlBits.push(`<h2 id="${anchor(child.title)}">${inlineHtml(child.title)}</h2>`);
    htmlBits.push(blocksToHtml(child.blocks));
    toc.push(`<a href="#${anchor(child.title)}">${escapeHtml(plain(child.title))}</a>`);
    for (const block of child.blocks) {
      if (block.type === "heading") toc.push(`<a href="#${anchor(block.text)}">${escapeHtml(plain(block.text))}</a>`);
    }
  }
  const downloads = `<div class="downloads">
    <a href="${exportPrefix}exports/${lang}/GUIDE.pdf">${escapeHtml(ui.pdf)}</a>
    <a href="${exportPrefix}exports/${lang}/GUIDE.docx">${escapeHtml(ui.docx)}</a>
  </div>`;
  const here = exportPrefix;
  const bannerItem = mediaItem(item.id);
  const header = item.id === "app-a" ? loadMedia().headerImages["app-a"] : null;
  const banner = header
    ? illusTag({ here, file: header.file, file2x: header.file2x, alt: header.alt[lang], eager: true, className: "detail-hero" })
    : bannerItem
      ? illusTag({ here, file: bannerItem.image, file2x: bannerItem.image2x, alt: bannerItem.alt[lang], eager: true, className: "detail-hero" })
      : "";
  const credit = loadMedia().credit[lang];
  const meta = metaLines.map((line) => `<p class="meta">${escapeHtml(line)}</p>`).join("\n      ");
  const body = `<main id="content" class="wrap article">
    <article class="prose">
      <p class="crumbs"><a href="${homeHref}">${escapeHtml(ui.home)}</a> · ${escapeHtml(ui.cats[item.cat])}</p>
      ${banner ? `<figure class="detail-figure">${banner}<figcaption class="illus-credit">${escapeHtml(credit)}</figcaption></figure>` : ""}
      <h1 id="${anchor(item.rawTitle)}">${inlineHtml(item.rawTitle)}</h1>
      ${meta}
      ${downloads}
      ${htmlBits.join("\n")}
    </article>
    <aside class="toc"><h2>${escapeHtml(ui.toc)}</h2>${toc.join("")}</aside>
  </main>`;
  return shell({ lang, title: plain(item.rawTitle), body, here, slug: item.id });
}

function downloadsPage(lang, homeHref, exportPrefix, metaLines) {
  const ui = UI[lang];
  const rows = LANGS.map((item) => `<li><a href="${exportPrefix}exports/${item.id}/GUIDE.pdf">${item.label} PDF</a> · <a href="${exportPrefix}exports/${item.id}/GUIDE.docx">${item.label} DOCX</a></li>`).join("");
  const meta = (Array.isArray(metaLines) ? metaLines : [metaLines]).map((line) => `<p class="meta">${escapeHtml(line)}</p>`).join("\n      ");
  const body = `<main id="content" class="wrap article">
    <article class="prose">
      <p class="crumbs"><a href="${homeHref}">${escapeHtml(ui.home)}</a> · ${escapeHtml(ui.cats.download)}</p>
      <h1>${escapeHtml(ui.downloads)}</h1>
      ${meta}
      <ul>${rows}</ul>
    </article>
    <aside class="toc"><h2>${escapeHtml(ui.toc)}</h2><a href="#${anchor(ui.downloads)}">${escapeHtml(ui.downloads)}</a></aside>
  </main>`;
  return shell({ lang, title: ui.downloads, body, here: exportPrefix, slug: "downloads" });
}

function legalPage(lang, id, markdown) {
  const here = lang === "hu" ? "../../" : "../../../";
  const home = lang === "hu" ? `${here}index.html` : `${here}${lang}/index.html`;
  const blocks = parseBlocks(markdown);
  const titleBlock = blocks.find((block) => block.type === "heading" && block.level === 1);
  const body = `<main id="content" class="wrap article legal-doc">
    <article class="prose">
      <p class="crumbs"><a href="${home}">${escapeHtml(UI[lang].home)}</a></p>
      ${blocksToHtml(blocks)}
    </article>
  </main>`;
  return shell({
    lang,
    title: titleBlock ? plain(titleBlock.text) : id,
    body,
    here,
    legalId: id,
  });
}

function write(path, contents) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, contents);
}

function build(options = {}) {
  const out = options.siteDir || site;
  creatorData = loadCreator();
  for (const lang of LANGS) UI[lang.id].cats.creator = creatorData.text.creator[lang.id];
  if (options.syncChecker !== false) syncCreatorFiles(creatorData);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, "assets"), { recursive: true });
  cpSync(join(assetDir, "catalog.css"), join(out, "assets", "catalog.css"));
  cpSync(join(assetDir, "fonts.css"), join(out, "assets", "fonts.css"));
  cpSync(join(root, "assets", "fonts"), join(out, "assets", "fonts"), { recursive: true });
  cpSync(join(root, "checker", "web", "creator.css"), join(out, "assets", "creator.css"));
  cpSync(join(assetDir, "catalog.js"), join(out, "assets", "catalog.js"));
  cpSync(join(assetDir, "theme.js"), join(out, "assets", "theme.js"));
  cpSync(join(root, "exports"), join(out, "exports"), { recursive: true });
  cpSync(join(root, "checker", "web"), join(out, "checker", "web"), { recursive: true });
  cpSync(join(root, "checker", "engine"), join(out, "checker", "engine"), { recursive: true });
  cpSync(join(root, "assets", "catalog", "illustrations"), join(out, "media", "illustrations"), { recursive: true });
  cpSync(join(root, "assets", "catalog", "photos"), join(out, "media", "photos"), { recursive: true });
  cpSync(join(root, "assets", "catalog", "creator"), join(out, "media", "creator"), { recursive: true });

  const guides = LANGS.map((lang) => {
    const parsed = splitGuide(readFileSync(join(root, lang.file), "utf8"));
    return { lang, parsed, items: flatten(parsed) };
  });
  const ids = guides[0].items.map((item) => item.id).join("|");
  for (const guide of guides.slice(1)) {
    const other = guide.items.map((item) => item.id).join("|");
    if (other !== ids) throw new Error(`Section ids differ for ${guide.lang.id}`);
  }

  for (const guide of guides) {
    const lang = guide.lang.id;
    const homeDir = lang === "hu" ? out : join(out, lang);
    const readPrefix = lang === "hu" ? "read/" : "";
    const homeHref = lang === "hu" ? "../../index.html" : "../../../" + guide.lang.home + "index.html";
    const exportPrefix = lang === "hu" ? "../../" : "../../../";
    const bits = prefaceBits(guide.parsed.preface);
    const section6 = guide.items.find((item) => item.id === "s6");
    const cards = guide.items.map((item) => ({
      ...item,
      href: `${readPrefix}${item.id}/index.html`,
      formats: ["html", "pdf", "docx"],
    }));
    cards.push({
      id: "checker",
      title: section6 ? section6.title : UI[lang].checker,
      description: section6 ? section6.description : UI[lang].checker,
      cat: "tool",
      href: lang === "hu" ? "checker/web/index.html" : "../checker/web/index.html",
      formats: ["html"],
    });
    cards.push({
      id: "downloads",
      title: UI[lang].downloads,
      description: bits.meta.join(" · ") || bits.title,
      cat: "download",
      href: `${readPrefix}downloads/index.html`,
      formats: ["pdf", "docx"],
    });
    write(join(homeDir, "index.html"), catalogPage(lang, guide.parsed, guide.items.map((item) => ({
      ...item,
      href: `${readPrefix}${item.id}/index.html`,
      formats: ["html", "pdf", "docx"],
    })), cards.slice(-2)));
    for (const item of guide.items) {
      write(
        join(homeDir, "read", item.id, "index.html"),
        detailPage(lang, item, lang === "hu" ? "../../index.html" : `../../../${guide.lang.home}index.html`, exportPrefix, bits.meta),
      );
    }
    write(
      join(homeDir, "read", "downloads", "index.html"),
      downloadsPage(lang, lang === "hu" ? "../../index.html" : `../../../${guide.lang.home}index.html`, exportPrefix, bits.meta),
    );
    for (const id of ["terms", "privacy"]) {
      const markdown = readFileSync(join(root, "docs", "legal", lang, `${id}.md`), "utf8");
      const dir = lang === "hu" ? join(out, "legal", id) : join(out, lang, "legal", id);
      write(join(dir, "index.html"), legalPage(lang, id, markdown));
    }
  }
  console.log(`catalog ${guides[0].items.length} sections × ${LANGS.length} languages`);
}

export { build };

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (invokedDirectly) build();
