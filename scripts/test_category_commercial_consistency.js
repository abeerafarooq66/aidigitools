const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const cartSrc = fs.readFileSync(path.join(ROOT, 'assets', 'cart.js'), 'utf8');

const heldMatch = cartSrc.match(/var HELD_PRODUCTS\s*=\s*(\[[^\]]+\])/);
const heldSet = new Set(heldMatch ? JSON.parse(heldMatch[1]) : []);

const catalogMap = new Map();
for (const m of cartSrc.matchAll(/"([a-z0-9-]+)"\s*:\s*\{\s*"slug"\s*:\s*"\1"([\s\S]*?)(?=\n\s*\},\s*\n\s*"[a-z0-9-]+"|\n\s*\}\s*\n\s*\};)/g)) {
  const slug = m[1];
  const block = m[2];
  const priceMatch = block.match(/"starting_price_pkr"\s*:\s*([0-9]+)/);
  const durMatch = block.match(/"duration"\s*:\s*"([^"]+)"/);
  catalogMap.set(slug, {
    price: priceMatch ? Number(priceMatch[1]) : null,
    duration: durMatch ? durMatch[1] : ''
  });
}

const errors = [];
const codingHtml = fs.readFileSync(path.join(ROOT, 'categories', 'coding.html'), 'utf8');

// 1. Verify visible <tr data-tool="..."> rows against cart.js & HELD_PRODUCTS
const rowOrder = [];
for (const rm of codingHtml.matchAll(/<tr\s+data-tool="([^"]+)">([\s\S]*?)<\/tr>/g)) {
  const slug = rm[1];
  const body = rm[2];
  rowOrder.push(slug);
  const cat = catalogMap.get(slug);
  if (!cat) {
    errors.push(`categories/coding.html references unknown slug '${slug}'`);
    continue;
  }
  if (heldSet.has(slug)) {
    if (!/Orders Paused/i.test(body)) {
      errors.push(`Held product '${slug}' in categories/coding.html must show 'Orders Paused'`);
    }
    if (/Rs\.\s*[0-9,]+/i.test(body)) {
      errors.push(`Held product '${slug}' in categories/coding.html must not advertise active commercial PKR price`);
    }
  } else {
    const pm = body.match(/Rs\.\s*([0-9,]+)\s*PKR/);
    if (!pm) {
      errors.push(`Active product '${slug}' missing PKR price in categories/coding.html`);
    } else if (Number(pm[1].replace(/,/g, '')) !== cat.price) {
      errors.push(`Price mismatch for '${slug}' in categories/coding.html: table=${pm[1]} vs cart.js=${cat.price}`);
    }
    if (/365\s*Days/i.test(cat.duration) && !/365\s*days|1\s*year/i.test(body)) {
      errors.push(`Billing period mismatch for '${slug}' in categories/coding.html: expected 365 days / 1 year`);
    }
  }
}

// 2. Verify JSON-LD ItemList order matches visible table row order 1:1
const ldMatch = codingHtml.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
if (ldMatch) {
  const parsed = JSON.parse(ldMatch[1]);
  const col = (parsed['@graph'] || []).find(n => n['@type'] === 'CollectionPage');
  const items = col && col.mainEntity && col.mainEntity.itemListElement ? col.mainEntity.itemListElement : [];
  const itemSlugs = items.map(i => (i.url || '').split('/').pop().replace('.html', ''));
  if (JSON.stringify(itemSlugs) !== JSON.stringify(rowOrder)) {
    errors.push(`ItemList order mismatch in categories/coding.html: schema=${JSON.stringify(itemSlugs)} vs table=${JSON.stringify(rowOrder)}`);
  }
}

if (errors.length > 0) {
  console.error('CATEGORY COMMERCIAL CONSISTENCY FAILED:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`CATEGORY COMMERCIAL CONSISTENCY: 100% PASS (${rowOrder.length} rows verified in categories/coding.html)`);
