const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

function getHtmlFiles(dir) {
  let results = [];
  fs.readdirSync(dir).forEach(file => {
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

const htmlFiles = getHtmlFiles(root);
let missingAlt = 0;
let missingDims = 0;

htmlFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const imgMatches = content.match(/<img[^>]+>/gi) || [];
  imgMatches.forEach(img => {
    if (!img.includes('alt=')) {
      missingAlt++;
      console.log(`[Missing Alt] ${path.relative(root, file)}: ${img.substring(0, 50)}`);
    }
    if (!img.includes('width=') || !img.includes('height=')) {
      missingDims++;
    }
  });
});

console.log(`Phase 4 Audit: Found ${htmlFiles.length} files. Total images checked.`);
console.log(`Missing alt: ${missingAlt}, Missing width/height: ${missingDims}`);
