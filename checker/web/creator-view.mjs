/**
 * HTML for the creator card and footer. Reads the object from creator.json.
 * A support entry with a url gets a QR code. A null url is a placeholder tile.
 * Optional textIds: [{ label: {hu,en,zh} | string, value, lead?: ["zh"] }].
 */

import { BRAND_ICONS } from "./brand-icons.mjs";
import { qrSvg } from "./qr.mjs";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function pick(map, lang) {
  if (!map || typeof map === "string") return map || "";
  return map[lang] || map.en || map.hu || "";
}

function safeUrl(url) {
  return /^https:\/\/\S+$/.test(String(url || "")) ? String(url) : "";
}

function wechatId(creator) {
  const value = creator.wechat;
  if (!value) return "";
  return typeof value === "string" ? value : (value.id || value.value || "");
}

function wechatIcon(creator) {
  const value = creator.wechat;
  if (value && typeof value === "object" && value.icon) return value.icon;
  return "";
}

function brandSvg(name) {
  const icon = BRAND_ICONS[name];
  if (!icon) return "";
  const paths = icon.paths.map((d) => `<path fill="currentColor" d="${escapeHtml(d)}"/>`).join("");
  return `<svg class="mark" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">${paths}</svg>`;
}

function marks(icon, fallback) {
  const names = Array.isArray(icon) ? icon : (icon ? [icon] : []);
  const found = names.map((name) => brandSvg(name)).filter(Boolean);
  return found.length ? found.join("") : fallback;
}

function svg(path) {
  return `<svg class="ico" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" d="${path}"/></svg>`;
}

const ICONS = {
  link: svg("M5 11 11 5M9 3.5h3.5V7M6.5 13H3.5V10"),
  chat: svg("M2.8 3.5h10.4v6.4H8.2L5.2 12.6V9.9H2.8z"),
  gift: svg("M8 13.4C8 13.4 2.6 9.4 2.6 6.3 2.6 4.5 4 3.2 5.6 3.2c1 .0 1.8.5 2.4 1.4.6-.9 1.4-1.4 2.4-1.4 1.6 0 3 1.3 3 3.1C13.4 9.4 8 13.4 8 13.4z"),
};

function identity(creator, lang) {
  const titled = creator.name || "";
  const intl = creator.internationalName || "";
  if (lang === "en") {
    return {
      primary: intl ? `Dr. habil. ${intl}` : titled,
      secondary: titled.replace(/^Dr\.\s*habil\.\s*/, ""),
    };
  }
  return { primary: titled, secondary: intl };
}

function textChannels(creator, lang) {
  const items = [];
  if (wechatId(creator) && !wechatInSupport(creator, lang)) {
    const lead = creator.wechatLead || ["zh"];
    items.push({
      kind: "text",
      label: pick(creator.text?.wechatLabel, lang) || "WeChat",
      value: wechatId(creator),
      icon: wechatIcon(creator),
      lead: lead.includes(lang),
    });
  }
  for (const extra of creator.textIds || []) {
    const label = typeof extra.label === "string" ? extra.label : pick(extra.label, lang);
    if (!extra.value || !label) continue;
    items.push({
      kind: "text",
      label,
      value: extra.value,
      lead: Array.isArray(extra.lead) && extra.lead.includes(lang),
    });
  }
  return items;
}

function channels(creator, lang) {
  const links = (creator.links || [])
    .map((item) => ({
      kind: "link",
      label: item.label,
      url: safeUrl(item.url),
      icon: item.icon || "",
      lead: Array.isArray(item.lead) && item.lead.includes(lang),
    }))
    .filter((item) => item.url && item.label);
  const all = [...links, ...textChannels(creator, lang)];
  return [...all.filter((item) => item.lead), ...all.filter((item) => !item.lead)];
}

