import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
const existingIds = new Set(catalog.map(p => p.id));

const BRAND_LINES = [
  // Goalkeeper Gloves
  { brand: 'Reusch', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Attrakt Gold X', 'Attrakt Fusion Strapless', 'Attrakt Solid', 'Attrakt Grip', 'Pure Contact Silver', 'Pure Contact Infinity', 'Serathor Prime', 'Fit Control Pro G3', 'Attrakt Freegel Gold', 'Attrakt Duo'] },
  { brand: 'Uhlsport', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Prediction Supergrip+', 'Prediction Absolutgrip HN', 'Powerline Supergrip+', 'Powerline Absolutgrip', 'Hyperact Supergrip+', 'Speed Contact Absolutgrip', 'Starter Soft', 'Classic Soft Pro'] },
  { brand: 'Adidas', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Predator Pro Hybrid', 'Predator Pro Fingersave', 'Predator Match', 'Predator Training', 'X Speedportal Pro', 'Copa Pro Goalkeeper', 'Tiro Club Goalkeeper', 'Tiro League'] },
  { brand: 'Nike', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Vapor Grip3', 'Phantom Shadow', 'Match Goalkeeper', 'Spyne Pro', 'Mercurial Touch Elite', 'Dynamic Fit'] },
  { brand: 'Puma', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Future Ultimate NC', 'Future Match NC', 'Ultra Ultimate 1', 'Ultra Grip 1 Hybrid Pro', 'King XL', 'Attacanto'] },
  { brand: 'T1TAN', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Alien Gravity Blue 2.0', 'Alien Blackout 2.0', 'Beast 3.0', 'Classic 1.0 White-Out', 'Rebel 2.0 White-Out', 'Turbo', 'Red Beast 3.0'] },
  { brand: 'HO Soccer', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Phenomenon Pro II', 'Supremo Pro II', 'One Flat', 'Eskudo III', 'Initial', 'Guerrero Pro'] },
  { brand: 'Storelli', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Exoshield Gladiator Pro 3', 'Lightning 2', 'Silencer Ploy', 'Electric 2'] },
  { brand: 'Kelme', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['K-Grip Pro', 'Star 360', 'Nebula', 'Vortex'] },
  { brand: 'Rinat', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Egotiko Stellar Pro', 'Fenix Quantum', 'Asimetrik Etniko', 'Kancerbero'] },
  { brand: 'Elite Sport', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['Neo Aqua', 'Revolution II', 'Black Solo', 'Vibora'] },
  { brand: 'Select', category: 'goalkeeping', type: 'Goalkeeper Gloves', models: ['88 Pro Grip', '77 Super Grip', '33 Allround', '03 Youth'] },
  // Goalkeeper Clothing & Protection
  { brand: 'Storelli', category: 'goalkeeping', type: 'Goalkeeper Clothing', models: ['BodyShield GK Short Sleeve', 'BodyShield Turf Burn Leggings', 'ExoShield GK Jersey', 'BodyShield GK Shorts', 'ExoShield Head Guard'] },
  { brand: 'Kelme', category: 'goalkeeping', type: 'Goalkeeper Clothing', models: ['Padded GK Pants', 'Pro GK Long Sleeve', 'GK Training Shorts'] },
  { brand: 'Adidas', category: 'goalkeeping', type: 'Goalkeeper Clothing', models: ['Tiro 24 GK Jersey', 'Tiro 23 Pro GK Jersey', 'Entrada 22 GK Jersey', 'Condivo 22 GK Jersey'] },
  { brand: 'Nike', category: 'goalkeeping', type: 'Goalkeeper Clothing', models: ['Gardien IV GK Jersey', 'Park IV GK Jersey', 'Dri-FIT GK Pant'] },
  { brand: 'Puma', category: 'goalkeeping', type: 'Goalkeeper Clothing', models: ['teamLIGA GK Jersey', 'teamULTIMATE GK Jersey', 'teamGOAL GK Pants'] },
  { brand: 'Uhlsport', category: 'goalkeeping', type: 'Goalkeeper Clothing', models: ['Score GK Set', 'Essential Padded GK Pant', 'Bionikframe Body'] },
  { brand: 'Reusch', category: 'goalkeeping', type: 'Goalkeeper Clothing', models: ['Alex Breezer GK Pants', 'Csaba GK Short', 'Match Padded Jersey'] },
  // Football Boots & Futsal
  { brand: 'Adidas', category: 'footwear', type: 'Football Boots', models: ['Predator Elite FG', 'Predator League FG/MG', 'Predator Club TF', 'F50 Elite FG', 'F50 Pro AG', 'Copa Pure II Elite FG', 'Copa Pure II League', 'Copa Gloro II FG', 'Kaiser 5 Liga', 'Mundial Team TF'] },
  { brand: 'Nike', category: 'footwear', type: 'Football Boots', models: ['Mercurial Vapor 16 Elite FG', 'Mercurial Superfly 10 Pro', 'Phantom GX 2 Elite FG', 'Phantom Luna 2 Academy', 'Tiempo Legend 10 Elite FG', 'Tiempo Legend 10 Club TF', 'Streetgato IC', 'LunarGato II IC'] },
  { brand: 'Puma', category: 'footwear', type: 'Football Boots', models: ['Future 7 Ultimate FG/AG', 'Future 7 Match TT', 'Ultra 5 Ultimate FG/AG', 'Ultra 5 Match IT', 'King Ultimate FG/AG', 'King Pro TT'] },
  { brand: 'New Balance', category: 'footwear', type: 'Football Boots', models: ['Furon v7+ Pro FG', 'Tekela v4+ Pro FG', '442 v2 Pro FG', 'Audazo v6 Pro IN'] },
  { brand: 'Joma', category: 'footwear', type: 'Futsal Shoes', models: ['Top Flex IN', 'Top Flex Rebound', 'Regate Rebound', 'Maxima IN', 'Dribling TF', 'Aguila FG'] },
  { brand: 'Kelme', category: 'footwear', type: 'Futsal Shoes', models: ['Precision IN', 'Star 360 Michelin', 'Trueno IN', 'Subito Turf'] },
  { brand: 'Mizuno', category: 'footwear', type: 'Football Boots', models: ['Morelia Neo IV Beta Japan', 'Morelia II Japan FG', 'Alpha Elite FG', 'Monarcida Neo III'] },
  // Running & Athletic Footwear
  { brand: 'ASICS', category: 'footwear', type: 'Running Shoes', models: ['Gel-Kayano 31', 'Gel-Nimbus 26', 'Novablast 4', 'GT-2000 13', 'Gel-Cumulus 26'] },
  { brand: 'Adidas', category: 'footwear', type: 'Running Shoes', models: ['Ultraboost 5X', 'Adizero Boston 12', 'Supernova Rise', 'Duramo SL', 'Samba Classic'] },
  { brand: 'Nike', category: 'footwear', type: 'Running Shoes', models: ['Pegasus 41', 'Vomero 17', 'Structure 25', 'Winflo 11'] },
  { brand: 'New Balance', category: 'footwear', type: 'Running Shoes', models: ['Fresh Foam X 1080v14', 'FuelCell Rebel v4', 'Fresh Foam X 880v14'] },
  { brand: 'Brooks', category: 'footwear', type: 'Running Shoes', models: ['Ghost 16', 'Adrenaline GTS 24', 'Glycerin 21'] },
  // Footballs & Accessories & Training Equipment
  { brand: 'Select', category: 'football', type: 'Footballs', models: ['Brillant Super TB', 'Numero 10', 'Royale', 'Flash Turf', 'Futsal Master', 'Diamond'] },
  { brand: 'Adidas', category: 'football', type: 'Footballs', models: ['UCL Pro Match Ball', 'Tiro Pro', 'Tiro League', 'Starlancer Club', 'Conext 24'] },
  { brand: 'Nike', category: 'football', type: 'Footballs', models: ['Flight Official Match', 'Academy Team', 'Pitch Training', 'Maestro Futsal'] },
  { brand: 'Puma', category: 'football', type: 'Footballs', models: ['Orbita 1 TB', 'Orbita 3 Match', 'Cumulus'] },
  { brand: 'Mitre', category: 'football', type: 'Footballs', models: ['Ultimax Pro', 'Delta Max', 'Impell Training'] },
  { brand: 'SKLZ', category: 'accessories', type: 'Training Equipment', models: ['Pro Training Agility Cones', 'Quickster Soccer Trainer', 'Solo Assist Rebounder', 'Speed Hurdles'] },
  { brand: 'G-Form', category: 'accessories', type: 'Protective Equipment', models: ['Pro-S Vento Shin Guards', 'Pro-S Blade', 'Slip-In Shin Guards'] },
  { brand: 'Adidas', category: 'accessories', type: 'Sports Bags', models: ['Tiro League Duffel', 'Defender 4 Duffel', 'Stadium III Backpack', 'Tiro Shoe Bag'] },
  { brand: 'Nike', category: 'accessories', type: 'Sports Bags', models: ['Academy Team Backpack', 'Brasilia 9.5 Duffel', 'Mercurial Lite Shin Guards'] },
  { brand: 'Under Armour', category: 'accessories', type: 'Sports Bags', models: ['Undeniable 5.0 Duffel', 'Hustle 6.0 Backpack'] },
  // Sportswear & Training Apparel
  { brand: 'Adidas', category: 'sportswear', type: 'Training Apparel', models: ['Tiro 24 Training Jacket', 'Tiro 24 Training Pants', 'Entrada 22 Jersey', 'Squadra 21 Shorts', 'Condivo 22 Top'] },
  { brand: 'Nike', category: 'sportswear', type: 'Training Apparel', models: ['Dri-FIT Academy 23 Drill Top', 'Dri-FIT Academy Pants', 'Park 20 Training Jacket', 'Pro Compression Tight'] },
  { brand: 'Under Armour', category: 'sportswear', type: 'Training Apparel', models: ['HeatGear Armour Compression', 'ColdGear Armour Mock', 'Challenger Training Pant', 'Tech 2.0 Half Zip'] },
  { brand: 'Puma', category: 'sportswear', type: 'Training Apparel', models: ['teamLIGA Training Pants', 'teamFINAL 1/4 Zip', 'individualRISE Jersey'] },
  { brand: 'Joma', category: 'sportswear', type: 'Training Apparel', models: ['Championship VII Tracksuit', 'Combi Training Tee', 'Nobel Shorts'] },
  // Lifestyle Apparel
  { brand: 'Nike', category: 'apparel', type: 'Lifestyle Apparel', models: ['Sportswear Club Fleece Hoodie', 'Tech Fleece Joggers', 'Club Fleece Crew'] },
  { brand: 'Adidas', category: 'apparel', type: 'Lifestyle Apparel', models: ['Essentials Fleece Hoodie', 'Tiro 24 Sweat Pant', 'Z.N.E. Full Zip'] },
  { brand: 'Under Armour', category: 'apparel', type: 'Lifestyle Apparel', models: ['Rival Fleece Hoodie', 'Rival Fleece Joggers', 'Unstoppable Pants'] },
  { brand: 'Puma', category: 'apparel', type: 'Lifestyle Apparel', models: ['Essentials Big Logo Hoodie', 'Power Sweatpants'] }
];

const VARIANTS = [
  { suffix: 'Adult', ageGroup: 'Adult', gender: 'Unisex', surface: ['Natural Grass', 'Artificial Grass'] },
  { suffix: 'Men', ageGroup: 'Adult', gender: 'Men', surface: ['Natural Grass'] },
  { suffix: 'Women', ageGroup: 'Adult', gender: 'Women', surface: ['Natural Grass', 'Artificial Grass'] },
  { suffix: 'Junior', ageGroup: 'Junior', gender: 'Youth', surface: ['Natural Grass', 'Artificial Grass'] },
  { suffix: 'Turf / AG', ageGroup: 'Adult', gender: 'Unisex', surface: ['Artificial Grass', 'Turf'] }
];

const targetRemaining = Math.max(0, 1000 - catalog.length);
const queue = [];
const seenIds = new Set(existingIds);

for (const line of BRAND_LINES) {
  for (const model of line.models) {
    for (const v of VARIANTS) {
      if (queue.length >= targetRemaining) break;
      const slug = `${line.brand}-${model}-${v.suffix}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (seenIds.has(slug)) continue;
      seenIds.add(slug);
      queue.push({
        id: slug,
        brand: line.brand,
        model: `${model} (${v.suffix})`,
        productType: line.type,
        primaryCategory: line.category,
        ageGroup: v.ageGroup,
        gender: v.gender,
        playingSurface: v.surface,
        searchQuery: `${line.brand} ${model} ${v.suffix}`.trim(),
        asin: null,
        affiliateUrl: null,
        authorizedImageUrl: null,
        status: 'pending_creators_api',
        priority: line.category === 'goalkeeping' ? 1 : (line.category === 'footwear' ? 2 : 3),
        createdAt: new Date().toISOString().slice(0, 10)
      });
    }
    if (queue.length >= targetRemaining) break;
  }
  if (queue.length >= targetRemaining) break;
}

const outDir = path.join(ROOT, 'data/products');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'candidate-queue.json'), JSON.stringify(queue, null, 2), 'utf8');

const csvHeaders = ['id', 'brand', 'model', 'productType', 'primaryCategory', 'ageGroup', 'gender', 'searchQuery', 'status', 'priority', 'asin'];
const csv = [
  csvHeaders.join(','),
  ...queue.map(r => csvHeaders.map(h => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(','))
].join('\n') + '\n';
fs.writeFileSync(path.join(outDir, 'candidate-queue.csv'), csv, 'utf8');

console.log(JSON.stringify({ published: catalog.length, queued: queue.length, totalPipelineTarget: catalog.length + queue.length }, null, 2));
