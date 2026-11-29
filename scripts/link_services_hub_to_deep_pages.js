const fs = require('fs');
const path = require('path');

const servicesHtmlPath = path.join(__dirname, '..', 'services.html');
let content = fs.readFileSync(servicesHtmlPath, 'utf8');

const linkMappings = [
  { match: 'Order Launch Package →', slug: 'launch-package' },
  { match: 'Order Grow Package →', slug: 'grow-package' },
  { match: 'Order Automate Package →', slug: 'automate-package' },
  { match: 'Order Business Brain →', slug: 'business-brain-package' },
  { match: 'Order Secure & Save →', slug: 'secure-save-package' },
  { match: 'Order Report →', slug: 'turnitin-plagiarism-report' },
  { match: 'Order AI Check →', slug: 'turnitin-ai-detection' },
  { match: 'Humanize Text →', slug: 'ai-content-humanization' },
  { match: 'Submit Paper →', slug: 'turnitin-plagiarism-report' },
  { match: 'Start 14-Day Test →', slug: 'google-play-20-testers' },
  { match: 'Scope Project →', slug: 'custom-web-development' },
  { match: 'Fix My Code →', slug: 'vibe-coding-rescue' },
  { match: 'Build App →', slug: 'custom-web-development' },
  { match: 'Deploy Caller →', slug: 'ai-voice-agents' },
  { match: 'Automate WhatsApp →', slug: 'whatsapp-automation' },
  { match: 'Build Workflow →', slug: 'n8n-workflow-automation' },
  { match: 'Deploy Brain →', slug: 'ai-business-brain' },
  { match: 'Setup Email →', slug: 'zero-cost-custom-email' },
  { match: 'Harden Site →', slug: 'cloudflare-security-hardening' },
  { match: 'Deploy VPS →', slug: 'coolify-docker-vps' },
  { match: 'Cut SaaS Costs →', slug: 'saas-cost-optimization' }
];

linkMappings.forEach(mapping => {
  const detailLink = `\n          <a href="services/${mapping.slug}.html" style="display:inline-block; margin-top:0.5rem; font-size:0.8rem; font-weight:600; color:var(--brand-primary); text-decoration:none;">View Full Details &amp; Comparison →</a>`;
  // Search for the button and add the details link after it
  const pattern = new RegExp(`(<a[^>]*>[\\s\\S]*?${mapping.match}[\\s\\S]*?<\\/a>)`, 'i');
  if (content.match(pattern)) {
    content = content.replace(pattern, `$1${detailLink}`);
  }
});

fs.writeFileSync(servicesHtmlPath, content, 'utf8');
console.log('Successfully linked services.html cards to deep service landing pages.');
