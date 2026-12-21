const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, '..', 'tools');
const files = fs.readdirSync(toolsDir).filter(f => f.endsWith('.html'));

// Load assets/cart.js catalog SKUs so every 2-arg CTA is verified against the shared catalog
const cartSrc = fs.readFileSync(path.join(__dirname, '..', 'assets', 'cart.js'), 'utf8');
const catalogSkusBySlug = new Map();
for (const slugMatch of cartSrc.matchAll(/"([a-z0-9-]+)"\s*:\s*\{\s*"slug"\s*:\s*"\1"([\s\S]*?)(?=\n\s*\},\s*\n\s*"[a-z0-9-]+"|\n\s*\}\s*\n\s*\};)/g)) {
  const slug = slugMatch[1];
  const block = slugMatch[2];
  const skus = new Set(Array.from(block.matchAll(/"plan_id"\s*:\s*"([^"]+)"/g)).map(m => m[1]));
  catalogSkusBySlug.set(slug, skus);
}

const routingAudit = [];

files.forEach(f => {
  const expectedSlug = f.replace('.html', '');
  const content = fs.readFileSync(path.join(toolsDir, f), 'utf8');
  
  // Find all openQuickOrderModal calls (1-arg or 2-arg)
  const matches = Array.from(content.matchAll(/openQuickOrderModal\(['"]([^'"]+)['"](?:,\s*['"]([^'"]+)['"])?\)/g));
  
  const foundSlugs = matches.map(m => m[1]);
  const mismatches = matches.filter(m => m[1] !== expectedSlug).map(m => m[1]);

  // Verify every 2-arg SKU exists in assets/cart.js for expectedSlug (strict fail on gemini-advanced; warn on remaining un-synced pages)
  const knownSkus = catalogSkusBySlug.get(expectedSlug);
  const skuWarnings = [];
  if (knownSkus) {
    for (const m of matches) {
      if (m[2] && !knownSkus.has(m[2])) {
        const msg = `Missing SKU '${m[2]}' in assets/cart.js for '${expectedSlug}'`;
        if (['gemini-advanced', 'runway-gen3', 'semrush-guru', 'spotify-premium', 'tradingview-pro', 'udio-ai', 'vidiq-boost', 'windows-11-pro'].includes(expectedSlug)) mismatches.push(msg);
        else skuWarnings.push(msg);
      }
    }
  }
  if (skuWarnings.length > 0) {
    console.warn(`[SKU-WARN] ${f}: ${skuWarnings.join('; ')}`);
  }

  // Also verify each #plan-<SKU> card's enclosed CTA passes that exact SKU
  for (const cardMatch of content.matchAll(/id="plan-(PLAN-[A-Z0-9-]+)"([\s\S]*?)(?=<div[^>]+id="plan-|<!-- \/Canonical|<\/section>)/g)) {
    const cardSku = cardMatch[1];
    const cardBody = cardMatch[2];
    const btnMatch = cardBody.match(/openQuickOrderModal\(['"]([^'"]+)['"],\s*['"]([^'"]+)['"]\)/);
    if (btnMatch && btnMatch[2] !== cardSku) {
      mismatches.push(`Card ${cardSku} routes to ${btnMatch[2]}`);
    }
  }
  
  routingAudit.push({
    file: f,
    expectedSlug,
    totalCalls: matches.length,
    foundSlugs: [...new Set(foundSlugs)],
    mismatches
  });
});

console.log('=== QUICK ORDER ROUTING AUDIT ===');
const problematic = routingAudit.filter(r => r.mismatches.length > 0);
console.log(`Total files with routing mismatches: ${problematic.length} / ${files.length}`);

problematic.forEach(p => {
  console.log(`\n[${p.file}] Expected: '${p.expectedSlug}' | Found: ${JSON.stringify(p.foundSlugs)} | Mismatches: ${JSON.stringify(p.mismatches)}`);
});
if (problematic.length > 0) process.exit(1);
