/**
 * Offline pattern scanner. No network access. Pure functions over text
 * the caller has already read from disk or from a local file input.
 */

const SEVERITY_RANK = { high: 0, medium: 1, low: 2, info: 3 };

const URL_SOURCE = "\\bhttps?:\\/\\/[^\\s\"'<>)\\]]+";

export function severityRank(severity) {
  return SEVERITY_RANK[severity] ?? 9;
}

function compile(pattern, flags = "iu") {
  let f = flags || "";
  if (!f.includes("g")) f += "g";
  if (!f.includes("u") && !f.includes("v")) f += "u";
  return new RegExp(pattern, f);
}

function safeCompile(pattern, flags) {
  try {
    return compile(pattern, flags);
  } catch {
    return null;
  }
}

function collapse(text) {
  return text.replace(/\s+/g, " ").trim();
}

function snippetAround(line, index, length) {
  const pad = 70;
  const start = Math.max(0, index - pad);
  const end = Math.min(line.length, index + length + pad);
  let text = line.slice(start, end);
  if (start > 0) text = "…" + text;
  if (end < line.length) text = text + "…";
  return collapse(text).slice(0, 220);
}

function redactMatch(rule, match) {
  if (rule.redact) {
    const keep = match.slice(0, 6);
    return `${keep}…`;
  }
  return match.length > 80 ? `${match.slice(0, 77)}…` : match;
}

function lineStarts(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i += 1) {
    if (text.charCodeAt(i) === 10) starts.push(i + 1);
  }
  return starts;
}

function positionAt(starts, index) {
  let lo = 0;
  let hi = starts.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (starts[mid] <= index) lo = mid;
    else hi = mid - 1;
  }
  const lineStart = starts[lo];
  const line = lo + 1;
  return { line, column: index - lineStart + 1, lineStart };
}

function lineTextAt(text, lineStart) {
  const end = text.indexOf("\n", lineStart);
  return text.slice(lineStart, end === -1 ? text.length : end);
}

function globToRegExp(glob) {
  const escaped = glob
    .replace(/\\/g, "/")
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*\*/g, "\u0000")
    .replace(/\*/g, "[^/]*")
    .replace(/\u0000/g, ".*");
  return new RegExp(`^${escaped}$`);
}

function matchGlob(path, glob) {
  const norm = path.replace(/\\/g, "/");
  return globToRegExp(glob).test(norm);
}

function pickLang(value, lang) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] || value.en || value.hu || value.zh || "";
}

function suppressionIds(line, allowlist) {
  const pattern = allowlist?.suppressLinePattern;
  if (!pattern) return null;
  const re = safeCompile(pattern, "iu");
  if (!re) return null;
  const ids = new Set();
  for (const match of line.matchAll(re)) {
    const id = (match[1] || "").trim();
    if (id) ids.add(id);
  }
  return ids;
}

function ruleSuppressed(ruleId, ids) {
  if (!ids || ids.size === 0) return false;
  if (ids.has("*")) return true;
  if (ids.has(ruleId)) return true;
  for (const id of ids) {
    if (id.endsWith(".*") && ruleId.startsWith(id.slice(0, -1))) return true;
  }
  return false;
}

function pathSuppressed(file, ruleId, allowlist) {
  const rules = allowlist?.suppressPathRules || [];
  for (const entry of rules) {
    if (!matchGlob(file, entry.glob)) continue;
    const ids = entry.rules || [];
    if (ids.includes("*") || ids.includes(ruleId)) return true;
  }
  return false;
}

function skippedPath(file, allowlist) {
  const globs = allowlist?.skipPathGlobs || [];
  return globs.some((glob) => matchGlob(file, glob));
}

function contextOk(text, index, length, context) {
  if (!context?.pattern) return true;
  const window = context.window ?? 80;
  const start = Math.max(0, index - window);
  const end = Math.min(text.length, index + length + window);
  const slice = text.slice(start, end);
  const re = safeCompile(context.pattern, context.flags || "iu");
  if (!re) return false;
  re.lastIndex = 0;
  return re.test(slice);
}

function hostMatches(hostname, host, subdomains) {
  const name = hostname.toLowerCase().replace(/\.$/, "");
  const root = host.toLowerCase();
  if (name === root) return true;
  if (subdomains && (name.endsWith(`.${root}`) || root.startsWith("*.") && name.endsWith(root.slice(1)))) {
    return true;
  }
  return false;
}

