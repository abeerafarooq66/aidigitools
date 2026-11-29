const fs = require('fs');
const path = require('path');

const sitemapPath = path.join(__dirname, '..', 'sitemap.xml');
let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');

const servicesDir = path.join(__dirname, '..', 'services');
const serviceFiles = fs.readdirSync(servicesDir).filter(f => f.endsWith('.html'));

let addedCount = 0;
serviceFiles.forEach(file => {
  const url = `https://aidigitools.tech/services/${file}`;
  if (!sitemapContent.includes(url)) {
    const entry = `  <url>\n    <loc>${url}</loc>\n    <lastmod>2026-11-29</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
    sitemapContent = sitemapContent.replace('</urlset>', `${entry}</urlset>`);
    addedCount++;
  }
});

fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
console.log(`Added ${addedCount} new service landing pages to sitemap.xml.`);
