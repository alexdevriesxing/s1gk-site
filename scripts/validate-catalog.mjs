import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));

const errors = [];
const warnings = [];
const seenIds = new Set();
const seenAsins = new Set();
const seenSlugs = new Set();
const byCategory = {};
const byBrand = {};

for (const p of catalog) {
  if (!p.id || seenIds.has(p.id)) errors.push(`Duplicate or missing id: ${p.id}`);
  seenIds.add(p.id);

  if (!p.slug || seenSlugs.has(p.slug)) errors.push(`Duplicate or missing slug: ${p.slug}`);
  seenSlugs.add(p.slug);

  if (!p.asin || !/^[A-Z0-9]{10}$/.test(p.asin)) errors.push(`Invalid ASIN on ${p.id}: ${p.asin}`);
  if (seenAsins.has(p.asin)) errors.push(`Duplicate ASIN ${p.asin} on ${p.id}`);
  seenAsins.add(p.asin);

  const expectedUrl = `https://www.amazon.com/dp/${p.asin}?tag=xelarindo-20`;
  if (p.affiliateUrl !== expectedUrl) errors.push(`Invalid affiliateUrl on ${p.id}: ${p.affiliateUrl}`);

  if (!p.authorizedImageUrl) warnings.push(`Missing authorizedImageUrl on ${p.id} (withheld per Amazon license)`);

  byCategory[p.primaryCategory] = (byCategory[p.primaryCategory] || 0) + 1;
  byBrand[p.brand] = (byBrand[p.brand] || 0) + 1;
}

const report = {
  totalVerifiedProducts: catalog.length,
  byCategory,
  byBrand,
  missingAuthorizedImages: warnings.length,
  errors,
  passed: errors.length === 0
};

console.log(JSON.stringify(report, null, 2));
if (errors.length > 0) process.exit(1);
