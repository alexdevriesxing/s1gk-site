import fs from 'node:fs';
import path from 'node:path';
import { affiliate } from './lib/linked-catalogue.mjs';

const ROOT = process.cwd();
const htmlFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || (dir === ROOT && ['docs', 'tests', 'scripts'].includes(entry.name))) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}

walk(ROOT);

const issues = [];
let affiliateLinksChecked = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');

  if (!/<title>[^<]+<\/title>/.test(html)) issues.push(`${rel}: missing <title>`);
  if (!/<meta name="description" content="[^"]+">/.test(html)) issues.push(`${rel}: missing meta description`);
  if (!/<link rel="canonical" href="https:\/\/www\.s1gk\.com\//.test(html)) issues.push(`${rel}: missing canonical`);
  if (!/<h1[\s>]/.test(html)) issues.push(`${rel}: missing <h1>`);

  // Amazon links must be the shared builder's exact link with the fixed rel
  const amazonLinks = html.match(/<a[^>]+href="https?:\/\/(?:www\.)?amazon\.[^"]+"[^>]*>/g) || [];
  for (const tag of amazonLinks) {
    affiliateLinksChecked++;
    const asin = (tag.match(/data-asin="([^"]*)"/) || [])[1];
    if ((tag.match(/href="([^"]*)"/) || [])[1] !== affiliate.buildAmazonProductUrl(asin)) issues.push(`${rel}: Amazon link is not the builder link`);
    if (!tag.includes(`rel="${affiliate.REL}"`)) issues.push(`${rel}: Amazon link rel is not "${affiliate.REL}"`);
  }

  // Check internal hrefs resolve
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map(m => m[1]);
  for (const href of hrefs) {
    if (href === '/' || href.startsWith('/assets/') || href === '/favicon.svg' || href === '/manifest.webmanifest' || href === '/sitemap.xml' || href === '/llms.txt') continue;
    const target = href.endsWith('/') ? path.join(ROOT, href.slice(1), 'index.html') : path.join(ROOT, href.slice(1));
    if (!fs.existsSync(target)) {
      issues.push(`${rel}: broken internal link ${href}`);
    }
  }
}

console.log(JSON.stringify({
  htmlPagesAudited: htmlFiles.length,
  affiliateLinksChecked,
  issueCount: issues.length,
  issues: issues.slice(0, 30)
}, null, 2));

if (issues.length > 0) process.exit(1);
