import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE_URL = 'https://www.s1gk.com';
const TRACKING_ID = 'xelarindo-20';
const TODAY = '2026-11-27';

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
const originals = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/originals.json'), 'utf8'));
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/brands.json'), 'utf8'));
const guides = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/guides.json'), 'utf8'));

const ALL_LANGS = ['en', 'nl', 'de', 'fr', 'es', 'it', 'pt', 'el', 'sv', 'da', 'no', 'fi', 'id', 'zh-Hant', 'zh-Hans', 'ja', 'tr', 'ar'];

const MEGA_MENU = [
  {
    id: 'goalkeeping',
    label: 'Goalkeeping',
    href: '/goalkeeping/',
    promo: { title: 'Goalkeeper Glove Finder', text: 'Match your cut, latex, and finger protection to your pitch.', href: '/glove-finder/', cta: 'Launch Glove Finder' },
    cols: [
      {
        heading: 'Goalkeeper Gloves',
        links: [
          ['All Goalkeeper Equipment', '/goalkeeping/'],
          ['Goalkeeper Gloves', '/gloves/'],
          ['Match Gloves', '/goalkeeping/match-gloves/'],
          ['Training Gloves', '/goalkeeping/training-gloves/'],
          ['Junior Goalkeeper Gloves', '/goalkeeping/junior-goalkeeper-gloves/'],
          ['Finger Protection Gloves', '/goalkeeping/finger-protection-gloves/']
        ]
      },
      {
        heading: 'Cuts & Conditions',
        links: [
          ['Wet Weather Gloves', '/goalkeeping/wet-weather-gloves/'],
          ['Artificial Grass Gloves', '/goalkeeping/artificial-grass-gloves/'],
          ['Negative Cut Gloves', '/goalkeeping/negative-cut-gloves/'],
          ['Roll Finger Gloves', '/goalkeeping/roll-finger-gloves/'],
          ['Hybrid Cut Gloves', '/goalkeeping/hybrid-cut-gloves/'],
          ['Flat Palm Gloves', '/goalkeeping/flat-palm-gloves/']
        ]
      },
      {
        heading: 'Protection & Gear',
        links: [
          ['Goalkeeper Jerseys', '/goalkeeping/goalkeeper-jerseys/'],
          ['Goalkeeper Shorts', '/goalkeeping/goalkeeper-shorts/'],
          ['Goalkeeper Trousers', '/goalkeeping/goalkeeper-trousers/'],
          ['Padded Protection', '/goalkeeping/padded-protection/'],
          ['Glove Care & Bags', '/goalkeeping/glove-care/'],
          ['Goalkeeper Training Equipment', '/goalkeeping/goalkeeper-training-equipment/']
        ]
      }
    ]
  },
  {
    id: 'football',
    label: 'Football',
    href: '/football/',
    promo: { title: 'Football Boot Finder', text: 'Select FG, AG, TF, or IC soleplates safely by surface.', href: '/boot-finder/', cta: 'Launch Boot Finder' },
    cols: [
      {
        heading: 'Match & Pitch',
        links: [
          ['All Football Gear', '/football/'],
          ['Football Boots', '/footwear/'],
          ['Football Jerseys', '/football/football-jerseys/'],
          ['Football Shorts', '/football/football-shorts/'],
          ['Football Socks', '/football/football-socks/']
        ]
      },
      {
        heading: 'Equipment',
        links: [
          ['Shin Guards', '/football/shin-guards/'],
          ['Footballs', '/football/footballs/'],
          ['Teamwear', '/football/teamwear/'],
          ['Training Equipment', '/football/training-equipment/'],
          ['Coaching Equipment', '/football/coaching-equipment/']
        ]
      },
      {
        heading: 'Explore',
        links: [
          ['Junior Equipment', '/junior/'],
          ['Academy Level', '/levels/academy/'],
          ['Match Level', '/levels/match/'],
          ['Elite Level', '/levels/elite/']
        ]
      }
    ]
  },
  {
    id: 'sportswear',
    label: 'Sportswear',
    href: '/sportswear/',
    promo: { title: 'All-Weather Layering', text: 'Moisture-wicking base layers, compression, and training pants.', href: '/guides/cold-weather-football-training-clothing/', cta: 'Read Layering Guide' },
    cols: [
      {
        heading: 'By Athlete',
        links: [
          ['All Sportswear', '/sportswear/'],
          ["Men's Sportswear", '/sportswear/mens-sportswear/'],
          ["Women's Sportswear", '/sportswear/womens-sportswear/'],
          ['Junior Sportswear', '/sportswear/junior-sportswear/']
        ]
      },
      {
        heading: 'Tops & Layers',
        links: [
          ['Training Shirts', '/sportswear/training-shirts/'],
          ['Performance Shirts', '/sportswear/performance-shirts/'],
          ['Compression Wear', '/sportswear/compression-wear/'],
          ['Base Layers', '/sportswear/base-layers/'],
          ['Sports Bras', '/sportswear/sports-bras/']
        ]
      },
      {
        heading: 'Bottoms & Outerwear',
        links: [
          ['Training Shorts', '/sportswear/training-shorts/'],
          ['Tracksuits', '/sportswear/tracksuits/'],
          ['Training Jackets', '/sportswear/training-jackets/'],
          ['Sports Leggings', '/sportswear/sports-leggings/'],
          ['Fitness & Running Clothing', '/sportswear/fitness-clothing/']
        ]
      }
    ]
  },
  {
    id: 'footwear',
    label: 'Footwear',
    href: '/footwear/',
    promo: { title: 'Surface Safety First', text: 'Compare FG, AG, SG, TF, and IC soleplates before buying.', href: '/guides/choosing-football-boots-by-playing-surface/', cta: 'Read Boot Guide' },
    cols: [
      {
        heading: 'Football Boots',
        links: [
          ['All Footwear', '/footwear/'],
          ['Firm Ground Football Boots', '/footwear/firm-ground-football-boots/'],
          ['Soft Ground Football Boots', '/footwear/soft-ground-football-boots/'],
          ['Artificial Ground Boots', '/footwear/artificial-ground-football-boots/'],
          ['Multi-Ground Boots', '/footwear/multi-ground-football-boots/']
        ]
      },
      {
        heading: 'Turf, Futsal & Junior',
        links: [
          ['Turf Football Shoes', '/footwear/turf-football-shoes/'],
          ['Indoor Football Shoes', '/footwear/indoor-football-shoes/'],
          ['Futsal Shoes', '/footwear/futsal-shoes/'],
          ['Junior Footwear', '/footwear/junior-footwear/']
        ]
      },
      {
        heading: 'Running & Gym',
        links: [
          ['Running Shoes', '/footwear/running-shoes/'],
          ['Gym Shoes', '/footwear/gym-shoes/'],
          ['Cross-Training Shoes', '/footwear/cross-training-shoes/'],
          ['Lifestyle Sneakers', '/footwear/lifestyle-sneakers/']
        ]
      }
    ]
  },
  {
    id: 'apparel',
    label: 'Apparel',
    href: '/apparel/',
    promo: { title: 'S1GK Originals', text: 'Preview our forthcoming proprietary lifestyle & match collection.', href: '/originals/', cta: 'Explore Originals' },
    cols: [
      {
        heading: 'Collections',
        links: [
          ['All Apparel', '/apparel/'],
          ["Men's Apparel", '/apparel/mens-apparel/'],
          ["Women's Apparel", '/apparel/womens-apparel/'],
          ['Junior Apparel', '/apparel/junior-apparel/'],
          ['Sports Lifestyle Clothing', '/apparel/sports-lifestyle-clothing/']
        ]
      },
      {
        heading: 'Tops & Fleece',
        links: [
          ['T-Shirts', '/apparel/t-shirts/'],
          ['Polo Shirts', '/apparel/polo-shirts/'],
          ['Hoodies', '/apparel/hoodies/'],
          ['Sweatshirts', '/apparel/sweatshirts/'],
          ['Jackets', '/apparel/jackets/']
        ]
      },
      {
        heading: 'Bottoms & Headwear',
        links: [
          ['Joggers', '/apparel/joggers/'],
          ['Tracksuits', '/apparel/tracksuits/'],
          ['Shorts', '/apparel/shorts/'],
          ['Caps', '/apparel/caps/'],
          ['Beanies', '/apparel/beanies/']
        ]
      }
    ]
  },
  {
    id: 'accessories',
    label: 'Accessories',
    href: '/accessories/',
    promo: { title: 'Build Your My Kit', text: 'Save gloves, boots, and training gear in one planner.', href: '/my-kit/', cta: 'Open My Kit' },
    cols: [
      {
        heading: 'Bags & Socks',
        links: [
          ['All Accessories', '/accessories/'],
          ['Sports Bags', '/accessories/sports-bags/'],
          ['Goalkeeper Glove Bags', '/accessories/goalkeeper-glove-bags/'],
          ['Backpacks', '/accessories/backpacks/'],
          ['Grip Socks', '/accessories/grip-socks/'],
          ['Sports Socks', '/accessories/sports-socks/']
        ]
      },
      {
        heading: 'Training & Protection',
        links: [
          ['Agility Ladders', '/accessories/agility-ladders/'],
          ['Training Cones', '/accessories/training-cones/'],
          ['Rebounders', '/accessories/rebounders/'],
          ['Resistance Bands', '/accessories/resistance-bands/'],
          ['Protective Equipment', '/accessories/protective-equipment/']
        ]
      },
      {
        heading: 'Matchday Essentials',
        links: [
          ['Water Bottles', '/accessories/water-bottles/'],
          ['Sports Tape', '/accessories/sports-tape/'],
          ['Recovery Equipment', '/accessories/recovery-equipment/'],
          ['Fitness Accessories', '/accessories/fitness-accessories/']
        ]
      }
    ]
  }
];

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function writePage(relPath, html) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html, 'utf8');
}

