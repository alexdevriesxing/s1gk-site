/* Protected Gear Pick of the Day Administration Endpoint
 * Requires ADMIN_TOKEN Bearer authentication.
 * Supports listing, creating overrides (pin_product, pin_editorial, unavailable), and deactivating overrides.
 */
function authorized(request, env) {
  const expected = env && env.ADMIN_TOKEN;
  const auth = request.headers.get('Authorization') || '';
  return Boolean(expected && auth === `Bearer ${expected}`);
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!authorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.s1gk_db) return json({ ok: false, error: 'db_not_bound' }, 500);

  const rows = await env.s1gk_db
    .prepare(`SELECT id, override_date, override_type, product_id, asin, note, active, created_at FROM gear_pick_overrides ORDER BY id DESC LIMIT 50`)
    .all();
  return json({ ok: true, overrides: rows.results || [] });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!authorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.s1gk_db) return json({ ok: false, error: 'db_not_bound' }, 500);

  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'invalid_json' }, 400); }

  const overrideType = String(body?.overrideType || '').trim();
  if (!['pin_product', 'pin_editorial', 'unavailable'].includes(overrideType)) {
    return json({ ok: false, error: 'invalid_override_type' }, 400);
  }

  const overrideDate = body?.overrideDate ? String(body.overrideDate).slice(0, 10) : null;
  const productId = body?.productId ? String(body.productId).slice(0, 80) : null;
  const asin = body?.asin ? String(body.asin).trim().toUpperCase().slice(0, 10) : null;
  const note = body?.note ? String(body.note).slice(0, 240) : null;

  await env.s1gk_db
    .prepare(`INSERT INTO gear_pick_overrides (override_date, override_type, product_id, asin, note, active, created_at) VALUES (?1, ?2, ?3, ?4, ?5, 1, ?6)`)
    .bind(overrideDate, overrideType, productId, asin, note, new Date().toISOString())
    .run();

  return json({ ok: true, overrideType, overrideDate, productId, asin });
}

export async function onRequestDelete(context) {
  const { request, env } = context;
  if (!authorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.s1gk_db) return json({ ok: false, error: 'db_not_bound' }, 500);

  const url = new URL(request.url);
  const id = Number(url.searchParams.get('id'));
  if (!id) return json({ ok: false, error: 'missing_id' }, 400);

  await env.s1gk_db.prepare(`UPDATE gear_pick_overrides SET active = 0 WHERE id = ?1`).bind(id).run();
  return json({ ok: true, deactivatedId: id });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}
