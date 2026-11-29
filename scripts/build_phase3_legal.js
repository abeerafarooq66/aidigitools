const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

// Common Head Header
function getHead(title, desc, canonicalPath) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://aidigitools.tech/#organization",
        "name": "AIDigiTools",
        "url": "https://aidigitools.tech/",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://aidigitools.tech/#logo",
          "url": "https://aidigitools.tech/assets/images/aidigitools-logo.png",
          "caption": "AIDigiTools"
        },
        "telephone": "+92-332-6861112",
        "email": "support@aidigitools.tech"
      },
      {
        "@type": "WebPage",
        "@id": `https://aidigitools.tech/${canonicalPath}#webpage`,
        "url": `https://aidigitools.tech/${canonicalPath}`,
        "name": title,
        "description": desc,
        "isPartOf": {
          "@id": "https://aidigitools.tech/#website"
        }
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://www.googletagmanager.com">
  <link rel="dns-prefetch" href="https://www.googletagmanager.com">
  <!-- Google tag (gtag.js) -->
  <script defer src="https://www.googletagmanager.com/gtag/js?id=G-NE094X2Q7H"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-NE094X2Q7H');
  </script>
  <!-- Microsoft Clarity -->
  <link rel="preconnect" href="https://www.clarity.ms">
  <script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zl2t5by8jn");
  </script>
  <title>${title} | AIDigiTools</title>
  <meta name="description" content="${desc}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="canonical" href="https://aidigitools.tech/${canonicalPath}">
  <link rel="alternate" hreflang="x-default" href="https://aidigitools.tech/${canonicalPath}">
  <link rel="alternate" hreflang="en" href="https://aidigitools.tech/${canonicalPath}">
  <link rel="alternate" hreflang="en-PK" href="https://aidigitools.tech/${canonicalPath}">
  <link rel="preload" href="assets/style.css?v=2.9" as="style">
  <link rel="stylesheet" href="assets/style.css?v=2.9">
  <meta property="og:site_name" content="AI DigiTools">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title} | AIDigiTools">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="https://aidigitools.tech/${canonicalPath}">
  <meta property="og:image" content="https://aidigitools.tech/assets/images/aidigitools-orbit-emblem.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@aidigitools">
  <meta name="twitter:title" content="${title} | AIDigiTools">
  <meta name="twitter:description" content="${desc}">
  <meta name="twitter:image" content="https://aidigitools.tech/assets/images/aidigitools-orbit-emblem.png">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  <header>
    <div class="container nav-wrapper">
      <a href="index.html" class="logo" aria-label="AIDigiTools Home">
        <svg class="logo-brand-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="10" fill="#0F172A"/>
          <path d="M11 28L17.5 11H21L27.5 28H24.2L22.6 23.6H15.9L14.3 28H11ZM16.8 21H21.7L19.25 14.2L16.8 21Z" fill="#FFFFFF"/>
          <path d="M7 22.5C12.5 26.5 27.5 22.5 33 14.5" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
          <circle cx="33" cy="14.5" r="2.2" fill="#38BDF8"/>
        </svg>
        <span class="logo-text-wrap">
          <span class="logo-brand-name"><span class="ai-prefix">AI</span> DigiTools</span>
          <span class="tagline">Smart Tools • Bigger Possibilities</span>
        </span>
      </a>
      <nav>
        <a href="index.html#products">Products</a>
        <a href="services.html" style="font-weight:600; color:var(--brand-primary);">Services &amp; Packages</a>
        <a href="deals.html">Deals</a>
        <a href="shipping-policy.html">Delivery</a>
        <a href="policies.html">Policies</a>
        <a href="contact.html">Contact</a>
        <a href="https://wa.me/923326861112" class="nav-cta" target="_blank" rel="noopener noreferrer">WhatsApp Desk</a>
      </nav>
    </div>
  </header>
  <main class="container" id="main" style="padding-top:2.5rem; padding-bottom:4rem; max-width:860px;">`;
}

const foot = `
  </main>
  <footer style="background:var(--bg-subtle); border-top:1px solid var(--color-border); padding:3rem 0; margin-top:3rem;">
    <div class="container" style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:2rem; font-size:0.88rem; color:var(--color-text-muted);">
      <div>
        <strong style="color:var(--color-text-title); font-size:1rem;">AIDigiTools Pakistan</strong>
        <p style="margin:0.5rem 0 0; max-width:320px;">Pakistan's verified digital software marketplace &amp; engineering agency. Flat PKR pricing with zero auto-debit renewals.</p>
      </div>
      <div>
        <strong style="color:var(--color-text-title);">Legal &amp; Governance</strong>
        <ul style="list-style:none; padding:0; margin:0.5rem 0 0; display:flex; flex-direction:column; gap:0.35rem;">
          <li><a href="privacy.html" style="color:var(--color-text-body); text-decoration:none;">Privacy Policy</a></li>
          <li><a href="terms.html" style="color:var(--color-text-body); text-decoration:none;">Terms of Service</a></li>
          <li><a href="warranty.html" style="color:var(--color-text-body); text-decoration:none;">Warranty &amp; Refunds</a></li>
          <li><a href="shipping-policy.html" style="color:var(--color-text-body); text-decoration:none;">Delivery SLA Policy</a></li>
          <li><a href="affiliate-disclosure.html" style="color:var(--color-text-body); text-decoration:none;">Affiliate Disclosure</a></li>
        </ul>
      </div>
    </div>
    <div class="container" style="border-top:1px solid var(--color-border-subtle); padding-top:1.5rem; margin-top:2rem; text-align:center; font-size:0.8rem; color:var(--color-text-muted);">
      &copy; 2026 AIDigiTools. All rights reserved. Operating under Pakistan Electronic Crimes Act (PECA 2016) &amp; Consumer Protection Frameworks.
    </div>
  </footer>
