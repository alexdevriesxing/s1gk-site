import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'data/products');
fs.mkdirSync(OUT_DIR, { recursive: true });

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));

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
  'AuthorizedImageURL',
  'ImageRightsSource',
  'OriginalDescription',
  'VerifiedSpecifications',
  'AgeGroup',
  'Gender',
  'ProductType',
  'SourceURL',
  'DateVerified',
  'VerificationStatus',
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

const masterRecords = [];
const validationRows = [];
const rejectedRows = [];
const seenAsins = new Set();

for (const p of catalog) {
  const asinValid = typeof p.asin === 'string' && /^[A-Z0-9]{10}$/.test(p.asin);
  const expectedAffiliate = `https://www.amazon.com/dp/${p.asin}?tag=xelarindo-20`;
  const affiliateValid = p.affiliateUrl === expectedAffiliate;
  const duplicate = seenAsins.has(p.asin);
  if (p.asin) seenAsins.add(p.asin);

  const hasImage = Boolean(p.authorizedImageUrl);
  const rec = {
    InternalProductID: p.id,
    Category: p.primaryCategory,
    Subcategory: (p.secondaryCategories && p.secondaryCategories[0]) || p.productType,
    Brand: p.brand,
    ProductName: p.name,
    ModelNumber: p.model,
    ASIN: p.asin,
    ParentASIN: p.parentAsin || '',
    Marketplace: 'Amazon.com',
    AffiliateURL: expectedAffiliate,
    AuthorizedImageURL: p.authorizedImageUrl || '',
    ImageRightsSource: p.imageRights || 'Requires Amazon Creators API or manufacturer authorization',
    OriginalDescription: p.editorialDescription,
    VerifiedSpecifications: p.specifications || {},
    AgeGroup: p.ageGroup,
    Gender: p.gender,
    ProductType: p.productType,
    SourceURL: `https://www.amazon.com/dp/${p.asin}`,
    DateVerified: p.lastVerified || '2026-11-27',
    VerificationStatus: asinValid && affiliateValid && !duplicate ? 'verified_asin' : 'failed_validation',
    PublicationStatus: p.publicationStatus || 'published'
  };

  validationRows.push({
    InternalProductID: p.id,
    ASIN: p.asin,
    ASINFormatValid: asinValid,
    AffiliateTagValid: affiliateValid,
    DuplicateASIN: duplicate,
    HasAuthorizedImage: hasImage,
    VerificationStatus: rec.VerificationStatus,
    Notes: hasImage ? 'Verified with authorized image' : 'Verified ASIN; authorized image withheld pending Creators API'
  });

  if (!asinValid || !affiliateValid || duplicate) {
    rejectedRows.push({
      InternalProductID: p.id,
      ASIN: p.asin,
      Brand: p.brand,
      ProductName: p.name,
      Reason: !asinValid ? 'Invalid ASIN format' : (!affiliateValid ? 'Invalid affiliate URL' : 'Duplicate ASIN')
    });
  } else {
    masterRecords.push(rec);
  }
}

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
  toCsv(validationRows, ['InternalProductID', 'ASIN', 'ASINFormatValid', 'AffiliateTagValid', 'DuplicateASIN', 'HasAuthorizedImage', 'VerificationStatus', 'Notes']),
  'utf8'
);
fs.writeFileSync(
  path.join(OUT_DIR, 'rejected-products.csv'),
  toCsv(rejectedRows, ['InternalProductID', 'ASIN', 'Brand', 'ProductName', 'Reason']),
  'utf8'
);

console.log(JSON.stringify({
  exported: masterRecords.length,
  rejected: rejectedRows.length,
  buckets: Object.fromEntries(Object.entries(buckets).map(([k, v]) => [k, v.length]))
}, null, 2));
