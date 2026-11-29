const fs = require('fs');

const file = 'c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools\\services.html';
let html = fs.readFileSync(file, 'utf8');

if (!html.includes(':focus-visible')) {
  const focusStyles = `
    /* UI/UX Pro Max: Keyboard Accessibility & Focus Outlines */
    a:focus-visible, button:focus-visible, input:focus-visible {
      outline: 2px solid var(--brand-primary);
      outline-offset: 2px;
    }
    .btn-main-order:active, .btn-order-package:active {
      transform: scale(0.98);
    }
    .package-icon svg {
      display: inline-block;
      vertical-align: middle;
    }
  `;
  html = html.replace('</style>', focusStyles + '\n  </style>');
  fs.writeFileSync(file, html, 'utf8');
  console.log('Added focus-visible styles to services.html');
} else {
  console.log('focus-visible already present');
}
