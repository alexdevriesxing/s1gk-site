/* Protected Commercial Intelligence & Demand Reporting Endpoint
 * Requires ADMIN_TOKEN environment variable in Cloudflare Pages.
 */
export async function onRequestGet(context) {
  const { request, env } = context;
  const expected = env && env.ADMIN_TOKEN;
  const auth = request.headers.get('Authorization') || '';

  if (!expected || auth !== `Bearer ${expected}`) {
    return json({ ok: false, error: 'unauthorized' }, 401);
  }

  if (!env.s1gk_db) {
    return json({ ok: false, error: 'db_not_bound' }, 500);
  }

  const [subscribers, waitlist, enquiries, topBrands, topProducts, topEvents, gearPickDaily, latestIntegrity] = await Promise.all([
    env.s1gk_db.prepare(`SELECT COUNT(*) AS count FROM newsletter_subscribers WHERE status = 'active'`).first(),
    env.s1gk_db.prepare(`SELECT product_id, COUNT(*) AS count FROM waitlist_registrations GROUP BY product_id ORDER BY count DESC LIMIT 20`).all(),
    env.s1gk_db.prepare(`SELECT enquiry_type, COUNT(*) AS count FROM partnership_enquiries GROUP BY enquiry_type`).all(),
    env.s1gk_db.prepare(`SELECT brand, COUNT(*) AS clicks FROM analytics_events WHERE event_name = 'affiliate_click' AND brand IS NOT NULL GROUP BY brand ORDER BY clicks DESC LIMIT 15`).all(),
    env.s1gk_db.prepare(`SELECT product_id, asin, COUNT(*) AS clicks FROM analytics_events WHERE event_name = 'affiliate_click' AND product_id IS NOT NULL GROUP BY product_id, asin ORDER BY clicks DESC LIMIT 25`).all(),
    env.s1gk_db.prepare(`SELECT event_name, COUNT(*) AS count FROM analytics_events GROUP BY event_name ORDER BY count DESC`).all(),
    env.s1gk_db.prepare(`
      SELECT substr(created_at, 1, 10) AS day,
             SUM(CASE WHEN event_name = 'gear_pick_impression' THEN 1 ELSE 0 END) AS impressions,
             SUM(CASE WHEN event_name = 'gear_pick_click' THEN 1 ELSE 0 END) AS clicks
      FROM analytics_events
      WHERE event_name IN ('gear_pick_impression', 'gear_pick_click')
      GROUP BY day
      ORDER BY day DESC
      LIMIT 30
    `).all().catch(() => ({ results: [] })),
    env.s1gk_db.prepare(`SELECT run_date, total_products, total_links, issue_count, status, created_at FROM integrity_reports ORDER BY id DESC LIMIT 1`).first().catch(() => null)
  ]);

  return json({
    ok: true,
    generatedAt: new Date().toISOString(),
    activeSubscribers: subscribers ? subscribers.count : 0,
    waitlistDemand: waitlist.results || [],
    enquiriesByType: enquiries.results || [],
    topAffiliateBrands: topBrands.results || [],
    topAffiliateProducts: topProducts.results || [],
    eventTotals: topEvents.results || [],
    gearPickDailyPerformance: (gearPickDaily.results || []).map(r => ({
      ...r,
      ctr: r.impressions > 0 ? Number(((r.clicks / r.impressions) * 100).toFixed(2)) : 0
    })),
    latestIntegrityReport: latestIntegrity || null
  });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}
