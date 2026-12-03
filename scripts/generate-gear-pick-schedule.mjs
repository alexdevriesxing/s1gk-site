// Gear Pick of the Day rotation. `node scripts/generate-gear-pick-schedule.mjs` picks a new 30-day schedule from linked,
// non-junior cards; `--markdown-only` keeps data/gear-pick-schedule.json and rewrites docs/GEAR_PICK_SCHEDULE.md from it.
// Slots store card ids only; the Function and the page take identifiers from data/catalog.json and links from the builder.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadLinkedCatalogue } from './lib/linked-catalogue.mjs';

const ROOT = process.cwd();
const SCHEDULE_PATH = path.join(ROOT, 'data/gear-pick-schedule.json');

// 30-day weighted pattern: 15 GK (50%), 8 Boots (26.7%), 7 Sportswear/Accessories (23.3%)
const PATTERN = [
  'gk', 'boot', 'gk', 'gear', 'gk', 'boot',
  'gk', 'gear', 'gk', 'boot', 'gk', 'gear',
  'gk', 'boot', 'gk', 'gear', 'gk', 'boot',
  'gk', 'gear', 'gk', 'boot', 'gk', 'gear',
  'gk', 'boot', 'gk', 'gear', 'gk', 'boot'
];

const SLOT_LABELS = { gk: 'Goalkeeper Equipment', boot: 'Football Boots & Footwear', gear: 'Sportswear & Accessories' };

export function buildSchedule(catalog, originals) {
  // Exclude Junior-only items from the primary homepage pick (audience eligibility) and cards without an Amazon link.
  const eligible = catalog.filter(p => p.publicationStatus === 'published' && p.linked && p.ageGroup !== 'Junior');
  const pools = {
    gk: eligible.filter(p => p.primaryCategory === 'goalkeeping'),
    boot: eligible.filter(p => p.primaryCategory === 'footwear'),
    gear: eligible.filter(p => ['sportswear', 'accessories', 'football', 'apparel'].includes(p.primaryCategory))
  };
  const usedIds = new Set();
  let lastBrand = null;
  const pickFrom = (pool) => {
    // Prefer a brand different from yesterday's brand and not yet used in the 30-day cycle
    const candidate = pool.find(p => !usedIds.has(p.id) && p.brand !== lastBrand)
      || pool.find(p => !usedIds.has(p.id))
      || eligible.find(p => !usedIds.has(p.id) && p.brand !== lastBrand)
      || eligible.find(p => !usedIds.has(p.id));
    if (candidate) {
      usedIds.add(candidate.id);
      lastBrand = candidate.brand;
    }
    return candidate;
  };
  const schedule = PATTERN.map((slot, index) => {
    const p = pickFrom(pools[slot]);
    return {
      dayIndex: index + 1,
      slotWeight: SLOT_LABELS[slot],
      productId: p.id,
      brand: p.brand,
      name: p.name,
      productType: p.productType,
      primaryCategory: p.primaryCategory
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
  return {
    version: '1.0.0',
    timezone: 'Europe/Amsterdam',
    epochDate: '2026-11-01',
    rotationDays: 30,
    generatedAt: new Date().toISOString(),
    weights: { goalkeeping: '50%', footwear: '26.7%', sportswearAndAccessories: '23.3%' },
    schedule,
    fallbackEditorial
  };
}

export function renderMarkdown(output, catalog) {
  const linked = new Set(catalog.filter(p => p.linked).map(p => p.id));
  return [
    '# OWN THE BOX — Gear Pick of the Day: 30-Day Rotation Schedule',
    '',
    `- **Timezone:** \`Europe/Amsterdam\` (rotates daily at \`00:00:00\`, configurable via \`GEAR_PICK_TIMEZONE\`)`,
    `- **Epoch Date:** \`${output.epochDate}\``,
    `- **Unique Products in 30-Day Cycle:** ${new Set(output.schedule.map(s => s.productId)).size} / 30`,
    `- **Weighting:** 15 Goalkeeper Equipment (50%), 8 Football Boots & Footwear (26.7%), 7 Sportswear & Accessories (23.3%)`,
    `- **Audience Eligibility:** Adult/Unisex products only (Junior-only items excluded)`,
    `- **Amazon links:** built on the page by \`assets/js/affiliate.js\`; the rotation is built from cards with an Amazon link; if a card loses its link, the Function shows the next linked slot with that slot's label`,
    `- **Fallback:** If no eligible Amazon product is available, displays clearly labeled S1GK Originals forthcoming concept (\`${output.fallbackEditorial.name}\`)`,
    '',
    '| Day | Slot Weight | Brand | Product | Amazon link |',
    '|---:|---|---|---|---|',
    ...output.schedule.map(s => `| ${s.dayIndex} | ${s.slotWeight} | ${s.brand} | ${s.name} | ${linked.has(s.productId) ? 'yes' : 'no (next linked slot shown)'} |`)
  ].join('\n') + '\n';
}

function main() {
  const { catalog } = loadLinkedCatalogue(ROOT);
  let output;
  if (process.argv.includes('--markdown-only')) {
    output = JSON.parse(fs.readFileSync(SCHEDULE_PATH, 'utf8'));
  } else {
    const originals = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/originals.json'), 'utf8'));
    output = buildSchedule(catalog, originals);
    fs.writeFileSync(SCHEDULE_PATH, JSON.stringify(output, null, 2), 'utf8');
  }
  fs.writeFileSync(path.join(ROOT, 'docs/GEAR_PICK_SCHEDULE.md'), renderMarkdown(output, catalog), 'utf8');
  console.log(JSON.stringify({ totalDays: output.schedule.length, uniqueProducts: new Set(output.schedule.map(s => s.productId)).size }, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