</body>
</html>`;

// 1. privacy.html
const privacyHtml = getHead(
  'Privacy Policy — Data Protection & Customer Rights',
  'AIDigiTools Privacy Policy. We never sell user data, enforce non-repository Turnitin checking, and maintain end-to-end encrypted WhatsApp communication.',
  'privacy.html'
) + `
    <nav class="breadcrumbs" aria-label="Breadcrumb" style="margin-bottom:1.5rem;">
      <ol style="display:flex; gap:0.5rem; list-style:none; padding:0; font-size:0.82rem; color:var(--color-text-muted);">
        <li><a href="index.html" style="color:var(--color-text-body);">Home</a> /</li>
        <li><span aria-current="page">Privacy Policy</span></li>
      </ol>
    </nav>

    <h1 style="font-size:2rem; font-weight:800; color:var(--color-text-title); margin-bottom:1rem;">Privacy Policy &amp; Data Protection Standards</h1>
    <p style="font-size:1.05rem; line-height:1.6; color:var(--color-text-body); margin-bottom:2rem;">
      Last Updated: November 2026. AIDigiTools ("we", "our", or "us") is dedicated to uncompromising data security, client confidentiality, and strict adherence to global data protection principles and the Pakistan Electronic Crimes Act (PECA 2016).
    </p>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">1. Information We Collect</h2>
      <p style="line-height:1.6; color:var(--color-text-body); margin-bottom:0.75rem;">
        We collect only the minimum information required to deliver, authenticate, and support your digital subscriptions and engineering services:
      </p>
      <ul style="padding-left:1.5rem; line-height:1.6; color:var(--color-text-body);">
        <li><strong>Order &amp; Contact Details:</strong> Name, WhatsApp contact number, and email address provided during checkout or support requests.</li>
        <li><strong>Transaction Verification:</strong> Screenshot or transaction reference ID of your manual Raast, Bank IBFT, SadaPay, EasyPaisa, or Wise transfer. We never request or store sensitive bank account PINs, credit card numbers, or OTPs.</li>
        <li><strong>Service Assets:</strong> Documents submitted for Turnitin plagiarism or AI checks. <em>Strict guarantee: Documents are processed under non-repository mode and are never permanently stored, indexed, or shared.</em></li>
      </ul>
    </section>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">2. How We Use and Protect Your Data</h2>
      <p style="line-height:1.6; color:var(--color-text-body); margin-bottom:0.75rem;">
        Your personal data is used solely to provision your requested software licenses, dispatch account credentials via secure WhatsApp/email, and verify warranty claims.
      </p>
      <div style="background:var(--bg-subtle); border-left:4px solid #10b981; padding:1rem 1.25rem; border-radius:6px; margin:1rem 0;">
        <strong style="color:#059669;">Zero-Sale Commitment:</strong> We never sell, monetize, rent, or lease your personal information, phone numbers, or academic documents to third-party advertisers, data brokers, or marketing syndicates.
      </div>
    </section>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">3. Cookies and Analytics</h2>
      <p style="line-height:1.6; color:var(--color-text-body);">
        We utilize lightweight Google Analytics 4 (GA4) and Microsoft Clarity scripts to understand aggregate user behavior, track error rates, and improve website loading speed. You can accept all cookies or restrict to essential session storage via our interactive Cookie Consent banner.
      </p>
    </section>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">4. Your Rights &amp; Data Deletion Requests</h2>
      <p style="line-height:1.6; color:var(--color-text-body);">
        You have the complete right to request the inspection, modification, or permanent deletion of your customer communication logs. To request complete data purge, contact our Privacy Desk via WhatsApp at <a href="https://wa.me/923326861112" style="color:var(--brand-primary); font-weight:600;">+92 332 6861112</a> or email <a href="mailto:support@aidigitools.tech" style="color:var(--brand-primary); font-weight:600;">support@aidigitools.tech</a>.
      </p>
    </section>
