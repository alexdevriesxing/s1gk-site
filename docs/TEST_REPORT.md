# S1GK Test Report

> Historical report. Since December 2026: 74 of 76 cards carry an Amazon link (identities recorded as unverified), links use `rel="sponsored nofollow noopener"`, and checks run with `npm run build` and `npm test`.

**Date:** 2026-11-27

## Automated Checks Executed
1. **Catalogue Validation (`node scripts/validate-catalog.mjs`):**
   - Checked 76 Amazon.com products across 18 brands, 0 duplicate IDs/slugs/ASINs, 100% valid ASIN format (`^[A-Z0-9]{10}$`), 100% valid `https://www.amazon.com/dp/<ASIN>?tag=xelarindo-20` URLs.
2. **Static Build (`node scripts/build-site.mjs`):**
   - Generated 269 canonical sitemap URLs, 275 HTML pages, 50 Keeper Academy guides, 13 S1GK Originals concept pages, 18 brand pages, and 7 legal/policy pages.
3. **SEO, Link Integrity & Affiliate Audit (`node scripts/seo-audit.mjs`):**
   - Audited 275 HTML pages and 1,303 Amazon affiliate links: **0 issues**, 100% `tag=xelarindo-20` and `rel="sponsored"`, 0 broken internal links, 0 missing titles/descriptions/canonicals/h1s.