function amazonUrl(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${TRACKING_ID}`;
}

function productCardHtml(p) {
  const specs = [p.ageGroup, p.skillLevel, p.gloveCut || p.soleType || p.productType].filter(Boolean).slice(0, 3);
  return `<article class="product-card">
  <div class="product-visual">
    <div class="product-placeholder-spec">
      <span class="product-brand-pill">${esc(p.brand)}</span>
      <div>
        <strong>${esc(p.model)}</strong>
        <div class="product-asin-note">Verified ASIN: ${esc(p.asin)} · Amazon.com</div>
      </div>
    </div>
  </div>
  <div class="product-body">
    <h3><a href="/products/${esc(p.slug)}/">${esc(p.name)}</a></h3>
    <div class="product-specs-row">${specs.map(s => `<span class="spec-tag">${esc(s)}</span>`).join('')}</div>
    <p class="product-desc">${esc(p.editorialDescription)}</p>
  </div>
  <div class="product-foot">
    <div class="product-cta-row">
      <a class="btn btn-primary btn-sm" href="${amazonUrl(p.asin)}" data-asin="${esc(p.asin)}" data-product-id="${esc(p.id)}" data-brand="${esc(p.brand)}" data-category="${esc(p.primaryCategory)}" rel="sponsored noopener noreferrer" target="_blank">Check Price on Amazon</a>
      <button class="btn btn-secondary btn-sm" type="button" data-save-kit="${esc(p.id)}">Save</button>
      <button class="btn btn-ghost btn-sm" type="button" data-compare-kit="${esc(p.id)}" title="Compare">⇄</button>
    </div>
    <span class="affiliate-micro">Sold by Amazon · As an Amazon Associate I earn from qualifying purchases.</span>
  </div>
</article>`;
}

function originalCardHtml(o) {
  return `<article class="product-card">
  <div class="product-visual">
    <img src="${esc(o.image)}" alt="${esc(o.name)} concept render" loading="lazy" width="520" height="380">
  </div>
  <div class="product-body">
    <span class="product-brand-pill">Concept Render · Coming Soon</span>
    <h3><a href="${esc(o.slug)}">${esc(o.name)}</a></h3>
    <p class="product-desc">${esc(o.description)}</p>
  </div>
  <div class="product-foot">
    <a class="btn btn-secondary btn-sm" href="${esc(o.slug)}">View Concept &amp; Join Waitlist</a>
  </div>
</article>`;
}

function renderShell({ title, description, canonicalPath, bodyHtml, extraJsonLd = [], robots = 'index,follow,max-image-preview:large', includeHreflang = false }) {
  const canonical = `${SITE_URL}${canonicalPath}`;
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'S1GK',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/svg/s1gk-logo.svg`,
    slogan: 'Own the Box. Goalkeeper DNA. Athlete Mentality.',
    description: 'International goalkeeper-first sports equipment, football boots, sportswear, and lifestyle apparel destination.',
    sameAs: ['https://www.instagram.com/s1gk', 'https://www.tiktok.com/@s1gk', 'https://www.youtube.com/@s1gk']
  };
  const siteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'S1GK',
    url: `${SITE_URL}/`,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
  const allJsonLd = [orgJsonLd, siteJsonLd, ...extraJsonLd];

  const hreflangTags = includeHreflang
    ? `<link rel="alternate" hreflang="x-default" href="${canonical}">\n` +
      ALL_LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${canonical}?lang=${l}">`).join('\n')
    : '';

  const megaMenuHtml = MEGA_MENU.map(m => `
    <div class="mega-item">
      <button class="mega-trigger" type="button" aria-expanded="false">${esc(m.label)} ▾</button>
      <div class="mega-panel" role="region" aria-label="${esc(m.label)} menu">
        <div class="mega-grid">
          ${m.cols.map(c => `<div class="mega-col"><h4>${esc(c.heading)}</h4>${c.links.map(([lbl, href]) => `<a href="${href}">${esc(lbl)}</a>`).join('')}</div>`).join('')}
          <div class="mega-promo">
            <div><span class="kicker">S1GK Lab</span><strong>${esc(m.promo.title)}</strong><p>${esc(m.promo.text)}</p></div>
            <a class="btn btn-primary btn-sm" href="${m.promo.href}">${esc(m.promo.cta)}</a>
          </div>
        </div>
      </div>
    </div>`).join('');

  const mobileGroupsHtml = MEGA_MENU.map(m => `
    <div class="mobile-nav-group">
      <h4>${esc(m.label)}</h4>
      <div class="mobile-nav-links">
        ${m.cols.flatMap(c => c.links).map(([lbl, href]) => `<a href="${href}">${esc(lbl)}</a>`).join('')}
      </div>
    </div>`).join('') + `
    <div class="mobile-nav-group">
      <h4>Explore S1GK</h4>
      <div class="mobile-nav-links">
        <a href="/brands/">Brands</a>
        <a href="/deals/">Editor's Picks</a>
        <a href="/new-arrivals/">New Arrivals</a>
        <a href="/guides/">Keeper Academy</a>
        <a href="/glove-finder/">Glove Finder</a>
        <a href="/boot-finder/">Boot Finder</a>
        <a href="/my-kit/">My Kit</a>
        <a href="/originals/">S1GK Originals</a>
        <a href="/keepers-club/">Keepers Club</a>
        <a href="/partnerships/">Club Partnerships</a>
        <a href="/about/">About S1GK</a>
        <a href="/contact/">Contact</a>
      </div>
    </div>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${hreflangTags}
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#0a0c0f">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE_URL}/assets/img/editorial/hero-goalkeeper-action.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="/assets/css/styles.css?v=20261127">
${allJsonLd.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<div class="announcement-bar">
  <div class="wrap announcement-inner">
    <div class="announcement-msg"><span class="announcement-dot" aria-hidden="true"></span><span>Own the Box. · Goalkeeper DNA. Athlete Mentality.</span></div>
    <div class="utility-controls">
      <label for="marketplaceSelect" class="sr-only">Amazon Marketplace</label>
      <select id="marketplaceSelect" class="utility-select" aria-label="Amazon Marketplace"></select>
      <div id="langMount"></div>
    </div>
  </div>
</div>
<header class="site-header" aria-label="Primary navigation">
  <div class="wrap nav-bar">
    <a class="logo" href="/"><img src="/assets/img/brand/s1gk-tagline.png" alt="S1GK — Own the Box" width="140" height="36"></a>
    <nav class="mega-nav" aria-label="Main navigation">
      ${megaMenuHtml}
      <a class="mega-link-top" href="/brands/">Brands</a>
      <a class="mega-link-top" href="/guides/">Keeper Academy</a>
      <a class="mega-link-top" href="/originals/">Originals</a>
    </nav>
    <div class="nav-actions">
      <button class="icon-btn" id="searchBtn" type="button" aria-label="Search S1GK">Search</button>
      <a class="icon-btn" href="/my-kit/" aria-label="My Kit">My Kit <span class="kit-count-badge" id="kitBadge">0</span></a>
      <button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu">Menu</button>
    </div>
  </div>
</header>
<div class="mobile-drawer" aria-hidden="true" role="dialog" aria-label="Mobile navigation">
  <div class="drawer-header">
    <strong>S1GK Navigation</strong>
    <button class="icon-btn" type="button" data-close aria-label="Close menu">Close ×</button>
  </div>
  ${mobileGroupsHtml}
</div>
<div class="search-drawer" aria-hidden="true" role="dialog" aria-label="Search S1GK">
  <div class="drawer-header">
    <strong>Search S1GK Catalogue &amp; Keeper Academy</strong>
    <button class="icon-btn" type="button" data-close aria-label="Close search">Close ×</button>
  </div>
  <div class="wrap" style="max-width:760px;">
    <input id="siteSearch" class="input" type="search" placeholder="Search Reusch, Uhlsport, Puma, ASIN, glove sizing…">
    <div id="searchResults" style="display:grid;gap:0.75rem;margin-top:1rem;"></div>
  </div>
</div>
<main id="main">
${bodyHtml}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="affiliate-disclosure-box">
      <strong>Amazon Associates Disclosure:</strong> As an Amazon Associate I earn from qualifying purchases. All third-party products featured in the S1GK catalogue are sold and fulfilled by Amazon or its applicable sellers, who handle checkout, pricing, shipping, returns, and customer service. S1GK Originals are forthcoming concept designs not yet available for order. <a href="/affiliate-disclosure/" style="color:var(--accent);text-decoration:underline;">Read full Affiliate Disclosure</a>.
    </div>
    <div class="footer-grid">
      <div>
        <img src="/assets/img/brand/s1gk-tagline.png" alt="S1GK" width="140" height="36" style="margin-bottom:0.75rem;">
        <p style="color:var(--muted);font-size:0.88rem;margin:0 0 1rem;">Own the Box. Goalkeeper DNA. Athlete Mentality. International goalkeeper, football, footwear, sportswear &amp; apparel platform.</p>
        <form class="newsletter-form" style="display:grid;gap:0.5rem;">
          <input class="input" type="email" name="email" required placeholder="Join Keepers Club (Email)" aria-label="Email address">
          <label style="font-size:0.74rem;color:var(--muted);display:flex;gap:0.4rem;align-items:flex-start;">
            <input type="checkbox" name="consent" required style="margin-top:3px;">
            <span>I agree to receive S1GK Keepers Club emails (<a href="/privacy/" style="color:var(--accent);">Privacy Policy</a>).</span>
          </label>
          <button class="btn btn-primary btn-sm" type="submit">Join Keepers Club</button>
        </form>
      </div>
      <div>
        <h4>Categories</h4>
        <a href="/goalkeeping/">Goalkeeping</a>
        <a href="/football/">Football</a>
        <a href="/sportswear/">Sportswear</a>
        <a href="/footwear/">Footwear</a>
        <a href="/apparel/">Apparel</a>
        <a href="/accessories/">Accessories</a>
        <a href="/junior/">Junior Equipment</a>
      </div>
      <div>
        <h4>Tools &amp; Discovery</h4>
        <a href="/brands/">Brands Directory</a>
        <a href="/deals/">Editor's Picks</a>
        <a href="/new-arrivals/">New Arrivals</a>
        <a href="/glove-finder/">Glove Finder</a>
        <a href="/boot-finder/">Boot Finder</a>
        <a href="/my-kit/">My Kit Planner</a>
      </div>
      <div>
        <h4>Academy &amp; Brand</h4>
        <a href="/guides/">Keeper Academy (50 Guides)</a>
        <a href="/originals/">S1GK Originals (Coming Soon)</a>
        <a href="/keepers-club/">Keepers Club</a>
        <a href="/partnerships/">Club Partnerships</a>
        <a href="/about/">About S1GK</a>
        <a href="/contact/">Contact</a>
      </div>
      <div>
        <h4>Legal &amp; Policies</h4>
        <a href="/affiliate-disclosure/">Affiliate Disclosure</a>
        <a href="/privacy/">Privacy Policy</a>
        <a href="/cookies/">Cookie Policy</a>
        <a href="/terms/">Terms of Use</a>
        <a href="/editorial-policy/">Editorial Policy</a>
        <a href="/recommendation-policy/">Recommendation Policy</a>
        <a href="/marketplace-disclaimer/">Marketplace Disclaimer</a>
      </div>
    </div>
    <div class="subfooter">
      <span>© 2026 S1GK. Own the Box. All rights reserved.</span>
      <span><a href="/sitemap.xml">Sitemap</a> · <a href="/llms.txt">llms.txt</a> · <a href="#" onclick="window.S1GK_CONSENT && window.S1GK_CONSENT.openPreferences(); return false;">Cookie Settings</a></span>
    </div>
  </div>
</footer>
<script src="/assets/js/affiliate.js?v=20261127" defer></script>
<script src="/assets/js/consent.js?v=20261127" defer></script>
<script src="/assets/js/mykit.js?v=20261127" defer></script>
<script src="/assets/js/finders.js?v=20261127" defer></script>
<script src="/assets/js/i18n.js?v=20261127" defer></script>
<script src="/assets/js/app.js?v=20261127" defer></script>
</body>
</html>`;
}

// 1. Build Flagship Homepage
const featuredGloves = catalog.filter(p => p.primaryCategory === 'goalkeeping').slice(0, 4);
const featuredBoots = catalog.filter(p => p.primaryCategory === 'footwear').slice(0, 4);
const featuredSportswear = catalog.filter(p => p.primaryCategory === 'sportswear').slice(0, 4);
const gearPickSchedulePath = path.join(ROOT, 'data/gear-pick-schedule.json');
const gearPickSchedule = fs.existsSync(gearPickSchedulePath) ? JSON.parse(fs.readFileSync(gearPickSchedulePath, 'utf8')) : null;
const defaultPickId = gearPickSchedule?.schedule?.[0]?.productId;
const gearPickDefault = catalog.find(p => p.id === defaultPickId) || featuredGloves[0] || catalog[0];
const gearPickSpecs = [
  gearPickDefault.brand,
  gearPickDefault.productType,
  gearPickDefault.gloveCut || gearPickDefault.soleType || gearPickDefault.skillLevel,
  ...(gearPickDefault.playingSurface || []).slice(0, 2)
].filter(Boolean);

