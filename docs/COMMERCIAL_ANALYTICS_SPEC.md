# S1GK Commercial Analytics & Administration Specification

## 1. Privacy-First Event Architecture
- **Consent Gate (`assets/js/consent.js`):** Optional analytics events are only transmitted when explicit consent (`s1gk-consent-v1.analytics === true`) is stored.
- **Essential Commerce Continuity:** Rejecting optional analytics or blocking `/api/analytics` never impairs Amazon affiliate links (`https://www.amazon.com/dp/<ASIN>?tag=xelarindo-20`), My Kit local storage, Glove Finder, or Boot Finder.
- **No Incentivized Clicks:** Zero reward, contest, or points mechanisms exist for outbound Amazon clicks.

## 2. Supported Aggregate Events (`POST /api/analytics`)
- `gear_pick_impression`: Homepage Gear Pick of the Day view (with `productId`, `brand`, `asin`, `category`, `metadata.date`, `metadata.dayIndex`).
- `gear_pick_click`: Outbound click on the Gear Pick of the Day `Check current price on Amazon` CTA.
- `affiliate_click`: Any outbound Amazon product link click (`a[data-asin]`).
- `product_impression` / `view_product` / `view_category`: Aggregate catalog engagement.
- `glove_finder_complete` / `boot_finder_complete`: Finder tool usage.
- `save_product` / `compare_product`: My Kit & side-by-side comparison engagement.
- `newsletter_signup` / `originals_waitlist_signup` / `partnership_enquiry`: Conversion events.

## 3. D1 Schema (`schema.sql` -> `s1gk-db`)
- `analytics_events` (indexed by `event_name, created_at` via `idx_analytics_event_date`)
- `gear_pick_overrides` (`override_date`, `override_type`: `pin_product` | `pin_editorial` | `unavailable`, `product_id`, `asin`, `note`, `active`)
- `integrity_reports` (`run_date`, `total_products`, `total_links`, `issue_count`, `status`, `details`)
- `newsletter_subscribers`, `waitlist_registrations`, `partnership_enquiries`

## 4. Protected Commercial Administration Endpoints (`ADMIN_TOKEN` Bearer Auth)
- `GET /api/admin/health`: Subscribers, waitlist demand, enquiries, top affiliate brands/products, daily Gear Pick impressions/clicks/CTR, and latest integrity report.
- `GET / POST / DELETE /api/admin/gear-pick`: Manage daily Gear Pick overrides and mark unavailable ASINs.
- `GET /api/admin/export?type=master|gloves|clothing|boots|sportswear|lifestyle|footwear|accessories|junior|validation|rejected|candidates`: Authenticated CSV downloads.
