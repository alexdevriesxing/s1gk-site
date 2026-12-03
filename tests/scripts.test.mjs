import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, affiliate, loadReview, readJson, readText, unlinkedEntries } from './helpers.mjs';

const run = (script, args = [], env = {}) => spawnSync(process.execPath, [script, ...args], { cwd: ROOT, encoding: 'utf8', env: { ...process.env, ...env } });

test('the Creators API script stops before reading credentials while the API is not authorized', () => {
  const src = readText('scripts/creators-api-sync.mjs');
  assert.match(src, /const AMAZON_API_AUTHORIZED = false;/);
  assert.ok(src.indexOf('if (!AMAZON_API_AUTHORIZED)') < src.indexOf('process.env'), 'switch is checked before any environment read');
  const out = run('scripts/creators-api-sync.mjs', [], { AMAZON_CREATORS_ACCESS_KEY: 'x', AMAZON_CREATORS_SECRET_KEY: 'y', AMAZON_PARTNER_TAG: 'other-21', AMAZON_MARKETPLACE: 'www.amazon.de' });
  assert.equal(out.status, 0, out.stderr);
  assert.match(out.stdout, /AmazonApiNotAuthorized/);
  assert.doesNotMatch(out.stdout, /other-21|amazon\.de/);
});

test('no script, Function, browser script or workflow requests Amazon pages or APIs', () => {
  const files = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
      const rel = `${dir}/${e.name}`;
      if (e.isDirectory()) { if (rel !== 'scripts/affiliate') walk(rel); } else if (/\.(m?js|ya?ml)$/.test(e.name)) files.push(rel);
    }
  })('scripts');
  for (const dir of ['functions', 'assets/js', '.github']) (function walk(d) {
    for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
      const rel = `${d}/${e.name}`;
      if (e.isDirectory()) walk(rel); else files.push(rel);
    }
  })(dir);
  assert.ok(files.length > 20);
  for (const rel of files) {
    const src = readText(rel);
    assert.doesNotMatch(src, /puppeteer|playwright|chromium|paapi|webservices\.amazon|amzn\.to|a\.co\//i, rel);
    // Allowed: the Creators API documentation link and the documented link format (with an <ASIN> placeholder) in comments.
    const urls = (src.match(/https?:\/\/[a-z0-9.-]*amazon\.[a-z.]+[^\s'"`)]*/gi) || [])
      .filter((u) => !u.startsWith('https://affiliate-program.amazon.com/creatorsapi/docs') && !u.includes('<ASIN>'));
    assert.deepEqual(urls, [], rel);
  }
  for (const rel of files.filter((f) => !f.startsWith('scripts/affiliate/'))) {
    assert.doesNotMatch(readText(rel), /affiliate-rules/, `${rel} must not use the guard's fixture builder`);
  }
  for (const cmd of Object.values(readJson('package.json').scripts)) {
    const file = (cmd.match(/node (scripts\/\S+\.mjs)/) || [])[1];
    if (file) assert.ok(fs.existsSync(path.join(ROOT, file)), `${cmd} points at an existing script`);
  }
});

test('catalogue validation, SEO audit and the local integrity check pass on the committed output', () => {
  const validate = run('scripts/validate-catalog.mjs');
  assert.equal(validate.status, 0, validate.stdout + validate.stderr);
  const report = JSON.parse(validate.stdout);
  assert.equal(report.linkedProducts, 74);
  assert.equal(report.unlinkedProducts, 2);
  const audit = run('scripts/seo-audit.mjs');
  assert.equal(audit.status, 0, audit.stdout);
  const integrity = run('scripts/daily-integrity-check.mjs');
  assert.equal(integrity.status, 0, integrity.stdout);
});

test('catalogue exports list linked products only, with builder links and no evidence URLs', () => {
  const review = loadReview();
  const dir = path.join(ROOT, 'data/products');
  const master = readJson('data/products/master-catalogue.json');
  assert.equal(master.length, 74);
  for (const row of master) {
    assert.equal(review.products[row.InternalProductID].decision, 'linked');
    assert.equal(row.AffiliateURL, affiliate.buildAmazonProductUrl(row.ASIN));
    assert.equal('SourceURL' in row, false);
  }
  for (const file of fs.readdirSync(dir).filter((f) => /\.(csv|json)$/.test(f))) {
    const text = fs.readFileSync(path.join(dir, file), 'utf8');
    assert.doesNotMatch(text, /verified/i, file);
    for (const [, r] of unlinkedEntries(review)) assert.ok(!text.includes(r.formerAsin), file);
  }
  assert.equal(readText('data/products/rejected-products.csv').trim().split('\n').length, 1, 'no rejected rows are published');
});

test('the Gear Pick rotation uses linked adult cards only, stores no links and never repeats on consecutive days', () => {
  const schedule = readJson('data/gear-pick-schedule.json');
  const byId = new Map(readJson('data/catalog.json').map((p) => [p.id, p]));
  const review = loadReview();
  const slots = schedule.schedule;
  assert.equal(slots.length, 30);
  slots.forEach((slot, i) => {
    const card = byId.get(slot.productId);
    assert.ok(card, slot.productId);
    assert.equal(slot.dayIndex, i + 1);
    assert.equal(review.products[slot.productId].decision, 'linked', `day ${slot.dayIndex} is linked`);
    assert.notEqual(card.ageGroup, 'Junior');
    assert.equal('affiliateUrl' in slot, false);
    assert.equal('asin' in slot, false);
    assert.notEqual(slot.productId, slots[(i + 1) % slots.length].productId, `day ${slot.dayIndex} and the next day differ`);
  });
  const md = readText('docs/GEAR_PICK_SCHEDULE.md');
  assert.doesNotMatch(md, /amazon\.com\/dp|verified|skipped/i);
  const integrity = JSON.parse(run('scripts/daily-integrity-check.mjs').stdout);
  assert.deepEqual(integrity.gearPickSlotsSkippedNoLink, []);
});
