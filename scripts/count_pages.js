const fs = require('fs');
const path = require('path');
const repo = 'c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools';

const dirs = {};
let totalHtml = 0;

function scan(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === 'audit_reports') return;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      scan(full);
    } else if (e.name.endsWith('.html')) {
      totalHtml++;
      const rel = path.relative(repo, full);
      const parts = rel.split(path.sep);
      const section = parts.length > 1 ? parts[0] : 'root (Home, Deals, Services hub, etc.)';
      dirs[section] = (dirs[section] || 0) + 1;
    }
  });
}

scan(repo);

console.log('Total HTML pages:', totalHtml);
console.log('Breakdown by section:', JSON.stringify(dirs, null, 2));

const sitemap = fs.readFileSync(path.join(repo, 'sitemap.xml'), 'utf8');
const sitemapUrls = (sitemap.match(/<loc>/g) || []).length;
console.log('Sitemap.xml indexed URLs:', sitemapUrls);
