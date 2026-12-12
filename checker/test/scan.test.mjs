import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { extractBytes, extractPdfText, renderReport, scanDocuments, storeZip, unzip } from "../engine/core.mjs";
import { buildAllowlist, buildPack } from "../rules/build.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const pack = buildPack();
const allowlist = buildAllowlist();

function scan(file, text, extra = {}) {
  return scanDocuments([{ file, text }], {
    rules: pack.rules,
    allowlist: extra.allowlist ?? { suppressLinePattern: allowlist.suppressLinePattern, skipPathGlobs: [], suppressPathRules: [] },
    lang: extra.lang || "en",
  });
}

function ids(report) {
  return report.findings.map((finding) => finding.ruleId);
}

test("rule pack has the expected coverage and trilingual fields", () => {
  const categories = new Set(pack.rules.map((rule) => rule.category));
  for (const category of ["content-sensitivity", "crypto", "maps", "ai-label", "llm", "blocked-service", "cdn", "telemetry"]) {
    assert.ok(categories.has(category), category);
  }
  assert.ok(pack.rules.length >= 30);
  for (const rule of pack.rules) {
    for (const field of ["title", "rationale", "suggestedFix"]) {
      assert.equal(typeof rule[field].en, "string");
      assert.equal(typeof rule[field].hu, "string");
      assert.equal(typeof rule[field].zh, "string");
      assert.ok(rule[field].zh.length > 0);
    }
    assert.ok(rule.sources?.length);
    for (const source of rule.sources) {
      assert.match(source.url, /^https?:\/\//);
      assert.match(source.date, /^\d{4}-\d{2}-\d{2}$/);
    }
  }
});

test("committed rule files match the builder", () => {
  const root = join(here, "..", "rules");
  const onDisk = JSON.parse(readFileSync(join(root, "rules.json"), "utf8"));
  const allow = JSON.parse(readFileSync(join(root, "allowlist.json"), "utf8"));
  assert.deepEqual(onDisk, pack);
  assert.deepEqual(allow, allowlist);
  const bundle = readFileSync(join(here, "..", "web", "rules-data.js"), "utf8");
  assert.match(bundle, /export const RULE_PACK/);
  assert.ok(bundle.includes(pack.rules[0].id));
});

test("Taiwan matches on a word boundary and not inside a longer token", () => {
  const hit = scan("a.md", "A seminar on Taiwanese literature.");
  assert.ok(ids(hit).includes("topic.taiwan"));
  const miss = scan("b.md", "The identifier taiwanStudy stays internal.");
  assert.equal(ids(miss).includes("topic.taiwan"), false);
});

test("cryptographic and exit code and Array.map are not crypto or exit hits", () => {
  const report = scan(
    "code.js",
    "const exit code = 0;\nfunction map(items){ return items.map(x => x); }\nconst digest = cryptographicHash(buffer);\n",
  );
  assert.equal(ids(report).includes("crypto.virtual-currency"), false);
  assert.equal(ids(report).includes("framing.exit"), false);
});

test("coercive-system exit framing is flagged and a reviewed line can be allowed", () => {
  const hit = scan("n.md", "Students are asked to exit the coercive system.");
  assert.ok(ids(hit).includes("framing.exit"));
  const allowed = scan("n.md", "Students are asked to exit the coercive system. china-proof-allow: framing.exit");
  assert.equal(ids(allowed).includes("framing.exit"), false);
});

test("Hungarian and Chinese patterns fire in their own orthography", () => {
  const hu = scan("hu.md", "A kriptovaluta és a kivonulás szerepel a jegyzetben, Hszincsiang említésével.");
  assert.ok(ids(hu).includes("crypto.virtual-currency"));
  assert.ok(ids(hu).includes("framing.exit"));
  assert.ok(ids(hu).includes("topic.xinjiang"));
  const zh = scan("zh.md", "讲义讨论了比特币、台湾与法轮功。");
  assert.ok(ids(zh).includes("crypto.virtual-currency"));
  assert.ok(ids(zh).includes("topic.taiwan"));
  assert.ok(ids(zh).includes("topic.falun"));
});

test("blocked hosts, CDNs, telemetry, and LLM calls are classified", () => {
  const text = [
    "See https://en.wikipedia.org/wiki/Example and https://youtu.be/abc.",
    "href='https://fonts.googleapis.com/css?family=Roboto'",
    "https://user.github.io/course/",
    "fetch('https://api.openai.com/v1/chat/completions')",
    "const api_key = 'sk-test-PLACEHOLDER000';",
    "gtag('config', 'G-TEST');",
    "https://cdn.jsdelivr.net/npm/vue",
  ].join("\n");
  const report = scan("app.js", text);
  const found = new Set(ids(report));
  for (const id of [
    "access.host.wikipedia",
    "access.host.youtube",
    "access.host.google",
    "access.host.githubio",
    "llm.endpoint",
    "llm.credential",
    "telemetry.snippet",
    "access.cdn.jsdelivr",
  ]) {
    assert.ok(found.has(id), id);
  }
  const secret = report.findings.find((finding) => finding.ruleId === "llm.credential");
  assert.equal(secret.match.includes("PLACEHOLDER"), false);
  assert.match(secret.match, /…$/);
});

test("synthetic voice without a label is flagged once, and a label suppresses it", () => {
  const bare = scan("voice.md", "Narration was produced with ElevenLabs synthetic voice.");
  assert.deepEqual(ids(bare), ["label.synthetic-unlabeled"]);
  const labeled = scan("voice.md", "Narration was produced with ElevenLabs.\nVisible label: AI-generated synthetic voice (人工智能生成合成).");
  assert.equal(ids(labeled).includes("label.synthetic-unlabeled"), false);
});

test("reports include file, line, severity, rationale, and fix", () => {
  const report = scan("notes.md", "Line one\nBitcoin appears here.\n");
  const finding = report.findings.find((item) => item.ruleId === "crypto.virtual-currency");
  assert.equal(finding.file, "notes.md");
  assert.equal(finding.line, 2);
  assert.equal(finding.severity, "medium");
  assert.match(finding.rationale, /42/);
  assert.ok(finding.suggestedFix.length > 20);
  const markdown = renderReport(report, "md");
  const json = JSON.parse(renderReport(report, "json"));
  const html = renderReport(report, "html");
  assert.match(markdown, /notes\.md:2/);
  assert.equal(json.findings[0].file, "notes.md");
  assert.match(html, /<article/);
});

test("Chinese report language switches the prose, not the rule id", () => {
  const report = scan("zh.md", "台湾", { lang: "zh" });
  const finding = report.findings[0];
  assert.equal(finding.ruleId, "topic.taiwan");
  assert.match(finding.title, /台/);
  assert.match(report.disclaimer, /法律意见/);
});

test("docx, pptx, and pdf text are extracted and scanned", async () => {
  const docx = storeZip([
    ["[Content_Types].xml", "<Types></Types>"],
    ["word/document.xml", "<w:document><w:p><w:r><w:t>Seminar topic: Taiwan and Bitcoin.</w:t></w:r></w:p></w:document>"],
  ]);
  const pptx = storeZip([
    ["ppt/slides/slide1.xml", "<p:sld><a:t>Synthetic voice by ElevenLabs</a:t></p:sld>"],
  ]);
  const pdf = new TextEncoder().encode(
    "%PDF-1.1\n1 0 obj<<>>endobj\nstream\nBT (Xinjiang field notes) Tj ET\nendstream\n%%EOF\n",
  );
  const docxText = await extractBytes("lecture.docx", docx);
  const pptxText = await extractBytes("deck.pptx", pptx);
  const pdfText = extractPdfText(pdf);
  assert.match(docxText, /Taiwan/);
  assert.match(pptxText, /ElevenLabs/);
  assert.match(pdfText, /Xinjiang/);
  const report = scanDocuments(
    [
      { file: "lecture.docx", text: docxText },
      { file: "deck.pptx", text: pptxText },
      { file: "notes.pdf", text: pdfText },
    ],
    { rules: pack.rules, allowlist: { suppressLinePattern: allowlist.suppressLinePattern }, lang: "en" },
  );
  const found = new Set(ids(report));
  assert.ok(found.has("topic.taiwan"));
  assert.ok(found.has("crypto.virtual-currency"));
  assert.ok(found.has("label.synthetic-unlabeled"));
  assert.ok(found.has("topic.xinjiang"));
  const unpacked = await unzip(docx);
  assert.ok(unpacked.has("word/document.xml"));
});

test("the web app does not call the network", () => {
  const web = join(here, "..", "web");
  const sources = ["app.mjs", "index.html", "styles.css", "creator-view.mjs", "creator-data.js", "creator.css", "qr.mjs", "brand-icons.mjs"].map((name) => readFileSync(join(web, name), "utf8")).join("\n");
  const engine = readFileSync(join(here, "..", "engine", "core.mjs"), "utf8");
  for (const source of [sources, engine]) {
    assert.equal(/\bfetch\s*\(/.test(source), false);
    assert.equal(/XMLHttpRequest/.test(source), false);
    assert.equal(/WebSocket/.test(source), false);
    assert.equal(/sendBeacon/.test(source), false);
  }
});

test("sample folder behaves as documented", async () => {
  const samples = join(here, "..", "samples");
  const mixed = readFileSync(join(samples, "lecture-mixed.md"), "utf8");
  const clean = readFileSync(join(samples, "clean-methods.md"), "utf8");
  const mixedReport = scan("lecture-mixed.md", mixed);
  const cleanReport = scan("clean-methods.md", clean);
  assert.ok(mixedReport.findings.length >= 4);
  assert.equal(cleanReport.findings.length, 0);
});
