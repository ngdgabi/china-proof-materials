import { extractBytes, renderReport, scanDocuments } from "../engine/core.mjs";
import { CREATOR } from "./creator-data.js";
import { creatorBlockHtml } from "./creator-view.mjs";
import { ALLOWLIST, RULE_PACK } from "./rules-data.js";

const UI = {
  en: {
    kicker: "Offline screen · no network",
    title: "China-proof checker",
    lede: "It screens teaching notes, papers, slides, and source code for the issues in the guide. It runs in this browser, on the files you choose. It does not upload them.",
    files: "Files",
    folder: "Folder",
    scan: "Scan",
    clear: "Clear",
    paste: "Or paste a passage",
    note: "Keyword hits are review prompts. A “rule” status means the cited instrument exists, not that this file violates it. Add china-proof-allow: rule.id at the end of a line you have already checked. The guide itself is not scanned from this page.",
    empty: "No findings in the selected material.",
    filesCount: "files",
    findings: "findings",
    skipped: "unreadable or binary",
    truncated: "extra matches not listed",
    fix: "Suggested fix",
    sources: "Sources",
    foot: "Not legal advice. Patterns and rationales come from the rule pack reviewed on 2026-12-12. Open the guide beside this page for the distinction between a published rule and an interpretive risk.",
  },
  hu: {
    kicker: "Offline szűrés · hálózat nélkül",
    title: "Kína-ellenőrző",
    lede: "Oktatási jegyzeteket, tanulmányokat, diákat és forráskódot szűr az útmutatóban leírt kérdésekre. Ebben a böngészőben fut, az Ön által választott fájlokon. Nem tölti fel őket.",
    files: "Fájlok",
    folder: "Mappa",
    scan: "Keresés",
    clear: "Törlés",
    paste: "Vagy illesszen be egy szöveget",
    note: "A kulcsszótalálat átnézési jelzés. A „szabály” státusz azt jelenti, hogy a hivatkozott jogforrás létezik, nem azt, hogy a fájl megsérti. Az ellenőrzött sor végére írja: china-proof-allow: szabaly.id. Magát az útmutatót ez az oldal nem pásztázza.",
    empty: "A kiválasztott anyagban nincs találat.",
    filesCount: "fájl",
    findings: "találat",
    skipped: "olvashatatlan vagy bináris",
    truncated: "további, nem listázott találat",
    fix: "Javasolt javítás",
    sources: "Források",
    foot: "Nem jogi tanács. A minták és az indoklások a 2026. december 12-én átnézett szabálycsomagból valók. A közzétett szabály és az értelmezési kockázat különbségét az útmutató írja le.",
  },
  zh: {
    kicker: "离线筛查 · 不联网",
    title: "中国大陆材料检查器",
    lede: "按指南中的问题筛查讲义、论文、幻灯片和源代码。它在这个浏览器里运行，只处理您选择的文件，不会上传。",
    files: "文件",
    folder: "文件夹",
    scan: "开始筛查",
    clear: "清除",
    paste: "或粘贴一段文字",
    note: "关键词命中是审阅提示。“规则”状态表示所引文件存在，不表示被检查的文件违反了该文件。已核对的行末可写 china-proof-allow: 规则.id。本页不会去扫描指南本身。",
    empty: "所选材料中没有命中。",
    filesCount: "个文件",
    findings: "条命中",
    skipped: "无法读取或为二进制",
    truncated: "条未列出的额外命中",
    fix: "建议改法",
    sources: "来源",
    foot: "不是法律意见。模式和理由来自2026-12-12审阅的规则包。已公布规则和解释性风险的区别，见旁边的指南。",
  },
};

function storedLang() {
  try {
    return localStorage.getItem("china-proof-lang") || "en";
  } catch {
    return "en";
  }
}

const state = {
  lang: storedLang(),
  files: [],
  report: null,
  filter: "all",
};

const $ = (id) => document.getElementById(id);

function t() {
  return UI[state.lang] || UI.en;
}

