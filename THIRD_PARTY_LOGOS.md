# Third-party logos

The small marks next to profile and support links are the brands’ own symbols, drawn from [Simple Icons](https://github.com/simple-icons/simple-icons). The SVG files in `third-party/simple-icons/` are the originals. `checker/web/brand-icons.mjs` copies their path data so the site can inline them. Nothing is loaded from a CDN.

| Mark | File | Simple Icons version |
| --- | --- | --- |
| Academia.edu | `academia.svg` | 16.40.0 |
| Alipay | `alipay.svg` | 16.40.0 |
| Facebook | `facebook.svg` | 16.40.0 |
| GitHub | `github.svg` | 16.40.0 |
| Instagram | `instagram.svg` | 16.40.0 |
| LinkedIn | `linkedin.svg` | 13.21.0 |
| PayPal | `paypal.svg` | 16.40.0 |
| Revolut | `revolut.svg` | 16.40.0 |
| Stripe | `stripe.svg` | 16.40.0 |
| WeChat | `wechat.svg` | 16.40.0 |
| X | `x.svg` | 16.40.0 |

LinkedIn is taken from 13.21.0 because later Simple Icons releases no longer ship that file. The other marks are from release 16.40.0.

## Licence

Simple Icons dedicates its icon artwork to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The project’s statement is in its `LICENSE.md`.

## Trademarks

Each name and symbol is a trademark of its owner: Academia.edu, Alipay, Facebook, GitHub, Instagram, LinkedIn, PayPal, Revolut, Stripe, WeChat, and X. They are shown here only to identify the linked service. That use does not mean the owner sponsors, endorses, or is affiliated with this site. On the page the marks are filled with the site’s text colour, at 18px, with the service name still written beside them.

A new link picks up a mark when its `icon` field in `creator.json` matches a key in `checker/web/brand-icons.mjs`. The Stripe payment buttons use both `stripe` and `alipay`, because each button names both. An unknown `icon` value is skipped and the text label remains.

The LinkedIn file uses `fill="currentColor"` so the mark follows the page colour in light and dark. The other marks are filled the same way when the page draws them.

## Typefaces

The catalog and the checker use three self-hosted faces. Nothing is requested from Google Fonts or any other font CDN. Chinese text is not in these files. It falls through to the system CJK stack (`PingFang SC`, `Hiragino Sans GB`, `Microsoft YaHei`, `Noto Sans CJK SC`, `Songti SC`, `Source Han Serif SC`).

| Face | Role | Files | Licence |
| --- | --- | --- | --- |
| Source Sans 3 | UI and body, weights 400 and 600 | `assets/fonts/source-sans-3-latin-400-normal.woff2`, `source-sans-3-latin-ext-400-normal.woff2`, `source-sans-3-latin-600-normal.woff2`, `source-sans-3-latin-ext-600-normal.woff2` | [SIL Open Font License 1.1](https://scripts.sil.org/OFL) |
| Source Serif 4 | Headings, weight 600 | `assets/fonts/source-serif-4-latin-600-normal.woff2`, `source-serif-4-latin-ext-600-normal.woff2` | [SIL Open Font License 1.1](https://scripts.sil.org/OFL) |
| Source Code Pro | Code and checker output, weight 400 | `assets/fonts/source-code-pro-latin-400-normal.woff2`, `source-code-pro-latin-ext-400-normal.woff2` | [SIL Open Font License 1.1](https://scripts.sil.org/OFL) |

Adobe designed all three. The files here are the Latin and Latin Extended subsets, so Hungarian accents including ő and ű are covered, and the CJK glyphs are not shipped. `@font-face` rules live in `scripts/site/fonts.css` (catalog) and `checker/web/fonts.css` (checker).

## Photographs

The section photographs are from Wikimedia Commons. Each page that shows one names the photographer, links the licence, and links the file page. The WebP files in `assets/catalog/photos/` are resized copies. The illustrations are not these photographs. Their credit line is “Illustrations: own editing with AI assistance” (and the Hungarian and Chinese equivalents).

| File | Photographer | Licence | Source |
| --- | --- | --- | --- |
| `photo_bamboo.webp` | Basile Morin | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Bamboo Forest, Arashiyama, Kyoto, Japan](https://commons.wikimedia.org/wiki/File:Bamboo_Forest,_Arashiyama,_Kyoto,_Japan.jpg) |
| `photo_guilin.webp` | 走路的鱼 | [CC BY-SA 3.0 cn](https://creativecommons.org/licenses/by-sa/3.0/cn/deed.en) | [Guilin landscape](https://commons.wikimedia.org/wiki/File:Guilin_landscape.jpg) |
| `photo_lattice.webp` | Caitriana Nicholson | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) | [Lattice window](https://commons.wikimedia.org/wiki/File:Lattice_window_(5811985050).jpg) |
| `photo_tea.webp` | Difference engine | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Longjing tea steeping in gaiwan](https://commons.wikimedia.org/wiki/File:Longjing_tea_steeping_in_gaiwan.jpg) |
| `photo_mountains.webp` | xiquinhosilva | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [Mount Huangshan](https://commons.wikimedia.org/wiki/File:Mount-huangshan_53319729912.jpg) |
