# S1GK Performance Report

- **Static-First Architecture:** 222 pre-rendered HTML pages with zero runtime JavaScript frameworks.
- **LCP & CLS Optimizations:** Removed the blocking full-screen `#preloader`, `#particleNet` canvas, `.noise`, `.scanlines`, and `.cursor-glow` overlays; added `fetchpriority="high"` and explicit dimensions on the hero image; `loading="lazy"` on below-the-fold imagery.
- **Caching:** Immutable 1-year caching for `/assets/img/*` and `/assets/svg/*`; `must-revalidate` for HTML/CSS/JS with cache-busting query `?v=20261127`.
- **Note:** Representative live Lighthouse scores should be run against `https://www.s1gk.com` after DNS/CDN propagation.
