# S1GK Website Audit (`www.s1gk.com`)

**Audit Date:** 2026-11-27  
**Repository:** `https://github.com/alexdevriesxing/s1gk-site.git` (branch `master`)  
**Rollback Point:** Tag `v3.0.0-pre-transformation` / Branch `backup/pre-transformation`  
**Hosting:** Cloudflare Pages (`s1gk-site` -> `s1gk-site.pages.dev`, `s1gk.com`, `www.s1gk.com`)

---

## 1. Existing Architecture & Stack

- **Technology Stack:** Vanilla static HTML5, CSS3 (`assets/css/styles.css`, 43.3 KB), Vanilla JavaScript (`assets/js/app.js`, 32.1 KB; `assets/js/i18n.js`, 11.3 KB), and a single Cloudflare Pages Function (`functions/api/checkout.js`).
- **Build System:** None (`package.json` only has `serve` and `zip` scripts; zero dependencies).
- **Pages:** 37 static HTML files across `/`, `/gloves/`, `/matchwear/`, `/training/`, `/accessories/`, `/junior/`, `/products/` (13 product pages), `/guides/` (4 guides), `/levels/` (3 tiers), `/about/`, `/account/`, `/cart/`, `/contact/`, `/keepers-club/`, `/private-label/`, `/privacy/`, `/terms/`, and `/404.html`.
- **Internationalization:** 18 locale JSON files in `data/i18n/` (`en`, `nl`, `fr`, `de`, `es`, `it`, `pt`, `el`, `sv`, `da`, `no`, `fi`, `id`, `zh-Hant`, `zh-Hans`, `ja`, `tr`, `ar` with RTL support). Client-side translation via `data-i18n` attributes and `localStorage` (`s1gk-lang`), plus `?lang=` query parameter.
- **Deployment & Caching:** `_headers` sets security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) and cache-control rules (`immutable` for `/assets/img/*` and `/assets/svg/*`, `must-revalidate` for CSS/JS/HTML). `_redirects` handles 3 legacy 301s and `/* /404.html 404`.

---

## 2. Critical Deficiencies & Misleading Content

### 2.1 Premature Retail / Checkout for Concept Products
- `data/products.json` contains 13 S1GK-branded concept products with unconfirmed retail prices (`€19.00` to `€119.00`).
- `assets/js/app.js` implements a full shopping cart (`s1gk-cart`) and `functions/api/checkout.js` implements a Stripe Checkout Session endpoint with a fallback "Order Placed!" demo confirmation.
- **Action Required:** Remove active retail pricing, cart/checkout for S1GK concept products, and convert those 13 product URLs into **S1GK Originals** concept/coming-soon pages with waitlist interest registration.

### 2.2 Unsupported Private-Label & Manufacturing Claims
- `private-label/index.html` claims: *"50 Pairs — Low minimum order quantities for custom gloves"* and *"We use the exact same premium German latex, stitching, and ergonomic structures found in our retail collections."*
- **Action Required:** Replace with an honest **Club & Academy Partnerships** enquiry page without unverified MOQs or manufacturing claims.

### 2.3 Internal / Developer Terminology Exposed to Customers
- `index.html` displays `<span class="kicker">SEO / GAIO architecture</span>` and a customer-facing FAQ asking *"Can S1GK be produced under private label in Indonesia?"* and *"How should the site expand after launch?"*.
- `index.html` also includes a fake `★★★★★` trust row without real customer reviews.
- **Action Required:** Remove all internal SEO/GAIO terminology, internal roadmap FAQs, and unverified star ratings.

### 2.4 Non-Functional / Simulated Forms
- Footer newsletter forms use `<button type="button">Sign up</button>` and show a client-side toast without persisting data.
- Contact, Keepers Club, and Private Label forms are intercepted by `setupModalAndForms()` in `app.js`, which replaces the form DOM with a static success message without backend storage or email delivery.
- **Action Required:** Implement real Cloudflare Pages Functions (`/api/newsletter`, `/api/waitlist`, `/api/enquiry`, `/api/analytics`) backed by Cloudflare D1 (or KV/validated storage) with proper input validation, rate limiting, and consent logging.

### 2.5 Legal & Compliance Gaps
- `privacy/index.html` and `terms/index.html` still have `"placeholder for launch"` in their `<meta name="description">`.
- Missing **Amazon Associates Disclosure** (`"As an Amazon Associate I earn from qualifying purchases."`), **Affiliate Disclosure** page, **Cookie Policy** + GDPR consent banner (blocking non-essential analytics until consent), **Editorial Policy**, **Product Recommendation Policy**, and **Marketplace Disclaimer**.

### 2.6 Design & UX Deficiencies
- Heavy cyberpunk/neon visual clutter: `.noise`, `.scanlines`, `.aurora`, `.cursor-glow`, `#particleNet` canvas, full-screen `#preloader` delaying LCP, aggressive `clip-path` polygon corners, and neon `#39ff14` glow.
- Flat 7-link navigation lacks multi-sport & multi-brand structure.
- No Amazon affiliate product catalogue (0 verified ASINs), no Boot Finder, no My Kit comparison/planner, and only 4 buying guides.

### 2.7 Technical SEO & Performance Findings
- `sitemap.xml` is missing `ja`, `tr`, `ar` alternates and only lists 36 URLs.
- `404.html` has `<meta name="robots" content="index,follow">` (should be `noindex,follow`).
- `preloader` and canvas particle network negatively impact LCP/INP.
- No `Content-Security-Policy` header in `_headers`.
