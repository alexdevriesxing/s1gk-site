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

test('no script or workflow requests Amazon pages or APIs', () => {
  const files = [...fs.readdirSync(path.join(ROOT, 'scripts')).filter((f) => f.endsWith('.mjs')).map((f) => `scripts/${f}`), '.github/workflows/daily-integrity.yml'];
  for (const rel of files) {
    const src = readText(rel);
    assert.doesNotMatch(src, /fetch\([^)]*amazon|puppeteer|playwright|chromium|paapi|webservices\.amazon/i, rel);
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

test('the Gear Pick schedule references catalogue cards only and stores no links', () => {
  const schedule = readJson('data/gear-pick-schedule.json');
  const ids = new Set(readJson('data/catalog.json').map((p) => p.id));
  assert.equal(schedule.schedule.length, 30);
  for (const slot of schedule.schedule) {
    assert.ok(ids.has(slot.productId), slot.productId);
    assert.equal('affiliateUrl' in slot, false);
    assert.equal('asin' in slot, false);
  }
  assert.doesNotMatch(readText('GEAR_PICK_SCHEDULE.md'), /amazon\.com\/dp|verified/i);
});
