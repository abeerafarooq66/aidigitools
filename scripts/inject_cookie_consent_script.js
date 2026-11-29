const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');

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
let updated = 0;

htmlFiles.forEach(fp => {
  let content = fs.readFileSync(fp, 'utf8');
  if (!content.includes('cookie-consent.js')) {
    if (content.includes('</body>')) {
      content = content.replace('</body>', '  <script defer src="/assets/cookie-consent.js"></script>\n</body>');
      fs.writeFileSync(fp, content, 'utf8');
      updated++;
    }
  }
});

console.log(`Injected cookie-consent.js into ${updated} HTML files.`);
