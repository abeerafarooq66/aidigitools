const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.join(__dirname, '..');
const svgPath = path.join(root, 'favicon.svg');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

if (!fs.existsSync(svgPath)) {
  console.error('favicon.svg not found');
  process.exit(1);
}

const svgContent = fs.readFileSync(svgPath, 'utf8');

function renderSvg(size, outFile) {
  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: ${size}px; height: ${size}px; background: transparent; overflow: hidden; }
  svg { width: 100%; height: 100%; display: block; }
</style>
</head>
<body>
${svgContent}
</body>
</html>`;

  const tempHtml = path.join(root, `temp_render_${size}.html`);
  fs.writeFileSync(tempHtml, html, 'utf8');

  const cmd = `"${chromePath}" --headless=new --disable-gpu --screenshot="${outFile}" --window-size=${size},${size} --default-background-color=00000000 "${tempHtml}"`;
  try {
    execSync(cmd, { stdio: 'pipe' });
    console.log(`Rendered ${path.basename(outFile)} (${size}x${size}px)`);
  } finally {
    if (fs.existsSync(tempHtml)) {
      fs.unlinkSync(tempHtml);
    }
  }
}

renderSvg(16, path.join(root, 'favicon-16x16.png'));
renderSvg(32, path.join(root, 'favicon-32x32.png'));
console.log('Extra favicons generated.');
