const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');

// 1. Update categories
const categoryUpdates = {
  'categories/coding.html': {
    title: 'Best AI Coding Tools in Pakistan (2026 PKR) | AIDigiTools',
    desc: 'Compare top AI coding tools in Pakistan: Cursor Pro, GitHub Copilot & Claude Pro. Verified PKR pricing, local payment via EasyPaisa/JazzCash, and 15-minute delivery.'
  },
  'categories/image.html': {
    title: 'Best AI Image & Design Tools in Pakistan (2026 PKR) | AIDigiTools',
    desc: 'Discover top AI image & design tools in Pakistan: Midjourney, Canva Pro, Adobe CC & Freepik. Verified PKR rates, 15-minute WhatsApp setup & 30-day replacement warranty.'
  },
  'categories/video.html': {
    title: 'Best AI Video Generators in Pakistan (2026 PKR) | AIDigiTools',
    desc: 'Discover top AI video generators in Pakistan: Runway Gen-3, CapCut Pro, Kling AI & HeyGen. Compare verified PKR rates, 15-minute setup & 30-day replacement warranty.'
  },
  'categories/vpn.html': {
    title: 'Best VPNs for AI & Privacy in Pakistan (2026 PKR) | AIDigiTools',
    desc: 'Compare best VPNs in Pakistan for secure browsing and unrestricted AI access: NordVPN & Surfshark. Fast setup, private credentials, and 15-minute WhatsApp delivery.'
  }
};

Object.entries(categoryUpdates).forEach(([relPath, { title, desc }]) => {
  const fullPath = path.join(repoRoot, relPath);
  if (!fs.existsSync(fullPath)) return;
  let content = fs.readFileSync(fullPath, 'utf8');

  // Replace Title
  content = content.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  // Replace Meta Description
  content = content.replace(/<meta\s+name=["']description["']\s+content=["'][\s\S]*?["']/i, `<meta name="description" content="${desc}"`);
  // Replace og:title & twitter:title
  content = content.replace(/<meta\s+property=["']og:title["']\s+content=["'][\s\S]*?["']/i, `<meta property="og:title" content="${title}"`);
  content = content.replace(/<meta\s+name=["']twitter:title["']\s+content=["'][\s\S]*?["']/i, `<meta name="twitter:title" content="${title}"`);
  // Replace og:description & twitter:description
  content = content.replace(/<meta\s+property=["']og:description["']\s+content=["'][\s\S]*?["']/i, `<meta property="og:description" content="${desc}"`);
  content = content.replace(/<meta\s+name=["']twitter:description["']\s+content=["'][\s\S]*?["']/i, `<meta name="twitter:description" content="${desc}"`);

  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`[UPDATED CATEGORY] ${relPath}`);
});

// 2. Add WhatsApp direct action in compare pages if not present
const compareFiles = ['compare/chatgpt-vs-claude.html', 'compare/runway-vs-pika.html'];
compareFiles.forEach(relPath => {
  const fullPath = path.join(repoRoot, relPath);
  if (!fs.existsSync(fullPath)) return;
  let content = fs.readFileSync(fullPath, 'utf8');

  // Ensure WhatsApp CTA is present in the comparison actions
  if (!content.includes('wa.me/923326861112')) {
    content = content.replace(
      /(<a\s+href="\.\.\/tools\/chatgpt-plus\.html"[^>]*>[\s\S]*?<\/a>)/i,
      `$1\n            <a href="https://wa.me/923326861112?text=Hi%20AIDigiTools%2C%20I%20want%20to%20order%20ChatGPT%20Plus%20in%20Pakistan." target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="display:inline-block; text-align:center;">Order via WhatsApp →</a>`
    );
  }

  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`[UPDATED COMPARE] ${relPath}`);
});
