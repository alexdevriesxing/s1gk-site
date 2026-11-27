# S1GK Product Catalogue Report

**Date:** 2026-11-27  
**Total Verified Products Published:** 76 (all verified Amazon.com ASINs)  
**Target Catalogue Benchmark:** 1,000 products (requires Amazon Creators API credentials to scale compliantly)

## Distribution by Primary Category
- **Goalkeeping** (`goalkeeping`): 30 products
- **Footwear** (`footwear`): 23 products
- **Accessories** (`accessories`): 11 products
- **Sportswear** (`sportswear`): 9 products
- **Apparel** (`apparel`): 2 products
- **Football** (`football`): 1 primary (`storelli-bodyshield-leg-guards`) + cross-listed footwear, shorts, shin guards, and accessories

## Distribution by Brand (18 Brands)
- Adidas: 25 | Under Armour: 8 | Puma: 7 | Reusch: 6 | Storelli: 6 | Uhlsport: 4 | ASICS: 3 | New Balance: 3 | T1TAN: 3 | Kelme: 2 | Nike: 2 | SKLZ: 1 | GK Saver: 1 | WVVOU: 1 | Shinestone: 1 | Catch and Keep: 1 | Maestro: 1 | G-Form: 1

## Outstanding Catalogue & Image Licensing Gaps
1. **Amazon Creators API Credentials Missing:** Without server-side Amazon Creators API credentials, S1GK cannot programmatically fetch live Amazon pricing, stock status, or licensed product photography (`Images.Primary.Large.URL`). Per project rules, no prices, reviews, or product images were fabricated—product cards withhold third-party images and display `Check Price on Amazon` until Creators API is connected.
2. **Scaling to 1,000+ Products:** Add `AMAZON_CREATORS_ACCESS_KEY`, `AMAZON_CREATORS_SECRET_KEY`, and `AMAZON_PARTNER_TAG=xelarindo-20` to Cloudflare Pages environment secrets, or import verified ASIN batches into `data/catalog.json` and run `npm run validate && npm run build`.
