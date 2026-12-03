import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT, affiliate, readJson, readText } from './helpers.mjs';

const TEN = ['amazon.com', 'amazon.ca', 'amazon.co.uk', 'amazon.de', 'amazon.fr', 'amazon.it', 'amazon.es', 'amazon.nl', 'amazon.pl', 'amazon.se'];

test('the builder returns exactly https://www.amazon.com/dp/ASIN?tag=xelarindo-20', () => {
  assert.equal(affiliate.buildAmazonProductUrl('B0CP5QL3KR'), 'https://www.amazon.com/dp/B0CP5QL3KR?tag=xelarindo-20');
  assert.equal(affiliate.buildAmazonProductUrl('0306406152'), 'https://www.amazon.com/dp/0306406152?tag=xelarindo-20');
  assert.equal(affiliate.TRACKING_ID, 'xelarindo-20');
  assert.equal(affiliate.CANONICAL_HOST, 'www.amazon.com');
});

test('the builder refuses identifiers that are not B0 ASINs or valid ISBN-10s', () => {
  for (const bad of ['0306406153', 'b0cp5ql3kr', ' B0CP5QL3KR', 'B0CP5QL3K', 'A0CP5QL3KR', '1234567890', '', null, undefined, 42]) {
    assert.equal(affiliate.buildAmazonProductUrl(bad), null, String(bad));
    assert.equal(affiliate.isValidAsin(bad), false, String(bad));
  }
});

test('no argument can change the tag or the storefront', () => {
  assert.equal(affiliate.buildAmazonProductUrl('B0CP5QL3KR', 'other-21', 'www.amazon.de', { tag: 'x-20' }), 'https://www.amazon.com/dp/B0CP5QL3KR?tag=xelarindo-20');
  assert.equal(affiliate.buildAmazonProductUrl.length, 1);
  assert.ok(Object.isFrozen(affiliate));
});

test('rel, disclosure and call to action are fixed', () => {
  assert.equal(affiliate.REL, 'sponsored nofollow noopener');
  assert.equal(affiliate.DISCLOSURE, 'As an Amazon Associate I earn from qualifying purchases.');
  assert.equal(affiliate.CTA_LABEL, 'Check current price on Amazon');
});

test('linkHtml renders one normal anchor with the builder URL, or nothing', () => {
  const html = affiliate.linkHtml('B0CP5QL3KR', { className: 'btn', data: { productId: 'a"b', brand: 'A&B' } });
  assert.match(html, /^<a class="btn" href="https:\/\/www\.amazon\.com\/dp\/B0CP5QL3KR\?tag=xelarindo-20" data-asin="B0CP5QL3KR" data-product-id="a&quot;b" data-brand="A&amp;B" rel="sponsored nofollow noopener" target="_blank">Check current price on Amazon<\/a>$/);
  assert.equal(affiliate.linkHtml('B0BAD'), '');
  assert.equal(affiliate.linkHtml(null), '');
  assert.match(affiliate.disclosureHtml(), /As an Amazon Associate I earn from qualifying purchases\./);
});

test('exactly the ten active marketplaces are described, none of them as a link target', () => {
  assert.deepEqual(affiliate.ACTIVE_MARKETPLACES.map((m) => m.storefront).sort(), [...TEN].sort());
  const data = readJson('data/marketplaces.json');
  assert.deepEqual(data.activeMarketplaces.map((m) => m.storefront).sort(), [...TEN].sort());
  const raw = JSON.stringify(data);
  assert.doesNotMatch(raw, /trackingId|"tag"|configured|localDomain|com\.au|co\.jp|Australia|Japan/);
  assert.doesNotMatch(readText('assets/js/affiliate.js'), /Australia|Japan|com\.au|co\.jp/);
});

test('in the browser the builder is window.S1GK_AFFILIATE, keeps no region preference and reads no storage', () => {
  let reads = 0;
  const ctx = { localStorage: { getItem: () => { reads += 1; return 'JP'; }, setItem: () => { reads += 1; } } };
  ctx.window = ctx;
  vm.runInNewContext(readText('assets/js/affiliate.js'), ctx);
  const api = ctx.S1GK_AFFILIATE;
  for (const key of ['MARKETPLACES', 'DEFAULT_MARKETPLACE', 'getSelectedMarketplaceCode', 'setSelectedMarketplaceCode', 'getActiveMarketplace']) assert.equal(key in api, false, key);
  assert.equal(api.buildAmazonProductUrl('B0CP5QL3KR'), 'https://www.amazon.com/dp/B0CP5QL3KR?tag=xelarindo-20');
  assert.equal(api.REGION_NOTE, 'Product links open Amazon.com. Amazon may show a matching product in your local Amazon store.');
  assert.equal(reads, 0);
});

test('no page or browser script offers a region selector or stores a region preference', () => {
  for (const file of ['assets/js/affiliate.js', 'assets/js/app.js', 'assets/js/consent.js', 'assets/js/i18n.js', 'scripts/build-site.mjs']) {
    assert.doesNotMatch(readText(file), /marketplaceSelect|s1gk-marketplace|getSelectedMarketplaceCode|shopping region/i, file);
  }
});

test('no other source file builds Amazon product links or reads a tag or storefront setting', () => {
  const offenders = [];
  const dirs = ['assets/js', 'scripts', 'functions'];
  for (const dir of dirs) {
    (function walk(d) {
      for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
        const rel = `${d}/${e.name}`;
        if (e.isDirectory()) { if (rel !== 'scripts/affiliate') walk(rel); continue; }
        if (!/\.(m?js)$/.test(e.name) || rel === 'assets/js/affiliate.js') continue;
        const src = readText(rel);
        if (/\?tag=|amazon\.com\/dp\/\$\{|amazon\.com\/dp\/'\s*\+|AMAZON_PARTNER_TAG|AMAZON_MARKETPLACE|TRACKING_ID\s*=/.test(src)) offenders.push(rel);
      }
    })(dir);
  }
  assert.deepEqual(offenders, []);
});
