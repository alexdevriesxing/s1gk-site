// Shared helpers for the affiliate tests. Read-only; no network access.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);

export const affiliate = require(path.join(ROOT, 'assets/js/affiliate.js'));
export const REVIEW_PATH = path.join(ROOT, 'scripts/affiliate/amazon-identity-review.json');

export const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
export const readText = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
export const loadReview = () => JSON.parse(fs.readFileSync(REVIEW_PATH, 'utf8'));
export const loadCatalog = () => readJson('data/catalog.json');

// Top-level directories that are never served: local-only folders, and folders that _redirects answers with a redirect.
const UNPUBLISHED_DIRS = new Set(['.git', 'node_modules', '.npm-cache', '.tmp', 'docs', 'scripts', 'tests']);
const TEXT_EXT = new Set(['.html', '.htm', '.js', '.mjs', '.json', '.csv', '.md', '.txt', '.xml', '.toml', '.sql', '.yml', '.yaml', '.webmanifest', '.svg']);

export function publishedFiles({ ext = TEXT_EXT } = {}) {
  const out = [];
  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (UNPUBLISHED_DIRS.has(entry.name) && dir === ROOT) continue;
      if (entry.name === '.git' || entry.name === 'node_modules') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (ext.has(path.extname(entry.name).toLowerCase()) || (ext === TEXT_EXT && ['_headers', '_redirects'].includes(entry.name))) out.push(full);
    }
  })(ROOT);
  return out;
}

export const relPath = (full) => path.relative(ROOT, full).replace(/\\/g, '/');
export const htmlPages = () => publishedFiles({ ext: new Set(['.html']) });

export const visibleText = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&#39;|&apos;/g, "'")
  .replace(/\s+/g, ' ');

export const amazonAnchors = (html) => html.match(/<a\b[^>]*href="https?:\/\/(?:www\.)?amazon\.[^"]*"[^>]*>/g) || [];
export const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];

export function linkedIds(review = loadReview()) {
  return new Set(Object.entries(review.products).filter(([, r]) => r.decision === 'linked').map(([id]) => id));
}

export function unlinkedEntries(review = loadReview()) {
  return Object.entries(review.products).filter(([, r]) => r.decision === 'unlinked');
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}
