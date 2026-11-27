# S1GK Test Report

**Date:** 2026-11-27

## Automated Checks Executed
1. **Catalogue Validation (`node scripts/validate-catalog.mjs`):**
   - Verified 32 Amazon.com products, 0 duplicate IDs/slugs/ASINs, 100% valid ASIN format (`^[A-Z0-9]{10}$`), 100% valid `https://www.amazon.com/dp/<ASIN>?tag=xelarindo-20` URLs.
2. **Static Build (`node scripts/build-site.mjs`):**
   - Generated 216 canonical sitemap URLs, 222 HTML pages, 50 Keeper Academy guides, 13 S1GK Originals concept pages, 9 brand pages, and 7 legal/policy pages.
3. **SEO, Link Integrity & Affiliate Audit (`node scripts/seo-audit.mjs`):**
   - Audited 222 HTML pages and 687 Amazon affiliate links: **0 issues**, 100% `tag=xelarindo-20` and `rel="sponsored"`, 0 broken internal links, 0 missing titles/descriptions/canonicals/h1s.
