import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { creatorBlockHtml, creatorCardHtml } from "../web/creator-view.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const creator = JSON.parse(readFileSync(join(root, "creator.json"), "utf8"));

function anchors(html) {
  return [...html.matchAll(/<a\b[^>]*>/g)].map((match) => match[0]);
}

test("creator.json is the checker footer data", () => {
  const disk = readFileSync(join(root, "checker", "web", "creator-data.js"), "utf8");
  assert.equal(disk, `export const CREATOR = ${JSON.stringify(creator, null, 2)};\n`);
  const index = readFileSync(join(root, "checker", "web", "index.html"), "utf8");
  assert.ok(index.includes(creatorBlockHtml(creator, "en", "./creator/gabor-daniel-nagy.jpg")));
  assert.ok(existsSync(join(root, creator.portrait)));
});

test("footer lists every link and support method from the data file", () => {
  for (const lang of ["hu", "en", "zh"]) {
    const html = creatorBlockHtml(creator, lang, "checker/web/creator/gabor-daniel-nagy.jpg");
    for (const link of [...creator.links, ...creator.support, { url: creator.profileSource }]) {
      assert.ok(html.includes(`href="${link.url}"`), `${lang} ${link.url}`);
    }
    assert.ok(html.includes(creator.wechat));
    assert.ok(html.includes(creator.text.creator[lang]));
    assert.ok(html.includes(creator.text.support[lang]));
    assert.ok(html.includes(creator.text.supportNote[lang]));
    for (const tag of anchors(html)) {
      assert.match(tag, /rel="noopener"/);
      assert.match(tag, /href="https:\/\//);
    }
    assert.equal(html.includes("<script"), false);
  }
});

test("chinese footer leads with WeChat and states a reachability limit", () => {
  const zh = creatorBlockHtml(creator, "zh", "portrait.jpg");
  const hu = creatorBlockHtml(creator, "hu", "portrait.jpg");
  const en = creatorBlockHtml(creator, "en", "portrait.jpg");
  assert.ok(zh.indexOf(creator.wechat) < zh.indexOf("academia.edu"));
  assert.ok(hu.indexOf("academia.edu") < hu.indexOf(creator.wechat));
  assert.ok(en.indexOf("academia.edu") < en.indexOf(creator.wechat));
  assert.match(zh, /可能无法打开/);
  assert.equal(hu.includes("可能无法打开"), false);
  assert.equal(en.includes("可能无法打开"), false);
  assert.match(zh, /微信/);
});

test("a new support method or text id is picked up without a renderer change", () => {
  const extra = {
    ...creator,
    support: [...creator.support, { label: "Example Fund", url: "https://example.com/tip" }],
    textIds: [{ label: { hu: "Másik", en: "Other", zh: "其他" }, value: "text-only-id", lead: ["zh"] }],
  };
  const en = creatorBlockHtml(extra, "en", "portrait.jpg");
  const zh = creatorBlockHtml(extra, "zh", "portrait.jpg");
  assert.ok(en.includes("https://example.com/tip"));
  assert.ok(en.includes("Example Fund"));
  assert.ok(zh.indexOf("text-only-id") < zh.indexOf("academia.edu"));
  assert.ok(en.indexOf("academia.edu") < en.indexOf("text-only-id"));
  const unsafe = creatorBlockHtml({ ...creator, support: [{ label: "Bad", url: "javascript:alert(1)" }] }, "en", "portrait.jpg");
  assert.equal(unsafe.includes("javascript:"), false);
  const card = creatorCardHtml(creator, "hu", "portrait.jpg");
  assert.match(card, /href="#creator"/);
  assert.match(card, /data-cat="creator"/);
  assert.ok(card.includes(creator.name));
});
