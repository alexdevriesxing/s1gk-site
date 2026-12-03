# S1GK Product Catalogue Report

> Historical report. Since December 2026: 74 of 76 cards carry an Amazon link (identities recorded as unverified), links use `rel="sponsored nofollow noopener"`, and checks run with `npm run build` and `npm test`.

**Date:** 2026-11-27  
**Total Products Published:** 76 (Amazon.com ASINs in a valid format)  
**Target Catalogue Benchmark:** 1,000 unique products (**NOT YET ACHIEVED** — 924 remaining, pending authorized Amazon Creators API credentials)

## Export Files Generated (`data/products/`)
- `data/products/goalkeeper-gloves.csv` (24 products)
- `data/products/goalkeeper-clothing.csv` (6 products)
- `data/products/football-boots.csv` (18 products)
- `data/products/performance-sportswear.csv` (9 products)
- `data/products/lifestyle-apparel.csv` (2 products)
- `data/products/sports-footwear.csv` (5 products)
- `data/products/accessories.csv` (12 products)
- `data/products/junior-products.csv` (13 products)
- `data/products/master-catalogue.csv` (76 products)
- `data/products/master-catalogue.json` (76 products)
- `data/products/asin-validation-report.csv` (76/76 passed format, affiliate tag, and uniqueness checks)
- `data/products/rejected-products.csv` (0 rejected)

## Validation & Affiliate Metrics
- **ASINs in a valid format:** 76 / 76 (`^[A-Z0-9]{10}$`)
- **Correctly Generated Affiliate Links (`https://www.amazon.com/dp/ASIN?tag=xelarindo-20`):** 76 / 76 in catalogue (1,303 rendered links across 275 HTML pages)
- **Products with Authorized Amazon Product Photography:** 0 / 76 (withheld pending Amazon Creators API `Images.Primary.Large.URL` authorization; zero AI approximations or placeholder product photos used)
- **Published Products:** 76

## Distribution by Brand (18 Brands)
- Adidas: 25 | Under Armour: 8 | Puma: 7 | Reusch: 6 | Storelli: 6 | Uhlsport: 4 | ASICS: 3 | New Balance: 3 | T1TAN: 3 | Kelme: 2 | Nike: 2 | SKLZ: 1 | GK Saver: 1 | WVVOU: 1 | Shinestone: 1 | Catch and Keep: 1 | Maestro: 1 | G-Form: 1

## Outstanding Catalogue & API Requirements
1. **Amazon Creators API Credentials Required:** To scale from 76 products to 1,000+ unique models across all brand/category targets and populate authorized Amazon product photography + live pricing, configure `AMAZON_CREATORS_ACCESS_KEY`, `AMAZON_CREATORS_SECRET_KEY`, and `AMAZON_PARTNER_TAG=xelarindo-20` in your server/CI environment and run `npm run sync:creators && npm run export && npm run build`.
2. **Amazon Associates Central:** Ensure `https://www.s1gk.com` is registered as an approved website for `xelarindo-20`.
