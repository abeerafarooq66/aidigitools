const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('=== AIDigiTools Production Build & Compilation Pipeline ===');
const root = path.join(__dirname, '..');

// 1. Verify critical entry points
const requiredFiles = [
  'index.html',
  'services.html',
  'contact.html',
  'privacy.html',
  'terms.html',
  'warranty.html',
  'sitemap.xml',
  'robots.txt',
  'site.webmanifest',
  'llms.txt',
  'llms-full.txt',
  'CNAME'
];

let missing = 0;
requiredFiles.forEach(rf => {
  if (!fs.existsSync(path.join(root, rf))) {
    console.error(`[BUILD ERROR] Missing critical production file: ${rf}`);
    missing++;
  } else {
    console.log(`[PASS] Verified root asset: ${rf}`);
  }
});

if (missing > 0) {
  console.error(`Build failed with ${missing} missing files.`);
  process.exit(1);
}

// 2. Sync static/ directory
if (!fs.existsSync(path.join(root, 'static'))) {
  fs.mkdirSync(path.join(root, 'static'));
}
['site.webmanifest', 'robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt'].forEach(f => {
  fs.copyFileSync(path.join(root, f), path.join(root, 'static', f));
  console.log(`[PASS] Synced to static/: ${f}`);
});

console.log('\nRunning CI test regression suite...');
try {
  execSync('node scripts/run_node_ci_tests.js', { stdio: 'inherit', cwd: root });
} catch (e) {
  console.error('CI test suite failed during build!');
  process.exit(1);
}

console.log('\nRunning Ghulam Ali 19-point prelaunch audit...');
try {
  execSync('node scripts/audit_19_point_prelaunch.js', { stdio: 'inherit', cwd: root });
} catch (e) {
  console.error('19-point audit failed during build!');
  process.exit(1);
}

console.log('\n✅ Full Production Build & Adapter Compilation Successful (0 errors, 0 warnings)');
