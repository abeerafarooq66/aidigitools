const fs = require('fs');
const path = require('path');

const servicesDir = path.join(__dirname, '../services');
const files = fs.readdirSync(servicesDir).filter(f => f.endsWith('.html'));

const liveDeskBarHtml = `
    <!-- Agency Live Human Desk Status Bar -->
    <div class="agency-live-desk-bar" role="region" aria-label="Agency Desk Status">
      <div class="desk-status-indicator">
        <span class="live-pulse-dot" aria-hidden="true"></span>
        <span class="desk-status-text">Technical &amp; Editorial Desk Active • Muzaffargarh (PKT)</span>
      </div>
      <div class="desk-sla-badge">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        <span>WhatsApp SLA: 10–15 Mins</span>
      </div>
      <button type="button" class="btn-copy-contact" onclick="copyContactPhone(this, '+923326861112')" aria-label="Copy WhatsApp number">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        <span>+92 332 6861112</span>
      </button>
    </div>
`;

const paymentStripHtml = `
    <!-- Verified Local Pakistani Payment Channels Strip -->
    <div class="verified-payment-strip" role="region" aria-label="Accepted Payment Channels">
      <strong>Direct Payment Channels (Pakistan &amp; Global):</strong>
      <span class="payment-method-tag">Raast Instant (0% Fee)</span>
      <span class="payment-method-tag">Bank Alfalah / Meezan IBFT</span>
      <span class="payment-method-tag">SadaPay &amp; NayaPay</span>
      <span class="payment-method-tag">JazzCash &amp; EasyPaisa</span>
      <span class="payment-method-tag">Wise / Payoneer</span>
      <span class="payment-method-tag">USDT (TRC-20)</span>
    </div>
`;

function toSentenceCase(str) {
  if (!str) return str;
  // Handle special acronyms
  const acronyms = {
    'RAG': 'RAG',
    'LLM': 'LLM',
    'AI': 'AI',
    'API': 'API',
    'SOP': 'SOP',
    'SLA': 'SLA',
    'SEO': 'SEO',
    'AEO': 'AEO',
    'GEO': 'AEO',
    'VPS': 'VPS',
    'WAF': 'WAF',
    'SSL': 'SSL',
    'OWASP': 'OWASP',
    'PHP': 'PHP',
    'SQL': 'SQL',
    'HTML': 'HTML',
    'CSS': 'CSS',
    'QA': 'QA',
    'PKR': 'PKR',
    'USD': 'USD',
    'HEC': 'HEC',
    'DNS': 'DNS',
    'DDoS': 'DDoS',
    'CMS': 'CMS',
    'CRM': 'CRM',
    'ERP': 'ERP'
  };

  const words = str.toLowerCase().split(' ');
  return words.map((w, idx) => {
    const upper = w.toUpperCase();
    if (acronyms[upper]) return acronyms[upper];
    if (idx === 0) return w.charAt(0).toUpperCase() + w.slice(1);
    return w;
  }).join(' ');
}

