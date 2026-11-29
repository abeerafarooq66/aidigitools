const fs = require('fs');
const path = require('path');

const filePath = 'c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools\\services.html';

// Let's create the streamlined, crystal-clear, client-first services.html
const newServicesHtml = `<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="dns-prefetch" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://www.googletagmanager.com">
  <link rel="dns-prefetch" href="https://www.googletagmanager.com">
  <!-- Google tag (gtag.js) -->
  <script defer src="https://www.googletagmanager.com/gtag/js?id=G-NE094X2Q7H"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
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

  <title>Full-Stack Digital, AI &amp; Business Automation Services in Pakistan | AIDigiTools</title>
  <meta name="description"
    content="Turnkey digital services in Pakistan: Turnitin plagiarism reports (no repository), Google Play 20 testers (14 days), custom web &amp; app dev, AI voice agents &amp; n8n automation.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml">
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="canonical" href="https://aidigitools.tech/services.html">
  <link rel="alternate" hreflang="x-default" href="https://aidigitools.tech/services.html">
  <link rel="alternate" hreflang="en" href="https://aidigitools.tech/services.html">
  <link rel="alternate" hreflang="en-PK" href="https://aidigitools.tech/services.html">
  <link rel="preload" href="assets/style.css?v=2.9" as="style">
  <link rel="stylesheet" href="assets/style.css?v=2.9">
  
  <meta property="og:site_name" content="AI DigiTools">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Full-Stack Digital, AI &amp; Business Automation Services in Pakistan | AIDigiTools">
  <meta property="og:description"
    content="Turnkey digital services in Pakistan: Turnitin plagiarism reports (no repository), Google Play 20 testers (14 days), custom web &amp; app dev, AI voice agents &amp; n8n automation.">
  <meta property="og:url" content="https://aidigitools.tech/services.html">
  <meta property="og:image" content="https://aidigitools.tech/assets/images/aidigitools-orbit-emblem.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@aidigitools">
  <meta name="twitter:title" content="Full-Stack Digital, AI &amp; Business Automation Services in Pakistan | AIDigiTools">
  <meta name="twitter:description"
    content="Turnkey digital services in Pakistan: Turnitin plagiarism reports (no repository), Google Play 20 testers (14 days), custom web &amp; app dev, AI voice agents &amp; n8n automation.">
  <meta name="twitter:image" content="https://aidigitools.tech/assets/images/aidigitools-orbit-emblem.png">

  <!-- JSON-LD Structured Data: Organization, OfferCatalog & FAQPage -->
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://aidigitools.tech/#organization",
      "name": "AIDigiTools",
      "url": "https://aidigitools.tech/",
      "logo": "https://aidigitools.tech/assets/images/aidigitools-logo.png",
      "sameAs": [
        "https://github.com/abeerafarooq66",
        "https://github.com/abeerafarooq66/aidigitools",
        "https://gitlab.com/abeerafarooq66",
        "https://www.producthunt.com/@aidigitools",
        "https://medium.com/@abeerafarooq731",
        "https://dev.to/abeera_farooq_916e03ac630",
        "https://aidigitools.hashnode.dev",
        "https://www.kaggle.com/abeerafarooq66",
        "https://www.kaggle.com/datasets/abeerafarooq66/pakistan-ai-tools-pricing-dataset-2026",
        "https://www.f6s.com/aidigitools",
        "https://www.indiehackers.com/product/aidigitools",
        "https://alternativeto.net/software/aidigitools/",
        "https://linktr.ee/aidigitools",
        "https://www.quora.com/profile/Abeera-Farooq-22"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+92-332-6861112",
        "contactType": "customer service",
        "areaServed": ["PK", "Worldwide"],
        "availableLanguage": ["English", "Urdu"]
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://aidigitools.tech/services.html#webpage",
      "url": "https://aidigitools.tech/services.html",
      "name": "Full-Stack Digital, AI & Automation Services | AIDigiTools",
      "description": "Comprehensive digital agency services: Turnitin similarity reports (no repository), Google Play 20-testers compliance, custom web & app development, AI voice agents, n8n automation, and all-in-one bundled packages.",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://aidigitools.tech/#website"
      }
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://aidigitools.tech/services.html#catalog",
      "name": "AIDigiTools Full-Stack Digital & AI Services Catalog",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Turnitin Similarity & Plagiarism Report Check",
            "description": "Official Turnitin similarity report with highlighted matches and 100% No-Repository Privacy Guarantee (never stored in database). Delivered in 10-15 minutes.",
            "url": "https://aidigitools.tech/services/turnitin-plagiarism-report.html"
          },
          "price": "450",
          "priceCurrency": "PKR",
          "priceValidUntil": "2026-12-31",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Google Play 20-Testers Closed Testing Service",
            "description": "Mandatory 14-day continuous closed testing on 20 verified real Android devices with daily activity logs and production track application support.",
            "url": "https://aidigitools.tech/services/google-play-20-testers.html"
          },
          "price": "8500",
          "priceCurrency": "PKR",
          "priceValidUntil": "2026-12-31",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Zero-Cost Custom Domain Business Email Setup",
            "description": "Lifetime $0/month business email setup via Cloudflare email routing and free Gmail forwarding.",
            "url": "https://aidigitools.tech/services/zero-cost-custom-email.html"
          },
          "price": "2500",
          "priceCurrency": "PKR",
          "priceValidUntil": "2026-12-31",
          "availability": "https://schema.org/InStock"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://aidigitools.tech/services.html#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What digital and AI services does AIDigiTools provide?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AIDigiTools provides academic integrity verification (Turnitin No-Repository reports & AI detection), Google Play 20-testers QA, custom web/app development, WhatsApp AI bots, voice phone agents, n8n workflows, and all-in-one business launch packages."
          }
        },
        {
          "@type": "Question",
          "name": "Is the Turnitin report safe for my final university thesis?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, 100% safe. We use private instructor accounts configured with strict 'No Repository' settings. Your paper is never saved to the Turnitin global database, so your university scan will never flag self-plagiarism."
          }
        },
        {
          "@type": "Question",
          "name": "How does the Google Play 20-testers service work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We enroll your Android app with 20 verified real physical devices. Testers keep your app installed and open it continuously for 14 days, providing authentic logs to satisfy Google Play Console requirements for production access."
          }
        },
        {
          "@type": "Question",
          "name": "What payment methods do you accept in Pakistan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We accept EasyPaisa, JazzCash, SadaPay, NayaPay, Raast, and direct Bank IBFT transfers. International clients can also pay via Wise or Crypto USDT."
          }
        }
      ]
    }
  ]
}
  </script>
  <script defer src="assets/analytics-events.js"></script>

  <style>
    /* Clean Client-First Design System */
    :root {
      --svc-blue: #0284c7;
      --svc-blue-light: #e0f2fe;
      --svc-green: #059669;
      --svc-green-light: #ecfdf5;
      --svc-purple: #7c3aed;
      --svc-purple-light: #f5f3ff;
      --svc-amber: #d97706;
      --svc-amber-light: #fef3c7;
    }

    /* Hero Section */
    .services-hero-clean {
      text-align: center;
      padding: 2.5rem 1rem 1.5rem;
      max-width: 900px;
      margin: 0 auto;
    }
    .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: var(--svc-blue-light);
      color: var(--svc-blue);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 0.35rem 0.85rem;
      border-radius: 999px;
      margin-bottom: 1rem;
    }
    .services-title {
      font-size: clamp(2rem, 4vw, 2.75rem);
      font-weight: 800;
      color: var(--color-text-title);
      line-height: 1.2;
      margin: 0 0 1rem;
      letter-spacing: -0.025em;
    }
    .hero-subtitle {
      font-size: 1.1rem;
      color: var(--color-text-body);
      line-height: 1.6;
      max-width: 720px;
      margin: 0 auto 1.5rem;
    }

    /* AEO Direct Answer */
    .direct-answer-card {
      background: var(--color-surface);
      border: 1.5px solid var(--color-border);
      border-left: 4px solid var(--brand-primary);
      border-radius: 12px;
      padding: 1.25rem 1.5rem;
      margin: 1.5rem auto;
      text-align: left;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    }
    .direct-answer-card h2 {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--color-text-title);
      margin: 0 0 0.5rem;
    }

    /* Quick Role Pills */
    .role-pills {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.65rem;
      margin: 1.5rem 0 2.5rem;
    }
    .role-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 1.1rem;
      background: var(--color-surface);
      border: 1.5px solid var(--color-border);
      border-radius: 30px;
      color: var(--color-text-title);
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s ease;
    }
    .role-pill:hover, .role-pill.active {
      border-color: var(--brand-primary);
      background: var(--svc-blue-light);
      color: var(--svc-blue);
      transform: translateY(-2px);
    }

    /* Highlight Banner: Top 4 Services */
    .top-picks-section {
      background: var(--color-surface);
      border: 1.5px solid var(--color-border);
      border-radius: 16px;
      padding: 2rem;
      margin-bottom: 3.5rem;
      box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
    }
    .section-eyebrow {
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--brand-primary);
      margin-bottom: 0.35rem;
    }
    .section-headline {
      font-size: 1.65rem;
      font-weight: 800;
      color: var(--color-text-title);
      margin: 0 0 0.5rem;
    }
    .section-desc {
      font-size: 0.95rem;
      color: var(--color-text-muted);
      margin: 0 0 1.75rem;
    }
    .top-picks-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.25rem;
    }
    .top-pick-card {
      background: var(--bg-surface);
      border: 1.5px solid var(--color-border);
      border-radius: 12px;
      padding: 1.4rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.2s ease;
      position: relative;
    }
    .top-pick-card:hover {
      border-color: var(--brand-primary);
      transform: translateY(-3px);
      box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.08);
    }
    .card-badge {
      display: inline-block;
      align-self: flex-start;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      padding: 0.25rem 0.6rem;
      border-radius: 4px;
      margin-bottom: 0.75rem;
    }
    .badge-green { background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; }
    .badge-blue { background: #e0f2fe; color: #0284c7; border: 1px solid #bae6fd; }
    .badge-purple { background: #f5f3ff; color: #7c3aed; border: 1px solid #ddd6fe; }
    .badge-amber { background: #fef3c7; color: #b45309; border: 1px solid #fde68a; }

    .top-pick-card h3 {
      font-size: 1.15rem;
      font-weight: 800;
      color: var(--color-text-title);
      margin: 0 0 0.4rem;
    }
    .top-pick-card p {
      font-size: 0.88rem;
      color: var(--color-text-body);
      line-height: 1.5;
      margin: 0 0 1.2rem;
    }
    .card-meta-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      padding-top: 0.85rem;
      border-top: 1px solid var(--color-border-subtle);
      margin-bottom: 1rem;
    }
    .card-price {
      font-size: 1.35rem;
      font-weight: 800;
      color: var(--color-text-title);
    }
    .card-sla {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--color-text-muted);
    }

    /* Primary & Secondary Buttons */
    .btn-wa-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      background: #047857;
      color: #ffffff !important;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 700;
      text-decoration: none;
      transition: background 0.15s ease;
      min-height: 44px;
      width: 100%;
      text-align: center;
    }
    .btn-wa-action:hover {
      background: #065f46;
    }
    .link-details {
      display: inline-block;
      text-align: center;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--brand-primary);
      text-decoration: none;
      margin-top: 0.65rem;
    }
    .link-details:hover {
      text-decoration: underline;
    }

    /* Category Blocks */
    .category-block {
      margin-bottom: 3.5rem;
      scroll-margin-top: 80px;
    }
    .cat-header-strip {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      border-bottom: 2px solid var(--color-border);
      padding-bottom: 0.85rem;
      margin-bottom: 1.75rem;
    }
    .cat-header-strip h2 {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--color-text-title);
      margin: 0;
      display: flex;
      align-items: center;
      gap: 0.65rem;
    }
    .cat-services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.35rem;
    }
    .service-item-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: 12px;
      padding: 1.4rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.2s ease;
    }
    .service-item-card:hover {
      border-color: var(--brand-primary);
      box-shadow: 0 4px 15px rgba(15, 23, 42, 0.05);
    }
    .service-item-card h3 {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--color-text-title);
      margin: 0 0 0.45rem;
    }
    .service-item-card p {
      font-size: 0.86rem;
      color: var(--color-text-body);
      line-height: 1.5;
      margin: 0 0 1rem;
    }
    .feature-points {
      list-style: none;
      padding: 0;
      margin: 0 0 1.25rem;
      font-size: 0.84rem;
      color: var(--color-text-muted);
    }
    .feature-points li {
      padding: 0.2rem 0 0.2rem 1.25rem;
      position: relative;
    }
    .feature-points li::before {
      content: "•";
      position: absolute;
      left: 0.35rem;
      color: var(--brand-primary);
      font-weight: bold;
    }

    /* All-In-One Packages Section */
    .packages-master-section {
      background: #0f172a;
      color: #ffffff;
      border-radius: 18px;
      padding: 2.5rem 1.75rem;
      margin: 4rem 0;
    }
    .packages-master-section h2 {
      color: #ffffff;
      font-size: 1.85rem;
      font-weight: 800;
      margin: 0 0 0.5rem;
      text-align: center;
    }
    .packages-master-section .packages-sub {
      color: #94a3b8;
      font-size: 1rem;
      text-align: center;
      max-width: 650px;
      margin: 0 auto 2.5rem;
    }
    .packages-grid-clean {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.25rem;
    }
    .pkg-card-clean {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.2s ease, border-color 0.2s ease;
    }
    .pkg-card-clean:hover {
      transform: translateY(-3px);
      border-color: #38bdf8;
    }
    .pkg-card-clean.popular {
      border: 2px solid #059669;
      background: #064e3b22;
      position: relative;
    }
    .pkg-title {
      font-size: 1.2rem;
      font-weight: 800;
      color: #ffffff;
      margin: 0 0 0.35rem;
    }
    .pkg-for {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #38bdf8;
      margin-bottom: 0.75rem;
    }
    .pkg-price-text {
      font-size: 1.6rem;
      font-weight: 800;
      color: #ffffff;
      margin: 0.5rem 0 0.2rem;
    }
    .pkg-price-sub {
      font-size: 0.8rem;
      color: #94a3b8;
      margin-bottom: 1.2rem;
    }
    .pkg-list {
      list-style: none;
      padding: 0;
      margin: 0 0 1.5rem;
      font-size: 0.84rem;
      color: #cbd5e1;
      line-height: 1.6;
    }
    .pkg-list li {
      padding-left: 1.2rem;
      position: relative;
      margin-bottom: 0.35rem;
    }
    .pkg-list li::before {
      content: "✓";
      position: absolute;
      left: 0;
      color: #34d399;
      font-weight: 700;
    }

    /* 3 Simple Steps */
    .steps-section {
      text-align: center;
      padding: 2.5rem 1rem;
      margin-bottom: 3rem;
    }
    .steps-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
      text-align: left;
    }
    .step-box {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: 12px;
      padding: 1.5rem;
      position: relative;
    }
    .step-num {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--brand-primary);
      color: #ffffff;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.95rem;
      margin-bottom: 1rem;
    }
    .step-box h3 {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--color-text-title);
      margin: 0 0 0.4rem;
    }
    .step-box p {
      font-size: 0.86rem;
      color: var(--color-text-muted);
      margin: 0;
      line-height: 1.5;
    }

    /* FAQ Section */
    .faq-clean-section {
      max-width: 800px;
      margin: 0 auto 4rem;
    }
    .faq-item-clean {
      border: 1px solid var(--color-border);
      border-radius: 8px;
      margin-bottom: 0.75rem;
      background: var(--color-surface);
      overflow: hidden;
    }
    .faq-btn-clean {
      width: 100%;
      text-align: left;
      background: none;
      border: none;
      padding: 1.1rem 1.25rem;
      font-size: 0.98rem;
      font-weight: 700;
      color: var(--color-text-title);
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
    }
    .faq-answer-clean {
      padding: 0 1.25rem 1.1rem;
      font-size: 0.9rem;
      color: var(--color-text-body);
      line-height: 1.6;
      display: none;
    }

    /* Accessibility Focus Outlines */
    a:focus-visible, button:focus-visible {
      outline: 2px solid var(--brand-primary);
      outline-offset: 2px;
    }
  </style>
</head>

<body id="top" class="service-page-theme">
  <a href="#main" class="skip-link">Skip to main content</a>

  <!-- HEADER -->
  <header>
    <div class="container nav-wrapper">
      <a href="index.html" class="logo" aria-label="AIDigiTools Home">
        <svg class="logo-brand-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="10" fill="#0F172A" />
          <path d="M11 28L17.5 11H21L27.5 28H24.2L22.6 23.6H15.9L14.3 28H11ZM16.8 21H21.7L19.25 14.2L16.8 21Z" fill="#FFFFFF" />
          <path d="M7 22.5C12.5 26.5 27.5 22.5 33 14.5" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" />
          <circle cx="33" cy="14.5" r="2.2" fill="#38BDF8" />
        </svg>
        <span class="logo-text-wrap">
          <span class="logo-brand-name"><span class="ai-prefix">AI</span> DigiTools</span>
          <span class="tagline">Smart Tools • Bigger Possibilities</span>
        </span>
      </a>
      <nav>
        <a href="index.html#products">AI Tools Directory</a>
        <a href="services.html" class="active" style="color:var(--brand-primary); font-weight:700;">Services &amp; Packages</a>
        <a href="deals.html">Deals</a>
        <a href="blog.html">Blog</a>
        <a href="contact.html">Contact</a>
        <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20am%20interested%20in%20your%20services.%20Please%20guide%20me." 
           target="_blank" rel="noopener noreferrer" class="nav-cta" style="text-decoration:none;" aria-label="Open WhatsApp Consultation">
          <span>WhatsApp Concierge</span>
        </a>
      </nav>
    </div>
  </header>

  <main class="container" id="main">
    <!-- ========================================================
         HERO SECTION: WHAT WE DO (PLAIN LANGUAGE)
         ======================================================== -->
    <section class="services-hero-clean">
      <div class="hero-eyebrow">
        <span>●</span> Professional Digital &amp; AI Services
      </div>
      <h1 class="services-title">Full-Stack Digital, AI &amp; Business Automation Services</h1>
      <p class="hero-subtitle">
        Everything you need to verify, build, launch, and automate. Guaranteed delivery times, transparent PKR pricing, and direct 1-on-1 human support on WhatsApp.
      </p>

      <article class="direct-answer-card" aria-labelledby="services-answer" itemscope itemtype="https://schema.org/Answer">
        <h2 id="services-answer">What digital, AI and automation services does AIDigiTools offer in Pakistan?</h2>
        <p class="quick-answer" itemprop="text" style="margin:0; font-size:0.92rem; color:var(--color-text-body); line-height:1.6;">
          AIDigiTools provides official <strong>Turnitin similarity &amp; AI reports (100% No-Repository guarantee)</strong>, <strong>Google Play 20-testers closed testing (14 continuous days on real devices)</strong>, <strong>custom web &amp; SaaS development</strong>, <strong>AI WhatsApp &amp; voice phone bots</strong>, <strong>n8n workflow automation</strong>, and <strong>zero-cost business email setup</strong>, plus 5 ready-to-launch business packages payable locally in PKR via EasyPaisa/JazzCash/SadaPay and internationally in USD.
        </p>
      </article>

      <!-- ROLE SELECTOR PILLS -->
      <div class="role-pills" role="navigation" aria-label="Quick category jumps">
        <a href="#top-picks" class="role-pill active">🔥 Most Popular</a>
        <a href="#academic" class="role-pill">🎓 Academic &amp; Students</a>
        <a href="#developer" class="role-pill">📱 App Developers</a>
        <a href="#web-business" class="role-pill">💻 Web &amp; Business</a>
        <a href="#ai-automation" class="role-pill">⚡ AI &amp; Chatbots</a>
        <a href="#packages" class="role-pill">📦 Ready-Made Packages</a>
      </div>
    </section>

    <!-- ========================================================
         MOST POPULAR SERVICES (TOP 4 CLIENT FAVORITES)
         ======================================================== -->
    <section id="top-picks" class="top-picks-section">
      <div class="section-eyebrow">HIGH DEMAND • FAST TURNAROUND</div>
      <h2 class="section-headline">Most Popular Services</h2>
      <p class="section-desc">The top 4 services ordered daily by students, developers, and business owners.</p>

      <div class="top-picks-grid">
        <!-- Pick 1: Turnitin Plagiarism Check -->
        <article class="top-pick-card">
          <div>
            <span class="card-badge badge-green">100% NO REPOSITORY RETENTION</span>
            <h3>Turnitin Plagiarism Report</h3>
            <p>Official similarity PDF check. Never saved to Turnitin's database—100% safe for university submissions.</p>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 450 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">⚡ 10–15 Mins</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20Turnitin%20Similarity%20Report%20(Rs.%20450%20PKR)." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">
              Order on WhatsApp →
            </a>
            <a href="services/turnitin-plagiarism-report.html" class="link-details">View Details &amp; Sample Report →</a>
          </div>
        </article>

        <!-- Pick 2: Google Play 20-Testers -->
        <article class="top-pick-card">
          <div>
            <span class="card-badge badge-blue">14-DAY CONTINUOUS QA</span>
            <h3>Google Play 20-Testers</h3>
            <p>Pass Google's mandatory 20-tester closed testing rule on 20 verified real physical Android devices.</p>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 8,500 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">📱 14 Days</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20Google%20Play%2020-Testers%20Service%20(Rs.%208%2C500%20PKR)." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">
              Start Closed Testing →
            </a>
            <a href="services/google-play-20-testers.html" class="link-details">View Checklist &amp; Process →</a>
          </div>
        </article>

        <!-- Pick 3: Zero-Cost Business Email -->
        <article class="top-pick-card">
          <div>
            <span class="card-badge badge-amber">LIFETIME $0/MONTH</span>
            <h3>Zero-Cost Business Email</h3>
            <p>Get custom professional email (e.g. info@yourbrand.com) forwarded directly to Gmail. Never pay monthly fees.</p>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 2,500 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">🕒 2–4 Hours</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20Zero-Cost%20Business%20Email%20Setup%20(Rs.%202%2C500%20PKR)." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">
              Setup My Email →
            </a>
            <a href="services/zero-cost-custom-email.html" class="link-details">How It Works &amp; FAQ →</a>
          </div>
        </article>

        <!-- Pick 4: WhatsApp AI Bot -->
        <article class="top-pick-card">
          <div>
            <span class="card-badge badge-purple">24/7 AUTO-REPLY</span>
            <h3>WhatsApp AI Business Bot</h3>
            <p>Automate customer inquiries, FAQs, and product orders on WhatsApp without hiring full-time support staff.</p>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 15,000 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">🕒 3–5 Days</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20am%20interested%20in%20a%20WhatsApp%20AI%20Business%20Bot." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">
              Build My WhatsApp Bot →
            </a>
            <a href="services/whatsapp-automation.html" class="link-details">See Bot Features &amp; Demo →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- ========================================================
         CATEGORY 1: ACADEMIC & RESEARCH INTEGRITY
         ======================================================== -->
    <section id="academic" class="category-block">
      <div class="cat-header-strip">
        <div>
          <span class="section-eyebrow">FOR STUDENTS, RESEARCHERS &amp; AUTHORS</span>
          <h2>🎓 Academic &amp; Research Integrity</h2>
        </div>
        <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20need%20help%20with%20an%20Academic%20Paper%20/%20Turnitin." target="_blank" rel="noopener noreferrer" class="link-details" style="font-weight:700;">WhatsApp Support →</a>
      </div>

      <div class="cat-services-grid">
        <!-- Service 1 -->
        <article class="service-item-card">
          <div>
            <h3>Turnitin Similarity Report (No Repository)</h3>
            <p>Official Turnitin similarity check with complete highlighted PDF match sources. Never added to database.</p>
            <ul class="feature-points">
              <li>100% No-Repository Privacy Guarantee</li>
              <li>Official Turnitin generated PDF report</li>
              <li>Delivered in 10–15 minutes on WhatsApp</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 450 <span style="font-size:0.8rem; font-weight:500;">/ doc</span></span>
              <span class="card-sla">⚡ 10–15 Mins</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20Turnitin%20Similarity%20Report%20(Rs.%20450)." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Order on WhatsApp →</a>
            <a href="services/turnitin-plagiarism-report.html" class="link-details">Read Full Policy &amp; Details →</a>
          </div>
        </article>

        <!-- Service 2 -->
        <article class="service-item-card">
          <div>
            <h3>Turnitin AI Detection Score Report</h3>
            <p>Check sentence-level AI writing percentage using Turnitin's proprietary institutional AI detector.</p>
            <ul class="feature-points">
              <li>Exact AI-generated percentage breakdown</li>
              <li>Highlighted sentence-level markers</li>
              <li>Includes ChatGPT, Claude &amp; Gemini detection</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 450 <span style="font-size:0.8rem; font-weight:500;">/ doc</span></span>
              <span class="card-sla">⚡ 10–15 Mins</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20check%20Turnitin%20AI%20Detection%20(Rs.%20450)." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Order on WhatsApp →</a>
            <a href="services/turnitin-ai-detection.html" class="link-details">View Details &amp; Sample →</a>
          </div>
        </article>

        <!-- Service 3 -->
        <article class="service-item-card">
          <div>
            <h3>AI Content Humanization &amp; Bypass</h3>
            <p>Professional human rewriting of AI drafts to achieve 0% AI detection on Turnitin, GPTZero &amp; Winston AI.</p>
            <ul class="feature-points">
              <li>Guaranteed 0% AI detection score</li>
              <li>Preserves original meaning, arguments &amp; citations</li>
              <li>Free revision guarantee until approved</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 1,200 <span style="font-size:0.8rem; font-weight:500;">/ 1k words</span></span>
              <span class="card-sla">🕒 1–4 Hours</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20need%20AI%20Content%20Humanization%20service." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Order on WhatsApp →</a>
            <a href="services/ai-content-humanization.html" class="link-details">How It Works &amp; Pricing →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- ========================================================
         CATEGORY 2: APP TESTING & WEB DEVELOPMENT
         ======================================================== -->
    <section id="developer" class="category-block">
      <div class="cat-header-strip">
        <div>
          <span class="section-eyebrow">FOR DEVELOPERS, FOUNDERS &amp; AGENCIES</span>
          <h2>📱 Mobile Apps &amp; Web Development</h2>
        </div>
        <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20need%20App%20Testing%20or%20Web%20Dev." target="_blank" rel="noopener noreferrer" class="link-details" style="font-weight:700;">Discuss Project →</a>
      </div>

      <div class="cat-services-grid">
        <!-- Service 4 -->
        <article class="service-item-card">
          <div>
            <h3>Google Play 20-Testers Closed Testing</h3>
            <p>14 continuous days of testing on 20 verified real physical Android devices to satisfy Google Play Console rules.</p>
            <ul class="feature-points">
              <li>20 real Android phones (zero emulators)</li>
              <li>Daily opening &amp; interaction logs</li>
              <li>Production access questionnaire support</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 8,500 <span style="font-size:0.8rem; font-weight:500;">PKR ($35)</span></span>
              <span class="card-sla">📱 14 Days</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20enroll%20in%20Google%20Play%2020-Testers." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Enroll App on WhatsApp →</a>
            <a href="services/google-play-20-testers.html" class="link-details">Read Google Policy Guide →</a>
          </div>
        </article>

        <!-- Service 5 -->
        <article class="service-item-card">
          <div>
            <h3>Custom Business Website &amp; E-Commerce</h3>
            <p>Modern, responsive websites built with Next.js, React, or WordPress. Optimized for Google search and fast loading.</p>
            <ul class="feature-points">
              <li>Mobile-first responsive design</li>
              <li>Local payment gateway &amp; WhatsApp checkout</li>
              <li>28-day bug-fixing warranty included</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">From Rs. 45,000 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">🕒 7–14 Days</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20build%20a%20Custom%20Website." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Get Free Web Quote →</a>
            <a href="services/custom-web-development.html" class="link-details">View Tech Stack &amp; Portfolio →</a>
          </div>
        </article>

        <!-- Service 6 -->
        <article class="service-item-card">
          <div>
            <h3>Vibe Coding Rescue &amp; Bug Fixing</h3>
            <p>Stuck on broken AI code from Cursor, Lovable, Bolt, or Replit? Our engineers debug, fix, and stabilize your codebase.</p>
            <ul class="feature-points">
              <li>Database, API &amp; authentication fixes</li>
              <li>Production deployment to VPS/Vercel</li>
              <li>Clean refactored code handover</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">From Rs. 8,000 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">⚡ 24–48 Hours</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20need%20help%20fixing%20broken%20code." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Fix My Code on WhatsApp →</a>
            <a href="services/vibe-coding-rescue.html" class="link-details">See Rescue Process →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- ========================================================
         CATEGORY 3: AI SOLUTIONS & AUTOMATION
         ======================================================== -->
    <section id="ai-automation" class="category-block">
      <div class="cat-header-strip">
        <div>
          <span class="section-eyebrow">FOR BUSINESS AUTOMATION &amp; PRODUCTIVITY</span>
          <h2>⚡ AI Solutions &amp; Chatbots</h2>
        </div>
        <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20automate%20my%20business%20workflows." target="_blank" rel="noopener noreferrer" class="link-details" style="font-weight:700;">Request Demo →</a>
      </div>

      <div class="cat-services-grid">
        <!-- Service 7 -->
        <article class="service-item-card">
          <div>
            <h3>WhatsApp Business AI Chatbot</h3>
            <p>24/7 intelligent customer support and lead qualification bot. Automatically replies, books meetings, and routes orders.</p>
            <ul class="feature-points">
              <li>Instant response to customer FAQs in English/Urdu</li>
              <li>Google Sheets &amp; CRM order capture</li>
              <li>Seamless human handover when required</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">From Rs. 15,000 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">🕒 3–5 Days</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20build%20a%20WhatsApp%20Bot." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Order on WhatsApp →</a>
            <a href="services/whatsapp-automation.html" class="link-details">View WhatsApp Features →</a>
          </div>
        </article>

        <!-- Service 8 -->
        <article class="service-item-card">
          <div>
            <h3>AI Voice Phone Agents (Vapi / Retell)</h3>
            <p>Human-sounding autonomous phone agents for inbound reception and outbound appointment scheduling.</p>
            <ul class="feature-points">
              <li>Ultra-low latency (<600ms) conversational flow</li>
              <li>Syncs directly with Google Calendar &amp; CRM</li>
              <li>Zero agency markup on phone minutes</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">From Rs. 35,000 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">🕒 7–10 Days</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20am%20interested%20in%20AI%20Voice%20Agents." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Hear Live Voice Demo →</a>
            <a href="services/ai-voice-agents.html" class="link-details">View Voice Bot Architecture →</a>
          </div>
        </article>

        <!-- Service 9 -->
        <article class="service-item-card">
          <div>
            <h3>n8n &amp; Make Workflow Automation</h3>
            <p>Connect your favorite apps and eliminate repetitive manual data entry. Webhooks, spreadsheets, and emails on autopilot.</p>
            <ul class="feature-points">
              <li>Replaces expensive Zapier subscriptions ($300+/mo)</li>
              <li>100% workflow code (.json) ownership</li>
              <li>Self-hosted on your own secure server</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">From Rs. 20,000 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">🕒 3–7 Days</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20build%20an%20n8n%20Automation." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Automate Workflows →</a>
            <a href="services/n8n-workflow-automation.html" class="link-details">See Automation Examples →</a>
          </div>
        </article>

        <!-- Service 10 -->
        <article class="service-item-card">
          <div>
            <h3>AI Business Brain &amp; Private Knowledge Base</h3>
            <p>Train a private AI assistant on your company's internal documents, catalogs, and SOPs for your team or clients.</p>
            <ul class="feature-points">
              <li>100% private data (zero third-party training)</li>
              <li>Answers team questions with citations</li>
              <li>Slack, Teams &amp; Web widget integration</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">From Rs. 50,000 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">🕒 2–3 Weeks</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20build%20a%20Business%20Brain." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Consult on WhatsApp →</a>
            <a href="services/ai-business-brain.html" class="link-details">View RAG Architecture →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- ========================================================
         CATEGORY 4: CLOUD, SECURITY & EMAIL
         ======================================================== -->
    <section id="web-business" class="category-block">
      <div class="cat-header-strip">
        <div>
          <span class="section-eyebrow">FOR CLOUD SAVINGS &amp; DOMAIN IDENTITY</span>
          <h2>💻 Cloud, Security &amp; Email</h2>
        </div>
        <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20need%20Cloud%20or%20Email%20setup." target="_blank" rel="noopener noreferrer" class="link-details" style="font-weight:700;">Get Setup →</a>
      </div>

      <div class="cat-services-grid">
        <!-- Service 11 -->
        <article class="service-item-card">
          <div>
            <h3>Zero-Cost Custom Domain Business Email</h3>
            <p>Receive emails on your custom domain (support@yourdomain.com) and reply straight from regular free Gmail.</p>
            <ul class="feature-points">
              <li>Lifetime $0/month fees (no Google Workspace cost)</li>
              <li>Send and receive directly within free Gmail</li>
              <li>Clean SPF, DKIM &amp; DMARC records (zero spam)</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 2,500 <span style="font-size:0.8rem; font-weight:500;">PKR ($19)</span></span>
              <span class="card-sla">🕒 2–4 Hours</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20setup%20Zero-Cost%20Business%20Email." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Order on WhatsApp →</a>
            <a href="services/zero-cost-custom-email.html" class="link-details">View Setup Guide →</a>
          </div>
        </article>

        <!-- Service 12 -->
        <article class="service-item-card">
          <div>
            <h3>Cloudflare Security &amp; Speed Hardening</h3>
            <p>Protect your website from DDoS attacks, hackers, and bots while boosting page load speed globally.</p>
            <ul class="feature-points">
              <li>Web Application Firewall (WAF) configuration</li>
              <li>SSL encryption &amp; origin IP masking</li>
              <li>Global edge caching for instant loading</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 7,500 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">⚡ 24 Hours</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20Cloudflare%20Security%20Hardening." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Harden Site on WhatsApp →</a>
            <a href="services/cloudflare-security-hardening.html" class="link-details">Security Checklist →</a>
          </div>
        </article>

        <!-- Service 13 -->
        <article class="service-item-card">
          <div>
            <h3>Coolify &amp; Docker VPS Self-Hosting</h3>
            <p>Deploy your own open-source alternative to Heroku and Vercel. Host unlimited apps on your private VPS.</p>
            <ul class="feature-points">
              <li>Self-hosted PaaS dashboard on Ubuntu VPS</li>
              <li>1-click deployments for Node, Python, Docker &amp; DBs</li>
              <li>Saves $100s/mo in cloud subscription costs</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 12,000 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">🕒 24–48 Hours</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20Coolify%20VPS%20deployment." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Deploy on WhatsApp →</a>
            <a href="services/coolify-docker-vps.html" class="link-details">See Coolify Features →</a>
          </div>
        </article>

        <!-- Service 14 -->
        <article class="service-item-card">
          <div>
            <h3>SaaS Cost Optimization &amp; Tool Audit</h3>
            <p>Stop overpaying for software. We audit your tech stack and replace bloated SaaS with open-source tools.</p>
            <ul class="feature-points">
              <li>Detailed audit identifying duplicate subscriptions</li>
              <li>Calculates 40%–80% monthly bill reduction</li>
              <li>Complete step-by-step migration blueprint</li>
            </ul>
          </div>
          <div>
            <div class="card-meta-row">
              <span class="card-price">Rs. 15,000 <span style="font-size:0.8rem; font-weight:500;">PKR</span></span>
              <span class="card-sla">🕒 3–7 Days</span>
            </div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20a%20SaaS%20Cost%20Optimization%20Audit." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action">Audit Stack on WhatsApp →</a>
            <a href="services/saas-cost-optimization.html" class="link-details">See Case Studies →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- ========================================================
         SECTION: ALL-IN-ONE TURNKEY PACKAGES
         ======================================================== -->
    <section id="packages" class="packages-master-section">
      <div class="hero-eyebrow" style="background:#0284c733; color:#38bdf8; margin:0 auto 1rem; display:table;">
        <span>●</span> ALL-IN-ONE BUNDLES
      </div>
      <h2>Turnkey Business Packages</h2>
      <p class="packages-sub">Need a complete solution instead of single services? Choose a ready-to-launch package with fixed scope, clear milestones, and guaranteed delivery.</p>

      <div class="packages-grid-clean">
        <!-- Package 1: Launch -->
        <article class="pkg-card-clean">
          <div>
            <div class="pkg-for">FOR NEW STARTUPS &amp; BRANDS</div>
            <h3 class="pkg-title">Launch Package</h3>
            <div class="pkg-price-text">Rs. 45,000 <span style="font-size:0.85rem; font-weight:400; color:#94a3b8;">/ $250</span></div>
            <div class="pkg-price-sub">Delivered in 7–10 Business Days</div>
            <ul class="pkg-list">
              <li>Responsive 5-Page Website or Store</li>
              <li>Logo &amp; Brand Identity Design</li>
              <li>Zero-Cost Business Email (info@domain.com)</li>
              <li>Cloudflare High-Speed DNS &amp; SSL</li>
              <li>Google Analytics &amp; SEO Setup</li>
            </ul>
          </div>
          <div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20the%20Launch%20Package%20(Rs.%2045%2C000)." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action" style="background:#0284c7;">
              Order Launch Package →
            </a>
            <a href="services/launch-package.html" class="link-details" style="color:#38bdf8; display:block;">View Package Breakdown →</a>
          </div>
        </article>

        <!-- Package 2: Grow (Popular) -->
        <article class="pkg-card-clean popular">
          <div>
            <div class="pkg-for" style="color:#34d399;">BESTSELLER • MARKETING ENGINE</div>
            <h3 class="pkg-title">Grow Package</h3>
            <div class="pkg-price-text">Rs. 55,000 <span style="font-size:0.85rem; font-weight:400; color:#94a3b8;">/ $300</span></div>
            <div class="pkg-price-sub">Setup in 14 Days + Retainer Option</div>
            <ul class="pkg-list">
              <li>Meta &amp; Google Ads Campaign Setup</li>
              <li>10 High-Converting Ad Creatives</li>
              <li>Meta CAPI Server-Side Tracking</li>
              <li>TikTok Shop Product Catalog Sync</li>
              <li>Weekly ROAS &amp; Sales Dashboard</li>
            </ul>
          </div>
          <div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20the%20Grow%20Package%20(Rs.%2055%2C000)." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action" style="background:#059669;">
              Order Grow Package →
            </a>
            <a href="services/grow-package.html" class="link-details" style="color:#34d399; display:block;">View Package Breakdown →</a>
          </div>
        </article>

        <!-- Package 3: Automate -->
        <article class="pkg-card-clean">
          <div>
            <div class="pkg-for">FOR BUSY BUSINESS OWNERS</div>
            <h3 class="pkg-title">Automate Package</h3>
            <div class="pkg-price-text">Rs. 65,000 <span style="font-size:0.85rem; font-weight:400; color:#94a3b8;">/ $400</span></div>
            <div class="pkg-price-sub">Delivered in 10–14 Days</div>
            <ul class="pkg-list">
              <li>24/7 AI WhatsApp Concierge Bot</li>
              <li>Calendar Booking &amp; Lead Qualification</li>
              <li>3 Custom n8n/Make Workflow Pipelines</li>
              <li>CRM Auto-Sync (HubSpot/Sheets)</li>
              <li>30 Days Free Maintenance &amp; Tuning</li>
            </ul>
          </div>
          <div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20the%20Automate%20Package%20(Rs.%2065%2C000)." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action" style="background:#d97706;">
              Order Automate Package →
            </a>
            <a href="services/automate-package.html" class="link-details" style="color:#fbbf24; display:block;">View Package Breakdown →</a>
          </div>
        </article>

        <!-- Package 4: Business Brain -->
        <article class="pkg-card-clean">
          <div>
            <div class="pkg-for">FOR ENTERPRISE &amp; TEAMS</div>
            <h3 class="pkg-title">Business Brain</h3>
            <div class="pkg-price-text">Rs. 120,000 <span style="font-size:0.85rem; font-weight:400; color:#94a3b8;">/ $750</span></div>
            <div class="pkg-price-sub">Delivered in 3–4 Weeks</div>
            <ul class="pkg-list">
              <li>Central RAG Knowledge Base for Company Files</li>
              <li>Specialized AI Agents (Sales, HR &amp; Support)</li>
              <li>Private Local LLM Deployment (Zero Leakage)</li>
              <li>Custom MCP Servers &amp; Claude Projects</li>
              <li>Executive Looker Analytics Dashboard</li>
            </ul>
          </div>
          <div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20the%20Business%20Brain%20Package." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action" style="background:#7c3aed;">
              Order Business Brain →
            </a>
            <a href="services/business-brain-package.html" class="link-details" style="color:#c084fc; display:block;">View Package Breakdown →</a>
          </div>
        </article>

        <!-- Package 5: Secure & Save -->
        <article class="pkg-card-clean">
          <div>
            <div class="pkg-for">FOR CLOUD COST CUTTING</div>
            <h3 class="pkg-title">Secure &amp; Save</h3>
            <div class="pkg-price-text">Rs. 35,000 <span style="font-size:0.85rem; font-weight:400; color:#94a3b8;">/ $200</span></div>
            <div class="pkg-price-sub">Delivered in 7–10 Days</div>
            <ul class="pkg-list">
              <li>Complete Cloud &amp; Web Security Hardening</li>
              <li>SaaS Tool Audit (Find duplicate expenses)</li>
              <li>Zapier ($300/mo) → Self-Hosted n8n ($0/mo)</li>
              <li>Zero-Cost Business Email Setup</li>
              <li>Cuts monthly software bills by 50–70%</li>
            </ul>
          </div>
          <div>
            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20the%20Secure%20%26%20Save%20Package." 
               target="_blank" rel="noopener noreferrer" class="btn-wa-action" style="background:#2563eb;">
              Order Secure &amp; Save →
            </a>
            <a href="services/secure-save-package.html" class="link-details" style="color:#60a5fa; display:block;">View Package Breakdown →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- ========================================================
         HOW IT WORKS (3 SIMPLE STEPS)
         ======================================================== -->
    <section class="steps-section">
      <div class="section-eyebrow">EFFORTLESS ONBOARDING</div>
      <h2 class="section-headline">How To Get Started in 3 Simple Steps</h2>
      <p class="section-desc">No complicated contracts or hidden fees. Transparent, direct, and fast.</p>

      <div class="steps-grid">
        <div class="step-box">
          <div class="step-num">1</div>
          <h3>Choose Your Service</h3>
          <p>Pick an individual micro-service or turnkey bundle above that matches your exact current goal.</p>
        </div>

        <div class="step-box">
          <div class="step-num">2</div>
          <h3>Message on WhatsApp</h3>
          <p>Send your file or project details directly to our WhatsApp concierge (+92 332 6861112). We confirm timeline and PKR pricing.</p>
        </div>

        <div class="step-box">
          <div class="step-num">3</div>
          <h3>Fast Delivery &amp; Support</h3>
          <p>Pay easily via EasyPaisa, JazzCash, SadaPay or Bank Transfer, and receive your completed deliverable with full warranty.</p>
        </div>
      </div>
    </section>

    <!-- ========================================================
         CLIENT FAQ SECTION (CLEAR & REASSURING)
         ======================================================== -->
    <section class="faq-clean-section">
      <div style="text-align:center; margin-bottom:2rem;">
        <span class="section-eyebrow">COMMON QUESTIONS</span>
        <h2 class="section-headline" style="margin-bottom:0.4rem;">Frequently Asked Questions</h2>
        <p class="section-desc" style="margin:0;">Everything you need to know before ordering.</p>
      </div>

      <div class="faq-item-clean">
        <button type="button" class="faq-btn-clean" onclick="toggleCleanFaq(this)">
          <span>Will checking my thesis with Turnitin cause self-plagiarism at my university?</span>
          <span>+</span>
        </button>
        <div class="faq-answer-clean">
          No, 100% guaranteed. We only use licensed instructor accounts configured with strict <strong>"No Repository"</strong> settings. Your document is scanned against Turnitin's full global database for matches, but your document itself is <strong>never stored</strong>. When your university scans it later, it will show 0% self-plagiarism.
        </div>
      </div>

      <div class="faq-item-clean">
        <button type="button" class="faq-btn-clean" onclick="toggleCleanFaq(this)">
          <span>How does the Google Play 20-Testers closed testing guarantee work?</span>
          <span>+</span>
        </button>
        <div class="faq-answer-clean">
          Google Play Console requires 20 opted-in testers active for 14 continuous days before you can apply for production track access. We enroll your app on 20 verified real physical Android phones (zero emulators or bots). Our testers keep the app installed and interact with it daily, providing authentic logs to help your app get approved smoothly.
        </div>
      </div>

      <div class="faq-item-clean">
        <button type="button" class="faq-btn-clean" onclick="toggleCleanFaq(this)">
          <span>What payment methods do you accept in Pakistan?</span>
          <span>+</span>
        </button>
        <div class="faq-answer-clean">
          We accept EasyPaisa, JazzCash, SadaPay, NayaPay, Raast, and direct Bank IBFT transfers. For international clients, we accept Wise and USDT cryptocurrency.
        </div>
      </div>

      <div class="faq-item-clean">
        <button type="button" class="faq-btn-clean" onclick="toggleCleanFaq(this)">
          <span>Can I customize a package if I don't need all the features?</span>
          <span>+</span>
        </button>
        <div class="faq-answer-clean">
          Yes! All our services and packages can be tailored to your specific budget and requirements. Simply send a message to our WhatsApp team (+92 332 6861112) with what you need, and we will prepare a custom quote for you.
        </div>
      </div>
    </section>

    <!-- ========================================================
         BOTTOM CALL TO ACTION BANNER
         ======================================================== -->
    <section style="background:var(--color-surface); border:1.5px solid var(--color-border); border-radius:16px; padding:2.5rem 1.5rem; text-align:center; margin-bottom:3.5rem;">
      <h2 style="font-size:1.65rem; font-weight:800; color:var(--color-text-title); margin:0 0 0.5rem;">Ready to Build, Automate, or Scale Your Project?</h2>
      <p style="font-size:0.95rem; color:var(--color-text-muted); max-width:600px; margin:0 auto 1.5rem;">
        Speak directly with our team on WhatsApp. Get answers in under 5 minutes and start your project today.
      </p>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:1rem;">
        <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20would%20like%20to%20discuss%20a%20project%20and%20get%20a%20quote." 
           target="_blank" rel="noopener noreferrer" class="btn-wa-action" style="width:auto; padding:0.85rem 1.75rem;">
          Chat on WhatsApp (+92 332 6861112) →
        </a>
        <a href="contact.html" style="display:inline-flex; align-items:center; justify-content:center; padding:0.85rem 1.5rem; border-radius:8px; border:1.5px solid var(--color-border); color:var(--color-text-title); font-weight:700; text-decoration:none;">
          Send Email Inquiry
        </a>
      </div>
    </section>
  </main>

  <!-- FOOTER -->
  <footer style="background:var(--color-surface); border-top:1px solid var(--color-border); padding:3rem 0 2rem; margin-top:3rem;">
    <div class="container" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:2rem; margin-bottom:2rem;">
      <div>
        <h4 style="font-size:1.1rem; font-weight:800; color:var(--color-text-title); margin:0 0 0.75rem;">AI DigiTools</h4>
        <p style="font-size:0.85rem; color:var(--color-text-muted); line-height:1.5;">Your full-stack digital, AI and automation partner in Pakistan. Transparent pricing, fast delivery, and real human support.</p>
        <p style="font-size:0.85rem; color:var(--color-text-body); font-weight:600; margin-top:0.5rem;">Islamabad, Pakistan · Serving Worldwide</p>
      </div>
      <div>
        <h4 style="font-size:0.95rem; font-weight:700; color:var(--color-text-title); margin:0 0 0.75rem;">Quick Services</h4>
        <ul style="list-style:none; padding:0; margin:0; font-size:0.85rem; line-height:1.8;">
          <li><a href="services/turnitin-plagiarism-report.html" style="color:var(--color-text-body); text-decoration:none;">Turnitin Plagiarism Report</a></li>
          <li><a href="services/turnitin-ai-detection.html" style="color:var(--color-text-body); text-decoration:none;">Turnitin AI Detection Score</a></li>
          <li><a href="services/google-play-20-testers.html" style="color:var(--color-text-body); text-decoration:none;">Google Play 20-Testers QA</a></li>
          <li><a href="services/zero-cost-custom-email.html" style="color:var(--color-text-body); text-decoration:none;">$0 Custom Business Email</a></li>
          <li><a href="services/whatsapp-automation.html" style="color:var(--color-text-body); text-decoration:none;">WhatsApp AI Chatbot</a></li>
          <li><a href="services/launch-package.html" style="color:var(--color-text-body); text-decoration:none;">Launch Startup Package</a></li>
        </ul>
      </div>
      <div>
        <h4 style="font-size:0.95rem; font-weight:700; color:var(--color-text-title); margin:0 0 0.75rem;">AI Tools</h4>
        <ul style="list-style:none; padding:0; margin:0; font-size:0.85rem; line-height:1.8;">
          <li><a href="tools/chatgpt-plus.html" style="color:var(--color-text-body); text-decoration:none;">ChatGPT Plus Pakistan</a></li>
          <li><a href="tools/claude-pro.html" style="color:var(--color-text-body); text-decoration:none;">Claude Pro Pakistan</a></li>
          <li><a href="tools/cursor-pro.html" style="color:var(--color-text-body); text-decoration:none;">Cursor Pro Pakistan</a></li>
          <li><a href="tools/midjourney.html" style="color:var(--color-text-body); text-decoration:none;">Midjourney Pakistan</a></li>
          <li><a href="tools/canva-pro.html" style="color:var(--color-text-body); text-decoration:none;">Canva Pro Pakistan</a></li>
        </ul>
      </div>
      <div>
        <h4 style="font-size:0.95rem; font-weight:700; color:var(--color-text-title); margin:0 0 0.75rem;">Trust &amp; Contact</h4>
        <ul style="list-style:none; padding:0; margin:0; font-size:0.85rem; line-height:1.8;">
          <li><a href="shipping-policy.html" style="color:var(--color-text-body); text-decoration:none;">Delivery SLA Policy</a></li>
          <li><a href="policies.html" style="color:var(--color-text-body); text-decoration:none;">30-Day Warranty &amp; Refunds</a></li>
          <li><a href="about.html" style="color:var(--color-text-body); text-decoration:none;">About AIDigiTools</a></li>
          <li><a href="contact.html" style="color:var(--color-text-body); text-decoration:none;">WhatsApp: +92 332 6861112</a></li>
        </ul>
      </div>
    </div>
    <div class="container" style="border-top:1px solid var(--color-border-subtle); padding-top:1.5rem; text-align:center; font-size:0.8rem; color:var(--color-text-muted);">
      © 2026 AIDigiTools. All rights reserved. Professional digital agency &amp; AI concierge in Pakistan.
    </div>
  </footer>

  <script>
    function toggleCleanFaq(btn) {
      const content = btn.nextElementSibling;
      const indicator = btn.querySelector('span:last-child');
      if (content.style.display === 'block') {
        content.style.display = 'none';
        indicator.innerText = '+';
      } else {
        content.style.display = 'block';
        indicator.innerText = '−';
      }
    }
  </script>
</body>
</html>`;

fs.writeFileSync(filePath, newServicesHtml, 'utf8');
console.log('Rebuilt services.html with clean, client-first structure!');
