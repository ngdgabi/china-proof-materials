import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { build } from "../../scripts/build-site.mjs";

const root = join(import.meta.dirname, "..", "..");
const manifest = JSON.parse(readFileSync(join(root, "assets/catalog/manifest.json"), "utf8"));

test("LinkedIn mark uses currentColor", () => {
  const svg = readFileSync(join(root, "third-party/simple-icons/linkedin.svg"), "utf8");
  assert.match(svg, /fill="currentColor"/);
  assert.equal(svg.includes("#1c1914"), false);
  const rendered = readFileSync(join(root, "checker/web/brand-icons.mjs"), "utf8");
  assert.equal(rendered.includes("#1c1914"), false);
});

test("every card image has alt text in all three languages and photo credits render", () => {
  const dir = mkdtempSync(join(tmpdir(), "cpm-media-"));
  build({ siteDir: dir, syncChecker: false });
  const pages = {
    hu: readFileSync(join(dir, "index.html"), "utf8"),
    en: readFileSync(join(dir, "en/index.html"), "utf8"),
    zh: readFileSync(join(dir, "zh/index.html"), "utf8"),
  };
  for (const [lang, html] of Object.entries(pages)) {
    assert.ok(html.includes(manifest.credit[lang]), lang);
    for (const item of manifest.items) {
      assert.ok(html.includes(item.image), `${lang} ${item.slug} file`);
      assert.ok(html.includes(`alt="${item.alt[lang]}"`), `${lang} ${item.slug} alt`);
      if (item.image2x) assert.ok(html.includes(item.image2x), `${lang} ${item.slug} 2x`);
    }
    for (const photo of manifest.photos) {
      assert.ok(html.includes(photo.photographer), `${lang} ${photo.id} photographer`);
      assert.ok(html.includes(photo.licence), `${lang} ${photo.id} licence`);
      assert.ok(html.includes(photo.licenceUrl), `${lang} ${photo.id} licence url`);
      assert.ok(html.includes(photo.sourceUrl), `${lang} ${photo.id} source`);
      assert.ok(html.includes(`alt="${photo.alt[lang]}"`), `${lang} ${photo.id} alt`);
    }
    assert.equal(/fonts\.googleapis|cdn\.simpleicons|jsdelivr/.test(html), false);
  }
  const appendix = readFileSync(join(dir, "read/app-a/index.html"), "utf8");
  assert.ok(appendix.includes(manifest.headerImages["app-a"].alt.hu));
  assert.ok(appendix.includes(manifest.credit.hu));
});
