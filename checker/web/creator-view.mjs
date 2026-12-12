/**
 * HTML for the creator card and footer. Reads the object from creator.json.
 * Adding a support method or a profile link is a new entry in that file.
 * Optional textIds: [{ label: {hu,en,zh} | string, value, lead?: ["zh"] }].
 */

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
  if (creator.wechat) {
    const lead = creator.wechatLead || ["zh"];
    items.push({
      kind: "text",
      label: pick(creator.text?.wechatLabel, lang) || "WeChat",
      value: creator.wechat,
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
      lead: Array.isArray(item.lead) && item.lead.includes(lang),
    }))
    .filter((item) => item.url && item.label);
  const all = [...links, ...textChannels(creator, lang)];
  return [...all.filter((item) => item.lead), ...all.filter((item) => !item.lead)];
}

function supportItems(creator) {
  return (creator.support || [])
    .map((item) => ({ label: item.label, url: safeUrl(item.url) }))
    .filter((item) => item.url && item.label);
}

function channelHtml(item) {
  if (item.kind === "text") {
    return `<li><span class="pill-link">${ICONS.chat}<span>${escapeHtml(item.label)}</span><span class="id">${escapeHtml(item.value)}</span></span></li>`;
  }
  return `<li><a class="pill-link" href="${escapeHtml(item.url)}" rel="noopener">${ICONS.link}<span>${escapeHtml(item.label)}</span></a></li>`;
}

function avatarHtml(creator, lang, portraitSrc, eager) {
  const alt = pick(creator.text?.portraitAlt, lang) || identity(creator, lang).primary;
  const loading = eager ? "" : ` loading="lazy"`;
  return `<span class="avatar"><img src="${escapeHtml(portraitSrc)}" alt="${escapeHtml(alt)}" width="200" height="200"${loading} onerror="this.remove()"><span class="monogram" aria-hidden="true">${escapeHtml(creator.monogram || "NGD")}</span></span>`;
}

export function creatorBlockHtml(creator, lang, portraitSrc) {
  const text = creator.text || {};
  const who = identity(creator, lang);
  const role = pick(text.role, lang);
  const profile = safeUrl(creator.profileSource);
  const profileLabel = pick(text.profile, lang);
  const reach = pick(text.reachability, lang);
  const note = pick(text.supportNote, lang);
  const support = supportItems(creator);
  const secondary = who.secondary && who.secondary !== who.primary
    ? `<p class="creator-alt">${escapeHtml(who.secondary)}</p>`
    : "";
  const profileHtml = profile
    ? `<p class="creator-profile"><a href="${escapeHtml(profile)}" rel="noopener">${escapeHtml(profileLabel)}</a></p>`
    : "";
  const reachHtml = reach ? `<p class="reach">${escapeHtml(reach)}</p>` : "";
  const supportHtml = support.length
    ? `<div class="creator-support"><p class="kicker">${escapeHtml(pick(text.support, lang))}</p><p class="support-note">${escapeHtml(note)}</p><ul class="pill-row">${support.map((item) => `<li><a class="pill-link" href="${escapeHtml(item.url)}" rel="noopener">${ICONS.gift}<span>${escapeHtml(item.label)}</span></a></li>`).join("")}</ul></div>`
    : "";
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
    <ul class="pill-row">${channels(creator, lang).map(channelHtml).join("")}</ul>
    ${supportHtml}
    ${reachHtml}
  </div>
</section>`;
}

export function creatorCardHtml(creator, lang, portraitSrc) {
  const text = creator.text || {};
  const who = identity(creator, lang);
  const role = pick(text.role, lang);
  const title = pick(text.creator, lang);
  const badges = [];
  const wechat = pick(text.wechatLabel, lang) || "WeChat";
  const methods = supportItems(creator).map((item) => item.label);
  const ordered = (creator.wechatLead || ["zh"]).includes(lang)
    ? [wechat, ...methods]
    : [...methods, wechat];
  for (const label of ordered) {
    if (label) badges.push(label);
  }
  const search = [
    title,
    who.primary,
    who.secondary,
    role,
    pick(text.support, lang),
    pick(text.supportNote, lang),
    ...(creator.links || []).map((item) => item.label),
    creator.wechat,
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
  <div class="badges">
    <span class="badge">HU · EN · ZH</span>
    ${badges.map((label) => `<span class="badge">${escapeHtml(label)}</span>`).join("")}
  </div>
</article>`;
}
