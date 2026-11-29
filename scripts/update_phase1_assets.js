const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');

// Find all HTML files recursively
function getHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      if (!['.git', 'node_modules', 'venv', '.agents'].includes(file)) {
        results = results.concat(getHtmlFiles(fullPath));
      }
    } else if (file.endsWith('.html')) {
      results.push(fullPath);
    }
  });
  return results;
}

const htmlFiles = getHtmlFiles(rootDir);
console.log(`Found ${htmlFiles.length} HTML files.`);

const newFaviconBlock = `  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">`;

let updatedCount = 0;
let manifestAdded = 0;
let ogChecked = 0;

htmlFiles.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // 1. Favicon and Manifest update
  if (!content.includes('rel="manifest"') || !content.includes('favicon-16x16.png')) {
    // Check if apple-touch-icon exists
    if (content.includes('<link rel="apple-touch-icon"')) {
      // Replace existing favicon block
      const oldBlockRegex = /([ \t]*<link rel="icon"[^>]+>\s*)+[ \t]*<link rel="apple-touch-icon"[^>]+>(\s*<link rel="manifest"[^>]+>)?/g;
      if (oldBlockRegex.test(content)) {
        content = content.replace(oldBlockRegex, newFaviconBlock);
      } else {
        // Fallback: append manifest after apple-touch-icon
        content = content.replace(/<link rel="apple-touch-icon"[^>]+>/, match => match + '\n  <link rel="manifest" href="/site.webmanifest">');
      }
    } else if (content.includes('</head>')) {
      content = content.replace('</head>', newFaviconBlock + '\n</head>');
    }
  }

  // 2. Ensure global fallback OpenGraph tags
  if (!content.includes('property="og:site_name"')) {
    const defaultOg = `  <meta property="og:site_name" content="AI DigiTools">
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://aidigitools.tech/assets/images/aidigitools-orbit-emblem.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">`;
    content = content.replace('</head>', defaultOg + '\n</head>');
  }

  // 3. Ensure Twitter tags
  if (!content.includes('name="twitter:card"')) {
    const defaultTwitter = `  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@aidigitools">
  <meta name="twitter:image" content="https://aidigitools.tech/assets/images/aidigitools-orbit-emblem.png">`;
    content = content.replace('</head>', defaultTwitter + '\n</head>');
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    updatedCount++;
  }
});

console.log(`Phase 1 updates complete. Updated ${updatedCount} files.`);
