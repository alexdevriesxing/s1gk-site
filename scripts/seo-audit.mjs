import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const htmlFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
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

  // Check affiliate links for xelarindo-20 and rel="sponsored"
  const amazonLinks = html.match(/<a[^>]+href="https:\/\/www\.amazon\.com\/dp\/[^"]+"[^>]*>/g) || [];
  for (const tag of amazonLinks) {
    affiliateLinksChecked++;
    if (!tag.includes('tag=xelarindo-20')) issues.push(`${rel}: Amazon link missing tag=xelarindo-20`);
    if (!tag.includes('sponsored')) issues.push(`${rel}: Amazon link missing rel=sponsored`);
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
