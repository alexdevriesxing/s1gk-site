// Exercises the real Pages Function handler (functions/api/gear-pick.js) with local assets and a stub D1.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, affiliate, loadReview, linkedIds, readJson, readText, unlinkedEntries } from './helpers.mjs';

const source = readText('functions/api/gear-pick.js');
const { onRequestGet } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
const review = loadReview();
const linked = linkedIds(review);
const schedule = readJson('data/gear-pick-schedule.json');

function amsterdamToday() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).map((p) => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function makeEnv({ scheduleOverride, overrides = [] } = {}) {
  const queries = [];
  return {
    queries,
    env: {
      ASSETS: {
        fetch: async (url) => {
          const p = new URL(url).pathname;
          if (p === '/data/gear-pick-schedule.json' && scheduleOverride) return new Response(JSON.stringify(scheduleOverride));
          return new Response(fs.readFileSync(path.join(ROOT, p)));
        },
      },
      s1gk_db: {
        prepare(sql) {
          queries.push(sql);
          return { all: async () => ({ results: overrides }), bind() { return this; }, run: async () => ({}) };
        },
      },
    },
  };
}

async function call(options) {
  const { env } = makeEnv(options);
  const res = await onRequestGet({ request: new Request('https://example.test/api/gear-pick'), env });
  const text = await res.text();
  return { res, text, body: JSON.parse(text) };
}

function rotated(startIndex) {
  const list = schedule.schedule;
  return { ...schedule, epochDate: amsterdamToday(), schedule: list.map((_, i) => list[(startIndex + i) % list.length]) };
}

test('every day of the committed rotation shows a linked product with its own text and no stored link', async () => {
  for (let day = 0; day < schedule.schedule.length; day += 1) {
    const { body, text } = await call({ scheduleOverride: rotated(day) });
    assert.equal(body.pickType, 'amazon_affiliate', `day ${day + 1}`);
    assert.ok(linked.has(body.product.id), `day ${day + 1} shows linked ${body.product.id}`);
    assert.equal(body.product.asin, review.products[body.product.id].asin);
    assert.ok(affiliate.buildAmazonProductUrl(body.product.asin));
    assert.equal('affiliateUrl' in body, false);
    assert.equal('authorizedImageUrl' in body.product, false);
    assert.equal(body.disclosure, affiliate.DISCLOSURE);
    const slot = schedule.schedule.find((s) => s.productId === body.product.id);
    assert.equal(body.dayIndex, slot.dayIndex, 'day label belongs to the product shown');
    for (const [, r] of unlinkedEntries(review)) assert.ok(!text.includes(r.formerAsin));
  }
});

test('a slot whose card is unlinked is never shown', async () => {
  const [unlinkedId] = unlinkedEntries(review)[0];
  const { body } = await call({ scheduleOverride: { ...schedule, epochDate: amsterdamToday(), schedule: [{ dayIndex: 1, slotWeight: 'Football Boots & Footwear', productId: unlinkedId }, { dayIndex: 2, slotWeight: 'Goalkeeper Equipment', productId: 'reusch-attrakt-infinity' }] } });
  assert.equal(body.product.id, 'reusch-attrakt-infinity');
  assert.equal(body.slotWeight, 'Goalkeeper Equipment');
});

test('an override pinning an unlinked card is ignored; a linked one is shown as an override', async () => {
  const today = amsterdamToday();
  for (const [id] of unlinkedEntries(review)) {
    const { body } = await call({ overrides: [{ override_date: today, override_type: 'pin_product', product_id: id }] });
    assert.notEqual(body.product?.id, id);
    assert.equal(body.isOverride, false);
  }
  const { body } = await call({ overrides: [{ override_date: today, override_type: 'pin_product', product_id: 'reusch-attrakt-infinity' }] });
  assert.equal(body.product.id, 'reusch-attrakt-infinity');
  assert.equal(body.isOverride, true);
});

test('the handler reads the overrides table once per request and calls no other host', async () => {
  const { env, queries } = makeEnv();
  const realFetch = globalThis.fetch;
  let outbound = 0;
  globalThis.fetch = async () => { outbound += 1; throw new Error('no network'); };
  try {
    await onRequestGet({ request: new Request('https://example.test/api/gear-pick'), env });
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.equal(outbound, 0);
  assert.equal(queries.length, 1);
});