const CHECKER_MEDIA = {
  illusAlt: {
    hu: "Nagyító egy üres papírlap felett",
    en: "A magnifying glass over a blank sheet of paper",
    zh: "放大镜置于一张空白纸上",
  },
  photoAlt: {
    hu: "Longjing tea csészében",
    en: "Longjing tea steeping in a gaiwan",
    zh: "盖碗中的龙井茶",
  },
  credit: {
    hu: `Illusztrációk: saját szerkesztés MI segítségével. Fotó: Difference engine, <a href="https://creativecommons.org/licenses/by-sa/4.0" rel="noopener">CC BY-SA 4.0</a>, <a href="https://commons.wikimedia.org/wiki/File:Longjing_tea_steeping_in_gaiwan.jpg" rel="noopener">forrás</a>.`,
    en: `Illustrations: own editing with AI assistance. Photo: Difference engine, <a href="https://creativecommons.org/licenses/by-sa/4.0" rel="noopener">CC BY-SA 4.0</a>, <a href="https://commons.wikimedia.org/wiki/File:Longjing_tea_steeping_in_gaiwan.jpg" rel="noopener">source</a>.`,
    zh: `插图：自行编辑，人工智能协助。照片：Difference engine，<a href="https://creativecommons.org/licenses/by-sa/4.0" rel="noopener">CC BY-SA 4.0</a>，<a href="https://commons.wikimedia.org/wiki/File:Longjing_tea_steeping_in_gaiwan.jpg" rel="noopener">来源</a>。`,
  },
};

function applyLanguage() {
  const text = t();
  document.documentElement.lang = state.lang === "zh" ? "zh-Hans" : state.lang;
  $("kicker").textContent = text.kicker;
  $("title").textContent = text.title;
  $("lede").textContent = text.lede;
  $("label-files").textContent = text.files;
  $("label-folder").textContent = text.folder;
  $("scan").textContent = text.scan;
  $("clear").textContent = text.clear;
  $("paste-label").textContent = text.paste;
  $("note").textContent = text.note;
  $("foot").textContent = text.foot;
  const illus = $("checker-illus");
  const photo = $("checker-photo");
  const mediaCredit = $("media-credit");
  if (illus) illus.alt = CHECKER_MEDIA.illusAlt[state.lang] || CHECKER_MEDIA.illusAlt.en;
  if (photo) photo.alt = CHECKER_MEDIA.photoAlt[state.lang] || CHECKER_MEDIA.photoAlt.en;
  if (mediaCredit) mediaCredit.innerHTML = CHECKER_MEDIA.credit[state.lang] || CHECKER_MEDIA.credit.en;
  const mount = $("creator-mount");
  if (mount) {
    mount.innerHTML = creatorBlockHtml(CREATOR, state.lang, mount.dataset.portrait || "./creator/gabor-daniel-nagy-instagram-512.webp", { here: "../../" });
  }
  document.title = text.title;
  const catalog = document.getElementById("catalog-link");
  if (catalog) {
    catalog.textContent = { hu: "Katalógus", en: "Catalogue", zh: "目录" }[state.lang] || "Catalogue";
    catalog.href = { hu: "../../index.html", en: "../../en/index.html", zh: "../../zh/index.html" }[state.lang] || "../../index.html";
  }
  for (const button of document.querySelectorAll("[data-lang]")) {
    button.setAttribute("aria-pressed", button.dataset.lang === state.lang ? "true" : "false");
  }
}

function rememberFiles(list) {
  state.files = [...list];
}

