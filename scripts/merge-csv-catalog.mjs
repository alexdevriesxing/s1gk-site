import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const catalogPath = path.join(ROOT, 'data/catalog.json');
const brandsPath = path.join(ROOT, 'data/brands.json');

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const brands = JSON.parse(fs.readFileSync(brandsPath, 'utf8'));

const RAW_CSV = `Category,Subcategory,Brand,Product,ASIN,AffiliateURL
Goalkeeping,Gloves,Reusch,Attrakt Infinity Finger Support,B0CTDMGQ5Y,https://www.amazon.com/dp/B0CTDMGQ5Y?tag=xelarindo-20
Goalkeeping,Gloves,Uhlsport,Aquagrip HN,B0C74PQFTN,https://www.amazon.com/dp/B0C74PQFTN?tag=xelarindo-20
Goalkeeping,Gloves,Adidas,Predator League Goalkeeper Gloves,B0CKWR1MRB,https://www.amazon.com/dp/B0CKWR1MRB?tag=xelarindo-20
Goalkeeping,Gloves,Adidas,Predator Match Fingersave,B0D6Z7YS6R,https://www.amazon.com/dp/B0D6Z7YS6R?tag=xelarindo-20
Goalkeeping,Gloves,T1TAN,Legend Professional Goalkeeper Gloves,B0FH5HCMHQ,https://www.amazon.com/dp/B0FH5HCMHQ?tag=xelarindo-20
Goalkeeping,Gloves,T1TAN,Classic 1.0 Black-Out Finger Protection,B0CSBSNH8P,https://www.amazon.com/dp/B0CSBSNH8P?tag=xelarindo-20
Goalkeeping,Gloves,T1TAN,Rebel 2.0 Finger Protection,B0DBRGRZ3K,https://www.amazon.com/dp/B0DBRGRZ3K?tag=xelarindo-20
Goalkeeping,Gloves,GK Saver,Professional 3D Blackout,B07CWC34Z3,https://www.amazon.com/dp/B07CWC34Z3?tag=xelarindo-20
Goalkeeping,Gloves,WVVOU,Performance Goalkeeper Gloves,B0DYJD1J9C,https://www.amazon.com/dp/B0DYJD1J9C?tag=xelarindo-20
Goalkeeping,Gloves,Storelli,Electric Goalkeeper Gloves,B0CQ3S5KSG,https://www.amazon.com/dp/B0CQ3S5KSG?tag=xelarindo-20
Goalkeeping,Gloves,Storelli,Silencer Menace Goalkeeper Gloves,B08CL67953,https://www.amazon.com/dp/B08CL67953?tag=xelarindo-20
Goalkeeping,Gloves,Storelli,Lightning Goalkeeper Gloves,B0BXBJ1YV8,https://www.amazon.com/dp/B0BXBJ1YV8?tag=xelarindo-20
Goalkeeping,Matchwear,Kelme,Goalkeeper Pro Padded Jersey Set,B09KMC87YL,https://www.amazon.com/dp/B09KMC87YL?tag=xelarindo-20
Goalkeeping,Matchwear,Kelme,Padded Goalkeeper Jersey and Shorts,B01E87EK2E,https://www.amazon.com/dp/B01E87EK2E?tag=xelarindo-20
Goalkeeping,Protection,Shinestone,Goalkeeper Padded Compression Jersey,B07MQ3DQBR,https://www.amazon.com/dp/B07MQ3DQBR?tag=xelarindo-20
Goalkeeping,Protection,Catch and Keep,Protection Goalkeeper Jersey,B09X1G614Y,https://www.amazon.com/dp/B09X1G614Y?tag=xelarindo-20
Footwear,Football Boots,New Balance,Tekela Magia Low Laced FG V4+,B0D35H3Q9R,https://www.amazon.com/dp/B0D35H3Q9R?tag=xelarindo-20
Footwear,Football Boots,New Balance,Furon Dispatch FG V7+,B0CGL1CNHD,https://www.amazon.com/dp/B0CGL1CNHD?tag=xelarindo-20
Footwear,Football Boots,Adidas,Predator Club Firm Multi Ground,B0F34KC2V6,https://www.amazon.com/dp/B0F34KC2V6?tag=xelarindo-20
Footwear,Football Boots,Puma,King Firm Artificial Ground,B0FR6721BY,https://www.amazon.com/dp/B0FR6721BY?tag=xelarindo-20
Footwear,Football Boots,Adidas,Copa Pure 2 Elite KT SG,B0FCVHW32V,https://www.amazon.com/dp/B0FCVHW32V?tag=xelarindo-20
Footwear,Football Boots,Adidas,F50 League Firm Multi Ground,B0CM821489,https://www.amazon.com/dp/B0CM821489?tag=xelarindo-20
Footwear,Junior Football Boots,New Balance,Tekela Magique FG V4+,B0C34FG55Z,https://www.amazon.com/dp/B0C34FG55Z?tag=xelarindo-20
Footwear,Football Boots,Puma,Ultra 5 Pro FG AG,B0CZ9LMR6J,https://www.amazon.com/dp/B0CZ9LMR6J?tag=xelarindo-20
Footwear,Football Boots,Puma,Future 8 Match FG AG,B0FR2GX1XS,https://www.amazon.com/dp/B0FR2GX1XS?tag=xelarindo-20
Footwear,Football Boots,Adidas,X Crazyfast Pro Firm Ground,B0C2K4Q9SX,https://www.amazon.com/dp/B0C2K4Q9SX?tag=xelarindo-20
Footwear,Turf Shoes,Adidas,F50 Club Messi Turf,B0CM83R1NF,https://www.amazon.com/dp/B0CM83R1NF?tag=xelarindo-20
Footwear,Junior Football Boots,Adidas,Goletto IX Firm Multi Ground,B0D2JL8HST,https://www.amazon.com/dp/B0D2JL8HST?tag=xelarindo-20
Footwear,Football Boots,Adidas,Copa Mundial,B000G4MKT4,https://www.amazon.com/dp/B000G4MKT4?tag=xelarindo-20
Footwear,Lifestyle Shoes,Adidas,Lite Racer Adapt 7.0,B0CKM8M2WT,https://www.amazon.com/dp/B0CKM8M2WT?tag=xelarindo-20
Sportswear,Football Shorts,Adidas,Entrada 26 Shorts,B0F3NPTNXT,https://www.amazon.com/dp/B0F3NPTNXT?tag=xelarindo-20
Sportswear,Training Shorts,Adidas,Train Essentials Pique 3-Stripes Shorts,B09Y2VGF2K,https://www.amazon.com/dp/B09Y2VGF2K?tag=xelarindo-20
Sportswear,Base Layers,Under Armour,Base 2.0 Crew Neck Shirt,B07K3H6MX8,https://www.amazon.com/dp/B07K3H6MX8?tag=xelarindo-20
Sportswear,Training Shirts,Under Armour,Tech 2.0 Long Sleeve Shirt,B0785FR36Q,https://www.amazon.com/dp/B0785FR36Q?tag=xelarindo-20
Sportswear,Compression Clothing,Under Armour,ColdGear Leggings,B08LNYYQSK,https://www.amazon.com/dp/B08LNYYQSK?tag=xelarindo-20
Apparel,Joggers,Under Armour,Armour Fleece Joggers,B09JKZH8VQ,https://www.amazon.com/dp/B09JKZH8VQ?tag=xelarindo-20
Apparel,Women's Track Tops,Adidas,All SZN Soft Lux Full-Zip Track Top,B0DQFFFRQS,https://www.amazon.com/dp/B0DQFFFRQS?tag=xelarindo-20
Accessories,Grip Socks,Maestro,Soccer Grip Socks,B0BHM92JN9,https://www.amazon.com/dp/B0BHM92JN9?tag=xelarindo-20
Accessories,Shin Guards,Nike,Mercurial Lite Shin Guards,B0B5HDKBVL,https://www.amazon.com/dp/B0B5HDKBVL?tag=xelarindo-20
Accessories,Shin Guards,G-Form,Pro S Blade Soccer Shin Guards,B08D2P8877,https://www.amazon.com/dp/B08D2P8877?tag=xelarindo-20
Accessories,Sports Bags,Under Armour,Undeniable Sackpack,B093LQPSV9,https://www.amazon.com/dp/B093LQPSV9?tag=xelarindo-20
Accessories,Caps,Under Armour,Blitzing Cap,B0C131VR9M,https://www.amazon.com/dp/B0C131VR9M?tag=xelarindo-20
Accessories,Visors,Under Armour,Launch Run Visor,B089KHHRRR,https://www.amazon.com/dp/B089KHHRRR?tag=xelarindo-20
Accessories,Sports Socks,Adidas,Women's Cushioned 3-Stripe Socks,B0F3L5W7HB,https://www.amazon.com/dp/B0F3L5W7HB?tag=xelarindo-20`;

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const existingAsins = new Set(catalog.map(p => p.asin));
const existingIds = new Set(catalog.map(p => p.id));
const existingBrands = new Set(brands.map(b => b.slug));

