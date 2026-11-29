const fs = require('fs');
const path = require('path');

const servicesDir = 'c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools\\services';
const files = fs.readdirSync(servicesDir).filter(f => f.endsWith('.html'));

const svgCheck = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#047857" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="position:absolute; left:0; top:0.55rem;" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

const badgeRecommended = '<span class="badge-recommended" style="display:inline-block; font-size:0.72rem; font-weight:700; text-transform:uppercase; letter-spacing:0.04em; background:#ECFDF5; color:#047857; padding:0.18rem 0.45rem; border-radius:4px; margin-right:0.35rem; border:1px solid #A7F3D0;">Recommended</span>';

let modifiedFiles = 0;

files.forEach(f => {
  const filePath = path.join(servicesDir, f);
  let html = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // 1. Replace star emoji in decision table
  if (html.includes('★')) {
    html = html.replace(/★\s*/g, badgeRecommended);
    changed = true;
  }

  // 2. Replace checkmark emoji in deliverable lists
  if (html.includes('<span style="position:absolute; left:0; color:#047857; font-weight:700;">✓</span>')) {
    html = html.replace(/<span style="position:absolute; left:0; color:#047857; font-weight:700;">✓<\/span>/g, svgCheck);
    changed = true;
  }

  // 3. Add UI/UX Pro Max focus-visible and keyboard accessibility rules to style tag if not present
  if (!html.includes(':focus-visible')) {
    const focusStyles = `
    /* UI/UX Pro Max: Keyboard Accessibility & Focus Outlines */
    a:focus-visible, button:focus-visible, input:focus-visible {
      outline: 2px solid var(--brand-primary);
      outline-offset: 2px;
    }
    .btn-main-order:active {
      transform: scale(0.98);
    }
    .pill-badge {
      transition: border-color 0.15s ease;
    }
    .pill-badge:hover {
      border-color: var(--brand-primary);
    }
    `;
    html = html.replace('</style>', `${focusStyles}\n  </style>`);
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, html, 'utf8');
    modifiedFiles++;
  }
});

console.log(`Successfully unslopped ${modifiedFiles} service landing pages!`);
