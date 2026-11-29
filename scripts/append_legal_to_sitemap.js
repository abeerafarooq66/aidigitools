const fs = require('fs');
const path = require('path');

const sitemapPath = path.join(__dirname, '../sitemap.xml');
let content = fs.readFileSync(sitemapPath, 'utf8');

// Update lastmod to 2026-11-30
content = content.replace(/<lastmod>2026-11-29<\/lastmod>/g, '<lastmod>2026-11-30</lastmod>');

const legalUrls = `  <url>
    <loc>https://aidigitools.tech/privacy.html</loc>
    <lastmod>2026-11-30</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://aidigitools.tech/terms.html</loc>
    <lastmod>2026-11-30</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://aidigitools.tech/warranty.html</loc>
    <lastmod>2026-11-30</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://aidigitools.tech/refunds.html</loc>
    <lastmod>2026-11-30</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
`;

if (!content.includes('privacy.html')) {
  const targetRegex = /<url>\s*<loc>https:\/\/aidigitools\.tech\/affiliate-disclosure\.html<\/loc>/;
  content = content.replace(targetRegex, legalUrls + '  <url>\n    <loc>https://aidigitools.tech/affiliate-disclosure.html</loc>');
  fs.writeFileSync(sitemapPath, content, 'utf8');
  fs.writeFileSync(path.join(__dirname, '../static/sitemap.xml'), content, 'utf8');
  console.log('sitemap.xml and static/sitemap.xml updated with legal pages and 2026-11-30 date.');
} else {
  console.log('legal pages already in sitemap.xml');
}