const lines = RAW_CSV.trim().split(/\r?\n/).slice(1);
let added = 0;

for (const line of lines) {
  const [cat, sub, brand, product, asin] = line.split(',').map(s => s.trim());
  if (existingAsins.has(asin)) continue;

  const fullName = product.toLowerCase().startsWith(brand.toLowerCase()) ? product : `${brand} ${product}`;
  let id = slugify(fullName);
  if (existingIds.has(id)) id = `${id}-${asin.toLowerCase().slice(-4)}`;

  const primaryCategory = cat.toLowerCase();
  const isJunior = /junior/i.test(sub) || /junior|kids|youth/i.test(product);
  const isWomen = /women/i.test(sub) || /women/i.test(product);
  const hasFp = /finger\s*(support|protection|save)/i.test(product);
  const isAquagrip = /aqua/i.test(product);
  const isInf = /infinity/i.test(product);
  const isTurf = /turf/i.test(sub) || /turf/i.test(product);
  const isSG = /\bsg\b/i.test(product);
  const isAG = /\bag\b/i.test(product) || /artificial ground/i.test(product);
  const isFG = /\bfg\b/i.test(product) || /firm/i.test(product) || /copa mundial/i.test(product);

  const secondary = [slugify(sub)];
  if (sub === 'Gloves') {
    if (hasFp) secondary.push('finger-protection-gloves');
    if (isAquagrip) secondary.push('wet-weather-gloves', 'match-gloves');
    if (isInf) secondary.push('artificial-grass-gloves', 'training-gloves');
    if (!isInf && !hasFp && !isAquagrip) secondary.push('match-gloves');
  }
  if (sub === 'Matchwear') secondary.push('goalkeeper-jerseys');
  if (sub === 'Protection') secondary.push('padded-protection', 'goalkeeper-jerseys');
  if (sub === 'Football Boots' || sub === 'Junior Football Boots') {
    secondary.push('football');
    if (isFG) secondary.push('firm-ground-football-boots');
    if (isAG) secondary.push('artificial-ground-football-boots');
    if (isSG) secondary.push('soft-ground-football-boots');
    if (isJunior) secondary.push('junior-footwear');
  }
  if (sub === 'Turf Shoes') secondary.push('turf-football-shoes', 'football');
  if (sub === 'Lifestyle Shoes') secondary.push('lifestyle-sneakers');
  if (sub === 'Football Shorts' || sub === 'Training Shorts') secondary.push('training-shorts', 'football');
  if (sub === 'Base Layers') secondary.push('base-layers', 'compression-wear');
  if (sub === 'Training Shirts') secondary.push('training-shirts');
  if (sub === 'Compression Clothing') secondary.push('compression-wear', 'base-layers');
  if (sub === 'Joggers') secondary.push('sportswear', 'joggers');
  if (sub === "Women's Track Tops") secondary.push('sportswear', 'womens-sportswear', 'training-jackets');
  if (sub === 'Grip Socks') secondary.push('grip-socks');
  if (sub === 'Shin Guards') secondary.push('shin-guards', 'football');
  if (sub === 'Sports Bags') secondary.push('sports-bags');
  if (sub === 'Caps' || sub === 'Visors') secondary.push('apparel');
  if (sub === 'Sports Socks') secondary.push('sports-socks');

  const soleType = sub === 'Turf Shoes' ? 'TF (Turf)'
    : isSG ? 'SG (Soft Ground)'
    : (isFG && isAG) ? 'FG/AG'
    : isFG ? 'FG (Firm Ground)'
    : null;

  const playingSurface = sub === 'Gloves'
    ? (isInf ? ['Artificial Grass', 'Hard Ground'] : ['Natural Grass', 'Artificial Grass'])
    : sub === 'Turf Shoes' ? ['Artificial Turf (TF)']
    : isSG ? ['Soft / Wet Natural Grass']
    : (isFG && isAG) ? ['Natural Grass', 'Artificial Grass']
    : isFG ? ['Natural Grass']
    : null;

  const gloveCut = sub === 'Gloves'
    ? (/\bhn\b/i.test(product) ? 'Half-Negative (HN)' : 'Negative / Hybrid')
    : null;

  const record = {
    id,
    slug: id,
    name: fullName,
    brand,
    model: product,
    productType: sub,
    primaryCategory,
    secondaryCategories: [...new Set(secondary)],
    attributes: [sub, isJunior ? 'Junior' : 'Adult', ...(hasFp ? ['Finger Protection'] : [])],
    gender: isWomen ? 'Women' : 'Unisex',
    ageGroup: isJunior ? 'Junior' : 'Adult',
    skillLevel: /pro|elite|legend|aquagrip|mundial/i.test(product) ? 'Match / Elite' : 'Academy / Match',
    sport: 'Football',
    sizes: sub === 'Gloves' ? ['7', '8', '9', '10', '11'] : (sub.includes('Boots') || sub.includes('Shoes') ? (isJunior ? ['1Y', '2Y', '3Y', '4Y', '5Y'] : ['8', '9', '10', '11', '12']) : ['S', 'M', 'L', 'XL']),
    colors: ['Standard'],
    materials: 'Manufacturer specification (see Amazon listing)',
    technology: product,
    gloveCut,
    fingerProtection: sub === 'Gloves' ? (hasFp ? 'Finger Protection Spines' : 'None') : null,
    playingSurface,
    soleType,
    weatherSuitability: isAquagrip ? ['Wet Weather', 'All-Weather'] : ['All-Weather'],
    editorialDescription: `${fullName} — verified ${brand} ${sub.toLowerCase()} listing on Amazon.com.`,
    buyingAdvice: `Check sizing and surface compatibility on Amazon.com before ordering ${fullName}.`,
    specifications: {
      Brand: brand,
      Model: product,
      Category: `${cat} · ${sub}`,
      ASIN: asin
    },
    imageSource: 'withheld_pending_api',
    imageRights: 'Requires Amazon Creators API or manufacturer authorization',
    authorizedImageUrl: null,
    imageExpiresAt: null,
    marketplace: 'US',
    asin,
    affiliateUrl: `https://www.amazon.com/dp/${asin}?tag=xelarindo-20`,
    verificationStatus: 'verified_asin',
    lastVerified: '2026-11-27',
    availabilityStatus: 'check_on_amazon',
    authorizedPrice: null,
    priceTimestamp: null,
    featured: false,
    relatedProducts: [],
    relatedGuides: sub === 'Gloves' ? ['how-to-choose-goalkeeper-gloves'] : (sub.includes('Boots') ? ['choosing-football-boots-by-playing-surface'] : ['how-to-build-a-goalkeeper-training-kit']),
    commerceType: 'amazon_affiliate',
    futureSku: null,
    publicationStatus: 'published'
  };

  catalog.push(record);
  existingAsins.add(asin);
  existingIds.add(id);
  added++;

  const bSlug = slugify(brand);
  if (!existingBrands.has(bSlug)) {
    brands.push({
      slug: bSlug,
      name: brand,
      specialization: `${cat} & ${sub}`,
      country: 'International',
      summary: `${brand} sports equipment and apparel available via verified Amazon.com listings on S1GK.`,
      keyTechnologies: [sub],
      buyingGuidance: `Review sizing and surface fit for ${brand} ${sub.toLowerCase()} before purchasing on Amazon.`,
      featured: false
    });
    existingBrands.add(bSlug);
  }
}

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), 'utf8');
fs.writeFileSync(brandsPath, JSON.stringify(brands, null, 2), 'utf8');
console.log(`Merged ${added} new verified products. Total catalog: ${catalog.length} products, ${brands.length} brands.`);
