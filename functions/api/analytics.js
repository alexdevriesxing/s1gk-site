const ALLOWED_EVENTS = new Set([
  'view_category',
  'view_product',
  'product_impression',
  'affiliate_click',
  'gear_pick_impression',
  'gear_pick_click',
  'save_product',
  'compare_product',
  'glove_finder_complete',
  'boot_finder_complete',
  'newsletter_signup',
  'originals_waitlist_signup',
  'partnership_enquiry'
]);

export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false }, 400);
  }

  const eventName = typeof body?.event === 'string' ? body.event.trim() : '';
  if (!ALLOWED_EVENTS.has(eventName)) {
    return json({ ok: false, error: 'unsupported_event' }, 400);
  }

  if (env && env.s1gk_db) {
    try {
      await env.s1gk_db
        .prepare(
          `INSERT INTO analytics_events
            (event_name, category, product_id, brand, asin, marketplace, locale, metadata, created_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)`
        )
        .bind(
          eventName,
          clean(body.category, 60),
          clean(body.productId, 80),
          clean(body.brand, 60),
          clean(body.asin, 12),
          clean(body.marketplace, 8) || 'US',
          clean(body.locale, 16) || 'en',
          body.metadata ? JSON.stringify(body.metadata).slice(0, 500) : null,
          new Date().toISOString()
        )
        .run();
    } catch (e) {
      return json({ ok: false }, 500);
    }
  }

  return json({ ok: true });
}

function clean(v, max) {
  if (typeof v !== 'string') return null;
  return v.replace(/[<>]/g, '').trim().slice(0, max) || null;
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}
