const fs = require('fs');
const path = require('path');

const repoRoot = 'c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools';
const servicesDir = path.join(repoRoot, 'services');

const serviceFiles = fs.readdirSync(servicesDir).filter(f => f.endsWith('.html'));

console.log(`Found ${serviceFiles.length} service pages in services/`);

let updatedCount = 0;

serviceFiles.forEach(file => {
  const filePath = path.join(servicesDir, file);
  let html = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // 1. Add Preconnect to fonts for Core Web Vitals if not present
  if (!html.includes('rel="preconnect" href="https://fonts.googleapis.com"')) {
    html = html.replace(
      '<link rel="preconnect" href="https://www.googletagmanager.com">',
      '<link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  <link rel="dns-prefetch" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://www.googletagmanager.com">'
    );
    modified = true;
  }

  // 2. Add microdata to direct-answer-card for GEO & AI citability if not present
  if (html.includes('<article class="direct-answer-card"') && !html.includes('itemscope itemtype="https://schema.org/Answer"')) {
    html = html.replace(
      '<article class="direct-answer-card" aria-labelledby="answer-header">',
      '<article class="direct-answer-card" aria-labelledby="answer-header" itemscope itemtype="https://schema.org/Answer">'
    );
    // Add itemprop="text" to quick-answer paragraph
    html = html.replace('<p class="quick-answer"', '<p class="quick-answer" itemprop="text"');
    modified = true;
  }

  // 3. Add priceValidUntil in JSON-LD schema offer if missing
  if (html.includes('"@type": "Offer"') && !html.includes('"priceValidUntil"')) {
    html = html.replace(
      '"priceCurrency": "PKR",',
      '"priceCurrency": "PKR",\n        "priceValidUntil": "2026-12-31",'
    );
    modified = true;
  }

  // 4. Ensure table-container has proper touch-action and smooth scroll in CSS
  if (html.includes('.table-container {') && !html.includes('-webkit-overflow-scrolling: touch;')) {
    html = html.replace(
      '.table-container {\n      overflow-x: auto;',
      '.table-container {\n      overflow-x: auto;\n      -webkit-overflow-scrolling: touch;\n      touch-action: pan-x pan-y;'
    );
    modified = true;
  }

  // 5. Ensure minimum touch hit target size (44px min-height) for buttons
  if (html.includes('.btn-main-order {') && !html.includes('min-height: 48px;')) {
    html = html.replace(
      '.btn-main-order {\n      background:',
      '.btn-main-order {\n      min-height: 48px;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      background:'
    );
    modified = true;
  }

  if (modified) {
    fs.writeFileSync(filePath, html, 'utf8');
    updatedCount++;
  }
});

console.log(`Updated ${updatedCount} service pages with Core Web Vitals, GEO microdata, and UI/UX Pro Max enhancements.`);
