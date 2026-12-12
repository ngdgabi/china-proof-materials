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

A new link picks up a mark when its `icon` field in `creator.json` matches a key in `checker/web/brand-icons.mjs`. The Alipay placeholder uses both `alipay` and `stripe`, because that tile names both. An unknown `icon` value is skipped and the text label remains.
