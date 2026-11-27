export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  // Basic honeypot anti-spam check
  if (body && body.website) {
    return json({ ok: true, status: 'received' });
  }

  const email = normalizeEmail(body && body.email);
  const name = sanitize(body && body.name, 120);
  const message = sanitize(body && body.message, 2000);
  if (!email || !name || !message) {
    return json({ ok: false, error: 'missing_required_fields' }, 400);
  }

  const enquiryType = sanitize(body && body.type, 40) || 'general';
  const organization = sanitize(body && body.organization, 140) || null;
  const country = sanitize(body && body.country, 80) || null;
  const subject = sanitize(body && body.subject, 140) || null;
  const now = new Date().toISOString();

  if (env && env.s1gk_db) {
    try {
      await env.s1gk_db
        .prepare(
          `INSERT INTO partnership_enquiries
            (enquiry_type, name, organization, email, country, subject, message, created_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`
        )
        .bind(enquiryType, name, organization, email, country, subject, message, now)
        .run();
    } catch (e) {
      return json({ ok: false, error: 'storage_error' }, 500);
    }
  }

  return json({
    ok: true,
    status: 'received',
    message: 'Your enquiry has been recorded. Our team will respond via email.'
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
