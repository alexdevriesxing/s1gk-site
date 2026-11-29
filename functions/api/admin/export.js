/* Protected Catalogue & Analytics CSV Export Endpoint
 * Requires ADMIN_TOKEN Bearer authentication.
 */
const EXPORT_MAP = {
  master: '/data/products/master-catalogue.csv',
  gloves: '/data/products/goalkeeper-gloves.csv',
  clothing: '/data/products/goalkeeper-clothing.csv',
  boots: '/data/products/football-boots.csv',
  sportswear: '/data/products/performance-sportswear.csv',
  lifestyle: '/data/products/lifestyle-apparel.csv',
  footwear: '/data/products/sports-footwear.csv',
  accessories: '/data/products/accessories.csv',
  junior: '/data/products/junior-products.csv',
  validation: '/data/products/asin-validation-report.csv',
  rejected: '/data/products/rejected-products.csv',
  candidates: '/data/products/candidate-queue.csv'
};

export async function onRequestGet(context) {
  const { request, env } = context;
  const expected = env && env.ADMIN_TOKEN;
  const auth = request.headers.get('Authorization') || '';

  if (!expected || auth !== `Bearer ${expected}`) {
    return new Response(JSON.stringify({ ok: false, error: 'unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
  }

  const url = new URL(request.url);
  const type = (url.searchParams.get('type') || 'master').toLowerCase();
  const assetPath = EXPORT_MAP[type];

  if (!assetPath) {
    return new Response(JSON.stringify({ ok: false, error: 'unknown_export_type', available: Object.keys(EXPORT_MAP) }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
  }

  const res = await env.ASSETS.fetch(new URL(assetPath, request.url));
  if (!res.ok) {
    return new Response(JSON.stringify({ ok: false, error: 'export_not_found' }), { status: 404 });
  }

  const csv = await res.text();
  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="s1gk-${type}.csv"`,
      'Cache-Control': 'no-store'
    }
  });
}
