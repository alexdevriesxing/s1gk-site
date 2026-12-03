// Checks the committed static output (run `npm run build` after source changes).
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, affiliate, amazonAnchors, attr, htmlPages, loadReview, publishedFiles, readText, relPath, todayIso, unlinkedEntries, visibleText } from './helpers.mjs';

const review = loadReview();
const pages = htmlPages().map((file) => ({ rel: relPath(file), html: fs.readFileSync(file, 'utf8') }));
const generated = pages.filter((p) => !p.rel.startsWith('guides/best-goalkeeper-gloves-for-kids/') && !p.rel.startsWith('guides/goalkeeper-training-drills/'));
const SENTENCE = 'As an Amazon Associate I earn from qualifying purchases';

test('every Amazon anchor is the exact builder link for a linked card, with the fixed rel', () => {
  const linkedAsins = new Set(Object.values(review.products).filter((r) => r.decision === 'linked').map((r) => r.asin));
  let count = 0;
  for (const { rel, html } of pages) {
    for (const a of amazonAnchors(html)) {
      count += 1;
      const asin = attr(a, 'data-asin');
      assert.ok(linkedAsins.has(asin), `${rel}: ${a}`);
      assert.equal(attr(a, 'href'), affiliate.buildAmazonProductUrl(asin), rel);
      assert.equal(attr(a, 'rel'), 'sponsored nofollow noopener', rel);
    }
    assert.doesNotMatch(html, /noreferrer|no-referrer/, rel);
  }
  assert.ok(count > 500, `found ${count} Amazon anchors`);
});

test('the disclosure sentence sits in every section that carries Amazon links, ahead of the links', () => {
  for (const { rel, html } of pages) {
    const main = html.split(/<main id="main">/)[1]?.split('</main>')[0] || '';
    for (const chunk of main.split(/<section\b/)) {
      const anchors = amazonAnchors(chunk);
      if (!anchors.length) continue;
      assert.ok(visibleText(chunk).includes(SENTENCE), `${rel}: section without disclosure`);
      if (!chunk.includes('gear-pick-section')) assert.ok(chunk.indexOf(SENTENCE) < chunk.indexOf(anchors[0]), `${rel}: disclosure after the links`);
    }
  }
});

test('featured picks, Editor\'s Picks and guide recommendations show linked cards only', () => {
  const unlinked = unlinkedEntries(review).map(([id]) => id);
  const blocks = [];
  const home = pages.find((p) => p.rel === 'index.html').html;
  for (const m of home.matchAll(/<span class="kicker">Featured [^<]*<\/span>[\s\S]*?<\/section>/g)) blocks.push(['home', m[0]]);
  blocks.push(['deals', pages.find((p) => p.rel === 'deals/index.html').html]);
  for (const { rel, html } of pages.filter((p) => p.rel.startsWith('guides/'))) {
    const m = html.match(/<h2>Recommended Equipment<\/h2>[\s\S]*?<\/section>/);
    if (m) blocks.push([rel, m[0]]);
  }
  assert.ok(blocks.length > 40);
  for (const [where, block] of blocks) {
    for (const id of unlinked) assert.ok(!block.includes(`/products/${id}/`), `${where} features unlinked ${id}`);
  }
  const trousers = pages.find((p) => p.rel === 'guides/goalkeeper-padded-trousers-explained/index.html').html;
  assert.ok(!trousers.includes('/products/adidas-tiro-23-pants-men/'), 'unpadded training pants are not recommended as padded trousers');
});

test('pages without Amazon links promise no commission (the disclosure policy page excepted)', () => {
  for (const { rel, html } of pages) {
    if (amazonAnchors(html).length || rel === 'affiliate-disclosure/index.html') continue;
    assert.ok(!visibleText(html).includes(SENTENCE), rel);
  }
});

