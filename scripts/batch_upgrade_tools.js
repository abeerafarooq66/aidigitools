const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const productsMaster = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data', 'products_master.json'), 'utf8'));

// Build map by slug
const productsBySlug = {};
productsMaster.forEach(p => {
  productsBySlug[p.slug] = p;
});

const toolsDir = path.join(repoRoot, 'tools');
const toolFiles = fs.readdirSync(toolsDir).filter(f => f.endsWith('.html'));

console.log(`Found ${toolFiles.length} tool files in tools/`);

const isDryRun = process.argv.includes('--dry-run');

let updatedCount = 0;
let skippedCount = 0;

toolFiles.forEach(file => {
  const filePath = path.join(toolsDir, file);
  let html = fs.readFileSync(filePath, 'utf8');
  const slug = file.replace('.html', '');
  const product = productsBySlug[slug];

  if (!product) {
    console.warn(`[WARN] No product record in products_master.json for slug: ${slug} (${file})`);
    return;
  }

  const alreadyHasDirectAnswer = html.includes('class="direct-answer-card"') || html.includes('id="price-answer"');
  if (alreadyHasDirectAnswer) {
    console.log(`[SKIP] ${file} already has direct-answer-card`);
    skippedCount++;
    return;
  }

  // Create direct answer card
  const displayName = product.display_name || product.name || product.official_product_name;
  const pkrPrice = Number(product.aidigitools_price_pkr).toLocaleString('en-US');
  const officialUsd = product.official_price ? `$${product.official_price} USD` : '$20 USD';
  const officialPkrEst = product.official_price 
    ? Math.round(product.official_price * 280 * 1.08).toLocaleString('en-US') 
    : '5,900+';
  const topFeatures = Array.isArray(product.features) && product.features.length > 0 
    ? product.features.slice(0, 3).join(', ') 
    : 'Full premium features and cloud access';

  const directAnswerCard = `      <article class="direct-answer-card" aria-labelledby="price-answer" style="background:var(--bg-card); border:1.5px solid var(--border-color); border-radius:12px; padding:1.25rem 1.5rem; margin:1rem 0;">
        <h2 id="price-answer" style="font-size:1.2rem; font-weight:700; color:var(--text-primary); margin-top:0; margin-bottom:0.5rem;">How much does ${displayName} cost in Pakistan?</h2>
        <p class="quick-answer" style="margin:0 0 0.5rem 0; line-height:1.6;">
          ${displayName} is available on AIDigiTools starting at <strong>Rs. ${pkrPrice} PKR/month</strong> (official direct price is ${officialUsd} or ~Rs. ${officialPkrEst} PKR after bank foreign exchange markups and SBP withholding taxes). Includes ${topFeatures}. Order via EasyPaisa, JazzCash, SadaPay, or Raast with 15-minute WhatsApp delivery and a 30-day replacement warranty.
        </p>
      </article>`;

  // Replace or inject right after </h1> or replace existing <p class="quick-answer">
  if (html.includes('<p class="quick-answer">')) {
    html = html.replace(/<p class="quick-answer">[\s\S]*?<\/p>/, directAnswerCard);
  } else {
    // Inject right after </h1>
    html = html.replace(/(<\/h1>\s*)/, `$1\n${directAnswerCard}\n`);
  }

  // Convert quick order button to accessible crawler-friendly <a> tag with pre-filled WhatsApp link
  const waText = encodeURIComponent(`Hi AIDigiTools, I want to order ${displayName} in Pakistan. Price shown: PKR ${pkrPrice}. Please confirm availability and activation details.`);
  const waUrl = `https://wa.me/923326861112?text=${waText}`;

  // Replace button pattern
  const buttonRegex = new RegExp(`<button[^>]*openQuickOrderModal\\(['"]${slug}['"][^)]*\\)[^>]*>[\\s\\S]*?<\\/button>`, 'i');
  if (buttonRegex.test(html)) {
    const replacementAnchor = `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" onclick="openQuickOrderModal('${slug}'); return false;" class="btn btn-primary" style="padding:0.75rem 1.5rem; font-weight:600; border:none; cursor:pointer; border-radius:8px; font-size:1rem; display:inline-flex; align-items:center; gap:0.5rem; text-decoration:none;">
          <span>Order ${displayName} via WhatsApp →</span>
        </a>`;
    html = html.replace(buttonRegex, replacementAnchor);
  }

  if (!isDryRun) {
    fs.writeFileSync(filePath, html, 'utf8');
  }
  updatedCount++;
  console.log(`[UPDATED] ${file}`);
});

console.log(`\nSummary: Updated ${updatedCount}, Skipped ${skippedCount}, Total ${toolFiles.length}`);
