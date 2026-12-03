# S1GK Transformation Implementation Plan

> Historical plan (27 November 2026). Current state: links use `rel="sponsored nofollow noopener"`, every link opens amazon.com, and the ten active marketplaces are amazon.com, .ca, .co.uk, .de, .fr, .it, .es, .nl, .pl and .se.

## Architecture Overview
S1GK (`www.s1gk.com`) will be transformed into a hybrid **affiliate-first international goalkeeper & football performance platform** with a clean **future D2C architecture** for S1GK Originals.

- **Frontend:** Static-first HTML5 + modular CSS design system (`assets/css/design-system.css` + `styles.css`) + modular Vanilla ES6/JS (`assets/js/affiliate.js`, `assets/js/catalog.js`, `assets/js/mykit.js`, `assets/js/finders.js`, `assets/js/consent.js`, `assets/js/app.js`, `assets/js/i18n.js`).
- **Build & Generation Pipeline:** Node.js build & validation scripts (`scripts/build-site.mjs`, `scripts/validate-catalog.mjs`, `scripts/catalog-health.mjs`, `scripts/seo-audit.mjs`) that generate static, crawlable HTML pages for categories, brands, products, guides, and sitemaps from structured JSON data (`data/catalog.json`, `data/originals.json`, `data/guides.json`, `data/brands.json`, `data/marketplaces.json`).
- **Backend (Cloudflare Pages Functions + D1):**
  - `/api/newsletter` — Keepers Club & newsletter signup with consent timestamp & unsubscribe token.
  - `/api/waitlist` — S1GK Originals early-access / product-interest registration.
  - `/api/enquiry` — Club & Academy partnership and contact enquiries.
  - `/api/analytics` — Privacy-conscious first-party event tracking (consent-gated for non-essential events).
  - `/api/admin/health` — Protected catalogue health & demand intelligence endpoint.
  - `/api/checkout` — Disabled (`503` / `originals_not_yet_available`) until S1GK Originals launch.

## Phased Execution
1. **Design System & Navigation**: Athletic dark charcoal (`#0c0e11`), crisp white (`#ffffff`), surface slate (`#14171c`), and S1GK kinetic lime/volt accent (`#a3e635` / `#84cc16`) with restrained athletic typography (`Space Grotesk` / `Inter` / system-ui fallback), zero neon scanlines/noise/preloader. Full desktop mega-menu & mobile drawer across Goalkeeping, Football, Sportswear, Footwear, Apparel, Accessories, and Additional Navigation, plus independent Language & Marketplace selectors.
2. **Amazon Associates & Marketplace Architecture**: Centralized `assets/js/affiliate.js` enforcing `xelarindo-20` on `amazon.com/dp/ASIN?tag=xelarindo-20`, ASIN format validation (`^[A-Z0-9]{10}$`), domain allowlist, `rel="sponsored noopener noreferrer"`, and scalable international marketplace config (`US` active; `NL`, `DE`, `UK`, `FR`, `IT`, `ES`, `BE`, `SE`, `PL`, `CA`, `AU`, `JP` prepared).
3. **Product Catalogue & Real Imagery**: Honest Amazon ASIN catalogue across Goalkeeper Gloves, Goalkeeper Clothing & Protection, Football Boots, Performance Sportswear, Lifestyle Apparel, Running/Training/Indoor Footwear, Accessories & Equipment, and Junior Equipment — strictly zero invented ASINs, zero fake prices, zero fake reviews, and zero procedural placeholder product images. Document exact verified counts and any outstanding Amazon Creators API / image licensing gaps in `PRODUCT_CATALOGUE_REPORT.md`.
4. **Flagship Homepage, PLP, PDP, Finders, My Kit & Brands**:
   - Complete flagship homepage with all requested sections.
   - Fast, filterable & sortable Product Listing Pages (PLPs) for every category and sub-category.
   - Product Detail Pages (PDPs) with specs, sizing, compatibility, affiliate disclosure, and `View on Amazon` CTA.
   - Upgraded Interactive Glove Finder + new Interactive Football Boot Finder.
   - My Kit planner & side-by-side comparison tool replacing the premature shopping cart.
   - Dedicated Brand pages (`/brands/<brand>/`) for Reusch, Uhlsport, Adidas, Nike, Puma, Storelli, Kaliaaer, HO Soccer, Under Armour, New Balance, Mizuno, and more.
   - Deals / Editor's Picks & New Product Discoveries (without fake discounts).
5. **Keeper Academy (50+ Original Guides), Keepers Club, S1GK Originals & Partnerships**:
   - 50+ comprehensive, original goalkeeper & football equipment buying guides and training articles under `/guides/`.
   - S1GK Originals (`/originals/`) showcasing the 13 preserved concept products + upcoming roadmap without prices or checkout, plus waitlist signup.
   - Club & Academy Partnerships (`/partnerships/` and 301 from `/private-label/`).
6. **Legal, Consent, Analytics, SEO, GAIO & i18n**:
   - GDPR cookie consent banner (Accept / Reject equally accessible; affiliate links always functional).
   - Required Amazon disclosure (`As an Amazon Associate I earn from qualifying purchases.`), Affiliate Disclosure, Privacy Policy, Cookie Policy, Terms of Use, Editorial Policy, Product Recommendation Policy, Marketplace Disclaimer.
   - Schema.org JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `Article`, `ItemList`, `Product` without fake `Offer`/`AggregateRating`), `sitemap.xml`, `robots.txt`, `llms.txt`.
   - 7 priority languages (`en`, `nl`, `de`, `fr`, `es`, `it`, `pt`) + `ar` RTL and additional locales synced with new navigation and UI keys.
7. **Testing, Performance, Security & Deployment**:
   - Automated validation scripts (`validate-catalog.mjs`, `seo-audit.mjs`, `link-check.mjs`), Playwright/browser visual & responsive verification across mobile/tablet/desktop viewports, Lighthouse/CWV checks, Git commits per phase, and Cloudflare Pages deployment to `www.s1gk.com`.
