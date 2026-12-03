/* OWN THE BOX — Gear Pick of the Day Edge Endpoint
 * - Rotates at 00:00:00 in configurable timezone (default: Europe/Amsterdam)
 * - Supports D1 overrides (pin_product, pin_editorial, unavailable ASINs)
 * - Sets Cloudflare s-maxage to exact seconds remaining until midnight in timezone
 * - Never fabricates prices or AI images; falls back to S1GK Originals editorial if needed
 * - Shows only cards with an identifier in data/catalog.json (cards unlinked by the identity review have none)
 * - Returns no link or image: the page builds the Amazon link with assets/js/affiliate.js
 */
function getZonedDateInfo(timeZone) {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map(p => [p.type, p.value]));
  const dateStr = `${parts.year}-${parts.month}-${parts.day}`;
  const hour = Number(parts.hour === '24' ? '0' : parts.hour);
  const minute = Number(parts.minute);
  const second = Number(parts.second);
  const elapsedToday = hour * 3600 + minute * 60 + second;
  const secondsUntilMidnight = Math.max(30, 86400 - elapsedToday);
  return { dateStr, secondsUntilMidnight };
}

function daysBetween(startDateStr, endDateStr) {
  const a = Date.parse(`${startDateStr}T00:00:00Z`);
  const b = Date.parse(`${endDateStr}T00:00:00Z`);
  return Math.floor((b - a) / 86400000);
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const timeZone = (env && env.GEAR_PICK_TIMEZONE) || 'Europe/Amsterdam';
  const { dateStr, secondsUntilMidnight } = getZonedDateInfo(timeZone);

  let scheduleData = { epochDate: '2026-11-01', rotationDays: 30, schedule: [], fallbackEditorial: null };
  let catalog = [];

  try {
    const [schedRes, catRes] = await Promise.all([
      env.ASSETS.fetch(new URL('/data/gear-pick-schedule.json', request.url)),
      env.ASSETS.fetch(new URL('/data/catalog.json', request.url))
    ]);
    if (schedRes.ok) scheduleData = await schedRes.json();
    if (catRes.ok) catalog = await catRes.json();
  } catch (e) {
    // Graceful degradation if ASSETS fetch fails
  }

  const catalogById = new Map(catalog.map(p => [p.id, p]));
  const unavailableAsins = new Set();
  let todayOverride = null;

  if (env && env.s1gk_db) {
    try {
      const overrides = await env.s1gk_db
        .prepare(`SELECT override_date, override_type, product_id, asin, note FROM gear_pick_overrides WHERE active = 1`)
        .all();
      for (const row of (overrides.results || [])) {
        if (row.override_type === 'unavailable' && row.asin) {
          unavailableAsins.add(row.asin);
        } else if (row.override_date === dateStr && !todayOverride) {
          todayOverride = row;
        }
      }
    } catch (e) {
      // Table may not exist yet before migration; continue deterministically
    }
  }

  let selectedProduct = null;
  let pickType = 'amazon_affiliate';
  let isOverride = false;
  let slotWeight = 'Goalkeeper Equipment';
  let dayIndex = 1;

  if (todayOverride && todayOverride.override_type === 'pin_editorial') {
    pickType = 'originals_editorial';
    isOverride = true;
  } else if (todayOverride && todayOverride.override_type === 'pin_product' && todayOverride.product_id) {
    const p = catalogById.get(todayOverride.product_id);
    if (p && p.asin && !unavailableAsins.has(p.asin)) {
      selectedProduct = p;
      isOverride = true;
      slotWeight = 'Curated Override';
    }
  }

  if (pickType === 'amazon_affiliate' && !selectedProduct && scheduleData.schedule.length > 0) {
    const total = scheduleData.schedule.length;
    const diff = daysBetween(scheduleData.epochDate || '2026-11-01', dateStr);
    const baseIdx = ((diff % total) + total) % total;

    for (let offset = 0; offset < total; offset++) {
      const slot = scheduleData.schedule[(baseIdx + offset) % total];
      const p = catalogById.get(slot.productId);
      if (p && p.asin && !unavailableAsins.has(p.asin) && p.ageGroup !== 'Junior') {
        selectedProduct = p;
        slotWeight = slot.slotWeight;
        dayIndex = slot.dayIndex;
        break;
      }
    }
  }

  if (!selectedProduct) {
    pickType = 'originals_editorial';
  }

  const body = pickType === 'amazon_affiliate' && selectedProduct ? {
    ok: true,
    date: dateStr,
    timezone: timeZone,
    secondsUntilMidnight,
    dayIndex,
    slotWeight,
    isOverride,
    pickType: 'amazon_affiliate',
    disclosure: 'As an Amazon Associate I earn from qualifying purchases.',
    product: {
      id: selectedProduct.id,
      slug: selectedProduct.slug,
      name: selectedProduct.name,
      brand: selectedProduct.brand,
      model: selectedProduct.model,
      productType: selectedProduct.productType,
      primaryCategory: selectedProduct.primaryCategory,
      asin: selectedProduct.asin,
      gloveCut: selectedProduct.gloveCut,
      soleType: selectedProduct.soleType,
      playingSurface: selectedProduct.playingSurface,
      skillLevel: selectedProduct.skillLevel,
      editorialDescription: selectedProduct.editorialDescription,
      buyingAdvice: selectedProduct.buyingAdvice,
      specifications: selectedProduct.specifications || {}
    }
  } : {
    ok: true,
    date: dateStr,
    timezone: timeZone,
    secondsUntilMidnight,
    isOverride,
    pickType: 'originals_editorial',
    disclosure: 'Forthcoming S1GK Originals concept — not yet available for purchase.',
    editorial: scheduleData.fallbackEditorial
  };

  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=60, s-maxage=${secondsUntilMidnight}`,
      'X-S1GK-Timezone': timeZone,
      'X-S1GK-Pick-Date': dateStr
    }
  });
}
