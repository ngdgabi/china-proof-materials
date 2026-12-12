import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { BRAND_ICONS } from "../web/brand-icons.mjs";
import { creatorBlockHtml, creatorCardHtml } from "../web/creator-view.mjs";
import { decodeQrSvg } from "../web/qr.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const creator = JSON.parse(readFileSync(join(root, "creator.json"), "utf8"));
const wechatHandle = typeof creator.wechat === "string" ? creator.wechat : creator.wechat.id;

function anchors(html) {
  return [...html.matchAll(/<a\b[^>]*>/g)].map((match) => match[0]);
}

test("creator.json is the checker footer data", () => {
  const disk = readFileSync(join(root, "checker", "web", "creator-data.js"), "utf8");
  assert.equal(disk, `export const CREATOR = ${JSON.stringify(creator, null, 2)};\n`);
  const index = readFileSync(join(root, "checker", "web", "index.html"), "utf8");
  assert.ok(index.includes(creatorBlockHtml(creator, "en", "./creator/gabor-daniel-nagy-instagram-512.webp", { here: "../../" })));
  assert.ok(existsSync(join(root, creator.portrait)));
});

test("footer lists every link and support method from the data file", () => {
  for (const lang of ["hu", "en", "zh"]) {
    const html = creatorBlockHtml(creator, lang, "checker/web/creator/gabor-daniel-nagy.jpg");
    for (const link of [...creator.links, { url: creator.profileSource }]) {
      assert.ok(html.includes(`href="${link.url}"`), `${lang} ${link.url}`);
    }
    for (const item of creator.support) {
      if (item.url) assert.ok(html.includes(`href="${item.url}"`), `${lang} ${item.url}`);
      else assert.ok(html.includes(item.placeholder[lang]), lang);
    }
    assert.ok(html.includes(wechatHandle));
    assert.ok(html.includes(creator.text.creator[lang]));
    assert.ok(html.includes(creator.text.support[lang]));
    assert.ok(html.includes(creator.text.supportNote[lang]));
    for (const tag of anchors(html)) {
      if (/href="https:/.test(tag)) assert.match(tag, /rel="noopener"/);
    }
    assert.match(html, /legal\/terms\/index\.html/);
    assert.match(html, /legal\/privacy\/index\.html/);
    assert.equal(html.includes("<script"), false);
  }
});

test("chinese footer leads with WeChat and states a reachability limit", () => {
  const zh = creatorBlockHtml(creator, "zh", "portrait.jpg");
  const hu = creatorBlockHtml(creator, "hu", "portrait.jpg");
  const en = creatorBlockHtml(creator, "en", "portrait.jpg");
  assert.ok(zh.indexOf(wechatHandle) < zh.indexOf("academia.edu"));
  assert.ok(hu.indexOf("academia.edu") < hu.indexOf(wechatHandle));
  assert.ok(en.indexOf("academia.edu") < en.indexOf(wechatHandle));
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

function qrPayloads(html) {
  return [...html.matchAll(/<svg class="qr"[\s\S]*?<\/svg>/g)].map((match) => decodeQrSvg(match[0])).sort();
}

test("support QR codes encode the PayPal and Revolut URLs", () => {
  const expected = ["https://paypal.me/ngd123", "https://revolut.me/ngd123"];
  const stripe = [
    "https://buy.stripe.com/3cI7sM869gtc0pp7jC3ks01",
    "https://buy.stripe.com/5kQaEYbilel4fkj9rK3ks02",
    "https://buy.stripe.com/9B614ofyB5OyegfcDW3ks03",
  ];
  for (const lang of ["hu", "en", "zh"]) {
    const html = creatorBlockHtml(creator, lang, "p.jpg");
    assert.deepEqual(qrPayloads(html), expected);
    assert.deepEqual(qrPayloads(creatorCardHtml(creator, lang, "p.jpg")), expected);
    for (const url of stripe) {
      assert.ok(html.includes(`href="${url}"`), `${lang} ${url}`);
      assert.equal(html.includes(`>${url}<`), false);
    }
    assert.equal(html.includes("hamarosan"), false);
    assert.equal(html.includes("coming soon"), false);
    assert.equal(html.includes("即将推出"), false);
    assert.equal(/bitcoin|crypto/i.test(html), false);
  }
  const zh = creatorBlockHtml(creator, "zh", "p.jpg");
  const hu = creatorBlockHtml(creator, "hu", "p.jpg");
  const en = creatorBlockHtml(creator, "en", "p.jpg");
  assert.ok(zh.indexOf('data-slot="stripe-cny"') < zh.indexOf('data-slot="stripe-eur"'));
  assert.ok(zh.indexOf('data-slot="stripe-eur"') < zh.indexOf('data-slot="stripe-usd"'));
  assert.ok(zh.indexOf('data-slot="stripe-cny"') < zh.indexOf('data-slot="wechat"'));
  assert.ok(hu.indexOf('data-slot="paypal"') < hu.indexOf('data-slot="stripe-eur"'));
  assert.ok(hu.indexOf('data-slot="stripe-eur"') < hu.indexOf('data-slot="stripe-cny"'));
  assert.match(hu, /te választod/);
  assert.match(hu, /Az Alipay a Stripe jóváhagyása után jelenik meg a fizetőoldalon/);
  assert.match(en, /Alipay will appear at checkout once Stripe approves it/);
  assert.match(zh, /支付宝将在 Stripe 批准后显示在付款页面/);
  assert.match(en, /invoiced purchase of educational and research materials and consulting/);
  const opened = {
    ...creator,
    support: [...creator.support, { id: "later", label: "Later", url: "https://example.com/alipay", icon: "alipay" }],
  };
  const payloads = qrPayloads(creatorBlockHtml(opened, "hu", "p.jpg"));
  assert.ok(payloads.includes("https://example.com/alipay"));
});

test("brand marks come from the icon field and stay inline", () => {
  const html = `${creatorBlockHtml(creator, "en", "p.jpg")}${creatorCardHtml(creator, "zh", "p.jpg")}`;
  for (const name of ["academia", "linkedin", "facebook", "instagram", "x", "github", "paypal", "revolut", "alipay", "stripe", "wechat"]) {
    const path = BRAND_ICONS[name].paths[0].slice(0, 24);
    assert.ok(html.includes(path), name);
  }
  const brands = [...html.matchAll(/<svg class="mark"[^>]*>/g)].map((match) => match[0]);
  assert.ok(brands.length >= 11);
  for (const tag of brands) {
    assert.match(tag, /aria-hidden="true"/);
    assert.equal(/https?:/.test(tag), false);
  }
  assert.match(html, />LinkedIn</);
  assert.match(html, />PayPal</);
  const extra = {
    ...creator,
    support: [...creator.support, { id: "kofi", label: "Ko-fi", url: "https://example.com/kofi", icon: "not-a-brand" }],
  };
  const withExtra = creatorBlockHtml(extra, "en", "p.jpg");
  assert.match(withExtra, />Ko-fi</);
  assert.equal(withExtra.includes("not-a-brand"), false);
});