function hostnameOf(raw) {
  const cleaned = raw.replace(/[),.;:]+$/g, "");
  try {
    const url = new URL(cleaned);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return { hostname: url.hostname.toLowerCase(), href: url.href, display: cleaned };
  } catch {
    return null;
  }
}

function pushFinding(bucket, seen, finding) {
  const key = [
    finding.ruleId,
    finding.file,
    finding.line,
    finding.column,
    finding.match,
  ].join("\u0001");
  if (seen.has(key)) return;
  seen.add(key);
  bucket.push(finding);
}

function baseFinding(rule, file, extra, lang) {
  return {
    ruleId: rule.id,
    category: rule.category,
    severity: extra.severity || rule.severity,
    status: extra.status || rule.status,
    file,
    line: extra.line,
    column: extra.column,
    match: extra.match,
    snippet: extra.snippet,
    title: pickLang(extra.title || rule.title, lang),
    rationale: pickLang(extra.rationale || rule.rationale, lang),
    suggestedFix: pickLang(extra.suggestedFix || rule.suggestedFix, lang),
    sources: extra.sources || rule.sources || [],
  };
}

function scanRegexRule(rule, file, text, starts, allowlist, lang, out, seen, counts) {
  const cap = rule.maxPerFile ?? 20;
  let kept = 0;
  const patterns = rule.patterns || [];
  for (const pattern of patterns) {
    const re = safeCompile(pattern.regex, pattern.flags || "iu");
    if (!re) continue;
    for (const match of text.matchAll(re)) {
      const index = match.index ?? 0;
      const value = match[0];
      if (!value) continue;
      if (!contextOk(text, index, value.length, rule.context || pattern.context)) continue;
      const pos = positionAt(starts, index);
      const line = lineTextAt(text, pos.lineStart);
      const ids = suppressionIds(line, allowlist);
      if (ruleSuppressed(rule.id, ids)) continue;
      if (kept >= cap) {
        counts.truncated += 1;
        return;
      }
      kept += 1;
      pushFinding(
        out,
        seen,
        baseFinding(
          rule,
          file,
          {
            line: pos.line,
            column: pos.column,
            match: redactMatch(rule, value),
            snippet: snippetAround(line, index - pos.lineStart, value.length),
          },
          lang,
        ),
      );
    }
  }
}

function scanFileScope(rule, file, text, starts, allowlist, lang, out, seen) {
  const indicators = rule.indicatorPatterns || [];
  const suppressors = rule.suppressorPatterns || [];
  let first = null;
  for (const pattern of indicators) {
    const re = safeCompile(pattern.regex, pattern.flags || "iu");
    if (!re) continue;
    const match = re.exec(text);
    if (match && (first == null || match.index < first.index)) {
      first = { index: match.index, value: match[0] };
    }
  }
  if (!first) return;
  for (const pattern of suppressors) {
    const re = safeCompile(pattern.regex, pattern.flags || "iu");
    if (re && re.test(text)) return;
  }
  const pos = positionAt(starts, first.index);
  const line = lineTextAt(text, pos.lineStart);
  const ids = suppressionIds(line, allowlist);
  if (ruleSuppressed(rule.id, ids)) return;
  pushFinding(
    out,
    seen,
    baseFinding(
      rule,
      file,
      {
        line: pos.line,
        column: pos.column,
        match: redactMatch(rule, first.value),
        snippet: snippetAround(line, first.index - pos.lineStart, first.value.length),
      },
      lang,
    ),
  );
}

