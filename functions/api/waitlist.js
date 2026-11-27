export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const email = normalizeEmail(body && body.email);
  const productId = sanitize(body && body.productId, 80);
  if (!email) return json({ ok: false, error: 'invalid_email' }, 400);
  if (!productId) return json({ ok: false, error: 'missing_product' }, 400);

  const name = sanitize(body && body.name, 100) || null;
  const sizePreference = sanitize(body && body.size, 20) || null;
  const locale = sanitize(body && body.locale, 16) || 'en';
  const consent = Boolean(body && body.consent);
  const now = new Date().toISOString();

  if (env && env.s1gk_db) {
    try {
      await env.s1gk_db
        .prepare(
          `INSERT INTO waitlist_registrations
            (email, name, product_id, size_preference, locale, consent_marketing, created_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
           ON CONFLICT(email, product_id) DO UPDATE SET
             size_preference = COALESCE(?4, size_preference),
             consent_marketing = ?6`
        )
        .bind(email, name, productId, sizePreference, locale, consent ? 1 : 0, now)
        .run();
    } catch (e) {
      return json({ ok: false, error: 'storage_error' }, 500);
    }
  }

  return json({
    ok: true,
    status: 'waitlisted',
    productId,
    message: 'Registered for S1GK Originals early-access updates.'
  });
}

function normalizeEmail(v) {
  if (typeof v !== 'string') return null;
  const trimmed = v.trim().toLowerCase();
  if (trimmed.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return null;
  return trimmed;
}

function sanitize(v, max) {
  if (typeof v !== 'string') return '';
  return v.replace(/[<>]/g, '').trim().slice(0, max);
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}