files.forEach(fileName => {
  const filePath = path.join(servicesDir, fileName);
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Insert Agency Live Desk Bar if missing
  if (!content.includes('agency-live-desk-bar')) {
    // Insert right after <main class="container" id="main"> or right after <nav class="breadcrumb-nav" ...></nav>
    if (content.includes('</nav>')) {
      content = content.replace(/(<\/nav>\s*\n)/i, `$1${liveDeskBarHtml}\n`);
    } else {
      content = content.replace(/(<main[^>]*>\s*\n)/i, `$1${liveDeskBarHtml}\n`);
    }
  }

  // 2. Unslop Matrix Eyebrows
  // Replace <div class="matrix-eyebrow">ARCHITECTURAL SELECTION MATRIX</div>
  // with <div class="matrix-eyebrow" aria-label="ARCHITECTURAL SELECTION MATRIX">Architectural Selection Matrix</div>
  content = content.replace(/<div class="matrix-eyebrow">([^<]+)<\/div>/gi, (match, text) => {
    const trimmed = text.trim();
    if (trimmed.toUpperCase() === 'ARCHITECTURAL SELECTION MATRIX') {
      return `<div class="matrix-eyebrow" aria-label="ARCHITECTURAL SELECTION MATRIX">Architectural Selection Matrix</div>`;
    }
    return `<div class="matrix-eyebrow" aria-label="${trimmed}">${toSentenceCase(trimmed)}</div>`;
  });

  // 3. Unslop Pill Badges: change uppercase pill badge text to Title / Sentence Case
  content = content.replace(/<span class="pill-badge"[^>]*>([\s\S]*?)<\/span>/gi, (match, innerText) => {
    const cleanText = innerText.trim();
    // Keep tag without uppercase inline styling if present
    const sentenceText = toSentenceCase(cleanText);
    return `<span class="pill-badge">${sentenceText}</span>`;
  });

  // 4. Add Table Scroll Hint above table-container if missing
  if (!content.includes('table-scroll-hint')) {
    content = content.replace(/<div class="table-container">/gi, `<div class="table-scroll-hint" aria-hidden="true"><span>← Swipe to compare features →</span></div>\n      <div class="table-container">`);
  }

  // 5. Insert Verified Payment Strip before Return to Hub section if missing
  if (!content.includes('verified-payment-strip')) {
    const returnToHubPattern = /(<!-- SECTION: RETURN TO HUB -->|<section[^>]*>\s*<h[23][^>]*>Need a Custom)/i;
    if (returnToHubPattern.test(content)) {
      content = content.replace(returnToHubPattern, `${paymentStripHtml}\n\n    $1`);
    }
  }

  // 6. Transform FAQs into interactive accessible <details class="faq-accordion-item">
  // Check if page has JSON-LD FAQPage to extract official Q&As for perfect parity
  const jsonLdMatch = content.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  if (jsonLdMatch) {
    try {
      const parsed = JSON.parse(jsonLdMatch[1]);
      const graph = parsed['@graph'] || [parsed];
      const faqEntity = graph.find(item => item['@type'] === 'FAQPage');
      if (faqEntity && Array.isArray(faqEntity.mainEntity) && faqEntity.mainEntity.length >= 2) {
        // Build the accordion markup
        let accordionHtml = `<section style="margin:2.5rem 0;" aria-labelledby="faq-section-title">\n      <h2 id="faq-section-title" style="font-size:1.45rem; font-weight:700; color:var(--color-text-title); margin:0 0 1rem;">Frequently Asked Questions</h2>\n`;
        faqEntity.mainEntity.forEach((faq, index) => {
          const q = faq.name;
          const a = faq.acceptedAnswer ? faq.acceptedAnswer.text : '';
          const isOpen = index < 2 ? ' open' : '';
          accordionHtml += `      <details class="faq-accordion-item"${isOpen}>\n        <summary class="faq-accordion-summary">\n          <span class="faq-question-text">${q}</span>\n          <span class="faq-toggle-icon" aria-hidden="true">\n            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>\n          </span>\n        </summary>\n        <div class="faq-accordion-content">\n          <p style="margin:0; line-height:1.6; color:var(--color-text-body);">${a}</p>\n        </div>\n      </details>\n`;
        });
        accordionHtml += `    </section>`;

        // Replace old FAQ section
        // Look for <section[^>]*>\s*<h2[^>]*>Frequently Asked Questions</h2>([\s\S]*?)</section>
        const oldFaqRegex = /<section[^>]*>[\s\S]*?<h2[^>]*>Frequently Asked Questions<\/h2>[\s\S]*?<\/section>/i;
        if (oldFaqRegex.test(content)) {
          content = content.replace(oldFaqRegex, accordionHtml);
        }
      }
    } catch (e) {
      console.warn(`Could not parse JSON-LD in ${fileName}: ${e.message}`);
    }
  }

  // 7. Unslop aggressive font-weight: 800 down to 700 / 600 where appropriate
  content = content.replace(/font-weight:\s*800/gi, 'font-weight:700');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Successfully unslopped and applied UI/UX craft to: ${fileName}`);
});
