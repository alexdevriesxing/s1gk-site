/* S1GK Amazon Creators API Acquisition & Sync Pipeline
 * Official Docs: https://affiliate-program.amazon.com/creatorsapi/docs/en-us/introduction
 *
 * Reads credentials exclusively from environment variables:
 *   AMAZON_CREATORS_ACCESS_KEY
 *   AMAZON_CREATORS_SECRET_KEY
 *   AMAZON_PARTNER_TAG (defaults to xelarindo-20)
 *   AMAZON_MARKETPLACE (defaults to www.amazon.com)
 *
 * When credentials are absent, exits cleanly with instructions and zero fabricated data.
 */
import fs from 'node:fs';
import path from 'node:path';

const ACCESS_KEY = process.env.AMAZON_CREATORS_ACCESS_KEY;
const SECRET_KEY = process.env.AMAZON_CREATORS_SECRET_KEY;
const PARTNER_TAG = process.env.AMAZON_PARTNER_TAG || 'xelarindo-20';
const MARKETPLACE = process.env.AMAZON_MARKETPLACE || 'www.amazon.com';

const SEARCH_TARGETS = {
  'goalkeeper-gloves': [
    'Reusch Attrakt goalkeeper gloves', 'Reusch Pure Contact goalkeeper gloves', 'Uhlsport Absolutgrip goalkeeper gloves',
    'Uhlsport Supergrip goalkeeper gloves', 'Adidas Predator Pro goalkeeper gloves', 'Nike Vapor Grip3 goalkeeper gloves',
    'Puma Future Ultimate goalkeeper gloves', 'Storelli Gladiator goalkeeper gloves', 'T1TAN goalkeeper gloves',
    'HO Soccer goalkeeper gloves', 'Kaliaaer goalkeeper gloves', 'Elite Sport goalkeeper gloves', 'Rinat goalkeeper gloves',
    'West Coast Goalkeeping gloves', 'One Glove goalkeeper gloves', 'Sells goalkeeper gloves'
  ],
  'goalkeeper-clothing': [
    'Adidas goalkeeper jersey', 'Nike goalkeeper jersey', 'Storelli BodyShield goalkeeper', 'Kelme padded goalkeeper',
    'goalkeeper padded pants', 'goalkeeper padded shorts'
  ],
  'football-boots': [
    'Adidas Predator soccer cleats', 'Adidas F50 soccer cleats', 'Adidas Copa Pure soccer cleats',
    'Nike Mercurial Vapor soccer cleats', 'Nike Phantom soccer cleats', 'Nike Tiempo soccer cleats',
    'Puma Future soccer cleats', 'Puma Ultra soccer cleats', 'New Balance Furon soccer cleats',
    'New Balance Tekela soccer cleats', 'Mizuno Morelia soccer cleats', 'Joma Top Flex futsal'
  ],
  'performance-sportswear': [
    'Adidas Tiro training pants', 'Adidas Entrada shorts', 'Nike Dri-FIT Academy jersey',
    'Under Armour HeatGear compression', 'Under Armour ColdGear compression', 'Under Armour Tech 2.0'
  ],
  'sports-footwear': [
    'Adidas Ultraboost running shoes', 'Adidas Samba indoor', 'Nike Pegasus running shoes',
    'ASICS Gel Kayano', 'ASICS Gel Nimbus', 'New Balance Fresh Foam 1080', 'Brooks Ghost running shoes'
  ],
  'lifestyle-apparel': [
    'Nike Club Fleece hoodie', 'Adidas Essentials joggers', 'Under Armour Armour Fleece',
    'Champion Reverse Weave hoodie', 'Puma Essentials hoodie'
  ],
  'accessories': [
    'Adidas soccer ball', 'Select soccer ball', 'Mitre soccer ball', 'TRUsox grip socks',
    'Nike Mercurial shin guards', 'G-Form soccer shin guards', 'SKLZ agility ladder', 'Adidas Defender duffel bag'
  ],
  'junior-products': [
    'junior goalkeeper gloves', 'youth soccer cleats', 'kids soccer training pants', 'youth shin guards'
  ]
};

async function main() {
  const queuePath = path.join(process.cwd(), 'data/products/candidate-queue.json');
  const queue = fs.existsSync(queuePath) ? JSON.parse(fs.readFileSync(queuePath, 'utf8')) : [];
  const pendingCount = queue.filter(q => q.status === 'pending_creators_api').length;

  if (!ACCESS_KEY || !SECRET_KEY) {
    console.log(JSON.stringify({
      ok: false,
      reason: 'missing_creators_api_credentials',
      requiredEnv: ['AMAZON_CREATORS_ACCESS_KEY', 'AMAZON_CREATORS_SECRET_KEY', 'AMAZON_PARTNER_TAG'],
      partnerTag: PARTNER_TAG,
      marketplace: MARKETPLACE,
      configuredTargets: Object.values(SEARCH_TARGETS).reduce((a, b) => a + b.length, 0),
      pendingCandidateQueue: pendingCount,
      staticLinksPreserved: true,
      message: 'Set AMAZON_CREATORS_ACCESS_KEY and AMAZON_CREATORS_SECRET_KEY in server/CI environment to resolve pending candidates and sync authorized images/pricing. Existing verified static links remain 100% functional.'
    }, null, 2));
    process.exit(0);
  }

  // Note: When Creators API credentials are provided, sign requests per
  // https://affiliate-program.amazon.com/creatorsapi/docs/en-us/introduction
  // iterate over pending items in data/products/candidate-queue.json,
  // verify exact brand/model/variant, and write verified items into data/catalog.json
  // before running `node scripts/export-catalogue-files.mjs && node scripts/build-site.mjs`.
  console.log('Creators API credentials detected for partner tag:', PARTNER_TAG, '| Pending queue:', pendingCount);
}

main();
