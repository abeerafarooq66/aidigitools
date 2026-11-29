const fs = require('fs');
const path = require('path');
const https = require('https');

const repoRoot = path.join(__dirname, '..');
const sitemapPath = path.join(repoRoot, 'sitemap.xml');
const keyPath = path.join(repoRoot, '89d63ab53a63527b12a199a3096e51ad.txt');

if (!fs.existsSync(sitemapPath)) {
  console.error('[ERROR] sitemap.xml not found');
  process.exit(1);
}

const key = fs.readFileSync(keyPath, 'utf8').trim();
const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
const urlMatches = Array.from(sitemapContent.matchAll(/<loc>(https:\/\/aidigitools\.tech\/[^<]*)<\/loc>/g));
const urlList = urlMatches.map(m => m[1]);

console.log(`Extracted ${urlList.length} URLs from sitemap.xml`);
console.log(`IndexNow Key: ${key}`);

const payload = JSON.stringify({
  host: 'aidigitools.tech',
  key: key,
  keyLocation: `https://aidigitools.tech/${key}.txt`,
  urlList: urlList
});

const endpoints = [
  { name: 'Microsoft Bing', url: 'https://www.bing.com/indexnow' },
  { name: 'IndexNow Central', url: 'https://api.indexnow.org/indexnow' },
  { name: 'Yandex', url: 'https://yandex.com/indexnow' }
];

async function submitToEndpoint(endpoint) {
  return new Promise((resolve) => {
    const parsedUrl = new URL(endpoint.url);
    const options = {
      hostname: parsedUrl.hostname,
      port: 443,
      path: parsedUrl.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload),
        'User-Agent': 'AIDigiTools-IndexNow-Client/2026'
      },
      timeout: 15000
    };

    console.log(`\nSubmitting ${urlList.length} URLs to ${endpoint.name} (${endpoint.url})...`);

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        console.log(`[${endpoint.name}] Response Status: HTTP ${res.statusCode} ${res.statusMessage}`);
        if (data) {
          console.log(`[${endpoint.name}] Response Body: ${data.slice(0, 300)}`);
        }
        if (res.statusCode === 200 || res.statusCode === 202) {
          console.log(`[${endpoint.name}] SUCCESS: URLs successfully queued/accepted for indexing!`);
        } else {
          console.warn(`[${endpoint.name}] Warning/Info status: ${res.statusCode}`);
        }
        resolve({ endpoint: endpoint.name, status: res.statusCode });
      });
    });

    req.on('error', (err) => {
      console.error(`[${endpoint.name}] Error:`, err.message);
      resolve({ endpoint: endpoint.name, error: err.message });
    });

    req.on('timeout', () => {
      req.destroy();
      console.error(`[${endpoint.name}] Timeout`);
      resolve({ endpoint: endpoint.name, error: 'Timeout' });
    });

    req.write(payload);
    req.end();
  });
}

async function run() {
  for (const ep of endpoints) {
    await submitToEndpoint(ep);
  }
  console.log('\n=== INDEXNOW SUBMISSION COMPLETED ===\n');
}

run();
