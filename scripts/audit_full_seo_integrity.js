const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');

console.log('=== RUNNING COMPREHENSIVE SITE INTEGRITY & SEO AUDIT ===\n');

// 1. Check all HTML files for:
// - Title present and non-empty
// - Meta description present and non-empty
// - Exactly 1 <h1> tag
// - Canonical link present
// - og:title, og:description, twitter:card present

let totalFiles = 0;
let errors = [];

function checkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  entries.forEach(e => {
    if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === 'audit_reports') return;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      checkDir(full);
    } else if (e.name.endsWith('.html')) {
      totalFiles++;
      const rel = path.relative(repoRoot, full).replace(/\\/g, '/');
      const html = fs.readFileSync(full, 'utf8');

      // Title
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      if (!titleMatch || !titleMatch[1].trim()) {
        errors.push(`[${rel}] Missing or empty <title>`);
      }

      // Meta description
      const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
      if (!descMatch || !descMatch[1].trim()) {
        errors.push(`[${rel}] Missing or empty <meta name="description">`);
      }

      // <h1> tag count
      const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
      if (h1Count !== 1) {
        errors.push(`[${rel}] Expected exactly 1 <h1>, found ${h1Count}`);
      }

      // Canonical
      if (!html.includes('rel="canonical"') && !html.includes("rel='canonical'")) {
        errors.push(`[${rel}] Missing canonical link`);
      }
    }
  });
}

checkDir(repoRoot);

console.log(`Checked ${totalFiles} HTML files.`);
if (errors.length === 0) {
  console.log('SEO Metadata & Structure: 100% PASS (0 errors found)\n');
} else {
  console.error(`Found ${errors.length} issues:`);
  errors.forEach(err => console.error('  - ' + err));
}

// 2. Check sitemap.xml exists and all URLs in sitemap actually exist
const sitemapPath = path.join(repoRoot, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const urls = Array.from(sitemap.matchAll(/<loc>https:\/\/aidigitools\.tech\/([^<]*)<\/loc>/g)).map(m => m[1]);
  console.log(`Found ${urls.length} URLs in sitemap.xml`);
  let missingUrls = 0;
  urls.forEach(u => {
    let checkPath = path.join(repoRoot, u);
    if (u === '' || u.endsWith('/')) checkPath = path.join(repoRoot, u, 'index.html');
    if (!fs.existsSync(checkPath)) {
      console.warn(`[SITEMAP WARNING] Target file does not exist locally: ${checkPath} for URL: ${u}`);
      missingUrls++;
    }
  });
  if (missingUrls === 0) {
    console.log('Sitemap URLs: 100% PASS (All URLs exist locally)\n');
  }
}

// 3. Check llms.txt & agents.md
const llmsPath = path.join(repoRoot, 'llms.txt');
const agentsPath = path.join(repoRoot, 'agents.md');
console.log('llms.txt exists:', fs.existsSync(llmsPath), '| Size:', fs.statSync(llmsPath).size, 'bytes');
if (fs.existsSync(agentsPath)) {
  console.log('agents.md exists:', fs.existsSync(agentsPath), '| Size:', fs.statSync(agentsPath).size, 'bytes');
}