test('no price, stock, deal, fulfilment, size, verification or best claims beside Amazon products', () => {
  const banned = [/Sold by Amazon/i, /Check Price on Amazon/i, /\bverified\b/i, /Available Sizes/i, /\bdeals?\b/i, /fulfill?ed by/i, /\bin stock\b/i, /\bPrime\b/, /\$\d/, /€\d/, /★/, /\bBest Types\b/, /\btested\b/i, /\bofficial (?:product|listing|store)\b/i];
  for (const { rel, html } of generated) {
    const text = visibleText(html);
    for (const re of banned) assert.doesNotMatch(text, re, `${rel} ${re}`);
  }
});

test('structured data has no offers or ratings, and unlinked cards publish no identifier', () => {
  for (const { rel, html } of pages) {
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const data = JSON.parse(json);
      assert.doesNotMatch(json, /"Offer"|"AggregateOffer"|[Aa]ggregateRating|"offers"|"review"/, rel);
      if (data['@type'] === 'Product' && data.sku) assert.ok(affiliate.isValidAsin(data.sku), rel);
    }
  }
  for (const [id] of unlinkedEntries(review)) {
    const page = pages.find((p) => p.rel === `products/${id}/index.html`);
    assert.ok(page, `${id} keeps its page`);
    assert.equal(amazonAnchors(page.html).filter((a) => attr(a, 'data-product-id') === id).length, 0, id);
    assert.ok(visibleText(page.html).includes(affiliate.NO_LINK_NOTE), id);
  }
});

test('no Amazon-hosted image and no Amazon search link anywhere in the output', () => {
  for (const file of publishedFiles()) {
    const text = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(text, /media-amazon\.com|images-amazon\.com|ssl-images-amazon\.com/, relPath(file));
    assert.doesNotMatch(text, /amazon\.[a-z.]+\/s\?/, relPath(file));
  }
});

test('no published date is later than the build day', () => {
  const today = todayIso();
  const files = [...pages.map((p) => path.join(ROOT, p.rel)), path.join(ROOT, 'sitemap.xml'), ...fs.readdirSync(path.join(ROOT, 'data')).filter((f) => f.endsWith('.json')).map((f) => path.join(ROOT, 'data', f))];
  for (const file of files) {
    for (const [date] of fs.readFileSync(file, 'utf8').matchAll(/\b20\d\d-[01]\d-[0-3]\d\b/g)) {
      assert.ok(date <= today, `${relPath(file)} shows ${date}`);
    }
  }
});

test('every page loads scripts and styles through content-hashed ?v= URLs', () => {
  const hash = (rel) => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex').slice(0, 12);
  for (const { rel, html } of generated) {
    const refs = [...html.matchAll(/(?:src|href)="(\/assets\/(?:js|css)\/[^"?]+)\?v=([^"]+)"/g)];
    assert.ok(refs.length >= 7, rel);
    for (const [, asset, version] of refs) assert.equal(version, hash(asset.slice(1)), `${rel} ${asset}`);
  }
});

test('every generated page carries the static region note and no region selector', () => {
  for (const { rel, html } of generated) {
    assert.ok(visibleText(html).includes(affiliate.REGION_NOTE), rel);
    assert.doesNotMatch(html, /marketplaceSelect|<select[^>]*aria-label="(?:Amazon Marketplace|Shopping region)"/, rel);
  }
  for (const rel of ['privacy/index.html', 'cookies/index.html']) assert.doesNotMatch(readText(rel), /s1gk-marketplace|shopping region|Amazon marketplace/i, rel);
});

test('the marketplace disclaimer lists exactly the ten active marketplaces', () => {
  const text = visibleText(readText('marketplace-disclaimer/index.html'));
  for (const m of affiliate.ACTIVE_MARKETPLACES) assert.ok(text.includes(m.storefront), m.storefront);
  assert.doesNotMatch(text, /Australia|Japan|amazon\.com\.au|amazon\.co\.jp|will be activated/);
});