function slug(label) {
  return String(label || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function supportEntries(creator) {
  const entries = [];
  for (const item of creator.support || []) {
    if (!item.label) continue;
    const id = item.id || slug(item.label);
    if (item.url == null || item.url === "") {
      entries.push({ id, label: item.label, kind: "placeholder", placeholder: item.placeholder || null, icon: item.icon || "" });
    } else if (item.button) {
      const url = safeUrl(item.url);
      if (!url) continue;
      entries.push({ id, label: item.label, kind: "link", url, icon: item.icon || "" });
    } else {
      const url = safeUrl(item.url);
      if (!url) continue;
      entries.push({ id, label: item.label, kind: "qr", url, icon: item.icon || id });
    }
  }
  return entries;
}

function wechatSlot(creator, lang) {
  const id = wechatId(creator);
  if (!id) return null;
  return {
    id: "wechat",
    kind: "text",
    label: pick(creator.text?.wechatLabel, lang) || "WeChat",
    value: id,
    icon: wechatIcon(creator),
  };
}

function supportSequence(creator, lang) {
  const entries = supportEntries(creator);
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const lead = creator.supportLead?.[lang] || [];
  const out = [];
  const seen = new Set();
  for (const id of lead) {
    if (id === "wechat") {
      const slot = wechatSlot(creator, lang);
      if (slot) {
        out.push(slot);
        seen.add("wechat");
      }
    } else if (byId.has(id) && !seen.has(id)) {
      out.push(byId.get(id));
      seen.add(id);
    }
  }
  for (const entry of entries) {
    if (!seen.has(entry.id)) out.push(entry);
  }
  return out;
}

function wechatInSupport(creator, lang) {
  return (creator.supportLead?.[lang] || []).includes("wechat");
}

function channelHtml(item) {
  if (item.kind === "text") {
    const icon = marks(item.icon, ICONS.chat);
    return `<li><span class="pill-link">${icon}<span>${escapeHtml(item.label)}</span><span class="id">${escapeHtml(item.value)}</span></span></li>`;
  }
  const icon = marks(item.icon, ICONS.link);
  return `<li><a class="pill-link" href="${escapeHtml(item.url)}" rel="noopener">${icon}<span>${escapeHtml(item.label)}</span></a></li>`;
}

function avatarHtml(creator, lang, portraitSrc, eager) {
  const alt = pick(creator.text?.portraitAlt, lang) || identity(creator, lang).primary;
  const loading = eager ? "" : ` loading="lazy"`;
  const small = portraitSrc.includes("512.webp") ? portraitSrc.replace("512.webp", "256.webp") : "";
  const srcset = small ? ` srcset="${escapeHtml(small)} 256w, ${escapeHtml(portraitSrc)} 512w" sizes="88px"` : "";
  return `<span class="avatar"><img src="${escapeHtml(portraitSrc)}"${srcset} alt="${escapeHtml(alt)}" width="512" height="512"${loading} decoding="async" onerror="this.remove()"><span class="monogram" aria-hidden="true">${escapeHtml(creator.monogram || "NGD")}</span></span>`;
}

function tileHtml(slot, lang, pixels) {
  const icon = marks(slot.icon, "");
  const row = icon ? `<span class="mark-row">${icon}</span>` : "";
  const label = pick(slot.label, lang) || slot.id;
  if (slot.kind === "text") {
    return `<li class="qr-tile is-text" data-slot="wechat">${row}<span class="qr-label">${escapeHtml(slot.label)}</span><span class="id">${escapeHtml(slot.value)}</span></li>`;
  }
  if (slot.kind === "placeholder") {
    const text = pick(slot.placeholder, lang) || label;
    return `<li class="qr-tile is-placeholder" data-slot="${escapeHtml(slot.id)}">${row}<span class="qr-label">${escapeHtml(text)}</span></li>`;
  }
  if (slot.kind === "link") {
    return `<li class="qr-tile is-link" data-slot="${escapeHtml(slot.id)}"><a href="${escapeHtml(slot.url)}" rel="noopener">${row}<span class="qr-label">${escapeHtml(label)}</span></a></li>`;
  }
  return `<li class="qr-tile" data-slot="${escapeHtml(slot.id)}"><a href="${escapeHtml(slot.url)}" rel="noopener"><span class="qr-label">${icon}<span>${escapeHtml(label)}</span></span>${qrSvg(slot.url, pixels)}<span class="qr-url">${escapeHtml(slot.url)}</span></a></li>`;
}

function supportHtml(creator, lang, pixels, withNote) {
  const text = creator.text || {};
  const slots = supportSequence(creator, lang);
  if (!slots.length) return "";
  const note = withNote ? `<p class="support-note">${escapeHtml(pick(text.supportNote, lang))}</p>` : "";
  const purchase = withNote && pick(text.purchaseNote, lang)
    ? `<p class="support-note">${escapeHtml(pick(text.purchaseNote, lang))}</p><p class="support-note">${escapeHtml(pick(text.alipayNote, lang))}</p>`
    : "";
  return `<div class="creator-support"><p class="kicker">${escapeHtml(pick(text.support, lang))}</p>${note}${purchase}<ul class="qr-row">${slots.map((slot) => tileHtml(slot, lang, pixels)).join("")}</ul></div>`;
}

function legalLinks(creator, lang, here) {
  const text = creator.text || {};
  const prefix = lang === "hu" ? "" : `${lang}/`;
  const items = [
    ["terms", pick(text.terms, lang) || "Terms"],
    ["privacy", pick(text.privacy, lang) || "Privacy"],
  ];
  const links = items.map(([id, label]) => `<a href="${escapeHtml(`${here}${prefix}legal/${id}/index.html`)}">${escapeHtml(label)}</a>`).join("");
  return `<nav class="legal-links" aria-label="${escapeHtml(pick(text.legalNav, lang) || "Legal")}">${links}</nav>`;
}

export function creatorBlockHtml(creator, lang, portraitSrc, options = {}) {
  const here = options.here || "";
  const text = creator.text || {};
  const who = identity(creator, lang);
  const role = pick(text.role, lang);
  const profile = safeUrl(creator.profileSource);
  const profileLabel = pick(text.profile, lang);
  const reach = pick(text.reachability, lang);
  const secondary = who.secondary && who.secondary !== who.primary
    ? `<p class="creator-alt">${escapeHtml(who.secondary)}</p>`
    : "";
  const profileHtml = profile
    ? `<p class="creator-profile"><a href="${escapeHtml(profile)}" rel="noopener">${escapeHtml(profileLabel)}</a></p>`
    : "";
  const reachHtml = reach ? `<p class="reach">${escapeHtml(reach)}</p>` : "";
  const linksHtml = `<ul class="pill-row">${channels(creator, lang).map(channelHtml).join("")}</ul>`;
  const payHtml = supportHtml(creator, lang, 88, true);
  const side = (creator.supportLead?.[lang] || []).length
    ? `${payHtml}${linksHtml}${reachHtml}`
    : `${linksHtml}${payHtml}${reachHtml}`;
  return `<section class="creator-block" id="creator" aria-label="${escapeHtml(pick(text.creator, lang))}">
  <div class="creator-id">
    ${avatarHtml(creator, lang, portraitSrc, false)}
    <div>
      <p class="kicker">${escapeHtml(pick(text.creator, lang))}</p>
      <p class="creator-name">${escapeHtml(who.primary)}</p>
      ${secondary}
      <p class="creator-role">${escapeHtml(role)}</p>
      ${profileHtml}
    </div>
  </div>
  <div class="creator-side">
    ${side}
  </div>
  ${legalLinks(creator, lang, here)}
</section>`;
}

export function creatorCardHtml(creator, lang, portraitSrc) {
  const text = creator.text || {};
  const who = identity(creator, lang);
  const role = pick(text.role, lang);
  const title = pick(text.creator, lang);
  const badges = supportSequence(creator, lang).map((slot) => pick(slot.label, lang) || pick(slot.placeholder, lang) || "");
  const search = [
    title,
    who.primary,
    who.secondary,
    role,
    pick(text.support, lang),
    pick(text.supportNote, lang),
    pick(text.purchaseNote, lang),
    pick(text.alipayNote, lang),
    ...(creator.links || []).map((item) => item.label),
    ...(creator.support || []).map((item) => pick(item.placeholder, lang)),
    wechatId(creator),
    ...badges,
  ].join(" ");
  const secondary = who.secondary && who.secondary !== who.primary
    ? `<p class="creator-alt">${escapeHtml(who.secondary)}</p>`
    : "";
  return `<article class="card creator-card" data-item data-cat="creator" data-formats="" data-search="${escapeHtml(search)}">
  <p class="kicker">${escapeHtml(title)}</p>
  <div class="creator-id">
    ${avatarHtml(creator, lang, portraitSrc, true)}
    <div>
      <h2><a href="#creator">${escapeHtml(who.primary)}</a></h2>
      ${secondary}
    </div>
  </div>
  <p class="desc">${escapeHtml(role)}</p>
  ${supportHtml(creator, lang, 72, true)}
  <div class="badges">
    <span class="badge">HU · EN · ZH</span>
    ${badges.map((label) => `<span class="badge">${escapeHtml(label)}</span>`).join("")}
  </div>
</article>`;
}
