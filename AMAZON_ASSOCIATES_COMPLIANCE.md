# Amazon Associates Compliance Report

- **Configured Marketplace:** Amazon.com (`US`)
- **Tracking ID:** `xelarindo-20`
- **Link Format:** `https://www.amazon.com/dp/<ASIN>?tag=xelarindo-20` (enforced by `assets/js/affiliate.js` and verified across 687 rendered links by `scripts/seo-audit.mjs`)
- **Link Attributes:** `rel="sponsored noopener noreferrer"` and `target="_blank"`
- **Required Disclosure:** `"As an Amazon Associate I earn from qualifying purchases."` displayed in the global footer, on every product card, on every product detail page, and on `/affiliate-disclosure/`.
- **Prohibited Practices Avoided:** Zero search-result URL substitutes, zero cloaked/hidden redirects, zero unauthorized scraped pricing/ratings/reviews, zero S1GK checkout for Amazon items, and affiliate links remain 100% functional when optional analytics cookies are rejected.
- **International Marketplaces:** `NL`, `DE`, `UK`, `FR`, `IT`, `ES`, `BE`, `SE`, `PL`, `CA`, `AU`, `JP` are prepared in `data/marketplaces.json` and `assets/js/affiliate.js`, and remain inactive (`configured: false`) until marketplace-specific tracking IDs are registered and verified.
- **Owner Action Required:** Ensure `https://www.s1gk.com` is registered as an approved website inside Amazon Associates Central.
