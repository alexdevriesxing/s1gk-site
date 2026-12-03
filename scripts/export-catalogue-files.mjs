// Writes the catalogue exports in data/products/ (served publicly and by /api/admin/export).
// Only cards linked by the identity review are exported; links come from the shared builder.
import fs from 'node:fs';
import path from 'node:path';
import { affiliate, loadLinkedCatalogue } from './lib/linked-catalogue.mjs';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'data/products');
fs.mkdirSync(OUT_DIR, { recursive: true });

const { catalog } = loadLinkedCatalogue(ROOT);

const HEADERS = [
  'InternalProductID',
  'Category',
  'Subcategory',
  'Brand',
  'ProductName',
  'ModelNumber',
  'ASIN',
  'ParentASIN',
  'Marketplace',
  'AffiliateURL',
  'OriginalDescription',
  'Specifications',
  'AgeGroup',
  'Gender',
  'ProductType',
  'LinkStatus',
  'PublicationStatus'
];

function csvCell(v) {
  const s = v == null ? '' : (typeof v === 'object' ? JSON.stringify(v) : String(v));
  return `"${s.replace(/"/g, '""')}"`;
}

function toCsv(rows, headers = HEADERS) {
  return [
    headers.map(csvCell).join(','),
    ...rows.map(r => headers.map(h => csvCell(r[h])).join(','))
  ].join('\n') + '\n';
}

const masterRecords = catalog.filter(p => p.linked).map(p => ({
  InternalProductID: p.id,
  Category: p.primaryCategory,
  Subcategory: (p.secondaryCategories && p.secondaryCategories[0]) || p.productType,
  Brand: p.brand,
  ProductName: p.name,
  ModelNumber: p.model,
  ASIN: p.asin,
  ParentASIN: p.parentAsin || '',
  Marketplace: 'Amazon.com',
  AffiliateURL: affiliate.buildAmazonProductUrl(p.asin),
  OriginalDescription: p.editorialDescription,
  Specifications: p.specifications || {},
  AgeGroup: p.ageGroup,
  Gender: p.gender,
  ProductType: p.productType,
  LinkStatus: 'linked',
  PublicationStatus: p.publicationStatus || 'published'
}));

const validationRows = masterRecords.map(r => ({
  InternalProductID: r.InternalProductID,
  ASIN: r.ASIN,
  ASINFormatValid: affiliate.isValidAsin(r.ASIN),
  AffiliateLinkValid: r.AffiliateURL === affiliate.buildAmazonProductUrl(r.ASIN),
  LinkStatus: r.LinkStatus
}));

const buckets = {
  'goalkeeper-gloves.csv': masterRecords.filter(r => r.ProductType === 'Goalkeeper Gloves' || r.ProductType === 'Gloves'),
  'goalkeeper-clothing.csv': masterRecords.filter(r => r.Category === 'goalkeeping' && r.ProductType !== 'Goalkeeper Gloves' && r.ProductType !== 'Gloves'),
  'football-boots.csv': masterRecords.filter(r => ['Football Boots', 'Junior Football Boots', 'Turf Shoes', 'Futsal Shoes'].includes(r.ProductType)),
  'performance-sportswear.csv': masterRecords.filter(r => r.Category === 'sportswear'),
  'lifestyle-apparel.csv': masterRecords.filter(r => r.Category === 'apparel'),
  'sports-footwear.csv': masterRecords.filter(r => ['Running Shoes', 'Indoor & Lifestyle Footwear', 'Lifestyle Shoes'].includes(r.ProductType)),
  'accessories.csv': masterRecords.filter(r => r.Category === 'accessories' || r.Category === 'football'),
  'junior-products.csv': masterRecords.filter(r => r.AgeGroup === 'Junior' || r.AgeGroup === 'Youth / Adult')
};

for (const [filename, rows] of Object.entries(buckets)) {
  fs.writeFileSync(path.join(OUT_DIR, filename), toCsv(rows), 'utf8');
}

fs.writeFileSync(path.join(OUT_DIR, 'master-catalogue.csv'), toCsv(masterRecords), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'master-catalogue.json'), JSON.stringify(masterRecords, null, 2), 'utf8');
fs.writeFileSync(
  path.join(OUT_DIR, 'asin-validation-report.csv'),
  toCsv(validationRows, ['InternalProductID', 'ASIN', 'ASINFormatValid', 'AffiliateLinkValid', 'LinkStatus']),
  'utf8'
);
// Cards without a link are not exported here; their review records stay unpublished.
fs.writeFileSync(path.join(OUT_DIR, 'rejected-products.csv'), toCsv([], ['InternalProductID', 'Brand', 'ProductName']), 'utf8');

console.log(JSON.stringify({
  exported: masterRecords.length,
  notExported: catalog.length - masterRecords.length,
  buckets: Object.fromEntries(Object.entries(buckets).map(([k, v]) => [k, v.length]))
}, null, 2));
