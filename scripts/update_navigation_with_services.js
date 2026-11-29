const fs = require('fs');
const path = require('path');

function updateNav(dir, depth = 0) {
  let count = 0;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', '.github', 'dist', 'build', 'audit_reports'].includes(entry.name)) continue;
      count += updateNav(full, depth + 1);
    } else if (entry.isFile() && entry.name.endsWith('.html') && entry.name !== 'services.html') {
      let content = fs.readFileSync(full, 'utf8');
      if (content.includes('href="services.html"') || content.includes('href="../services.html"') || content.includes('href="/services.html"')) {
        continue;
      }

      const servicesHref = depth === 0 ? 'services.html' : (depth === 1 ? '../services.html' : '../../services.html');
      const servicesLink = `<a href="${servicesHref}" style="font-weight:600; color:var(--brand-primary);">Services &amp; Packages</a>\n`;

      // Match <nav> block
      if (content.includes('<nav>')) {
        // Find first link inside <nav> and insert after it
        content = content.replace(/(<nav>[\s\S]*?<a\s+[^>]*>[\s\S]*?<\/a>\s*)/i, `$1        ${servicesLink}`);
        fs.writeFileSync(full, content, 'utf8');
        count++;
      }
    }
  }
  return count;
}

const updated = updateNav('.');
console.log(`Updated navigation in ${updated} HTML files to include Services link.`);
