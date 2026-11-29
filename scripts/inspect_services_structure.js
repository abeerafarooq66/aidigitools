const fs = require('fs');
const content = fs.readFileSync('c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools\\services.html', 'utf8');

console.log('Total lines:', content.split('\n').length);

const headings = Array.from(content.matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/gi)).map(m => {
  return `H${m[1]}: ${m[2].replace(/<[^>]+>/g, '').trim()}`;
});

console.log('Headings summary:');
headings.forEach(h => console.log(' - ' + h));
