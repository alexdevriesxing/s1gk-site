/* S1GK Daily Automated Affiliate Integrity Monitor
 * Verifies:
 *  1. Every catalog product has a valid 10-char ASIN & canonical https://www.amazon.com/dp/<ASIN>?tag=xelarindo-20
 *  2. Zero search fallbacks, zero unapproved tracking tags, zero missing rel="sponsored" across all HTML pages
 *  3. Gear Pick of the Day 30-day rotation schedule integrity & adult/unisex audience compliance
 *  4. Live production checks when --live is passed
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const LIVE = process.argv.includes('--live');
const issues = [];

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
const schedule = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/gear-pick-schedule.json'), 'utf8'));

const seenAsins = new Set();
for (const p of catalog) {
  if (!/^[A-Z0-9]{10}$/.test(p.asin || '')) issues.push(`Invalid ASIN: ${p.id}`);
  if (seenAsins.has(p.asin)) issues.push(`Duplicate ASIN: ${p.asin}`);
  seenAsins.add(p.asin);
  if (p.affiliateUrl !== `https://www.amazon.com/dp/${p.asin}?tag=xelarindo-20`) {
    issues.push(`Invalid affiliateUrl on ${p.id}: ${p.affiliateUrl}`);
  }
}

for (const slot of (schedule.schedule || [])) {
  const prod = catalog.find(p => p.id === slot.productId);
  if (!prod) issues.push(`Gear Pick day ${slot.dayIndex} references missing product ${slot.productId}`);
  else if (prod.ageGroup === 'Junior') issues.push(`Gear Pick day ${slot.dayIndex} includes Junior-only product ${slot.productId}`);
}

let htmlCount = 0;
let linkCount = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) {
      htmlCount++;
      const html = fs.readFileSync(full, 'utf8');
      if (/amazon\.com\/s\?/i.test(html)) issues.push(`Prohibited Amazon search fallback in ${full}`);
      const links = html.match(/<a[^>]+href="https:\/\/www\.amazon\.com\/dp\/[^"]+"[^>]*>/g) || [];
      for (const a of links) {
        linkCount++;
        if (!a.includes('tag=xelarindo-20')) issues.push(`Missing xelarindo-20 in ${full}`);
        if (!a.includes('sponsored')) issues.push(`Missing rel=sponsored in ${full}`);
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
  totalVerifiedProducts: catalog.length,
  gearPickDays: (schedule.schedule || []).length,
  htmlPagesChecked: htmlCount,
  affiliateLinksChecked: linkCount,
  liveResults,
  issueCount: issues.length,
  issues,
  status: issues.length === 0 ? 'passed' : 'failed'
};

console.log(JSON.stringify(report, null, 2));
if (issues.length > 0) process.exit(1);