const homeBody = `
<section class="hero">
  <div class="hero-media"><img src="/assets/img/editorial/hero-goalkeeper-action.jpg" alt="Goalkeeper making a diving save under stadium floodlights" width="1600" height="900" fetchpriority="high"></div>
  <div class="wrap hero-content">
    <span class="kicker">Goalkeeper DNA. Athlete Mentality.</span>
    <h1>Own The <span>Box.</span></h1>
    <p class="hero-lead">International goalkeeper-first equipment platform. Discover verified match gloves, turf protection, football boots, performance sportswear, and 50+ Keeper Academy guides.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="/gloves/">Shop Goalkeeper Gloves</a>
      <a class="btn btn-secondary" href="/footwear/">Shop Football Boots</a>
      <a class="btn btn-ghost" href="/glove-finder/">Launch Glove Finder</a>
    </div>
    <div class="hero-meta">
      <span><strong>${catalog.length}</strong> Verified Amazon Products</span>
      <span><strong>${brands.length}</strong> Leading Sports Brands</span>
      <span><strong>${guides.length}</strong> Keeper Academy Guides</span>
    </div>
  </div>
</section>

<section class="gear-pick-section" id="gearPickSection" aria-label="Own The Box Gear Pick of the Day">
  <div class="wrap">
    <div class="gear-pick-card" id="gearPickCard">
      <div class="gear-pick-visual" id="gearPickVisual">
        <div class="gear-pick-badge-row">
          <span class="gear-pick-live-pill">OWN THE BOX · GEAR PICK OF THE DAY</span>
          <span class="spec-tag" id="gearPickSlotTag">Goalkeeper Equipment</span>
        </div>
        ${gearPickDefault.authorizedImageUrl
          ? `<img src="${esc(gearPickDefault.authorizedImageUrl)}" alt="${esc(gearPickDefault.name)}" loading="eager">`
          : `<div style="padding:1.25rem 0;">
              <span class="product-brand-pill">${esc(gearPickDefault.brand)}</span>
              <h3 style="margin:0.75rem 0 0.25rem;font-size:1.35rem;">${esc(gearPickDefault.model)}</h3>
              <p class="product-asin-note" style="margin:0;">Verified ASIN: ${esc(gearPickDefault.asin)} · Authorized photo pending Creators API</p>
            </div>`
        }
        <div class="product-asin-note" id="gearPickRotationMeta">Rotates daily at 00:00 Europe/Amsterdam · 30-day verified rotation</div>
      </div>
      <div class="gear-pick-body">
        <span class="kicker" id="gearPickKicker">${esc(gearPickDefault.brand)} · ${esc(gearPickDefault.productType)}</span>
        <h2 id="gearPickTitle"><a href="/products/${esc(gearPickDefault.slug)}/">${esc(gearPickDefault.name)}</a></h2>
        <p class="gear-pick-guidance" id="gearPickGuidance">${esc(gearPickDefault.buyingAdvice || gearPickDefault.editorialDescription)}</p>
        <div class="gear-pick-specs" id="gearPickSpecs">
          ${gearPickSpecs.map(s => `<span class="spec-tag">${esc(s)}</span>`).join('')}
        </div>
        <div class="gear-pick-actions" id="gearPickActions">
          <a class="btn btn-primary" id="gearPickCta" href="${amazonUrl(gearPickDefault.asin)}" data-asin="${esc(gearPickDefault.asin)}" data-product-id="${esc(gearPickDefault.id)}" data-brand="${esc(gearPickDefault.brand)}" data-category="${esc(gearPickDefault.primaryCategory)}" data-gear-pick="true" rel="sponsored noopener noreferrer" target="_blank">CHECK PRICE ON AMAZON</a>
          <a class="btn btn-secondary" id="gearPickDetails" href="/products/${esc(gearPickDefault.slug)}/">Full Specs &amp; Sizing</a>
          <button class="btn btn-ghost" id="gearPickSave" type="button" data-save-kit="${esc(gearPickDefault.id)}">Save to My Kit</button>
        </div>
        <div class="gear-pick-disclosure">
          <span id="gearPickDisclosure">Sold by Amazon · As an Amazon Associate I earn from qualifying purchases.</span>
          <a href="/affiliate-disclosure/">Affiliate Disclosure</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <div><span class="kicker">Shop by Sport &amp; Category</span><h2>Built From the Goal Out</h2></div>
      <a class="btn btn-ghost btn-sm" href="/products/">View Full Catalogue</a>
    </div>
    <div class="grid-3">
      <a class="editorial-card" href="/goalkeeping/"><img src="/assets/img/editorial/hero-goalkeeper-action.jpg" alt="Goalkeeping equipment" loading="lazy"><div class="editorial-card-body"><span class="kicker">Core Specialty</span><h3>Goalkeeping</h3><p>Match gloves, turf training gloves, padded protection, and glove care.</p></div></a>
      <a class="editorial-card" href="/footwear/"><img src="/assets/img/editorial/editorial-football-boots.jpg" alt="Football boots on natural grass" loading="lazy"><div class="editorial-card-body"><span class="kicker">Pitch &amp; Court</span><h3>Football Boots &amp; Footwear</h3><p>FG, AG, futsal indoor shoes, and conditioning running footwear.</p></div></a>
      <a class="editorial-card" href="/sportswear/"><img src="/assets/img/editorial/editorial-sportswear-training.jpg" alt="Athletes training in sportswear" loading="lazy"><div class="editorial-card-body"><span class="kicker">Training &amp; Lifestyle</span><h3>Sportswear &amp; Apparel</h3><p>Compression base layers, training jerseys, tapered pants, and bags.</p></div></a>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head">
      <div><span class="kicker">Featured Goalkeeper Gloves</span><h2>Grip. Control. Protection.</h2></div>
      <a class="btn btn-secondary btn-sm" href="/gloves/">All Goalkeeper Gloves</a>
    </div>
    <div class="grid-4">${featuredGloves.map(productCardHtml).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <div><span class="kicker">Featured Footwear</span><h2>Boots &amp; Conditioning Shoes</h2></div>
      <a class="btn btn-secondary btn-sm" href="/footwear/">All Footwear</a>
    </div>
    <div class="grid-4">${featuredBoots.map(productCardHtml).join('')}</div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head">
      <div><span class="kicker">Trending Sportswear &amp; Gear</span><h2>Training &amp; Matchday Kit</h2></div>
      <a class="btn btn-secondary btn-sm" href="/sportswear/">All Sportswear</a>
    </div>
    <div class="grid-4">${featuredSportswear.map(productCardHtml).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <div><span class="kicker">Collections by Athlete</span><h2>Men's, Women's &amp; Junior</h2></div>
    </div>
    <div class="grid-3">
      <a class="card" href="/sportswear/mens-sportswear/"><span class="kicker">Men</span><h3>Men's Performance</h3><p style="color:var(--muted);">Adult match gloves, FG/AG boots, training tops, and conditioning footwear.</p></a>
      <a class="editorial-card" href="/sportswear/womens-sportswear/"><img src="/assets/img/editorial/editorial-women-football.jpg" alt="Female goalkeeper in training" loading="lazy"><div class="editorial-card-body"><span class="kicker">Women</span><h3>Women's Collections</h3><p>Women's-last football boots, running shoes, and negative-cut gloves.</p></div></a>
      <a class="card" href="/junior/"><span class="kicker">Junior</span><h3>Junior &amp; Youth Gear</h3><p style="color:var(--muted);">Youth-proportioned gloves, FG/AG junior boots, futsal shoes, and academy pants.</p></div></a>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head">
      <div><span class="kicker">Featured Brands</span><h2>Trusted Equipment Makers</h2></div>
      <a class="btn btn-ghost btn-sm" href="/brands/">All Brands</a>
    </div>
    <div class="grid-4">
      ${brands.slice(0, 8).map(b => `<a class="card" href="/brands/${b.slug}/"><span class="kicker">${esc(b.country)}</span><h3>${esc(b.name)}</h3><p style="color:var(--muted);font-size:0.86rem;">${esc(b.specialization)}</p></a>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid-2">
      <div class="finder-panel">
        <span class="kicker">Interactive Tool</span>
        <h2>Goalkeeper Glove Finder</h2>
        <p style="color:var(--muted);">Match verified gloves to your age group, surface, cut, and protection needs.</p>
        <a class="btn btn-primary" href="/glove-finder/">Open Glove Finder</a>
      </div>
      <div class="finder-panel">
        <span class="kicker">Interactive Tool</span>
        <h2>Football Boot Finder</h2>
        <p style="color:var(--muted);">Find safe soleplates (FG/AG/IC) for your playing surface and foot width.</p>
        <a class="btn btn-primary" href="/boot-finder/">Open Boot Finder</a>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head">
      <div><span class="kicker">Keeper Academy</span><h2>50 Original Buying &amp; Training Guides</h2></div>
      <a class="btn btn-secondary btn-sm" href="/guides/">Explore All 50 Guides</a>
    </div>
    <div class="grid-3">
      ${guides.slice(0, 6).map(g => `<a class="card" href="/guides/${g.slug}/"><span class="kicker">${esc(g.category)}</span><h3>${esc(g.title)}</h3><p style="color:var(--muted);font-size:0.86rem;">${esc(g.summary)}</p></a>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid-2">
      <div class="card">
        <span class="kicker">Forthcoming Collection</span>
        <h2>S1GK Originals (Coming Soon)</h2>
        <p style="color:var(--muted);">Explore our 13 proprietary goalkeeper glove, apparel, and accessory concepts in development. Join the waitlist for early-access launch updates—no pre-orders accepted yet.</p>
        <a class="btn btn-secondary" href="/originals/">Preview S1GK Originals</a>
      </div>
      <div class="card">
        <span class="kicker">Clubs &amp; Academies</span>
        <h2>Partnership Enquiries</h2>
        <p style="color:var(--muted);">Football clubs, goalkeeper academies, coaches, and distributors can register partnership interest for future team packages and collaborations.</p>
        <a class="btn btn-secondary" href="/partnerships/">Submit Partnership Enquiry</a>
      </div>
    </div>
  </div>
</section>
`;

writePage('index.html', renderShell({
  title: 'S1GK | Goalkeeper Gloves, Football Boots, Sportswear & Gear | Own the Box',
  description: 'S1GK is an international goalkeeper-first sports platform featuring verified Amazon goalkeeper gloves, football boots, sportswear, footwear, and 50+ Keeper Academy guides.',
  canonicalPath: '/',
  bodyHtml: homeBody,
  includeHreflang: true
}));

// 2. Build All Category & Subcategory PLPs
const PLP_ROUTES = [
  { path: '/products/', title: 'All Verified Sports & Goalkeeper Products | S1GK', h1: 'All Verified Products', desc: 'Browse our complete verified Amazon catalogue across goalkeeping, football, sportswear, footwear, and accessories.', cat: '' },
  { path: '/gloves/', title: 'Goalkeeper Gloves | Reusch, Uhlsport, Adidas | S1GK', h1: 'Goalkeeper Gloves', desc: 'Compare match, training, junior, wet-weather, and finger-protection goalkeeper gloves.', cat: 'goalkeeping' },
  { path: '/goalkeeping/', title: 'All Goalkeeper Equipment | S1GK', h1: 'Goalkeeping Equipment', desc: 'Gloves, padded protection, goalkeeper trousers, bags, and training gear.', cat: 'goalkeeping' },
  { path: '/goalkeeping/match-gloves/', title: 'Match Goalkeeper Gloves | S1GK', h1: 'Match Goalkeeper Gloves', desc: 'High-grip matchday goalkeeper gloves from Reusch, Uhlsport, and Adidas.', cat: 'match-gloves' },
  { path: '/goalkeeping/training-gloves/', title: 'Training Goalkeeper Gloves | S1GK', h1: 'Training Goalkeeper Gloves', desc: 'Durable latex palms built for daily drills and high-repetition practice.', cat: 'training-gloves' },
  { path: '/goalkeeping/junior-goalkeeper-gloves/', title: 'Junior Goalkeeper Gloves | S1GK', h1: 'Junior Goalkeeper Gloves', desc: 'Youth-proportioned goalkeeper gloves for kids and academy players.', cat: 'junior-goalkeeper-gloves' },
  { path: '/goalkeeping/finger-protection-gloves/', title: 'Finger Protection Goalkeeper Gloves | S1GK', h1: 'Finger Protection Gloves', desc: 'Goalkeeper gloves with removable or integrated finger spines.', cat: 'finger-protection-gloves' },
  { path: '/goalkeeping/wet-weather-gloves/', title: 'Wet Weather Goalkeeper Gloves | S1GK', h1: 'Wet Weather Gloves', desc: 'All-weather and aqua-ready latex compounds for rainy matchdays.', cat: 'wet-weather-gloves' },
  { path: '/goalkeeping/artificial-grass-gloves/', title: 'Artificial Grass Goalkeeper Gloves | S1GK', h1: 'Artificial Grass Gloves', desc: 'Abrasion-resistant goalkeeper gloves built for 3G and 4G turf.', cat: 'artificial-grass-gloves' },
  { path: '/goalkeeping/negative-cut-gloves/', title: 'Negative Cut Goalkeeper Gloves | S1GK', h1: 'Negative Cut Gloves', desc: 'Snug internal-seam goalkeeper gloves for second-skin ball feel.', cat: 'negative-cut-gloves' },
  { path: '/goalkeeping/roll-finger-gloves/', title: 'Roll Finger Goalkeeper Gloves | S1GK', h1: 'Roll Finger Gloves', desc: 'Wrapped latex finger construction for maximum catching surface.', cat: 'goalkeeping' },
  { path: '/goalkeeping/hybrid-cut-gloves/', title: 'Hybrid Cut Goalkeeper Gloves | S1GK', h1: 'Hybrid Cut Gloves', desc: 'Combined negative and roll finger profiles.', cat: 'goalkeeping' },
  { path: '/goalkeeping/flat-palm-gloves/', title: 'Flat Palm Goalkeeper Gloves | S1GK', h1: 'Flat Palm Gloves', desc: 'Classic flat-palm cut offering roomy comfort and breathability.', cat: 'flat-palm-gloves' },
  { path: '/goalkeeping/goalkeeper-jerseys/', title: 'Goalkeeper Jerseys | S1GK', h1: 'Goalkeeper Jerseys', desc: 'Goalkeeper jerseys and padded undershirts.', cat: 'goalkeeping' },
  { path: '/goalkeeping/goalkeeper-shorts/', title: 'Goalkeeper Shorts | S1GK', h1: 'Goalkeeper Shorts', desc: 'Match and padded goalkeeper shorts.', cat: 'goalkeeping' },
  { path: '/goalkeeping/goalkeeper-trousers/', title: 'Goalkeeper Trousers & Padded Leggings | S1GK', h1: 'Goalkeeper Trousers', desc: 'Padded 3/4 leggings and goalkeeper training trousers.', cat: 'goalkeeper-trousers' },
  { path: '/goalkeeping/padded-protection/', title: 'Goalkeeper Padded Protection | S1GK', h1: 'Padded Protection', desc: 'XRD impact-absorbing undershirts, leggings, and leg guards.', cat: 'padded-protection' },
  { path: '/goalkeeping/goalkeeper-accessories/', title: 'Goalkeeper Accessories | S1GK', h1: 'Goalkeeper Accessories', desc: 'Glove bags, grip socks, and pitch essentials.', cat: 'accessories' },
  { path: '/goalkeeping/glove-care/', title: 'Goalkeeper Glove Care & Storage | S1GK', h1: 'Glove Care & Storage', desc: 'Ventilated glove bags and maintenance guides.', cat: 'goalkeeper-glove-bags' },
  { path: '/goalkeeping/goalkeeper-training-equipment/', title: 'Goalkeeper Training Equipment | S1GK', h1: 'Goalkeeper Training Equipment', desc: 'Agility ladders, footwork tools, and turf protection.', cat: 'goalkeeper-training-equipment' },
  { path: '/football/', title: 'Football Equipment & Teamwear | S1GK', h1: 'Football Equipment', desc: 'Football boots, jerseys, shin guards, and training equipment.', cat: 'football' },
  { path: '/football/football-jerseys/', title: 'Football Jerseys | S1GK', h1: 'Football Jerseys', desc: 'Breathable match and training football jerseys.', cat: 'sportswear' },
  { path: '/football/football-shorts/', title: 'Football Shorts | S1GK', h1: 'Football Shorts', desc: 'Lightweight football training and match shorts.', cat: 'sportswear' },
  { path: '/football/football-socks/', title: 'Football Socks | S1GK', h1: 'Football Socks', desc: 'Performance football and grip socks.', cat: 'accessories' },
  { path: '/football/shin-guards/', title: 'Shin Guards & Leg Sleeves | S1GK', h1: 'Shin Guards', desc: 'Protective shin guard sleeves and impact gear.', cat: 'shin-guards' },
  { path: '/football/footballs/', title: 'Match & Training Footballs | S1GK', h1: 'Footballs', desc: 'Match and training footballs.', cat: 'football' },
  { path: '/football/teamwear/', title: 'Football Teamwear | S1GK', h1: 'Football Teamwear', desc: 'Club training apparel and matchwear.', cat: 'sportswear' },
  { path: '/football/training-equipment/', title: 'Football Training Equipment | S1GK', h1: 'Training Equipment', desc: 'Speed ladders, cones, and pitch training tools.', cat: 'agility-ladders' },
  { path: '/football/coaching-equipment/', title: 'Football Coaching Equipment | S1GK', h1: 'Coaching Equipment', desc: 'Equipment for football and goalkeeper coaches.', cat: 'agility-ladders' },
  { path: '/sportswear/', title: 'Performance Sportswear | S1GK', h1: 'Sportswear', desc: 'Men’s, women’s, and junior training tops, base layers, and tracksuits.', cat: 'sportswear' },
  { path: '/sportswear/mens-sportswear/', title: "Men's Sportswear | S1GK", h1: "Men's Sportswear", desc: "Men's training shirts, base layers, and tapered pants.", cat: 'mens-sportswear' },
  { path: '/sportswear/womens-sportswear/', title: "Women's Sportswear | S1GK", h1: "Women's Sportswear", desc: "Women's athletic training gear and footwear.", cat: 'womens-sportswear' },
  { path: '/sportswear/junior-sportswear/', title: 'Junior Sportswear | S1GK', h1: 'Junior Sportswear', desc: 'Youth training pants, shirts, and academy layers.', cat: 'junior-sportswear' },
  { path: '/sportswear/training-shirts/', title: 'Training Shirts | S1GK', h1: 'Training Shirts', desc: 'Quick-dry athletic training t-shirts.', cat: 'training-shirts' },
  { path: '/sportswear/performance-shirts/', title: 'Performance Shirts | S1GK', h1: 'Performance Shirts', desc: 'Dri-FIT and technical match/training jerseys.', cat: 'performance-shirts' },
  { path: '/sportswear/compression-wear/', title: 'Compression Wear | S1GK', h1: 'Compression Wear', desc: 'Padded and unpadded compression tops and leggings.', cat: 'padded-protection' },
  { path: '/sportswear/base-layers/', title: 'Sports Base Layers | S1GK', h1: 'Base Layers', desc: 'All-season under-jersey compression layers.', cat: 'base-layers' },
  { path: '/sportswear/training-shorts/', title: 'Training Shorts | S1GK', h1: 'Training Shorts', desc: 'Athletic training shorts.', cat: 'sportswear' },
  { path: '/sportswear/tracksuits/', title: 'Tracksuits & Training Pants | S1GK', h1: 'Tracksuits', desc: 'Tapered football training pants and warm-up sets.', cat: 'sportswear' },
  { path: '/sportswear/training-jackets/', title: 'Training Jackets | S1GK', h1: 'Training Jackets', desc: 'All-weather football training jackets.', cat: 'sportswear' },
  { path: '/sportswear/sports-leggings/', title: 'Sports Leggings | S1GK', h1: 'Sports Leggings', desc: 'Compression and padded 3/4 sports leggings.', cat: 'goalkeeper-trousers' },
  { path: '/sportswear/sports-bras/', title: 'Sports Bras | S1GK', h1: 'Sports Bras', desc: 'High-support athleticwear for female players.', cat: 'sportswear' },
  { path: '/sportswear/fitness-clothing/', title: 'Fitness & Running Clothing | S1GK', h1: 'Fitness Clothing', desc: 'Gym and conditioning apparel.', cat: 'fitness-clothing' },
  { path: '/footwear/', title: 'Football Boots, Running & Indoor Footwear | S1GK', h1: 'Footwear', desc: 'Firm ground, artificial ground, futsal, running, and gym footwear.', cat: 'footwear' },
  { path: '/footwear/firm-ground-football-boots/', title: 'Firm Ground Football Boots | S1GK', h1: 'Firm Ground Football Boots', desc: 'FG and FG/AG boots for natural grass pitches.', cat: 'firm-ground-football-boots' },
  { path: '/footwear/soft-ground-football-boots/', title: 'Soft Ground Football Boots | S1GK', h1: 'Soft Ground Football Boots', desc: 'SG footwear guidance and compatible boots.', cat: 'footwear' },
  { path: '/footwear/artificial-ground-football-boots/', title: 'Artificial Ground Football Boots | S1GK', h1: 'Artificial Ground Football Boots', desc: 'AG and FG/AG boots suited for 3G/4G turf.', cat: 'artificial-ground-football-boots' },
  { path: '/footwear/multi-ground-football-boots/', title: 'Multi-Ground Football Boots | S1GK', h1: 'Multi-Ground Football Boots', desc: 'Versatile multi-surface soleplates.', cat: 'firm-ground-football-boots' },
  { path: '/footwear/turf-football-shoes/', title: 'Turf Football Shoes | S1GK', h1: 'Turf Football Shoes', desc: 'Turf-ready training shoes.', cat: 'footwear' },
  { path: '/footwear/indoor-football-shoes/', title: 'Indoor Football Shoes | S1GK', h1: 'Indoor Football Shoes', desc: 'Non-marking indoor court shoes.', cat: 'indoor-football-shoes' },
  { path: '/footwear/futsal-shoes/', title: 'Futsal Shoes | S1GK', h1: 'Futsal Shoes', desc: 'Low-profile non-marking futsal shoes.', cat: 'futsal-shoes' },
  { path: '/footwear/running-shoes/', title: 'Running Shoes | S1GK', h1: 'Running Shoes', desc: 'Road and trail running shoes for football conditioning.', cat: 'running-shoes' },
  { path: '/footwear/gym-shoes/', title: 'Gym Shoes | S1GK', h1: 'Gym Shoes', desc: 'Strength and gym conditioning footwear.', cat: 'gym-shoes' },
  { path: '/footwear/cross-training-shoes/', title: 'Cross-Training Shoes | S1GK', h1: 'Cross-Training Shoes', desc: 'Multi-directional conditioning footwear.', cat: 'cross-training-shoes' },
  { path: '/footwear/lifestyle-sneakers/', title: 'Lifestyle Sneakers | S1GK', h1: 'Lifestyle Sneakers', desc: 'Classic football-inspired street and indoor sneakers.', cat: 'lifestyle-sneakers' },
  { path: '/footwear/junior-footwear/', title: 'Junior Footwear | S1GK', h1: 'Junior Footwear', desc: 'Youth football boots and futsal shoes.', cat: 'junior-footwear' },
  { path: '/apparel/', title: 'Sports Lifestyle Apparel | S1GK', h1: 'Lifestyle Apparel', desc: 'Off-pitch hoodies, joggers, tees, and athletic lifestyle wear.', cat: 'sportswear' },
  { path: '/apparel/mens-apparel/', title: "Men's Apparel | S1GK", h1: "Men's Apparel", desc: "Men's sports lifestyle and training apparel.", cat: 'mens-sportswear' },
  { path: '/apparel/womens-apparel/', title: "Women's Apparel | S1GK", h1: "Women's Apparel", desc: "Women's sports lifestyle and training apparel.", cat: 'sportswear' },
  { path: '/apparel/junior-apparel/', title: 'Junior Apparel | S1GK', h1: 'Junior Apparel', desc: 'Youth training pants and lifestyle apparel.', cat: 'junior-apparel' },
  { path: '/apparel/t-shirts/', title: 'Sports T-Shirts | S1GK', h1: 'T-Shirts', desc: 'Athletic and lifestyle t-shirts.', cat: 'training-shirts' },
  { path: '/apparel/polo-shirts/', title: 'Polo Shirts | S1GK', h1: 'Polo Shirts', desc: 'Club and travel polo shirts.', cat: 'sportswear' },
  { path: '/apparel/hoodies/', title: 'Hoodies | S1GK', h1: 'Hoodies', desc: 'Athletic hoodies and S1GK Originals concepts.', cat: 'sportswear' },
  { path: '/apparel/sweatshirts/', title: 'Sweatshirts | S1GK', h1: 'Sweatshirts', desc: 'Training and travel sweatshirts.', cat: 'sportswear' },
  { path: '/apparel/joggers/', title: 'Joggers & Tapered Pants | S1GK', h1: 'Joggers', desc: 'Tapered football pants and lifestyle joggers.', cat: 'joggers' },
  { path: '/apparel/tracksuits/', title: 'Tracksuits | S1GK', h1: 'Tracksuits', desc: 'Matchday travel and warm-up tracksuits.', cat: 'sportswear' },
  { path: '/apparel/jackets/', title: 'Jackets | S1GK', h1: 'Jackets', desc: 'Training and stadium jackets.', cat: 'sportswear' },
  { path: '/apparel/shorts/', title: 'Shorts | S1GK', h1: 'Shorts', desc: 'Training and lifestyle shorts.', cat: 'sportswear' },
  { path: '/apparel/caps/', title: 'Caps | S1GK', h1: 'Caps', desc: 'Sun-shield goalkeeper and lifestyle caps.', cat: 'accessories' },
  { path: '/apparel/beanies/', title: 'Beanies | S1GK', h1: 'Beanies', desc: 'Winter pitchside beanies.', cat: 'accessories' },
  { path: '/apparel/sports-lifestyle-clothing/', title: 'Sports Lifestyle Clothing | S1GK', h1: 'Sports Lifestyle Clothing', desc: 'Football culture and athletic streetwear.', cat: 'sportswear' },
  { path: '/accessories/', title: 'Sports Bags, Training & Accessories | S1GK', h1: 'Accessories & Equipment', desc: 'Duffels, backpacks, glove bags, grip socks, and agility ladders.', cat: 'accessories' },
  { path: '/accessories/sports-bags/', title: 'Sports Bags & Duffels | S1GK', h1: 'Sports Bags', desc: 'Water-resistant football duffels and team bags.', cat: 'sports-bags' },
  { path: '/accessories/goalkeeper-glove-bags/', title: 'Goalkeeper Glove Bags | S1GK', h1: 'Goalkeeper Glove Bags', desc: 'Ventilated glove and boot carry bags.', cat: 'goalkeeper-glove-bags' },
  { path: '/accessories/backpacks/', title: 'Football Backpacks | S1GK', h1: 'Backpacks', desc: 'Backpacks with dedicated ball and boot compartments.', cat: 'backpacks' },
  { path: '/accessories/grip-socks/', title: 'Grip Socks | S1GK', h1: 'Grip Socks', desc: 'In-boot traction socks and S1GK Originals concepts.', cat: 'accessories' },
  { path: '/accessories/sports-socks/', title: 'Sports Socks | S1GK', h1: 'Sports Socks', desc: 'Match and training socks.', cat: 'accessories' },
  { path: '/accessories/water-bottles/', title: 'Water Bottles | S1GK', h1: 'Water Bottles', desc: 'Pitch-side hydration bottles.', cat: 'accessories' },
  { path: '/accessories/sports-tape/', title: 'Sports & Sock Tape | S1GK', h1: 'Sports Tape', desc: 'Wrist strapping and sock tape essentials.', cat: 'accessories' },
  { path: '/accessories/protective-equipment/', title: 'Protective Equipment | S1GK', h1: 'Protective Equipment', desc: 'Shin guard sleeves and impact protection.', cat: 'padded-protection' },
  { path: '/accessories/resistance-bands/', title: 'Resistance Bands | S1GK', h1: 'Resistance Bands', desc: 'Warm-up and activation bands.', cat: 'accessories' },
  { path: '/accessories/agility-ladders/', title: 'Agility Ladders | S1GK', h1: 'Agility Ladders', desc: 'Speed and footwork ladders for goalkeepers.', cat: 'agility-ladders' },
  { path: '/accessories/training-cones/', title: 'Training Cones | S1GK', h1: 'Training Cones', desc: 'Pitch markers and drill cones.', cat: 'agility-ladders' },
  { path: '/accessories/rebounders/', title: 'Goalkeeper Rebounders | S1GK', h1: 'Rebounders', desc: 'Reaction and solo training rebounders.', cat: 'agility-ladders' },
  { path: '/accessories/recovery-equipment/', title: 'Recovery Equipment | S1GK', h1: 'Recovery Equipment', desc: 'Post-match recovery essentials.', cat: 'accessories' },
  { path: '/accessories/fitness-accessories/', title: 'Fitness Accessories | S1GK', h1: 'Fitness Accessories', desc: 'Conditioning and gym accessories.', cat: 'accessories' },
  { path: '/matchwear/', title: 'Goalkeeper Matchwear & Kit | S1GK', h1: 'Goalkeeper Matchwear', desc: 'Match gloves, padded undershirts, and matchday boots.', cat: 'goalkeeping' },
  { path: '/training/', title: 'Goalkeeper & Football Training Gear | S1GK', h1: 'Training Gear', desc: 'Durable training gloves, padded leggings, agility ladders, and training apparel.', cat: 'sportswear' },
  { path: '/junior/', title: 'Junior Goalkeeper & Football Gear | S1GK', h1: 'Junior Equipment', desc: 'Youth goalkeeper gloves, junior FG/AG boots, futsal shoes, and training pants.', cat: 'junior-footwear' },
  { path: '/levels/academy/', title: 'Academy Level Goalkeeper Gear | S1GK', h1: 'Academy Level Gear', desc: 'Durable, confidence-building equipment for grassroots and academy keepers.', cat: 'goalkeeping' },
  { path: '/levels/match/', title: 'Match Level Goalkeeper Gear | S1GK', h1: 'Match Level Gear', desc: 'Game-day latex gloves, FG/AG boots, and matchday essentials.', cat: 'match-gloves' },
  { path: '/levels/elite/', title: 'Elite Level Goalkeeper Gear | S1GK', h1: 'Elite Level Gear', desc: 'Pro-grade Grip Gold X / URG 2.0 gloves and XRD impact protection.', cat: 'padded-protection' }
];

const uniqueBrands = [...new Set(catalog.map(p => p.brand))].sort();

PLP_ROUTES.forEach(r => {
  const initialMatches = catalog.filter(p => !r.cat || p.primaryCategory === r.cat || (p.secondaryCategories || []).includes(r.cat));
  const rel = r.path.replace(/^\//, '') + 'index.html';
  const isJuniorRoute = r.path.includes('junior');
  const guardianNotice = isJuniorRoute ? `
    <div class="card" style="margin-bottom:1.5rem;border-color:var(--border-accent);">
      <strong>Parent, Coach &amp; Adult Guardian Purchasing Notice (18+):</strong> Youth and junior sizing guides on S1GK are provided to help parents, coaches, and adult guardians select safe, properly fitted equipment. External Amazon checkout is intended for adults aged 18+.
    </div>` : '';
  const body = `
<section class="page-hero">
  <div class="wrap">
    <nav class="breadcrumb"><a href="/">Home</a> / <span>${esc(r.h1)}</span></nav>
    <span class="kicker">Verified Amazon Catalogue</span>
    <h1>${esc(r.h1)}</h1>
    <p class="lead">${esc(r.desc)}</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    ${guardianNotice}
    <div class="filter-bar">
      <div class="field-group"><label for="filterBrand">Brand</label><select id="filterBrand" class="select"><option value="">All Brands</option>${uniqueBrands.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join('')}</select></div>
      <div class="field-group"><label for="filterAge">Age Group</label><select id="filterAge" class="select"><option value="">All Ages</option><option value="Adult">Adult</option><option value="Junior">Junior</option></select></div>
      <div class="field-group"><label for="filterSurface">Playing Surface</label><select id="filterSurface" class="select"><option value="">All Surfaces</option><option value="Natural Grass">Natural Grass</option><option value="Artificial Grass">Artificial Grass</option><option value="Indoor Court">Indoor Court</option></select></div>
      <div class="field-group"><label for="filterCut">Glove Cut</label><select id="filterCut" class="select"><option value="">Any Cut</option><option value="negative">Negative / HN</option><option value="classic">Classic / Flat</option><option value="expanse">Expanse</option></select></div>
      <div class="field-group"><label for="filterSort">Sort By</label><select id="filterSort" class="select"><option value="featured">Editor's Picks</option><option value="brand">Brand (A–Z)</option><option value="name">Product Name (A–Z)</option></select></div>
    </div>
    <p id="catalogCount" style="color:var(--muted);margin-bottom:1rem;">${initialMatches.length} verified products</p>
    <div id="catalogGrid" class="grid-3" data-category="${esc(r.cat)}">
      ${initialMatches.map(productCardHtml).join('')}
    </div>
  </div>
</section>`;
  writePage(rel, renderShell({
    title: r.title,
    description: r.desc,
    canonicalPath: r.path,
    bodyHtml: body,
    extraJsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: r.h1, item: `${SITE_URL}${r.path}` }
      ]
    }]
  }));
});