function scanUrlRule(rule, file, text, starts, allowlist, lang, out, seen, counts) {
  const cap = rule.maxPerFile ?? 30;
  let kept = 0;
  const hosts = [rule.host, ...(rule.also || [])].filter(Boolean);
  for (const match of text.matchAll(new RegExp(URL_SOURCE, "gi"))) {
    const parsed = hostnameOf(match[0]);
    if (!parsed) continue;
    const hit = hosts.find((host) => hostMatches(parsed.hostname, host, rule.subdomains !== false));
    if (!hit) continue;
    const index = match.index ?? 0;
    const pos = positionAt(starts, index);
    const line = lineTextAt(text, pos.lineStart);
    const ids = suppressionIds(line, allowlist);
    if (ruleSuppressed(rule.id, ids) || ruleSuppressed("access.host.*", ids)) continue;
    if (kept >= cap) {
      counts.truncated += 1;
      return;
    }
    kept += 1;
    pushFinding(
      out,
      seen,
      baseFinding(
        rule,
        file,
        {
          line: pos.line,
          column: pos.column,
          match: parsed.hostname,
          snippet: snippetAround(line, index - pos.lineStart, match[0].length),
        },
        lang,
      ),
    );
  }
}

export function scanDocument(doc, options = {}) {
  const lang = options.lang || "en";
  const allowlist = options.allowlist || {};
  const rules = options.rules || [];
  const file = doc.file || "untitled";
  const text = doc.text || "";
  const findings = [];
  const seen = new Set();
  const counts = { truncated: 0 };
  if (skippedPath(file, allowlist)) {
    return { findings, truncated: 0, skipped: true };
  }
  const starts = lineStarts(text);
  for (const rule of rules) {
    if (pathSuppressed(file, rule.id, allowlist)) continue;
    if (rule.match === "url-host") {
      scanUrlRule(rule, file, text, starts, allowlist, lang, findings, seen, counts);
    } else if (rule.scope === "file") {
      scanFileScope(rule, file, text, starts, allowlist, lang, findings, seen);
    } else {
      scanRegexRule(rule, file, text, starts, allowlist, lang, findings, seen, counts);
    }
  }
  return { findings, truncated: counts.truncated, skipped: false };
}

export function scanDocuments(documents, options = {}) {
  const findings = [];
  let truncated = 0;
  let files = 0;
  let skipped = 0;
  const errors = [];
  for (const doc of documents) {
    files += 1;
    try {
      const result = scanDocument(doc, options);
      if (result.skipped) skipped += 1;
      findings.push(...result.findings);
      truncated += result.truncated;
    } catch (error) {
      errors.push({ file: doc.file, message: String(error?.message || error) });
    }
  }
  findings.sort((a, b) => {
    const bySev = severityRank(a.severity) - severityRank(b.severity);
    if (bySev) return bySev;
    if (a.file !== b.file) return a.file < b.file ? -1 : 1;
    if (a.line !== b.line) return a.line - b.line;
    return a.ruleId < b.ruleId ? -1 : a.ruleId > b.ruleId ? 1 : 0;
  });
  const bySeverity = { high: 0, medium: 0, low: 0, info: 0 };
  for (const finding of findings) {
    if (bySeverity[finding.severity] != null) bySeverity[finding.severity] += 1;
  }
  return {
    tool: "china-proof-checker",
    version: options.version || "1.0.0",
    generatedAt: options.now || new Date().toISOString(),
    language: options.lang || "en",
    disclaimer: pickLang(DISCLAIMERS, options.lang || "en"),
    summary: {
      files,
      skipped,
      findings: findings.length,
      truncated,
      bySeverity,
      errors,
    },
    findings,
  };
}

