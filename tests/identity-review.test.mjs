import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, affiliate, loadCatalog, loadReview, publishedFiles, relPath, readText, unlinkedEntries } from './helpers.mjs';

const review = loadReview();
const catalog = loadCatalog();

test('every catalogue card has exactly one review entry and every entry has a card', () => {
  const ids = catalog.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), Object.keys(review.products).sort());
});

test('linked cards carry their reviewed identifier; unlinked cards carry none', () => {
  for (const p of catalog) {
    const r = review.products[p.id];
    if (r.decision === 'linked') {
      assert.equal(p.asin, r.asin, p.id);
      assert.ok(affiliate.buildAmazonProductUrl(p.asin), `${p.id} has a valid identifier`);
      assert.ok(r.evidence && r.evidence.title, `${p.id} records its evidence`);
      assert.match(r.status, /^unverified/, `${p.id} is not called verified`);
    } else {
      assert.equal(r.decision, 'unlinked', p.id);
      assert.equal(p.asin, null, `${p.id} has no identifier in the catalogue`);
      assert.ok(r.formerAsin && r.code && r.reason, `${p.id} records identifier, code and reason`);
      assert.notEqual(p.commerceType, 'amazon_affiliate', `${p.id} is not marked as an affiliate product`);
      assert.doesNotMatch(JSON.stringify(p), /Amazon listing|on Amazon\.com/, `${p.id} text does not point at Amazon`);
    }
  }
});

test('the reviewed decisions: two cards unlinked, the rest linked', () => {
  assert.deepEqual(unlinkedEntries(review).map(([id, r]) => [id, r.code]).sort(), [
    ['adidas-copa-mundial', 'soleplate-not-established'],
    ['puma-future-ultimate-fg', 'edition-conflict'],
  ]);
  assert.equal(catalog.filter((p) => p.asin).length, 74);
});

test('no unlinked identifier or review reason appears in any published file', () => {
  const unlinked = unlinkedEntries(review);
  const hits = [];
  for (const file of publishedFiles()) {
    const text = fs.readFileSync(file, 'utf8');
    for (const [id, r] of unlinked) {
      if (text.includes(r.formerAsin)) hits.push(`${relPath(file)}: ${id} identifier`);
      if (text.includes(r.reason)) hits.push(`${relPath(file)}: ${id} reason`);
    }
    if (/amazon-identity-review/.test(text) && !/\.md$/.test(file)) hits.push(`${relPath(file)}: review file referenced`);
  }
  assert.deepEqual(hits, []);
});

test('the review file, scripts, tests and docs are not served by Pages', () => {
  const rules = readText('_redirects').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/));
  for (const dir of ['/docs/*', '/scripts/*', '/tests/*']) {
    const index = rules.findIndex(([source]) => source === dir);
    assert.ok(index >= 0, `${dir} has a rule`);
    assert.equal(rules[index][2], '301', `${dir} is a supported redirect status`);
    const firstOtherSplat = rules.findIndex(([source], i) => i !== index && source.includes('*') && !['/docs/*', '/scripts/*', '/tests/*'].includes(source));
    assert.ok(firstOtherSplat === -1 || firstOtherSplat > index, `${dir} comes before other splat rules`);
  }
  assert.ok(fs.existsSync(path.join(ROOT, 'scripts/affiliate/amazon-identity-review.json')));
});

test('cards make no colour, size or verification claims and keep no stored links or Amazon images', () => {
  for (const p of catalog) {
    for (const key of ['affiliateUrl', 'verificationStatus', 'lastVerified', 'sizes', 'colors', 'authorizedImageUrl', 'imageExpiresAt', 'authorizedPrice', 'priceTimestamp', 'availabilityStatus']) {
      assert.ok(!(key in p), `${p.id} has no ${key}`);
    }
  }
  const published = ['data/catalog.json', 'data/brands.json', 'data/guides.json', 'data/marketplaces.json', 'data/gear-pick-schedule.json'];
  for (const rel of published) assert.doesNotMatch(readText(rel), /\bverified\b|verified_asin/i, rel);
});

test('glove cuts are claimed only where the recorded title names them', () => {
  for (const p of catalog) {
    const r = review.products[p.id];
    if (r.evidence?.source !== 'import-csv' || !/glove/i.test(p.productType)) continue;
    if (/\bHN\b/.test(r.evidence.title)) assert.equal(p.gloveCut, 'Half-Negative (HN)', p.id);
    else assert.equal(p.gloveCut, null, p.id);
  }
});

test('report files live in docs/; the root README makes no affiliate claims', () => {
  const rootMd = fs.readdirSync(ROOT).filter((f) => f.toLowerCase().endsWith('.md'));
  assert.deepEqual(rootMd, ['README.md']);
  for (const f of ['AMAZON_ASSOCIATES_COMPLIANCE.md', 'PRODUCT_CATALOGUE_REPORT.md', 'GEAR_PICK_SCHEDULE.md', 'README_DEPLOY.md']) {
    assert.ok(fs.existsSync(path.join(ROOT, 'docs', f)), f);
  }
  const readme = readText('README.md');
  assert.doesNotMatch(readme, /verified|Global Earning|commission|earn from|best|official|tested|\bAU\b|\bJP\b|Australia|Japan/i);
  for (const [, target] of readme.matchAll(/\]\(([^)#]+)\)/g)) {
    if (!/^https?:/.test(target)) assert.ok(fs.existsSync(path.join(ROOT, target)), `README link ${target} exists`);
  }
});

test('no script can re-add an identifier outside the review', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'scripts/merge-csv-catalog.mjs')), false);
});
