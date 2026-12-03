# Amazon Associates Compliance Report

- **Link target:** every product link opens Amazon.com. Active Amazon marketplaces (described, not linked separately): amazon.com, amazon.ca, amazon.co.uk, amazon.de, amazon.fr, amazon.it, amazon.es, amazon.nl, amazon.pl and amazon.se. No regional storefront links, redirects or geo routing.
- **Tracking ID:** `xelarindo-20`, a constant in `assets/js/affiliate.js`; no setting, parameter or data field changes it.
- **Canonical Link Format:** `https://www.amazon.com/dp/<ASIN>?tag=xelarindo-20`, built only by `assets/js/affiliate.js` (used by the static build and the browser scripts) for cards linked in the identity review. ASINs must be `B0` plus 8 characters or a valid ISBN-10.
- **Link Attributes:** `rel="sponsored nofollow noopener"` and `target="_blank"`; normal anchors that work without consent or scripts.
- **Required Disclosure:** "As an Amazon Associate I earn from qualifying purchases." beside every set of Amazon links (product grids, product pages, Gear Pick of the Day, finder results, My Kit), in the footer of pages with Amazon links, and on `/affiliate-disclosure/`.
- **No Amazon data:** no Amazon prices, ratings, stock, delivery or deal claims, no Offer or AggregateRating structured data and no Amazon-hosted images. The Creators API script is disabled (`AMAZON_API_AUTHORIZED = false`).
- **Checks:** `npm run build` ends with the affiliate guard (`npm run check:affiliate`); `npm test` runs the link, review and page tests.
- **Audience Eligibility:** Junior/youth equipment pages include an explicit **Parent, Coach & Adult Guardian Purchasing Notice (18+)**, and Junior-only items are excluded from the primary Homepage Gear Pick of the Day.
