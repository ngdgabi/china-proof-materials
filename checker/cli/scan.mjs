#!/usr/bin/env node
/**
 * Offline folder scanner. Reads local files only. Does not open the network.
 *
 *   node checker/cli/scan.mjs <file-or-directory> [--format md|json|html]
 *        [--lang en|hu|zh] [--out report.md] [--fail-on medium]
 */

import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  extractBytes,
  isTextExtension,
  renderReport,
  scanDocuments,
} from "../engine/core.mjs";

const TEXT_EXTRA = new Set([".docx", ".pptx", ".pdf"]);

function argValue(argv, name) {
  const index = argv.indexOf(name);
  if (index === -1) return null;
  return argv[index + 1] ?? null;
}

function hasFlag(argv, name) {
  return argv.includes(name);
}

function walk(target) {
  const root = resolve(target);
  const files = [];
  const pending = [root];
  while (pending.length) {
    const current = pending.pop();
    let info;
    try {
      info = statSync(current);
    } catch {
      continue;
    }
    if (info.isDirectory()) {
      const base = basename(current);
      if (base === "node_modules" || base === ".git" || base === "site") continue;
      for (const entry of readdirSync(current)) pending.push(join(current, entry));
      continue;
    }
    if (!info.isFile()) continue;
    if (info.size > 2_000_000) {
      files.push({ file: relative(root, current) || basename(current), skip: "too-large" });
      continue;
    }
    const lower = current.toLowerCase();
    const dot = lower.lastIndexOf(".");
    const ext = dot >= 0 ? lower.slice(dot) : "";
    if (!isTextExtension(lower) && !TEXT_EXTRA.has(ext)) {
      files.push({ file: relative(root, current) || basename(current), skip: "binary" });
      continue;
    }
    files.push({
      absolute: current,
      file: relative(root, current) || basename(current),
      ext,
    });
  }
  return { root, files };
}

async function documentsFrom(target) {
  const info = statSync(target);
  if (info.isFile()) {
    const bytes = readFileSync(target);
    const text = await extractBytes(target, bytes);
    return {
      documents: text == null ? [] : [{ file: basename(target), text }],
      skippedBinary: text == null ? 1 : 0,
      skippedLarge: 0,
    };
  }
  const walked = walk(target);
  const documents = [];
  let skippedBinary = 0;
  let skippedLarge = 0;
  for (const entry of walked.files) {
    if (entry.skip === "binary") {
      skippedBinary += 1;
      continue;
    }
    if (entry.skip === "too-large") {
      skippedLarge += 1;
      continue;
    }
    const bytes = readFileSync(entry.absolute);
    const text = await extractBytes(entry.absolute, bytes);
    if (text == null) {
      skippedBinary += 1;
      continue;
    }
    documents.push({ file: entry.file, text });
  }
  return { documents, skippedBinary, skippedLarge };
}

function loadJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function printHelp() {
  console.log(`china-proof checker

Usage:
  node checker/cli/scan.mjs <path> [options]

Options:
  --format md|json|html   Report format (default md)
  --lang en|hu|zh         Report language (default en)
  --out <file>            Write the report to a file instead of stdout
  --rules <rules.json>    Rule pack (default checker/rules/rules.json)
  --allowlist <file>      Allowlist (default checker/rules/allowlist.json)
  --no-allowlist          Do not load path suppressions
  --fail-on info|low|medium|high
                          Exit 1 when a finding at or above that severity exists

The scanner reads local files only. It does not contact the network.
A line ending in "china-proof-allow: rule.id" (or *) drops that rule's hits on the line.
`);
}

export async function scanPath(target, options = {}) {
  const rulesPath = options.rulesPath;
  const allowPath = options.allowPath;
  const pack = loadJson(rulesPath);
  const allowlist = options.noAllowlist ? { skipPathGlobs: [], suppressPathRules: [] } : loadJson(allowPath);
  const loaded = await documentsFrom(target);
  const report = scanDocuments(loaded.documents, {
    rules: pack.rules,
    allowlist,
    lang: options.lang || "en",
    version: pack.version,
  });
  report.summary.skippedBinary = loaded.skippedBinary;
  report.summary.skippedLarge = loaded.skippedLarge;
  report.summary.target = resolve(target);
  return report;
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.length === 0 || hasFlag(argv, "--help") || hasFlag(argv, "-h")) {
    printHelp();
    process.exit(0);
  }
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const item = argv[i];
    if (item === "--no-allowlist" || item === "--help" || item === "-h") continue;
    if (item.startsWith("--")) {
      i += 1;
      continue;
    }
    positional.push(item);
  }
  const pathArg = positional[0];
  if (!pathArg) {
    printHelp();
    process.exit(2);
  }
  const here = dirname(fileURLToPath(import.meta.url));
  const format = argValue(argv, "--format") || "md";
  const lang = argValue(argv, "--lang") || "en";
  const rulesPath = argValue(argv, "--rules") || join(here, "..", "rules", "rules.json");
  const allowPath = argValue(argv, "--allowlist") || join(here, "..", "rules", "allowlist.json");
  const report = await scanPath(pathArg, {
    rulesPath,
    allowPath,
    lang,
    noAllowlist: hasFlag(argv, "--no-allowlist"),
  });
  const body = renderReport(report, format);
  const out = argValue(argv, "--out");
  if (out) writeFileSync(out, body);
  else process.stdout.write(body);
  const failOn = argValue(argv, "--fail-on");
  if (failOn) {
    const rank = { info: 3, low: 2, medium: 1, high: 0 };
    const limit = rank[failOn];
    if (limit == null) {
      console.error(`Unknown severity ${failOn}`);
      process.exit(2);
    }
    const hit = report.findings.some((finding) => rank[finding.severity] <= limit);
    process.exit(hit ? 1 : 0);
  }
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  main().catch((error) => {
    console.error(error?.stack || String(error));
    process.exit(2);
  });
}
