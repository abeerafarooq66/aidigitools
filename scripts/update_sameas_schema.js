const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');

const fullSameAs = [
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
  "https://wa.me/923326861112"
];

const targetFiles = ['index.html', 'about.html', 'contact.html', 'policies.html'];

targetFiles.forEach(file => {
  const fullPath = path.join(repoRoot, file);
  if (!fs.existsSync(fullPath)) return;
  let content = fs.readFileSync(fullPath, 'utf8');

  // Find sameAs array in JSON-LD and replace it
  const sameAsRegex = /"sameAs":\s*\[[\s\S]*?\]/i;
  if (sameAsRegex.test(content)) {
    const formatted = `"sameAs": [\n        ${fullSameAs.map(url => `"${url}"`).join(',\n        ')}\n      ]`;
    content = content.replace(sameAsRegex, formatted);
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`[UPDATED sameAs] ${file}`);
  } else {
    console.log(`[NO sameAs] ${file}`);
  }
});
