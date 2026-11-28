const fs = require('fs');

const files = [
  'categories/coding.html',
  'categories/image.html',
  'categories/video.html',
  'categories/vpn.html',
  'compare/chatgpt-vs-claude.html',
  'compare/runway-vs-pika.html'
];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  const c = fs.readFileSync(f, 'utf8');
  const t = c.match(/<title>([\s\S]*?)<\/title>/);
  const d = c.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i);
  const h = c.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  console.log('FILE:', f);
  console.log('TITLE:', t ? t[1].trim() : 'NONE');
  console.log('DESC:', d ? d[1].trim() : 'NONE');
  console.log('H1:', h ? h[1].trim().replace(/\s+/g, ' ') : 'NONE');
  console.log('---');
});
