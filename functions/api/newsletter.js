export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const email = normalizeEmail(body && body.email);
  if (!email) return json({ ok: false, error: 'invalid_email' }, 400);

  const consent = Boolean(body && body.consent);
  if (!consent) return json({ ok: false, error: 'consent_required' }, 400);

  const name = sanitize(body && body.name, 100) || null;
  const role = sanitize(body && body.role, 40) || 'player';
  const locale = sanitize(body && body.locale, 16) || 'en';
  const marketplace = sanitize(body && body.marketplace, 8) || 'US';
  const now = new Date().toISOString();
  const token = crypto.randomUUID();

  if (env && env.s1gk_db) {
    try {
      await env.s1gk_db
        .prepare(
          `INSERT INTO newsletter_subscribers
            (email, name, role, locale, marketplace, consent_marketing, consent_timestamp, unsubscribe_token, status, created_at)
           VALUES (?1, ?2, ?3, ?4, ?5, 1, ?6, ?7, 'active', ?6)
           ON CONFLICT(email) DO UPDATE SET
             name = COALESCE(?2, name),
             role = ?3,
             locale = ?4,
             marketplace = ?5,
             consent_marketing = 1,
             consent_timestamp = ?6,
             status = 'active'`
        )
        .bind(email, name, role, locale, marketplace, now, token)
        .run();
    } catch (e) {
      return json({ ok: false, error: 'storage_error' }, 500);
    }
  }

  return json({
    ok: true,
    status: 'subscribed',
    message: 'Welcome to the S1GK Keepers Club.'
  });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const token = url.searchParams.get('unsubscribe');
  if (!token) return json({ ok: false, error: 'missing_token' }, 400);

  if (env && env.s1gk_db) {
    await env.s1gk_db
      .prepare(`UPDATE newsletter_subscribers SET status = 'unsubscribed' WHERE unsubscribe_token = ?1`)
      .bind(token)
      .run();
  }

  return new Response(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Unsubscribed | S1GK</title></head><body style="font-family:system-ui;background:#0a0c0f;color:#f8fafc;padding:3rem;text-align:center;"><h1>You have been unsubscribed</h1><p>You will no longer receive S1GK Keepers Club emails.</p><p><a href="/" style="color:#a3e635;">Return to S1GK</a></p></body></html>',
    { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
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
