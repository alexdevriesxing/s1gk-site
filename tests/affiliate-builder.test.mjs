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
  assert.deepEqual(Object.keys(affiliate.MARKETPLACES).sort(), ['CA', 'DE', 'ES', 'FR', 'IT', 'NL', 'PL', 'SE', 'UK', 'US']);
  const data = readJson('data/marketplaces.json');
  assert.deepEqual(data.activeMarketplaces.map((m) => m.storefront).sort(), [...TEN].sort());
  const raw = JSON.stringify(data);
  assert.doesNotMatch(raw, /trackingId|"tag"|configured|localDomain|com\.au|co\.jp|Australia|Japan/);
  assert.doesNotMatch(readText('assets/js/affiliate.js'), /Australia|Japan|com\.au|co\.jp/);
});

test('in the browser the builder is window.S1GK_AFFILIATE and ignores a stored region for links', () => {
  const store = { 's1gk-marketplace': 'JP' };
  const ctx = { localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } } };
  ctx.window = ctx;
  vm.runInNewContext(readText('assets/js/affiliate.js'), ctx);
  const api = ctx.S1GK_AFFILIATE;
  assert.equal(api.getSelectedMarketplaceCode(), 'US');
  assert.equal(api.setSelectedMarketplaceCode('AU'), false);
  assert.equal(api.buildAmazonProductUrl('B0CP5QL3KR'), 'https://www.amazon.com/dp/B0CP5QL3KR?tag=xelarindo-20');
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
