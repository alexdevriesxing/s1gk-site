import fs from 'node:fs';
import path from 'node:path';
import { REVIEW_FILE, affiliate, checkReview } from './lib/linked-catalogue.mjs';

const ROOT = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
const review = JSON.parse(fs.readFileSync(path.join(ROOT, REVIEW_FILE), 'utf8'));

// Catalogue and identity review must agree (one entry per card, same identifier, valid format).
const errors = checkReview(catalog, review);
const seenSlugs = new Set();
const byCategory = {};
const byBrand = {};
let linkedProducts = 0;

for (const p of catalog) {
  if (!p.slug || seenSlugs.has(p.slug)) errors.push(`Duplicate or missing slug: ${p.slug}`);
  seenSlugs.add(p.slug);
  if ('affiliateUrl' in p) errors.push(`Stored affiliateUrl on ${p.id}: links come from assets/js/affiliate.js`);
  if (p.asin != null && !affiliate.buildAmazonProductUrl(p.asin)) errors.push(`Invalid ASIN on ${p.id}`);
  if (p.asin != null) linkedProducts += 1;
  byCategory[p.primaryCategory] = (byCategory[p.primaryCategory] || 0) + 1;
  byBrand[p.brand] = (byBrand[p.brand] || 0) + 1;
}

const report = {
  totalProducts: catalog.length,
  linkedProducts,
  unlinkedProducts: catalog.length - linkedProducts,
  byCategory,
  byBrand,
  errors,
  passed: errors.length === 0
};

console.log(JSON.stringify(report, null, 2));
if (errors.length > 0) process.exit(1);
