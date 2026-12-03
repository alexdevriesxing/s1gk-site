# S1GK Originals Roadmap

**Status:** Concept & Waitlist Phase Only (No orders or payments accepted)

## Preserved Concept Products (13)
- S1GK Junior One Glove (`/products/junior-one-glove/`)
- S1GK Match Pro Glove (`/products/match-pro-glove/`)
- S1GK Training Grip Glove (`/products/training-grip-glove/`)
- S1GK Match Jersey LS (`/products/match-jersey-ls/`)
- S1GK Training Jersey SS (`/products/training-jersey-ss/`)
- S1GK Padded Goalkeeper Pants (`/products/padded-pants/`)
- S1GK Match Shorts (`/products/match-shorts/`)
- S1GK Compression Top (`/products/compression-top/`)
- S1GK Compression Leggings (`/products/compression-leggings/`)
- S1GK Grip Socks (`/products/grip-socks/`)
- S1GK Goalkeeper Glove Bag (`/products/glove-bag/`)
- S1GK Keeper Backpack (`/products/backpack/`)
- S1GK Training Water Bottle (`/products/water-bottle/`)

## Future Direct-to-Consumer Readiness
- Waitlist demand is captured in Cloudflare D1 (`waitlist_registrations` via `/api/waitlist`).
- `functions/api/checkout.js` is intentionally disabled (`503 originals_not_yet_available`) until physical inventory, verified SKUs, fulfillment, VAT, and returns infrastructure are active.