const DISCLAIMERS = {
  en: "This report is a local pattern screen, not a legal opinion. A status of “rule” means a published instrument exists and is cited. It does not mean the flagged file violates that instrument. Interpretive items are review prompts. Confirm anything you will actually distribute with a lawyer qualified in the PRC and with a native-speaker editor.",
  hu: "Ez a jelentés helyi mintakeresés, nem jogi vélemény. A „szabály” státusz azt jelenti, hogy a hivatkozott jogforrás létezik. Nem jelenti azt, hogy a megjelölt fájl megsérti azt. Az értelmezési tételek átnézési jelzések. Tényleges terjesztés előtt a szöveget a Kínai Népköztársaság jogában jártas ügyvédnek és anyanyelvi szerkesztőnek kell látnia.",
  zh: "本报告是本地模式筛查，不是法律意见。“规则”状态只表示所引公开文件存在，并不表示被标出的文件违反该文件。解释性项目只是审阅提示。实际向中国大陆传播前，应由熟悉中华人民共和国法律的律师和母语编辑复核。",
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sourcesInline(sources) {
  return (sources || [])
    .map((source) => `${source.label} (${source.date}) ${source.url}`)
    .join(" ");
}

export function renderMarkdown(report) {
  const s = report.summary;
  const lines = [
    `# China-proof checker report`,
    ``,
    report.disclaimer,
    ``,
    `- Generated: ${report.generatedAt}`,
    `- Language: ${report.language}`,
    `- Files: ${s.files} (skipped ${s.skipped})`,
    `- Findings: ${s.findings} (high ${s.bySeverity.high}, medium ${s.bySeverity.medium}, low ${s.bySeverity.low}, info ${s.bySeverity.info})`,
  ];
  if (s.truncated) lines.push(`- Additional matches truncated: ${s.truncated}`);
  lines.push(``, `## Findings`, ``);
  if (report.findings.length === 0) {
    lines.push("No findings.");
  }
  for (const finding of report.findings) {
    lines.push(
      `### ${finding.severity.toUpperCase()} · ${finding.ruleId}`,
      ``,
      `- File: \`${finding.file}:${finding.line}:${finding.column}\``,
      `- Status: ${finding.status}`,
      `- Category: ${finding.category}`,
      `- Match: \`${finding.match.replace(/`/g, "'")}\``,
      `- Snippet: ${finding.snippet}`,
      ``,
      finding.title,
      ``,
      finding.rationale,
      ``,
      `**Suggested fix.** ${finding.suggestedFix}`,
      ``,
      `**Sources.** ${sourcesInline(finding.sources)}`,
      ``,
    );
  }
  return `${lines.join("\n").trim()}\n`;
}

export function renderHtml(report) {
  const s = report.summary;
  const rows = report.findings
    .map(
      (finding) => `<article class="finding sev-${escapeHtml(finding.severity)}">
        <h2><span class="badge">${escapeHtml(finding.severity)}</span> ${escapeHtml(finding.ruleId)}</h2>
        <p class="meta">${escapeHtml(finding.file)}:${finding.line}:${finding.column} · ${escapeHtml(finding.status)} · ${escapeHtml(finding.category)}</p>
        <p><code>${escapeHtml(finding.match)}</code></p>
        <p class="snippet">${escapeHtml(finding.snippet)}</p>
        <h3>${escapeHtml(finding.title)}</h3>
        <p>${escapeHtml(finding.rationale)}</p>
        <p><strong>Fix.</strong> ${escapeHtml(finding.suggestedFix)}</p>
        <ul>${(finding.sources || []).map((source) => `<li>${escapeHtml(source.label)} (${escapeHtml(source.date)}) <span>${escapeHtml(source.url)}</span></li>`).join("")}</ul>
      </article>`,
    )
    .join("\n");
  return `<!DOCTYPE html>
<html lang="${escapeHtml(report.language)}">
<head>
<meta charset="utf-8">
<title>China-proof checker report</title>
<style>
  body { font-family: "Noto Sans", "Noto Sans CJK SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif; margin: 2rem; color: #1c1915; background: #f7f4ee; }
  .badge { display: inline-block; padding: 0.1rem 0.4rem; border-radius: 4px; background: #eadfce; font-size: 0.75rem; letter-spacing: 0.04em; }
  .sev-high .badge { background: #f0c7bc; }
  .sev-medium .badge { background: #f3ddb0; }
  .sev-low .badge { background: #d9e4d4; }
  .sev-info .badge { background: #e4e0d8; }
  article { background: white; border: 1px solid #e4dccf; padding: 1rem 1.2rem; margin: 1rem 0; }
  .snippet { color: #4a433a; }
  code { font-family: "Noto Sans Mono", ui-monospace, monospace; }
</style>
</head>
<body>
<h1>China-proof checker report</h1>
<p>${escapeHtml(report.disclaimer)}</p>
<p>Generated ${escapeHtml(report.generatedAt)}. Files ${s.files}. Findings ${s.findings}
(high ${s.bySeverity.high}, medium ${s.bySeverity.medium}, low ${s.bySeverity.low}, info ${s.bySeverity.info}).</p>
${rows || "<p>No findings.</p>"}
</body>
</html>
`;
}

export function renderReport(report, format) {
  if (format === "json") return `${JSON.stringify(report, null, 2)}\n`;
  if (format === "html") return renderHtml(report);
  return renderMarkdown(report);
}

