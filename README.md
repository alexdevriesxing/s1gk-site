# S1GK — Own the Box. Goalkeeper DNA. Athlete Mentality.

International goalkeeper-first sports equipment, football boots, sportswear, footwear, and lifestyle apparel platform (`https://www.s1gk.com`).

## Commands
- `npm run build` — Generates all static HTML pages, `sitemap.xml`, `llms.txt`, and `_headers` from `data/*.json`, then runs the affiliate guard (`npm run check:affiliate`).
- `npm test` — Link builder, identity review, Gear Pick handler, browser views and page output tests, plus the guard's own tests.
- `npm run validate` — Checks that the catalogue and the identity review agree and that every linked ASIN is valid.
- `npm run audit` — Audits all HTML pages for titles, meta descriptions, canonicals, internal links, and exact Amazon links with `rel="sponsored nofollow noopener"`.
- `npm run export` — Rewrites the catalogue exports in `data/products/` (linked cards only).

Amazon links come only from `assets/js/affiliate.js`. A card gets a link only when `scripts/affiliate/amazon-identity-review.json` links its ASIN; add an entry with evidence before linking a new card.

## Reports
Reports and plans live in `docs/` (the site redirects `/docs/*`, so they are not served):
- [AUDIT.md](docs/AUDIT.md)
- [IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md)
- [PRODUCT_CATALOGUE_REPORT.md](docs/PRODUCT_CATALOGUE_REPORT.md)
- [AMAZON_ASSOCIATES_COMPLIANCE.md](docs/AMAZON_ASSOCIATES_COMPLIANCE.md)
- [SEO_GAIO_REPORT.md](docs/SEO_GAIO_REPORT.md)
- [PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md)
- [TEST_REPORT.md](docs/TEST_REPORT.md)
- [DEPLOYMENT_REPORT.md](docs/DEPLOYMENT_REPORT.md)
- [README_DEPLOY.md](docs/README_DEPLOY.md)
- [S1GK_ORIGINALS_ROADMAP.md](docs/S1GK_ORIGINALS_ROADMAP.md)
- [GEAR_PICK_SCHEDULE.md](docs/GEAR_PICK_SCHEDULE.md)
- [AMAZON_REMEDIATION_2026-12.md](docs/AMAZON_REMEDIATION_2026-12.md)