async function collectDocuments() {
  const documents = [];
  let skipped = 0;
  const pasted = $("paste").value;
  if (pasted.trim()) documents.push({ file: "pasted.txt", text: pasted });
  for (const file of state.files) {
    if (file.size > 2_000_000) {
      skipped += 1;
      continue;
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    const name = file.webkitRelativePath || file.name;
    const text = await extractBytes(name, bytes);
    if (text == null) {
      skipped += 1;
      continue;
    }
    documents.push({ file: name, text });
  }
  return { documents, skipped };
}

async function runScan() {
  const { documents, skipped } = await collectDocuments();
  const report = scanDocuments(documents, {
    rules: RULE_PACK.rules,
    allowlist: {
      suppressLinePattern: ALLOWLIST.suppressLinePattern,
      skipPathGlobs: [],
      suppressPathRules: [],
    },
    lang: state.lang,
    version: RULE_PACK.version,
  });
  report.summary.skippedBinary = skipped;
  state.report = report;
  state.filter = "all";
  render();
}

function render() {
  const text = t();
  const report = state.report;
  const root = $("results");
  root.hidden = false;
  const s = report.summary;
  $("summary").innerHTML = [
    pill(`${s.files} ${text.filesCount}`),
    pill(`${s.findings} ${text.findings}`),
    pill(`high ${s.bySeverity.high}`),
    pill(`medium ${s.bySeverity.medium}`),
    pill(`low ${s.bySeverity.low}`),
    pill(`info ${s.bySeverity.info}`),
    s.skippedBinary ? pill(`${s.skippedBinary} ${text.skipped}`) : "",
    s.truncated ? pill(`${s.truncated} ${text.truncated}`) : "",
  ].join("");
  const levels = ["all", "high", "medium", "low", "info"];
  $("filters").innerHTML = levels
    .map((level) => `<button type="button" data-filter="${level}" aria-pressed="${state.filter === level}">${level}</button>`)
    .join("");
  const shown = report.findings.filter((finding) => state.filter === "all" || finding.severity === state.filter);
  $("list").innerHTML = shown.length
    ? shown.map(renderFinding).join("")
    : `<p>${escapeHtml(text.empty)}</p>`;
  $("list").querySelectorAll(".finding").forEach((node, index) => {
    node.classList.add(`sev-${shown[index].severity}`);
  });
}

function pill(value) {
  return `<span class="pill">${escapeHtml(value)}</span>`;
}

function renderFinding(finding) {
  const text = t();
  const sources = (finding.sources || [])
    .map((source) => `<li>${escapeHtml(source.label)} (${escapeHtml(source.date)})</li>`)
    .join("");
  return `<article class="finding">
    <h2><span class="badge">${escapeHtml(finding.severity)}</span>${escapeHtml(finding.title)}</h2>
    <p class="meta">${escapeHtml(finding.file)}:${finding.line}:${finding.column} · ${escapeHtml(finding.ruleId)} · ${escapeHtml(finding.status)} · ${escapeHtml(finding.category)}</p>
    <p><code>${escapeHtml(finding.match)}</code></p>
    <p class="snippet">${escapeHtml(finding.snippet)}</p>
    <p>${escapeHtml(finding.rationale)}</p>
    <p><strong>${escapeHtml(text.fix)}.</strong> ${escapeHtml(finding.suggestedFix)}</p>
    <p class="meta">${escapeHtml(text.sources)}</p>
    <ul>${sources}</ul>
  </article>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function download(format) {
  if (!state.report) return;
  const body = renderReport(state.report, format);
  const type = format === "json" ? "application/json" : format === "html" ? "text/html" : "text/markdown";
  const blob = new Blob([body], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `china-proof-report.${format === "md" ? "md" : format}`;
  link.click();
  URL.revokeObjectURL(url);
}

$("files").addEventListener("change", (event) => rememberFiles(event.target.files));
$("folder").addEventListener("change", (event) => rememberFiles(event.target.files));
$("scan").addEventListener("click", () => {
  runScan().catch((error) => {
    $("results").hidden = false;
    $("list").textContent = String(error?.message || error);
  });
});
$("clear").addEventListener("click", () => {
  state.files = [];
  state.report = null;
  $("paste").value = "";
  $("files").value = "";
  $("folder").value = "";
  $("results").hidden = true;
});
$("filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state.filter = button.dataset.filter;
  render();
});
document.querySelector(".exports").addEventListener("click", (event) => {
  const button = event.target.closest("[data-export]");
  if (!button) return;
  download(button.dataset.export);
});
document.querySelector(".seg")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lang]");
  if (!button) return;
  state.lang = button.dataset.lang;
  try {
    localStorage.setItem("china-proof-lang", state.lang);
  } catch {
    /* private mode */
  }
  applyLanguage();
  if (state.report) runScan();
});

applyLanguage();
