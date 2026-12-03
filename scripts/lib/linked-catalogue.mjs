// Joins data/catalog.json with the identity review. Build, exports and checks use this to decide which cards get an Amazon link.
// The review file lives under scripts/ (not served: see _redirects) and is never copied into published output.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
export const affiliate = require('../../assets/js/affiliate.js');
export const REVIEW_FILE = 'scripts/affiliate/amazon-identity-review.json';

const readJson = (root, rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));

/** A card is linked only when its review says so for the same identifier and the builder accepts it. */
export function isLinked(product, review) {
  const entry = review.products[product.id];
  return Boolean(entry && entry.decision === 'linked' && entry.asin === product.asin && affiliate.buildAmazonProductUrl(product.asin));
}

/** Returns a list of problems; an empty list means catalogue and review agree. */
export function checkReview(catalog, review) {
  const problems = [];
  const ids = new Set();
  const asins = new Set();
  for (const p of catalog) {
    const entry = review.products[p.id];
    if (ids.has(p.id)) problems.push(`duplicate card id ${p.id}`);
    ids.add(p.id);
    if (!entry) { problems.push(`no review entry for ${p.id}`); continue; }
    if (entry.decision === 'linked') {
      if (!isLinked(p, review)) problems.push(`${p.id}: catalogue identifier does not match its linked review entry or is invalid`);
      if (asins.has(p.asin)) problems.push(`duplicate identifier on ${p.id}`);
      asins.add(p.asin);
    } else if (entry.decision === 'unlinked') {
      if (p.asin != null) problems.push(`${p.id}: unlinked card still carries an identifier`);
    } else {
      problems.push(`${p.id}: unknown review decision ${entry.decision}`);
    }
  }
  for (const id of Object.keys(review.products)) if (!ids.has(id)) problems.push(`review entry without a card: ${id}`);
  return problems;
}

/** Loads both files, fails on disagreement, and returns cards with a `linked` flag (never written back). */
export function loadLinkedCatalogue(root = process.cwd()) {
  const catalog = readJson(root, 'data/catalog.json');
  const review = readJson(root, REVIEW_FILE);
  const problems = checkReview(catalog, review);
  if (problems.length) throw new Error(`Identity review and catalogue disagree:\n- ${problems.join('\n- ')}`);
  return { catalog: catalog.map((p) => ({ ...p, linked: isLinked(p, review) })), review };
}
