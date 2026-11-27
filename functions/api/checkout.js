/* S1GK Direct-to-Consumer Checkout Endpoint (Disabled Until S1GK Originals Launch)
 *
 * S1GK currently operates as an Amazon Associates platform. Third-party products
 * are purchased directly on Amazon.com (or configured marketplaces).
 * S1GK Originals are forthcoming concept products and are not yet available for
 * commercial order or payment.
 */
export async function onRequestPost() {
  return new Response(
    JSON.stringify({
      ok: false,
      configured: false,
      error: 'originals_not_yet_available',
      message: 'S1GK Originals are not yet open for direct orders. Join the waitlist on /originals/ for launch updates.'
    }),
    {
      status: 503,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    }
  );
}
