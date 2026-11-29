import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
const originals = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/originals.json'), 'utf8'));

// Exclude Junior-only items from the primary homepage ad (audience eligibility)
const eligible = catalog.filter(p =>
  p.publicationStatus === 'published' &&
  p.verificationStatus === 'verified_asin' &&
  /^[A-Z0-9]{10}$/.test(p.asin) &&
  p.ageGroup !== 'Junior'
);

const gkPool = eligible.filter(p => p.primaryCategory === 'goalkeeping');
const bootPool = eligible.filter(p => p.primaryCategory === 'footwear');
const gearPool = eligible.filter(p => ['sportswear', 'accessories', 'football', 'apparel'].includes(p.primaryCategory));

// 30-day weighted pattern: 15 GK (50%), 8 Boots (26.7%), 7 Sportswear/Accessories (23.3%)
const PATTERN = [
  'gk', 'boot', 'gk', 'gear', 'gk', 'boot',
  'gk', 'gear', 'gk', 'boot', 'gk', 'gear',
  'gk', 'boot', 'gk', 'gear', 'gk', 'boot',
  'gk', 'gear', 'gk', 'boot', 'gk', 'gear',
  'gk', 'boot', 'gk', 'gear', 'gk', 'boot'
];

const usedIds = new Set();
let lastBrand = null;

function pickFrom(pool) {
  // Prefer a brand different from yesterday's brand and not yet used in the 30-day cycle
  let candidate = pool.find(p => !usedIds.has(p.id) && p.brand !== lastBrand);
  if (!candidate) candidate = pool.find(p => !usedIds.has(p.id));
  if (!candidate) candidate = eligible.find(p => !usedIds.has(p.id) && p.brand !== lastBrand);
  if (!candidate) candidate = eligible.find(p => !usedIds.has(p.id));
  if (candidate) {
    usedIds.add(candidate.id);
    lastBrand = candidate.brand;
  }
  return candidate;
}

const schedule = PATTERN.map((slot, index) => {
  const pool = slot === 'gk' ? gkPool : (slot === 'boot' ? bootPool : gearPool);
  const p = pickFrom(pool);
  return {
    dayIndex: index + 1,
    slotWeight: slot === 'gk' ? 'Goalkeeper Equipment' : (slot === 'boot' ? 'Football Boots & Footwear' : 'Sportswear & Accessories'),
    productId: p.id,
    asin: p.asin,
    brand: p.brand,
    name: p.name,
    productType: p.productType,
    primaryCategory: p.primaryCategory,
    affiliateUrl: `https://www.amazon.com/dp/${p.asin}?tag=xelarindo-20`
  };
});

const fallbackEditorial = originals.length > 0 ? {
  type: 'originals_editorial',
  id: originals[0].id,
  name: originals[0].name,
  category: originals[0].category,
  description: originals[0].description,
  slug: originals[0].slug,
  statusLabel: 'Forthcoming S1GK Originals Concept — Not Yet Available for Purchase'
} : {
  type: 'originals_editorial',
  id: 's1gk-own-the-box',
  name: 'S1GK Own The Box — Keeper Academy & Gear Intelligence',
  category: 'Editorial',
  description: 'Explore our 50 Keeper Academy guides on glove latex, boot outsole safety, and matchday preparation.',
  slug: '/guides/',
  statusLabel: 'S1GK Editorial Feature'
};

const output = {
  version: '1.0.0',
  timezone: 'Europe/Amsterdam',
  epochDate: '2026-11-01',
  rotationDays: 30,
  generatedAt: new Date().toISOString(),
  weights: { goalkeeping: '50%', footwear: '26.7%', sportswearAndAccessories: '23.3%' },
  schedule,
  fallbackEditorial
};

fs.writeFileSync(path.join(ROOT, 'data/gear-pick-schedule.json'), JSON.stringify(output, null, 2), 'utf8');

const md = [
  '# OWN THE BOX — Gear Pick of the Day: 30-Day Rotation Schedule',
  '',
  `- **Timezone:** \`Europe/Amsterdam\` (rotates daily at \`00:00:00\`, configurable via \`GEAR_PICK_TIMEZONE\`)`,
  `- **Epoch Date:** \`${output.epochDate}\``,
  `- **Unique Products in 30-Day Cycle:** ${new Set(schedule.map(s => s.productId)).size} / 30 (zero duplicate products)`,
  `- **Weighting:** 15 Goalkeeper Equipment (50%), 8 Football Boots & Footwear (26.7%), 7 Sportswear & Accessories (23.3%)`,
  `- **Audience Eligibility:** Adult/Unisex verified products only (Junior-only items excluded)`,
  `- **Cache Control:** Cloudflare edge \`s-maxage\` dynamically calculated to exact seconds until next midnight \`Europe/Amsterdam\``,
  `- **Fallback:** If no eligible Amazon product is available, displays clearly labeled S1GK Originals forthcoming concept (\`${fallbackEditorial.name}\`)`,
  '',
  '| Day | Slot Weight | Brand | Product | ASIN | Affiliate URL |',
  '|---:|---|---|---|---|---|',
  ...schedule.map(s => `| ${s.dayIndex} | ${s.slotWeight} | ${s.brand} | ${s.name} | \`${s.asin}\` | \`${s.affiliateUrl}\` |`)
].join('\n') + '\n';

fs.writeFileSync(path.join(ROOT, 'GEAR_PICK_SCHEDULE.md'), md, 'utf8');
console.log(JSON.stringify({ totalDays: schedule.length, uniqueProducts: usedIds.size }, null, 2));
