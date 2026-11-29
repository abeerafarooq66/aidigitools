const fs = require('fs');
const path = require('path');
const sDir = 'c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools\\services';
const files = fs.readdirSync(sDir).filter(f => f.endsWith('.html'));

const catalog = [];

// 1. Hub page
catalog.push({
  num: 1,
  category: "Central Hub",
  name: "Services & Packages Central Hub",
  price: "Directory of all services",
  sla: "Instant Browse",
  liveUrl: "https://aidigitools.tech/services.html",
  localFile: "c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools\\services.html"
});

files.forEach((f, idx) => {
  const fullPath = path.join(sDir, f);
  const content = fs.readFileSync(fullPath, 'utf8');
  
  // Extract Title
  const tm = content.match(/<title>([\s\S]*?)<\/title>/i);
  let title = f.replace('.html', '');
  if (tm) {
    title = tm[1].split('|')[0].trim();
  }

  // Extract Price from Schema
  let price = "Custom Quote";
  const priceMatch = content.match(/"price":\s*"([^"]+)"/);
  const currencyMatch = content.match(/"priceCurrency":\s*"([^"]+)"/);
  if (priceMatch) {
    const p = priceMatch[1];
    const c = currencyMatch ? currencyMatch[1] : 'PKR';
    price = `Rs. ${parseInt(p).toLocaleString()} ${c}`;
  }

  // Determine Category
  let category = "Digital Service";
  if (f.includes('package')) category = "Turnkey Package";
  else if (f.includes('turnitin') || f.includes('humanization')) category = "Academic & Student";
  else if (f.includes('testers') || f.includes('web-development') || f.includes('vibe-coding')) category = "Developer & QA";
  else if (f.includes('voice') || f.includes('whatsapp') || f.includes('n8n') || f.includes('brain')) category = "AI & Automation";
  else if (f.includes('email') || f.includes('cloudflare') || f.includes('coolify') || f.includes('saas-cost')) category = "Cloud & Security";

  catalog.push({
    num: idx + 2,
    category,
    name: title,
    price,
    liveUrl: `https://aidigitools.tech/services/${f}`,
    localFile: fullPath
  });
});

console.log(JSON.stringify(catalog, null, 2));
