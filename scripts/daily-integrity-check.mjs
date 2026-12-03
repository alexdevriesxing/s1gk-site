/* S1GK Daily Automated Affiliate Integrity Monitor
 * Verifies:
 *  1. Catalogue and identity review agree; every linked card has a valid identifier for the shared builder
 *  2. Every Amazon anchor in the HTML is the exact builder link with rel="sponsored nofollow noopener"; no search fallbacks
 *  3. Gear Pick of the Day 30-day rotation integrity & adult/unisex audience compliance
 *  4. Live production checks when --live is passed (GET of three site URLs; unchanged)
 */
import fs from 'node:fs';
import path from 'node:path';
import { REVIEW_FILE, affiliate, checkReview } from './lib/linked-catalogue.mjs';

const ROOT = process.cwd();
const LIVE = process.argv.includes('--live');
const SKIP_DIRS = new Set(['node_modules', 'docs', 'tests', 'scripts']);
const issues = [];

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
const review = JSON.parse(fs.readFileSync(path.join(ROOT, REVIEW_FILE), 'utf8'));
const schedule = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/gear-pick-schedule.json'), 'utf8'));

issues.push(...checkReview(catalog, review));
const linkedAsins = new Set(catalog.filter(p => p.asin != null).map(p => p.asin));

const skippedSlots = [];
for (const slot of (schedule.schedule || [])) {
  const prod = catalog.find(p => p.id === slot.productId);
  if (!prod) issues.push(`Gear Pick day ${slot.dayIndex} references missing product ${slot.productId}`);
  else if (prod.ageGroup === 'Junior') issues.push(`Gear Pick day ${slot.dayIndex} includes Junior-only product ${slot.productId}`);
  else if (prod.asin == null) skippedSlots.push(slot.dayIndex);
}

let htmlCount = 0;
let linkCount = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || (dir === ROOT && SKIP_DIRS.has(entry.name))) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) {
      htmlCount++;
      const html = fs.readFileSync(full, 'utf8');
      if (/amazon\.[a-z.]+\/s\?/i.test(html)) issues.push(`Prohibited Amazon search fallback in ${full}`);
      const links = html.match(/<a[^>]+href="https?:\/\/(?:www\.)?amazon\.[^"]+"[^>]*>/g) || [];
      for (const a of links) {
        linkCount++;
        const asin = (a.match(/data-asin="([^"]*)"/) || [])[1];
        const href = (a.match(/href="([^"]*)"/) || [])[1];
        if (!linkedAsins.has(asin) || href !== affiliate.buildAmazonProductUrl(asin)) issues.push(`Non-builder Amazon link in ${full}: ${href}`);
        if (!a.includes(`rel="${affiliate.REL}"`)) issues.push(`Wrong rel on Amazon link in ${full}`);
      }
    }
  }
}
walk(ROOT);

async function runLiveChecks() {
  if (!LIVE) return null;
  const endpoints = [
    'https://www.s1gk.com/',
    'https://www.s1gk.com/api/gear-pick',
    'https://www.s1gk.com/data/catalog.json'
  ];
  const results = {};
  for (const url of endpoints) {
    try {
      const r = await fetch(url);
      results[url] = r.status;
      if (!r.ok) issues.push(`Live endpoint ${url} returned HTTP ${r.status}`);
    } catch (e) {
      results[url] = e.message;
      issues.push(`Live endpoint ${url} failed: ${e.message}`);
    }
  }
  return results;
}

const liveResults = await runLiveChecks();
const report = {
  runDate: new Date().toISOString(),
  totalProducts: catalog.length,
  linkedProducts: linkedAsins.size,
  gearPickDays: (schedule.schedule || []).length,
  gearPickSlotsSkippedNoLink: skippedSlots,
  htmlPagesChecked: htmlCount,
  affiliateLinksChecked: linkCount,
  liveResults,
  issueCount: issues.length,
  issues,
  status: issues.length === 0 ? 'passed' : 'failed'
};

console.log(JSON.stringify(report, null, 2));
if (issues.length > 0) process.exit(1);