// 3. Build 38 Verified Amazon Product Detail Pages
catalog.forEach(p => {
  const related = catalog.filter(x => (p.relatedProducts || []).includes(x.id));
  const relGuides = guides.filter(g => (p.relatedGuides || []).includes(g.slug));
  const specsRows = Object.entries(p.specifications || {}).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
  const body = `
<section class="page-hero">
  <div class="wrap">
    <nav class="breadcrumb"><a href="/">Home</a> / <a href="/${esc(p.primaryCategory)}/">${esc(p.primaryCategory)}</a> / <span>${esc(p.name)}</span></nav>
    <span class="kicker">${esc(p.brand)} · ${esc(p.productType)}</span>
    <h1>${esc(p.name)}</h1>
    <p class="lead">${esc(p.editorialDescription)}</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="grid-2">
      <div class="card">
        <div class="product-placeholder-spec" style="min-height:240px;">
          <span class="product-brand-pill">${esc(p.brand)} · Verified ASIN ${esc(p.asin)}</span>
          <div>
            <h2 style="margin-bottom:0.5rem;">${esc(p.model)}</h2>
            <p style="color:var(--muted);">Authorized Amazon product photography requires active Creators API credentials. Click below to inspect live images, sizes, and pricing directly on Amazon.com.</p>
          </div>
          <div class="product-cta-row">
            <a class="btn btn-primary" href="${amazonUrl(p.asin)}" data-asin="${esc(p.asin)}" data-product-id="${esc(p.id)}" data-brand="${esc(p.brand)}" rel="sponsored noopener noreferrer" target="_blank">Check Price on Amazon</a>
            <button class="btn btn-secondary" type="button" data-save-kit="${esc(p.id)}">Save to My Kit</button>
          </div>
          <span class="affiliate-micro">Sold by Amazon · As an Amazon Associate I earn from qualifying purchases.</span>
        </div>
      </div>
      <div class="card">
        <span class="kicker">Independent Buying Guidance</span>
        <h2>Who Should Choose This</h2>
        <p style="color:var(--text-secondary);">${esc(p.buyingAdvice)}</p>
        <div class="table-wrap" style="margin-top:1rem;">
          <table>
            <tbody>
              <tr><th>Brand</th><td>${esc(p.brand)}</td></tr>
              <tr><th>Age Group / Level</th><td>${esc(p.ageGroup)} · ${esc(p.skillLevel)}</td></tr>
              <tr><th>Available Sizes</th><td>${esc((p.sizes || []).join(', '))}</td></tr>
              <tr><th>Playing Surface</th><td>${esc((p.playingSurface || ['All-Purpose']).join(', '))}</td></tr>
              ${specsRows}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</section>
${relGuides.length ? `<section class="section section-alt"><div class="wrap"><span class="kicker">Keeper Academy</span><h2>Related Buying Guides</h2><div class="grid-3">${relGuides.map(g => `<a class="card" href="/guides/${g.slug}/"><h3>${esc(g.title)}</h3><p style="color:var(--muted);">${esc(g.summary)}</p></a>`).join('')}</div></div></section>` : ''}
${related.length ? `<section class="section"><div class="wrap"><span class="kicker">Alternatives &amp; Complements</span><h2>Pair With</h2><div class="grid-3">${related.map(productCardHtml).join('')}</div></div></section>` : ''}
`;
  const pdpSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    brand: { '@type': 'Brand', name: p.brand },
    model: p.model,
    sku: p.asin,
    description: p.editorialDescription,
    url: `${SITE_URL}/products/${p.slug}/`
  };
  writePage(`products/${p.slug}/index.html`, renderShell({
    title: `${p.name} | Specs & Buying Guide | S1GK`,
    description: p.editorialDescription,
    canonicalPath: `/products/${p.slug}/`,
    bodyHtml: body,
    extraJsonLd: [pdpSchema]
  }));
});

