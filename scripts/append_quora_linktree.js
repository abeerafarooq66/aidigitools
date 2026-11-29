const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const files = ['index.html', 'about.html', 'contact.html', 'policies.html'];

files.forEach(f => {
  const p = path.join(repoRoot, f);
  if (!fs.existsSync(p)) return;
  let c = fs.readFileSync(p, 'utf8');
  if (!c.includes('linktr.ee/aidigitools')) {
    c = c.replace('"https://wa.me/923326861112"', '"https://linktr.ee/aidigitools",\n        "https://www.quora.com/profile/Abeera-Farooq-22",\n        "https://wa.me/923326861112"');
    fs.writeFileSync(p, c, 'utf8');
    console.log(`Updated ${f}`);
  }
});
