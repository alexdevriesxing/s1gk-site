# S1GK Deployment Report

- **Repository:** `https://github.com/alexdevriesxing/s1gk-site.git` (`master`)
- **Rollback Point:** Tag `v3.0.0-pre-transformation` / Branch `backup/pre-transformation`
- **Cloudflare Pages Project:** `s1gk-site` (`s1gk-site.pages.dev`, `s1gk.com`, `www.s1gk.com`)
- **Cloudflare D1 Database:** `s1gk-db` (`221c017b-53c0-449e-94d6-ae12cee8ed42`, region `WEUR`) initialized with `schema.sql` (`newsletter_subscribers`, `waitlist_registrations`, `partnership_enquiries`, `analytics_events`).
- **Outstanding Secrets to Configure in Cloudflare Pages:**
  - `ADMIN_TOKEN` (for `/api/admin/health`)
  - `AMAZON_CREATORS_ACCESS_KEY` & `AMAZON_CREATORS_SECRET_KEY` (unused: `scripts/creators-api-sync.mjs` has `AMAZON_API_AUTHORIZED = false` and publishes no Amazon prices or images)
