import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { build } from "../../scripts/build-site.mjs";

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith(".html")) out.push(full);
  }
  return out;
}

test("legal pages exist in three languages and every footer links them", () => {
  const dir = mkdtempSync(join(tmpdir(), "cpm-legal-"));
  build({ siteDir: dir, syncChecker: false });
  const files = {
    huTerms: readFileSync(join(dir, "legal/terms/index.html"), "utf8"),
    huPrivacy: readFileSync(join(dir, "legal/privacy/index.html"), "utf8"),
    enTerms: readFileSync(join(dir, "en/legal/terms/index.html"), "utf8"),
    enPrivacy: readFileSync(join(dir, "en/legal/privacy/index.html"), "utf8"),
    zhTerms: readFileSync(join(dir, "zh/legal/terms/index.html"), "utf8"),
    zhPrivacy: readFileSync(join(dir, "zh/legal/privacy/index.html"), "utf8"),
  };
  assert.match(files.huTerms, /Hatályos: 2026\. december 12-től/);
  assert.match(files.enTerms, /Effective from 12 December 2026/);
  assert.match(files.zhTerms, /自2026年12月12日起生效/);
  assert.match(files.huPrivacy, /Hatályos: 2026\. december 12-től/);
  assert.match(files.enPrivacy, /Effective from 12 December 2026/);
  assert.match(files.zhPrivacy, /自2026年12月12日起生效/);
  for (const html of Object.values(files)) {
    assert.match(html, /DR\. NAGY GÁBOR DÁNIEL/);
    assert.match(html, /75930631-1-26/);
    assert.match(html, /7527157/);
    assert.match(html, /llungodrom@gmail\.com/);
    assert.match(html, /6721 Szeged, Szent Miklós utca 11\. fszt\. 1/);
    assert.equal(/statisztikai szám|statistical number|统计识别号/.test(html), false);
    assert.equal(/jogi felülvizsgálat|Tervezet –/.test(html), false);
    assert.equal(/<script[^>]+src="https?:/.test(html), false);
    assert.equal(/fonts\.googleapis|cdnjs\.cloudflare|jsdelivr|googletagmanager/.test(html), false);
  }
  assert.match(files.huPrivacy, /naih\.hu/);
  assert.match(files.huPrivacy, /169\. §/);
  assert.match(files.huPrivacy, /8 évig/);
  assert.match(files.enPrivacy, /Szt\. 169\. §/);
  assert.match(files.enPrivacy, /github-privacy-statement/);
  assert.match(files.enPrivacy, /paypal\.com\/legalhub\/privacy-full/);
  assert.match(files.enPrivacy, /revolut\.com\/privacy-policy/);
  assert.match(files.enPrivacy, /stripe\.com\/privacy/);
  assert.match(files.enTerms, /Hungarian text prevails/);
  assert.match(files.huTerms, /Nem tölti fel/);
  assert.match(files.enTerms, /not uploaded/);
  assert.match(files.zhTerms, /不会上传/);
  assert.match(files.huTerms, /rel="noopener"/);

  const pages = walk(dir);
  assert.ok(pages.length > 6);
  for (const file of pages) {
    const html = readFileSync(file, "utf8");
    if (!html.includes("creator-block") && !html.includes("legal/terms/index.html")) continue;
    assert.match(html, /legal\/terms\/index\.html/, file);
    assert.match(html, /legal\/privacy\/index\.html/, file);
  }
});