// 4. Build S1GK Originals Hub + 13 Preserved Concept Product Pages
originals.forEach(o => {
  const rel = o.slug.replace(/^\//, '') + 'index.html';
  const body = `
<section class="page-hero">
  <div class="wrap">
    <nav class="breadcrumb"><a href="/">Home</a> / <a href="/originals/">S1GK Originals</a> / <span>${esc(o.name)}</span></nav>
    <span class="kicker">S1GK Originals · Concept Render (Coming Soon)</span>
    <h1>${esc(o.name)}</h1>
    <p class="lead">${esc(o.description)}</p>
  </div>
</section>
<section class="section">
  <div class="wrap grid-2">
    <div class="card">
      <img src="${esc(o.image)}" alt="${esc(o.name)} concept design render" width="520" height="380" style="margin-inline:auto;">
      <p style="color:var(--muted);font-size:0.84rem;margin-top:1rem;"><strong>Notice:</strong> This is a conceptual product design render for the forthcoming S1GK Originals collection. Final specifications and retail availability will be announced at launch. No orders or payments are accepted at this stage.</p>
    </div>
    <div class="card">
      <span class="kicker">Planned Tier: ${esc(o.tier)}</span>
      <h2>Register Early-Access Interest</h2>
      <ul>${(o.plannedFeatures || []).map(f => `<li style="color:var(--text-secondary);">${esc(f)}</li>`).join('')}</ul>
      <p style="color:var(--muted);font-size:0.88rem;">Planned sizes: ${esc((o.plannedSizes || []).join(', '))}</p>
      <form class="waitlist-form" style="display:grid;gap:0.75rem;margin-top:1.25rem;">
        <input type="hidden" name="productId" value="${esc(o.id)}">
        <div class="field-group"><label for="wlName">Name</label><input id="wlName" class="input" type="text" name="name" placeholder="Your name"></div>
        <div class="field-group"><label for="wlEmail">Email</label><input id="wlEmail" class="input" type="email" name="email" required placeholder="you@example.com"></div>
        <div class="field-group"><label for="wlSize">Preferred Size</label><input id="wlSize" class="input" type="text" name="size" placeholder="e.g. Size 9 or M"></div>
        <label style="font-size:0.78rem;color:var(--muted);display:flex;gap:0.45rem;"><input type="checkbox" name="consent" required> Notify me when ${esc(o.name)} launches.</label>
        <button class="btn btn-primary" type="submit">Join S1GK Originals Waitlist</button>
      </form>
    </div>
  </div>
</section>`;
  writePage(rel, renderShell({
    title: `${o.name} (Coming Soon) | S1GK Originals`,
    description: o.description,
    canonicalPath: o.slug,
    bodyHtml: body
  }));
});

writePage('originals/index.html', renderShell({
  title: 'S1GK Originals | Forthcoming Proprietary Collection | S1GK',
  description: 'Preview the forthcoming S1GK Originals goalkeeper gloves, matchwear, compression layers, and accessories. Concept renders only—join the waitlist.',
  canonicalPath: '/originals/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>S1GK Originals</span></nav><span class="kicker">Forthcoming Proprietary Collection</span><h1>S1GK Originals</h1><p class="lead">Concept designs for our future proprietary goalkeeper gloves, sportswear, footwear, and accessories. No payments or pre-orders are taken until commercial launch.</p></div></section>
<section class="section"><div class="wrap"><div class="grid-3">${originals.map(originalCardHtml).join('')}</div></div></section>`
}));

// 5. Build Dedicated Brand Pages & Brands Directory
writePage('brands/index.html', renderShell({
  title: 'Sports & Goalkeeper Brands | S1GK',
  description: 'Explore verified goalkeeper, football boot, sportswear, and running brands at S1GK.',
  canonicalPath: '/brands/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>Brands</span></nav><span class="kicker">Brand Directory</span><h1>Featured Equipment Brands</h1><p class="lead">Independent guides and verified Amazon listings from leading goalkeeper and football brands.</p></div></section>
<section class="section"><div class="wrap"><div class="grid-3">${brands.map(b => `<a class="card" href="/brands/${b.slug}/"><span class="kicker">${esc(b.country)}</span><h2>${esc(b.name)}</h2><p style="color:var(--muted);">${esc(b.summary)}</p></a>`).join('')}</div></div></section>`
}));

brands.forEach(b => {
  const prods = catalog.filter(p => p.brand.toLowerCase().replace(/\s+/g, '-') === b.slug);
  const body = `
<section class="page-hero">
  <div class="wrap">
    <nav class="breadcrumb"><a href="/">Home</a> / <a href="/brands/">Brands</a> / <span>${esc(b.name)}</span></nav>
    <span class="kicker">${esc(b.country)} · ${esc(b.specialization)}</span>
    <h1>${esc(b.name)}</h1>
    <p class="lead">${esc(b.summary)}</p>
  </div>
</section>
<section class="section">
  <div class="wrap grid-2">
    <div class="card"><span class="kicker">Key Technologies</span><ul>${b.keyTechnologies.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="card"><span class="kicker">Buying Guidance</span><p style="color:var(--text-secondary);">${esc(b.buyingGuidance)}</p><p style="font-size:0.8rem;color:var(--muted);margin-top:1rem;">Independent editorial overview. S1GK is not an official distributor or sponsored partner of ${esc(b.name)}.</p></div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <h2>Verified ${esc(b.name)} Products on Amazon</h2>
    <div class="grid-3" style="margin-top:1.5rem;">${prods.length ? prods.map(productCardHtml).join('') : '<div class="card"><p>Verified ASINs for this brand are pending Amazon Creators API onboarding.</p></div>'}</div>
  </div>
</section>`;
  writePage(`brands/${b.slug}/index.html`, renderShell({
    title: `${b.name} Equipment & Buying Guide | S1GK`,
    description: b.summary,
    canonicalPath: `/brands/${b.slug}/`,
    bodyHtml: body,
    robots: prods.length > 0 ? 'index,follow,max-image-preview:large' : 'noindex,follow'
  }));
});

// 6. Build Interactive Tools & Discovery Pages (Glove Finder, Boot Finder, My Kit, Deals, New Arrivals)
writePage('glove-finder/index.html', renderShell({
  title: 'Interactive Goalkeeper Glove Finder | S1GK',
  description: 'Find verified goalkeeper gloves matched to your age group, surface, weather, glove cut, and finger protection needs.',
  canonicalPath: '/glove-finder/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>Glove Finder</span></nav><span class="kicker">Interactive Matching Tool</span><h1>Goalkeeper Glove Finder</h1><p class="lead">Select your playing conditions and preferences to match verified goalkeeper gloves.</p></div></section>
<section class="section"><div class="wrap">
  <form id="gloveFinderForm" class="finder-panel finder-grid">
    <div class="field-group"><label for="gfAge">Age Group</label><select id="gfAge" name="age" class="select"><option value="adult">Adult / Teen</option><option value="junior">Junior / Youth</option></select></div>
    <div class="field-group"><label for="gfSize">Glove Size</label><select id="gfSize" name="size" class="select"><option value="">Any Size</option><option>4</option><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option><option>10</option><option>11</option></select></div>
    <div class="field-group"><label for="gfSurface">Primary Surface</label><select id="gfSurface" name="surface" class="select"><option value="grass">Natural Grass</option><option value="turf">Artificial Grass (3G/4G Turf)</option></select></div>
    <div class="field-group"><label for="gfWeather">Weather Conditions</label><select id="gfWeather" name="weather" class="select"><option value="all">All-Weather</option><option value="wet">Wet / Rainy</option><option value="dry">Dry</option></select></div>
    <div class="field-group"><label for="gfCut">Preferred Cut</label><select id="gfCut" name="cut" class="select"><option value="any">Any Cut</option><option value="negative">Negative / Half-Negative</option><option value="classic">Classic / Flat Palm</option><option value="expanse">Expanse</option></select></div>
    <div class="field-group"><label for="gfProt">Finger Protection</label><select id="gfProt" name="protection" class="select"><option value="no">No Spines (Maximum Feel)</option><option value="yes">Removable Finger Spines</option></select></div>
    <div class="field-group"><label for="gfPrio">Priority</label><select id="gfPrio" name="priority" class="select"><option value="balanced">Balanced Grip &amp; Wear</option><option value="grip">Maximum Matchday Grip</option><option value="durability">Maximum Turf Durability</option></select></div>
    <div style="display:flex;align-items:flex-end;"><button class="btn btn-primary" type="submit" style="width:100%;">Find My Gloves</button></div>
  </form>
  <div id="gloveFinderResults" style="margin-top:2rem;"></div>
  <div class="card" style="margin-top:2.5rem;">
    <h2>Goalkeeper Glove Size &amp; Latex Reference</h2>
    <p style="color:var(--muted);">Measure from the tip of your middle finger to the base of your palm in centimetres and round up by 0.5–1 cm for match fit.</p>
    <div class="table-wrap" style="margin-top:1rem;">
      <table>
        <thead><tr><th>Palm-to-Tip (cm)</th><th>Glove Size</th><th>Typical Age / Fit</th><th>Recommended Cut &amp; Latex Notes</th></tr></thead>
        <tbody>
          <tr><td>14.5 – 16.0 cm</td><td>Size 4 – 5</td><td>Junior (6–9 yrs)</td><td>Flat / Expanse cut with durable Soft or Infinity latex</td></tr>
          <tr><td>16.5 – 18.0 cm</td><td>Size 6 – 7</td><td>Youth / Small Adult</td><td>Negative or Hybrid cut; consider Finger Protection for training</td></tr>
          <tr><td>18.5 – 20.0 cm</td><td>Size 8 – 9</td><td>Adult Standard</td><td>Absolutgrip / URG 2.0 / Gold X for matchday catching</td></tr>
          <tr><td>20.5 – 22.0 cm</td><td>Size 10 – 11</td><td>Adult Large</td><td>Negative or Rollfinger cut; Infinity/Soft latex for 3G/4G turf</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div></section>`
}));

writePage('boot-finder/index.html', renderShell({
  title: 'Interactive Football Boot Finder | S1GK',
  description: 'Match verified football boots and futsal shoes to your playing surface, foot width, position, and age group.',
  canonicalPath: '/boot-finder/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>Boot Finder</span></nav><span class="kicker">Interactive Matching Tool</span><h1>Football Boot Finder</h1><p class="lead">Select your playing surface, foot width, and position for safe soleplate recommendations.</p></div></section>
<section class="section"><div class="wrap">
  <form id="bootFinderForm" class="finder-panel finder-grid">
    <div class="field-group"><label for="bfSurface">Playing Surface</label><select id="bfSurface" name="surface" class="select"><option value="fg">Natural Grass (FG / FG-AG)</option><option value="ag">Artificial Turf 3G/4G (AG / FG-AG)</option><option value="turf">Astro / Short Turf (TF)</option><option value="indoor">Indoor Court / Futsal (IC)</option></select></div>
    <div class="field-group"><label for="bfPos">Position</label><select id="bfPos" name="position" class="select"><option value="gk">Goalkeeper</option><option value="outfield">Outfield Player</option></select></div>
    <div class="field-group"><label for="bfWidth">Foot Width</label><select id="bfWidth" name="width" class="select"><option value="medium">Standard / Medium</option><option value="wide">Wide Foot</option></select></div>
    <div class="field-group"><label for="bfAge">Age Group</label><select id="bfAge" name="age" class="select"><option value="adult">Adult</option><option value="junior">Junior / Youth</option></select></div>
    <div class="field-group"><label for="bfBrand">Preferred Brand</label><select id="bfBrand" name="brand" class="select"><option value="any">Any Brand</option><option value="Adidas">Adidas</option><option value="Puma">Puma</option><option value="New Balance">New Balance</option><option value="Nike">Nike</option></select></div>
    <div style="display:flex;align-items:flex-end;"><button class="btn btn-primary" type="submit" style="width:100%;">Find My Boots</button></div>
  </form>
  <div class="card" style="margin-top:1.25rem;border-color:var(--border-accent);"><strong>Soleplate Safety Note:</strong> Never wear metal soft-ground (SG) or long bladed FG studs on artificial 3G/4G turf or indoor courts. Use conical FG/AG plates for mixed grass/turf, TF rubber studs for carpet astro, or non-marking IC soles indoors.</div>
  <div id="bootFinderResults" style="margin-top:2rem;"></div>
  <div class="card" style="margin-top:2.5rem;">
    <h2>Outsole Compatibility &amp; Size Conversion Guide</h2>
    <div class="table-wrap" style="margin-top:1rem;">
      <table>
        <thead><tr><th>Outsole Code</th><th>Intended Surface</th><th>Goalkeeper Suitability</th><th>Avoid On</th></tr></thead>
        <tbody>
          <tr><td><strong>FG / AG</strong></td><td>Firm natural grass &amp; modern 3G/4G turf</td><td>High lateral stability with conical stud distribution</td><td>Indoor hardwood / futsal courts</td></tr>
          <tr><td><strong>SG</strong></td><td>Wet, muddy natural grass pitches</td><td>Maximum push-off traction on soft grass only</td><td>Artificial turf (high knee/ankle risk)</td></tr>
          <tr><td><strong>TF</strong></td><td>Short artificial carpet &amp; hard cages</td><td>Low-profile shock absorption for hard turf</td><td>Deep muddy natural grass</td></tr>
          <tr><td><strong>IC / IN</strong></td><td>Indoor court &amp; street futsal</td><td>Non-marking rubber grip for quick low saves</td><td>Wet grass or outdoor mud</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div></section>`
}));

writePage('my-kit/index.html', renderShell({
  title: 'My Kit Planner & Product Comparison | S1GK',
  description: 'Save favorite goalkeeper gloves, football boots, and training gear, load curated starter/matchday kits, and compare products side by side.',
  canonicalPath: '/my-kit/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>My Kit</span></nav><span class="kicker">Equipment Planner</span><h1>My Kit &amp; Comparison</h1><p class="lead">Save products, load curated kits, and compare attributes side by side. Each item links directly to Amazon for checkout.</p></div></section>
<section class="section"><div class="wrap">
  <h2>Curated Kit Presets</h2>
  <div class="grid-4" style="margin:1.25rem 0 2.5rem;">
    <div class="card"><h3>Beginner Keeper</h3><p style="color:var(--muted);font-size:0.86rem;">Youth gloves, junior pants, carry bag.</p><button class="btn btn-secondary btn-sm" type="button" data-load-preset="beginner-gk">Load Preset</button></div>
    <div class="card"><h3>Academy Turf Kit</h3><p style="color:var(--muted);font-size:0.86rem;">Infinity gloves, 3/4 padded leggings, ladder, duffel.</p><button class="btn btn-secondary btn-sm" type="button" data-load-preset="academy-gk">Load Preset</button></div>
    <div class="card"><h3>Matchday Kit</h3><p style="color:var(--muted);font-size:0.86rem;">Gold X gloves, padded undershirt, Future boots, backpack.</p><button class="btn btn-secondary btn-sm" type="button" data-load-preset="matchday-gk">Load Preset</button></div>
    <div class="card"><h3>Adult Competitive</h3><p style="color:var(--muted);font-size:0.86rem;">Absolutgrip HN, training top, Tiro pants, ASICS runners.</p><button class="btn btn-secondary btn-sm" type="button" data-load-preset="adult-competitive">Load Preset</button></div>
  </div>
  <h2>Saved Equipment</h2>
  <div id="myKitContainer" style="margin:1.25rem 0 2.5rem;"></div>
  <h2>Side-by-Side Comparison</h2>
  <div id="compareContainer" style="margin-top:1.25rem;"></div>
</div></section>`
}));

writePage('cart/index.html', renderShell({
  title: 'My Kit & Amazon Checkout Notice | S1GK',
  description: 'S1GK uses My Kit for equipment planning and links directly to Amazon for affiliate purchases.',
  canonicalPath: '/cart/',
  robots: 'noindex,follow',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><h1>My Kit Has Replaced Cart Checkout</h1><p class="lead">S1GK currently operates as an Amazon Associates platform. All affiliate purchases are completed directly on Amazon.com.</p><a class="btn btn-primary" href="/my-kit/">Open My Kit Planner</a></div></section>`
}));

writePage('deals/index.html', renderShell({
  title: "Editor's Picks & Product Discovery | S1GK",
  description: 'Curated goalkeeper, football, sportswear, and footwear highlights. Live pricing is checked directly on Amazon.',
  canonicalPath: '/deals/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>Editor's Picks</span></nav><span class="kicker">Curated Highlights</span><h1>Editor's Picks &amp; Discovery</h1><p class="lead">Live deal pricing requires active Amazon Creators API feeds. Below are our editor-selected verified products—click Check Price on Amazon for current pricing and promotions.</p></div></section>
<section class="section"><div class="wrap"><div class="grid-3">${catalog.filter(p => p.featured).map(productCardHtml).join('')}</div></div></section>`
}));

writePage('new-arrivals/index.html', renderShell({
  title: 'New Product Discoveries | S1GK',
  description: 'Recently verified Amazon additions across goalkeeper gloves, boots, sportswear, and training gear.',
  canonicalPath: '/new-arrivals/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>New Arrivals</span></nav><span class="kicker">Recently Verified</span><h1>New Product Discoveries</h1><p class="lead">Latest verified additions to the S1GK multi-brand equipment catalogue.</p></div></section>
<section class="section"><div class="wrap"><div class="grid-3">${catalog.slice(0, 12).map(productCardHtml).join('')}</div></div></section>`
}));

// 7. Build Keeper Academy Hub + 50 Guides
writePage('guides/index.html', renderShell({
  title: 'S1GK Keeper Academy | 50 Goalkeeper & Football Guides',
  description: 'Independent buying guides, sizing charts, glove care tutorials, and goalkeeper training drills.',
  canonicalPath: '/guides/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>Keeper Academy</span></nav><span class="kicker">Knowledge Hub</span><h1>S1GK Keeper Academy</h1><p class="lead">50 original buying guides, sizing tutorials, glove care instructions, and training progressions for keepers, coaches, and parents.</p></div></section>
<section class="section"><div class="wrap"><div class="grid-3">${guides.map(g => `<a class="card" href="/guides/${g.slug}/"><span class="kicker">${esc(g.category)} · ${esc(g.readTime)}</span><h3>${esc(g.title)}</h3><p style="color:var(--muted);font-size:0.86rem;">${esc(g.summary)}</p></a>`).join('')}</div></div></section>`
}));

guides.forEach(g => {
  const relProds = catalog.filter(p => (g.relatedProducts || []).includes(p.id));
  const body = `
<section class="page-hero">
  <div class="wrap">
    <nav class="breadcrumb"><a href="/">Home</a> / <a href="/guides/">Keeper Academy</a> / <span>${esc(g.title)}</span></nav>
    <span class="kicker">${esc(g.category)} · ${esc(g.readTime)}</span>
    <h1>${esc(g.title)}</h1>
    <p class="lead">${esc(g.summary)}</p>
    <p style="font-size:0.82rem;color:var(--muted);margin-top:0.85rem;">By S1GK Editorial Team · Published ${esc(g.published)} · Updated ${esc(g.updated)}</p>
  </div>
</section>
<section class="section">
  <div class="wrap" style="max-width:860px;">
    <div class="card" style="border-color:var(--border-accent);margin-bottom:2rem;">
      <span class="kicker">Direct Answer</span>
      <p style="margin:0;color:var(--text);">${esc(g.directAnswer)}</p>
    </div>
    ${g.sections.map(s => `<div style="margin-bottom:1.75rem;"><h2 style="font-size:1.5rem;margin-bottom:0.6rem;">${esc(s.heading)}</h2><p style="color:var(--text-secondary);">${esc(s.body)}</p></div>`).join('')}
    <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:2rem;">
      ${(g.relatedCategories || []).map(c => `<a class="btn btn-secondary btn-sm" href="${c}">Explore ${esc(c.replace(/\//g, ' ').trim())}</a>`).join('')}
    </div>
  </div>
</section>
${relProds.length ? `<section class="section section-alt"><div class="wrap"><h2>Recommended Equipment</h2><div class="grid-3" style="margin-top:1.25rem;">${relProds.map(productCardHtml).join('')}</div></div></section>` : ''}
`;
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.summary,
    datePublished: g.published,
    dateModified: g.updated,
    author: { '@type': 'Organization', name: 'S1GK Editorial Team' },
    publisher: { '@type': 'Organization', name: 'S1GK', url: `${SITE_URL}/` }
  };
  writePage(`guides/${g.slug}/index.html`, renderShell({
    title: `${g.title} | S1GK Keeper Academy`,
    description: g.summary,
    canonicalPath: `/guides/${g.slug}/`,
    bodyHtml: body,
    extraJsonLd: [articleLd]
  }));
});

// 8. Community, Partnerships, About, Contact, Account & Legal Pages
writePage('keepers-club/index.html', renderShell({
  title: 'S1GK Keepers Club | Community & Early Access',
  description: 'Join the S1GK Keepers Club for weekly goalkeeper tips, equipment discoveries, and S1GK Originals early-access updates.',
  canonicalPath: '/keepers-club/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>Keepers Club</span></nav><span class="kicker">Community</span><h1>S1GK Keepers Club</h1><p class="lead">Built for adult goalkeepers, coaches, and parents/guardians of junior players. Receive weekly training tips, equipment discoveries, and S1GK Originals launch updates.</p></div></section>
<section class="section"><div class="wrap grid-2">
  <div class="card">
    <h2>Member Benefits</h2>
    <ul>
      <li>Weekly goalkeeper training &amp; glove care briefings</li>
      <li>New verified equipment discoveries</li>
      <li>S1GK Originals early-access launch announcements</li>
      <li>Club &amp; academy partnership updates</li>
    </ul>
    <p style="font-size:0.82rem;color:var(--muted);">Note: Subscriptions are intended for adults (18+) and parents/guardians. S1GK does not collect personal data directly from children.</p>
  </div>
  <div class="card">
    <h2>Join Free</h2>
    <form class="newsletter-form" style="display:grid;gap:0.85rem;">
      <div class="field-group"><label for="kcName">Name</label><input id="kcName" class="input" type="text" name="name" placeholder="Your name"></div>
      <div class="field-group"><label for="kcEmail">Email Address</label><input id="kcEmail" class="input" type="email" name="email" required placeholder="you@example.com"></div>
      <div class="field-group"><label for="kcRole">Role</label><select id="kcRole" name="role" class="select"><option value="player">Adult Goalkeeper / Player</option><option value="coach">Coach / Academy</option><option value="parent">Parent / Guardian (18+)</option></select></div>
      <label style="font-size:0.8rem;color:var(--muted);display:flex;gap:0.45rem;"><input type="checkbox" name="consent" required> I am 18+ and consent to receive S1GK Keepers Club emails (<a href="/privacy/" style="color:var(--accent);">Privacy Policy</a>).</label>
      <button class="btn btn-primary" type="submit">Join Keepers Club</button>
    </form>
  </div>
</div></section>`
}));

const partnershipBody = `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>Club &amp; Academy Partnerships</span></nav><span class="kicker">Partnerships &amp; Development</span><h1>Football Club &amp; Academy Partnerships</h1><p class="lead">Register your club, goalkeeper academy, coaching program, or distribution interest as S1GK expands its international platform and forthcoming S1GK Originals line.</p></div></section>
<section class="section"><div class="wrap grid-2">
  <div class="card">
    <h2>Partnership Areas in Development</h2>
    <ul>
      <li>Football club &amp; academy equipment recommendations</li>
      <li>Future S1GK Originals teamwear &amp; glove packages</li>
      <li>Goalkeeper coach &amp; creator collaborations</li>
      <li>International retail &amp; regional distribution enquiries</li>
    </ul>
    <p style="font-size:0.84rem;color:var(--muted);">S1GK does not claim active third-party manufacturing or sponsorship contracts until formally confirmed.</p>
  </div>
  <div class="card">
    <h2>Partnership Enquiry</h2>
    <form class="enquiry-form" style="display:grid;gap:0.85rem;">
      <input type="hidden" name="type" value="partnership">
      <input type="text" name="website" style="display:none;" tabindex="-1" autocomplete="off">
      <div class="field-group"><label for="pName">Contact Name</label><input id="pName" class="input" type="text" name="name" required></div>
      <div class="field-group"><label for="pOrg">Club / Academy / Organization</label><input id="pOrg" class="input" type="text" name="organization" required></div>
      <div class="field-group"><label for="pEmail">Email</label><input id="pEmail" class="input" type="email" name="email" required></div>
      <div class="field-group"><label for="pCountry">Country</label><input id="pCountry" class="input" type="text" name="country" placeholder="e.g. Netherlands, UK, USA"></div>
      <div class="field-group"><label for="pMsg">Details</label><textarea id="pMsg" class="textarea" name="message" rows="4" required placeholder="Tell us about your club, academy, or partnership proposal..."></textarea></div>
      <button class="btn btn-primary" type="submit">Submit Enquiry</button>
    </form>
  </div>
</div></section>`;

writePage('partnerships/index.html', renderShell({ title: 'Club & Academy Partnerships | S1GK', description: 'Submit partnership enquiries for football clubs, goalkeeper academies, coaches, and distributors.', canonicalPath: '/partnerships/', bodyHtml: partnershipBody }));
writePage('private-label/index.html', renderShell({ title: 'Club & Academy Partnerships | S1GK', description: 'Partnership enquiries for football clubs and goalkeeper academies.', canonicalPath: '/partnerships/', bodyHtml: partnershipBody, robots: 'noindex,follow' }));

writePage('about/index.html', renderShell({
  title: 'About S1GK | Own the Box. Goalkeeper DNA. Athlete Mentality.',
  description: 'Learn about S1GK, our goalkeeper-first equipment platform, editorial independence, and roadmap.',
  canonicalPath: '/about/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>About S1GK</span></nav><span class="kicker">Brand Story</span><h1>Goalkeeper DNA. Athlete Mentality.</h1><p class="lead">S1GK is an international goalkeeper-first sports equipment, football, footwear, sportswear, and lifestyle apparel platform built around honest guidance.</p></div></section>
<section class="section"><div class="wrap" style="max-width:860px;">
  <h2>What We Do</h2>
  <p style="color:var(--text-secondary);">Goalkeepers are often treated as an afterthought by general sports stores. S1GK reverses that—putting goalkeeper gloves, turf protection, surface-safe boots, and 50+ Keeper Academy guides at the center while serving the complete training and lifestyle needs of football athletes.</p>
  <h2>How S1GK Operates</h2>
  <p style="color:var(--text-secondary);">Today, S1GK curates verified third-party equipment through Amazon Associates (tracking ID <code>xelarindo-20</code>) while developing our forthcoming proprietary <a href="/originals/" style="color:var(--accent);">S1GK Originals</a> collection.</p>
</div></section>`
}));

writePage('contact/index.html', renderShell({
  title: 'Contact S1GK',
  description: 'Contact the S1GK team for equipment questions, editorial feedback, or partnership enquiries.',
  canonicalPath: '/contact/',
  bodyHtml: `
<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>Contact</span></nav><span class="kicker">Get in Touch</span><h1>Contact S1GK</h1><p class="lead">Questions about glove sizing, editorial guides, or club partnerships? Send us a message.</p></div></section>
<section class="section"><div class="wrap grid-2">
  <div class="card"><h2>Direct Email</h2><p><a href="mailto:info@s1gk.com" style="color:var(--accent);font-weight:700;">info@s1gk.com</a></p><p style="color:var(--muted);">For affiliate order support, shipping, or returns, please contact Amazon Customer Service directly via your Amazon order history.</p></div>
  <div class="card">
    <h2>Send a Message</h2>
    <form class="enquiry-form" style="display:grid;gap:0.85rem;">
      <input type="hidden" name="type" value="contact">
      <input type="text" name="website" style="display:none;" tabindex="-1" autocomplete="off">
      <div class="field-group"><label for="cName">Name</label><input id="cName" class="input" type="text" name="name" required></div>
      <div class="field-group"><label for="cEmail">Email</label><input id="cEmail" class="input" type="email" name="email" required></div>
      <div class="field-group"><label for="cSubj">Subject</label><input id="cSubj" class="input" type="text" name="subject" placeholder="Glove sizing / Feedback / Enquiry"></div>
      <div class="field-group"><label for="cMsg">Message</label><textarea id="cMsg" class="textarea" name="message" rows="4" required></textarea></div>
      <button class="btn btn-primary" type="submit">Send Message</button>
    </form>
  </div>
</div></section>`
}));

writePage('account/index.html', renderShell({
  title: 'My Kit & Preferences | S1GK',
  description: 'Manage your saved My Kit items and marketplace preferences.',
  canonicalPath: '/account/',
  robots: 'noindex,follow',
  bodyHtml: `<section class="page-hero"><div class="wrap"><h1>My Kit &amp; Preferences</h1><p class="lead">Your saved gear and comparison list live in My Kit.</p><a class="btn btn-primary" href="/my-kit/">Open My Kit</a></div></section>`
}));

// Legal & Policy Pages
const LEGAL_PAGES = [
  {
    path: '/affiliate-disclosure/',
    title: 'Affiliate Disclosure | S1GK',
    h1: 'Amazon Associates & Affiliate Disclosure',
    body: `<p><strong>As an Amazon Associate I earn from qualifying purchases.</strong></p><p>S1GK (www.s1gk.com) participates in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com (using tracking ID <code>xelarindo-20</code>) and future configured Amazon marketplaces.</p><p>When you click an Amazon product link on S1GK and complete a purchase, Amazon or its third-party sellers handle the entire transaction, payment processing, shipping, returns, and customer service. S1GK does not sell third-party Amazon products directly and never adds markup to Amazon prices.</p>`
  },
  {
    path: '/privacy/',
    title: 'Privacy Policy | S1GK',
    h1: 'Privacy Policy',
    body: `<p>S1GK respects your privacy and complies with applicable European GDPR and consumer transparency obligations.</p><h3>Data We Collect</h3><p>When you voluntarily submit your email via Keepers Club, the S1GK Originals waitlist, or a partnership/contact form, we store your submission and consent timestamp in our secure Cloudflare D1 database solely to fulfill your request. We do not collect personal data directly from children.</p><h3>Essential Storage &amp; Optional Analytics</h3><p>Essential local storage remembers your language, Amazon marketplace, and My Kit list. Optional first-party analytics only run if you click <strong>Accept All</strong> on our cookie banner. Affiliate links work identically if you click <strong>Reject Optional</strong>.</p><h3>Your Rights</h3><p>You can unsubscribe at any time or request data access/deletion via <a href="mailto:info@s1gk.com" style="color:var(--accent);">info@s1gk.com</a>.</p>`
  },
  {
    path: '/cookies/',
    title: 'Cookie Policy | S1GK',
    h1: 'Cookie & Local Storage Policy',
    body: `<p>S1GK uses minimal browser storage:</p><ul><li><strong>Essential Storage:</strong> <code>s1gk-lang</code> (language), <code>s1gk-marketplace</code> (Amazon storefront), <code>s1gk-mykit-v1</code> (saved My Kit items), and <code>s1gk-consent-v1</code> (your cookie choice).</li><li><strong>Optional Analytics:</strong> First-party event tracking is disabled by default and only enabled after explicit consent.</li></ul><p><button class="btn btn-secondary btn-sm" type="button" onclick="window.S1GK_CONSENT && window.S1GK_CONSENT.openPreferences();">Update Cookie Preferences</button></p>`
  },
  {
    path: '/terms/',
    title: 'Terms of Use | S1GK',
    h1: 'Terms of Use',
    body: `<p>By accessing www.s1gk.com, you agree to use the website for lawful informational and shopping-research purposes. S1GK provides independent equipment guides and links to third-party merchants (Amazon). Product availability, pricing, and fulfillment terms on Amazon are governed by Amazon's own Conditions of Use. Forthcoming S1GK Originals are concept previews only and are not yet offered for sale.</p>`
  },
  {
    path: '/editorial-policy/',
    title: 'Editorial Policy | S1GK',
    h1: 'Editorial Policy',
    body: `<p>S1GK Keeper Academy guides are written to help goalkeepers, outfield players, coaches, and parents make informed equipment decisions. We clearly distinguish research-based buying guidance from hands-on testing, never fabricate product reviews or ratings, and cite manufacturer specifications accurately.</p>`
  },
  {
    path: '/recommendation-policy/',
    title: 'Product Recommendation Policy | S1GK',
    h1: 'Product Recommendation Policy',
    body: `<p>Our Glove Finder, Boot Finder, and editorial guides recommend products based on playing surface, age group, cut, protection, and durability—never prioritizing affiliate commission over player safety or suitability.</p>`
  },
  {
    path: '/marketplace-disclaimer/',
    title: 'Marketplace Disclaimer | S1GK',
    h1: 'Marketplace Disclaimer',
    body: `<p>S1GK currently routes affiliate product links through Amazon.com (tracking ID <code>xelarindo-20</code>). International Amazon marketplaces (such as Amazon.nl, Amazon.de, and Amazon.co.uk) will be activated only after dedicated tracking IDs are configured and verified.</p>`
  }
];

LEGAL_PAGES.forEach(lp => {
  const rel = lp.path.replace(/^\//, '') + 'index.html';
  writePage(rel, renderShell({
    title: lp.title,
    description: `${lp.h1} for S1GK (www.s1gk.com).`,
    canonicalPath: lp.path,
    bodyHtml: `<section class="page-hero"><div class="wrap"><nav class="breadcrumb"><a href="/">Home</a> / <span>${esc(lp.h1)}</span></nav><h1>${esc(lp.h1)}</h1></div></section><section class="section"><div class="wrap" style="max-width:820px;color:var(--text-secondary);">${lp.body}</div></section>`
  }));
});

// 9. 404.html, robots.txt, sitemap.xml, llms.txt, _headers
writePage('404.html', renderShell({
  title: 'Page Not Found | S1GK',
  description: 'The requested S1GK page could not be found.',
  canonicalPath: '/404.html',
  robots: 'noindex,follow',
  bodyHtml: `<section class="page-hero"><div class="wrap"><span class="kicker">404</span><h1>Page Not Found</h1><p class="lead">The page you requested could not be found. Explore our goalkeeper gloves, football boots, or Keeper Academy.</p><div class="hero-actions" style="margin-top:1.5rem;"><a class="btn btn-primary" href="/">Back to Home</a><a class="btn btn-secondary" href="/guides/">Keeper Academy</a></div></div></section>`
}));

const sitemapUrls = [
  '/',
  ...PLP_ROUTES.map(r => r.path),
  ...catalog.map(p => `/products/${p.slug}/`),
  ...originals.map(o => o.slug),
  '/originals/',
  '/brands/',
  ...brands.filter(b => catalog.some(p => p.brand.toLowerCase().replace(/\s+/g, '-') === b.slug)).map(b => `/brands/${b.slug}/`),
  '/glove-finder/',
  '/boot-finder/',
  '/my-kit/',
  '/deals/',
  '/new-arrivals/',
  '/guides/',
  ...guides.map(g => `/guides/${g.slug}/`),
  '/keepers-club/',
  '/partnerships/',
  '/about/',
  '/contact/',
  ...LEGAL_PAGES.map(l => l.path)
];

const uniqueSitemapUrls = [...new Set(sitemapUrls)].sort();
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.s1gk.com/schemas/sitemap" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`
  .replace('http://www.s1gk.com/schemas/sitemap', 'http://www.sitemaps.org/schemas/sitemap/0.9') +
  uniqueSitemapUrls.map(u => {
    const prio = u === '/' ? '1.0' : (u.startsWith('/guides/') || u.startsWith('/products/') ? '0.8' : '0.7');
    const alts = u === '/' ? ALL_LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}/?lang=${l}"/>`).join('') : '';
    return `  <url><loc>${SITE_URL}${u}</loc><lastmod>${TODAY}</lastmod><changefreq>weekly</changefreq><priority>${prio}</priority>${alts}</url>`;
  }).join('\n') +
  '\n</urlset>\n';
writePage('sitemap.xml', sitemapXml);

writePage('llms.txt', `# S1GK — Goalkeeper DNA. Athlete Mentality.

> S1GK (https://www.s1gk.com) is an international goalkeeper-first sports equipment, football boot, sportswear, footwear, and lifestyle apparel platform ("Own the Box.").

## Commercial Model & Disclosure
- S1GK currently operates as an Amazon Associates affiliate platform (tracking ID: xelarindo-20 on Amazon.com).
- As an Amazon Associate I earn from qualifying purchases.
- S1GK Originals (/originals/) are forthcoming proprietary product concepts and are not yet available for commercial order.

## Verified Catalogue Summary
- ${catalog.length} verified Amazon.com products across Goalkeeper Gloves, Padded Protection, Football Boots, Sportswear, Running/Indoor Footwear, and Training Equipment.
- Featured Brands: ${brands.map(b => b.name).join(', ')}.

## Keeper Academy (${guides.length} Original Guides)
- /guides/how-to-choose-goalkeeper-gloves/
- /guides/goalkeeper-glove-size-guide/
- /guides/choosing-football-boots-by-playing-surface/
- /guides/goalkeeper-gloves-for-artificial-grass/
- /guides/goalkeeper-equipment-checklist-for-parents/
- Full index: /guides/

## Interactive Tools
- /glove-finder/
- /boot-finder/
- /my-kit/
`);

writePage('_headers', `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'self'; img-src 'self' https: data:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'

/assets/img/*
  Cache-Control: public, max-age=31536000, immutable
/assets/svg/*
  Cache-Control: public, max-age=31536000, immutable
/assets/css/*
  Cache-Control: public, max-age=0, must-revalidate
/assets/js/*
  Cache-Control: public, max-age=0, must-revalidate
/*.html
  Cache-Control: public, max-age=0, must-revalidate
/sitemap.xml
  Content-Type: application/xml; charset=utf-8
`);

console.log(`Built S1GK static site: ${uniqueSitemapUrls.length} URLs, ${catalog.length} verified Amazon products, ${originals.length} Originals concepts, ${guides.length} Keeper Academy guides.`);