export const TEXT_EXTENSIONS = new Set([
  ".md", ".markdown", ".txt", ".text", ".html", ".htm", ".xml", ".svg",
  ".json", ".jsonc", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx",
  ".py", ".css", ".scss", ".csv", ".tsv", ".yml", ".yaml", ".toml",
  ".vue", ".java", ".go", ".rs", ".c", ".h", ".cpp", ".hpp", ".cs",
  ".php", ".rb", ".swift", ".kt", ".sql", ".sh", ".bash", ".zsh",
  ".r", ".R", ".tex", ".bib", ".ini", ".cfg", ".env", ".srt", ".vtt",
  ".rst", ".adoc",
]);

export function isTextExtension(name) {
  const dot = name.lastIndexOf(".");
  if (dot < 0) return false;
  return TEXT_EXTENSIONS.has(name.slice(dot).toLowerCase());
}

function latin1Decode(bytes) {
  let out = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    out += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return out;
}

function decodeXml(xml) {
  return xml
    .replace(/<w:tab\/>/g, "\t")
    .replace(/<w:br\/>/g, "\n")
    .replace(/<\/w:p>/g, "\n")
    .replace(/<\/a:p>/g, "\n")
    .replace(/<a:br\/>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

async function inflateRaw(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

function readU16(bytes, offset) {
  return bytes[offset] | (bytes[offset + 1] << 8);
}

function readU32(bytes, offset) {
  return (bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16) | (bytes[offset + 3] << 24)) >>> 0;
}

export async function unzip(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const files = new Map();
  let offset = 0;
  while (offset + 30 < bytes.length) {
    if (readU32(bytes, offset) !== 0x04034b50) break;
    const flags = readU16(bytes, offset + 6);
    const method = readU16(bytes, offset + 8);
    let compSize = readU32(bytes, offset + 18);
    let uncompSize = readU32(bytes, offset + 22);
    const nameLen = readU16(bytes, offset + 26);
    const extraLen = readU16(bytes, offset + 28);
    const nameStart = offset + 30;
    const name = new TextDecoder().decode(bytes.subarray(nameStart, nameStart + nameLen));
    const dataStart = nameStart + nameLen + extraLen;
    if (flags & 0x8 && compSize === 0) {
      const next = findSignature(bytes, dataStart, 0x08074b50) ?? findSignature(bytes, dataStart, 0x04034b50);
      compSize = next == null ? bytes.length - dataStart : next - dataStart;
    }
    const comp = bytes.subarray(dataStart, dataStart + compSize);
    let data = new Uint8Array();
    if (method === 0) data = comp;
    else if (method === 8) {
      try {
        data = await inflateRaw(comp);
      } catch {
        data = new Uint8Array();
      }
    }
    files.set(name, data);
    offset = dataStart + compSize + ((flags & 0x8) && uncompSize === 0 ? 16 : 0);
    if (offset <= dataStart) break;
  }
  return files;
}

function findSignature(bytes, from, signature) {
  for (let i = from; i + 4 < bytes.length; i += 1) {
    if (readU32(bytes, i) === signature) return i;
  }
  return null;
}

function unescapePdfString(body) {
  let out = "";
  for (let i = 0; i < body.length; i += 1) {
    const ch = body[i];
    if (ch !== "\\") {
      out += ch;
      continue;
    }
    const next = body[i + 1];
    if (next == null) break;
    if (/[0-7]/.test(next)) {
      let oct = next;
      let j = i + 2;
      while (j < body.length && j < i + 4 && /[0-7]/.test(body[j])) {
        oct += body[j];
        j += 1;
      }
      out += String.fromCharCode(parseInt(oct, 8));
      i = j - 1;
      continue;
    }
    const map = { n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", "(": "(", ")": ")", "\\": "\\" };
    out += map[next] ?? next;
    i += 1;
  }
  return out;
}

export function extractPdfText(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const chunks = [];
  const latin = latin1Decode(bytes);
  const re = /stream\r?\n([\s\S]*?)endstream/g;
  const parts = [latin];
  for (const match of latin.matchAll(re)) parts.push(match[1]);
  for (const part of parts) chunks.push(pdfOperators(part));
  return chunks.filter(Boolean).join("\n");
}

function pdfOperators(source) {
  const bits = [];
  const literal = /\((?:\\.|[^\\)])*\)/g;
  for (const match of source.matchAll(literal)) {
    const raw = match[0].slice(1, -1);
    const text = unescapePdfString(raw).replace(/\u0000/g, "");
    if (/[\p{L}\p{N}]/u.test(text)) bits.push(text);
  }
  return bits.join(" ");
}

export async function extractOfficeText(buffer, kind) {
  const files = await unzip(buffer);
  const decoder = new TextDecoder("utf-8");
  const chunks = [];
  for (const [name, data] of files) {
    const lower = name.toLowerCase();
    const take = kind === "pptx"
      ? /^ppt\/slides\/slide\d+\.xml$/.test(lower)
      : lower === "word/document.xml";
    if (!take) continue;
    chunks.push(decodeXml(decoder.decode(data)));
  }
  return chunks.join("\n");
}

export async function extractBytes(name, buffer) {
  const lower = name.toLowerCase();
  if (lower.endsWith(".docx")) return extractOfficeText(buffer, "docx");
  if (lower.endsWith(".pptx")) return extractOfficeText(buffer, "pptx");
  if (lower.endsWith(".pdf")) {
    const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    const plain = extractPdfText(bytes);
    const inflated = await extractPdfFlate(bytes);
    return [plain, inflated].filter(Boolean).join("\n");
  }
  if (isTextExtension(lower) || !lower.includes(".")) {
    const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    if (bytes.includes(0)) return null;
    return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
  }
  return null;
}

async function extractPdfFlate(bytes) {
  const latin = latin1Decode(bytes);
  const re = /stream\r?\n([\s\S]*?)endstream/g;
  const chunks = [];
  for (const match of latin.matchAll(re)) {
    const raw = Uint8Array.from(match[1], (ch) => ch.charCodeAt(0));
    try {
      const inflated = await inflateRaw(raw);
      chunks.push(pdfOperators(latin1Decode(inflated)));
    } catch {
      /* not a flate stream */
    }
  }
  return chunks.filter(Boolean).join("\n");
}

export function storeZip(entries) {
  const files = entries.map(([name, data]) => {
    const nameBytes = new TextEncoder().encode(name);
    const body = typeof data === "string" ? new TextEncoder().encode(data) : data;
    return { nameBytes, body };
  });
  let size = 0;
  for (const file of files) size += 30 + file.nameBytes.length + file.body.length;
  const central = files.reduce((sum, file) => sum + 46 + file.nameBytes.length, 0);
  const out = new Uint8Array(size + central + 22);
  let offset = 0;
  const locals = [];
  for (const file of files) {
    locals.push(offset);
    writeU32(out, offset, 0x04034b50);
    writeU16(out, offset + 8, 0);
    writeU32(out, offset + 18, file.body.length);
    writeU32(out, offset + 22, file.body.length);
    writeU16(out, offset + 26, file.nameBytes.length);
    out.set(file.nameBytes, offset + 30);
    out.set(file.body, offset + 30 + file.nameBytes.length);
    offset += 30 + file.nameBytes.length + file.body.length;
  }
  const centralStart = offset;
  files.forEach((file, index) => {
    writeU32(out, offset, 0x02014b50);
    writeU16(out, offset + 10, 0);
    writeU32(out, offset + 20, file.body.length);
    writeU32(out, offset + 24, file.body.length);
    writeU16(out, offset + 28, file.nameBytes.length);
    writeU32(out, offset + 42, locals[index]);
    out.set(file.nameBytes, offset + 46);
    offset += 46 + file.nameBytes.length;
  });
  writeU32(out, offset, 0x06054b50);
  writeU16(out, offset + 8, files.length);
  writeU16(out, offset + 10, files.length);
  writeU32(out, offset + 12, offset - centralStart);
  writeU32(out, offset + 16, centralStart);
  return out.slice(0, offset + 22);
}

function writeU16(out, offset, value) {
  out[offset] = value & 0xff;
  out[offset + 1] = (value >> 8) & 0xff;
}

function writeU32(out, offset, value) {
  out[offset] = value & 0xff;
  out[offset + 1] = (value >> 8) & 0xff;
  out[offset + 2] = (value >> 16) & 0xff;
  out[offset + 3] = (value >> 24) & 0xff;
}
