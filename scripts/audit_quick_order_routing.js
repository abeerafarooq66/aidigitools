const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, '..', 'tools');
const files = fs.readdirSync(toolsDir).filter(f => f.endsWith('.html'));

const routingAudit = [];

files.forEach(f => {
  const expectedSlug = f.replace('.html', '');
  const content = fs.readFileSync(path.join(toolsDir, f), 'utf8');
  
  // Find all openQuickOrderModal calls (1-arg or 2-arg)
  const matches = Array.from(content.matchAll(/openQuickOrderModal\(['"]([^'"]+)['"](?:,\s*['"]([^'"]+)['"])?\)/g));
  
  const foundSlugs = matches.map(m => m[1]);
  const mismatches = matches.filter(m => m[1] !== expectedSlug).map(m => m[1]);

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