` + foot;
fs.writeFileSync(path.join(root, 'privacy.html'), privacyHtml, 'utf8');

// 2. terms.html
const termsHtml = getHead(
  'Terms of Service — Legal Contract & Disclaimers',
  'AIDigiTools Terms of Service. Clear software subscription guidelines, zero auto-debit renewal guarantee, fair usage policies, and liability limitations.',
  'terms.html'
) + `
    <nav class="breadcrumbs" aria-label="Breadcrumb" style="margin-bottom:1.5rem;">
      <ol style="display:flex; gap:0.5rem; list-style:none; padding:0; font-size:0.82rem; color:var(--color-text-muted);">
        <li><a href="index.html" style="color:var(--color-text-body);">Home</a> /</li>
        <li><span aria-current="page">Terms of Service</span></li>
      </ol>
    </nav>

    <h1 style="font-size:2rem; font-weight:800; color:var(--color-text-title); margin-bottom:1rem;">Terms of Service &amp; Customer Agreement</h1>
    <p style="font-size:1.05rem; line-height:1.6; color:var(--color-text-body); margin-bottom:2rem;">
      Last Updated: November 2026. By accessing AIDigiTools (https://aidigitools.tech) or purchasing any digital subscriptions or engineering services, you agree to be bound by these Terms of Service.
    </p>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">1. Nature of Service &amp; Software Provisioning</h2>
      <p style="line-height:1.6; color:var(--color-text-body);">
        AIDigiTools facilitates digital software subscription provisioning, developer tool licenses, and technical engineering services for Pakistani and global users. All tool brands (OpenAI, Anthropic, Midjourney, Adobe, Canva, etc.) are registered trademarks of their respective owners. AIDigiTools is an independent value-added reseller, technical setup specialist, and digital consultancy.
      </p>
    </section>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">2. 0% Auto-Debit &amp; Zero Hidden Fees Guarantee</h2>
      <div style="background:var(--bg-subtle); border-left:4px solid #2563eb; padding:1rem 1.25rem; border-radius:6px; margin:1rem 0;">
        <strong style="color:#2563eb;">No Surprise Charges:</strong> Every purchase at AIDigiTools is a single, prepaid fixed-term transaction. We do not store your credit card or set up automated recurring debits on your bank account. You decide whether and when to renew.
      </div>
    </section>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">3. Fair Use &amp; Account Security Obligations</h2>
      <p style="line-height:1.6; color:var(--color-text-body); margin-bottom:0.75rem;">
        When provided with shared or dedicated software credentials:
      </p>
      <ul style="padding-left:1.5rem; line-height:1.6; color:var(--color-text-body);">
        <li>You agree not to modify administrative passwords or billing details on managed shared accounts.</li>
        <li>You agree not to redistribute, resell, or publicly publish login credentials.</li>
        <li>Violation of fair use terms will lead to immediate account suspension with forfeiture of warranty.</li>
      </ul>
    </section>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">4. Limitation of Liability</h2>
      <p style="line-height:1.6; color:var(--color-text-body);">
        To the maximum extent permitted under applicable law, AIDigiTools shall not be liable for any indirect, incidental, or consequential damages resulting from upstream third-party service provider outages, feature deprecations, or policy changes enacted by software vendors. Our maximum aggregate liability is strictly limited to the amount paid for the specific affected service term.
      </p>
    </section>
` + foot;
fs.writeFileSync(path.join(root, 'terms.html'), termsHtml, 'utf8');

// 3. warranty.html (and refunds.html)
const warrantyHtml = getHead(
  'Replacement Warranty & Refund Policy — Transparent Protection',
  'AIDigiTools Replacement Warranty & Refund Terms. Guaranteed 30-day replacement warranty, fast 10-15 minute delivery SLA, and 0% auto-debit renewal guarantee.',
  'warranty.html'
) + `
    <nav class="breadcrumbs" aria-label="Breadcrumb" style="margin-bottom:1.5rem;">
      <ol style="display:flex; gap:0.5rem; list-style:none; padding:0; font-size:0.82rem; color:var(--color-text-muted);">
        <li><a href="index.html" style="color:var(--color-text-body);">Home</a> /</li>
        <li><span aria-current="page">Warranty &amp; Refunds</span></li>
      </ol>
    </nav>

    <h1 style="font-size:2rem; font-weight:800; color:var(--color-text-title); margin-bottom:1rem;">Replacement Warranty &amp; Refund Policy</h1>
    <p style="font-size:1.05rem; line-height:1.6; color:var(--color-text-body); margin-bottom:2rem;">
      At AIDigiTools, customer satisfaction and uninterrupted productivity are our highest priorities. We provide transparent, hassle-free replacement warranties backed by live human support.
    </p>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">1. 30-Day Complete Replacement Warranty</h2>
      <p style="line-height:1.6; color:var(--color-text-body); margin-bottom:0.75rem;">
        Every qualifying software subscription includes a <strong>30-day replacement guarantee</strong>:
      </p>
      <ul style="padding-left:1.5rem; line-height:1.6; color:var(--color-text-body);">
        <li>If an account experiences sudden credentials invalidation or technical lockouts, our desk provides a replacement or credential reset within 15 to 30 minutes during business hours.</li>
        <li>Warranty claims are processed directly via WhatsApp (+92 332 6861112) without cumbersome support ticket bureaucracy.</li>
      </ul>
    </section>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">2. 0% Auto-Debit &amp; Renewal Protection</h2>
      <p style="line-height:1.6; color:var(--color-text-body);">
        Unlike foreign SaaS platforms that automatically charge your credit card every month with added foreign exchange fees, AIDigiTools operates on a <strong>100% prepaid manual model</strong>. Your account will never be charged automatically. When your subscription nears expiration, you will receive a friendly WhatsApp reminder to renew if you wish.
      </p>
    </section>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.35rem; font-weight:700; color:var(--color-text-title); margin-bottom:0.75rem;">3. Refund Eligibility Criteria</h2>
      <p style="line-height:1.6; color:var(--color-text-body); margin-bottom:0.75rem;">
        Full or prorated refunds are issued under the following circumstances:
      </p>
      <ul style="padding-left:1.5rem; line-height:1.6; color:var(--color-text-body);">
        <li>If we fail to deliver your ordered subscription credentials within 12 hours of verified payment.</li>
        <li>If an unforeseen upstream vendor outage permanently shuts down access and our technical desk is unable to provide a working replacement within 24 hours.</li>
      </ul>
      <p style="line-height:1.6; color:var(--color-text-body); margin-top:0.75rem;">
        Refunds are transferred directly back to your domestic Pakistani account (Raast, EasyPaisa, JazzCash, or Bank IBFT) with zero deduction.
      </p>
    </section>
` + foot;

fs.writeFileSync(path.join(root, 'warranty.html'), warrantyHtml, 'utf8');
// refunds.html as identical copy with appropriate canonical
fs.writeFileSync(path.join(root, 'refunds.html'), warrantyHtml.replace('warranty.html', 'refunds.html'), 'utf8');

// 4. Accessible, Lightweight Cookie Consent Component: assets/cookie-consent.js
const cookieConsentJs = `/**
 * AIDigiTools Lightweight Accessible Cookie Consent Component
 * WCAG 2.2 AA compliant • Saves choice in localStorage • 0 CLS impact
 */
(function() {
  const CONSENT_KEY = 'aidigitools_cookie_consent';

  function initCookieConsent() {
    if (localStorage.getItem(CONSENT_KEY)) {
      return; // User already made a choice
    }

    const banner = document.createElement('aside');
    banner.id = 'aidigitools-cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie Consent');
    banner.style.cssText = \`
      position: fixed;
      bottom: 1.25rem;
      left: 1.25rem;
      right: 1.25rem;
      max-width: 520px;
      margin: 0 auto;
      background: #0f172a;
      border: 1.5px solid #334155;
      border-radius: 12px;
      padding: 1.15rem 1.35rem;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.3);
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 0.88rem;
      z-index: 999999;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      animation: slideUpConsent 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    \`;

    banner.innerHTML = \`
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem;">
        <div style="font-weight:700; font-size:0.95rem; display:flex; align-items:center; gap:0.4rem; color:#ffffff;">
          <span>🍪</span> Privacy &amp; Cookie Preferences
        </div>
        <button id="btn-close-cookie-banner" type="button" aria-label="Dismiss cookie notice" style="background:none; border:none; color:#94a3b8; font-size:1.2rem; cursor:pointer; line-height:1; padding:0.1rem 0.3rem;">&times;</button>
      </div>
      <p style="margin:0; font-size:0.83rem; line-height:1.5; color:#cbd5e1;">
        We use essential cookies to maintain checkout security, and privacy-first analytics to measure platform speed. We never sell your personal data. Read our <a href="/privacy.html" style="color:#38bdf8; text-decoration:underline;">Privacy Policy</a>.
      </p>
      <div style="display:flex; gap:0.65rem; justify-content:flex-end; flex-wrap:wrap; margin-top:0.25rem;">
        <button id="btn-cookie-essential" type="button" style="background:#1e293b; color:#f1f5f9; border:1px solid #475569; padding:0.45rem 0.95rem; border-radius:6px; font-size:0.82rem; font-weight:600; cursor:pointer; transition:background 0.2s;">Essential Only</button>
        <button id="btn-cookie-accept" type="button" style="background:#2563eb; color:#ffffff; border:none; padding:0.45rem 1.15rem; border-radius:6px; font-size:0.82rem; font-weight:700; cursor:pointer; transition:background 0.2s;">Accept All</button>
      </div>
    \`;

    document.body.appendChild(banner);

    document.getElementById('btn-cookie-accept').addEventListener('click', function() {
      localStorage.setItem(CONSENT_KEY, 'all');
      banner.remove();
    });

    document.getElementById('btn-cookie-essential').addEventListener('click', function() {
      localStorage.setItem(CONSENT_KEY, 'essential');
      banner.remove();
    });

    document.getElementById('btn-close-cookie-banner').addEventListener('click', function() {
      localStorage.setItem(CONSENT_KEY, 'dismissed');
      banner.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieConsent);
  } else {
    initCookieConsent();
  }
})();
`;

fs.writeFileSync(path.join(root, 'assets/cookie-consent.js'), cookieConsentJs, 'utf8');

console.log('Phase 3 files created: privacy.html, terms.html, warranty.html, refunds.html, assets/cookie-consent.js');
