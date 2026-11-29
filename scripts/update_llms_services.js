const fs = require('fs');
const path = require('path');

const repoRoot = 'c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools';
const llmsPath = path.join(repoRoot, 'llms.txt');
const llmsFullPath = path.join(repoRoot, 'llms-full.txt');

const servicesListMarkdown = `## Digital, AI & Automation Services Hub

- [Full-Stack Digital, AI & Automation Services Hub](https://aidigitools.tech/services.html): Complete digital solutions, turnkey packages, and engineering concierge.
  
### Academic & Integrity Services
- [Turnitin Similarity & Plagiarism Report Check (No Repository)](https://aidigitools.tech/services/turnitin-plagiarism-report.html): Official Turnitin PDF similarity report with 100% No-Repository guarantee (never saved to database). 10–15 min delivery. (Pricing: Rs. 450 / $2)
- [Turnitin AI Writing & ChatGPT Detection Report](https://aidigitools.tech/services/turnitin-ai-detection.html): Granular Turnitin AI detection percentage breakdown with highlighted sentence-level markers. 10–15 min delivery. (Pricing: Rs. 450 / $2)
- [AI Content Humanization & Detection Removal](https://aidigitools.tech/services/ai-content-humanization.html): Rewrite and restructure AI drafts to score 0% AI detection on Turnitin, GPTZero, and Winston AI. (Pricing: Rs. 1,200 / 1k words)

### Developer & QA Services
- [Google Play 20-Testers Closed Testing Service](https://aidigitools.tech/services/google-play-20-testers.html): 14 continuous days of testing on 20 verified real Android devices for Google Play Console production track approval. (Pricing: Rs. 8,500 / $35)
- [Custom Web & Full-Stack SaaS Development](https://aidigitools.tech/services/custom-web-development.html): Modern React, Next.js, and Node web apps and landing pages with 28-day bug-fixing warranty. (Pricing: From Rs. 45,000 / $250)
- [Vibe Coding Rescue & Bug Fixing](https://aidigitools.tech/services/vibe-coding-rescue.html): Debugging and stabilizing AI-generated code from Cursor, Lovable, Replit, or Bolt. (Pricing: From Rs. 8,000 / $40)

### AI & Automation Services
- [AI Voice Phone Agents (Vapi & Retell)](https://aidigitools.tech/services/ai-voice-agents.html): 24/7 autonomous voice receptionist and qualifying phone agents with calendar & CRM sync. (Pricing: From Rs. 35,000 / $250)
- [WhatsApp Business Automation & CRM Chatbots](https://aidigitools.tech/services/whatsapp-automation.html): Automated customer support, lead qualification, and order routing bots for WhatsApp. (Pricing: From Rs. 15,000 / $90)
- [n8n & Make Advanced Workflow Automation](https://aidigitools.tech/services/n8n-workflow-automation.html): Custom multi-app autonomous workflow pipelines with full .json workflow code export. (Pricing: From Rs. 20,000 / $120)
- [AI Business Brain & Private Knowledge Base (RAG)](https://aidigitools.tech/services/ai-business-brain.html): Custom private knowledge retrieval base for company SOPs, catalogs, and documentation. (Pricing: From Rs. 50,000 / $350)

### Cloud, Email & Infrastructure
- [Zero-Cost Custom Domain Business Email Setup](https://aidigitools.tech/services/zero-cost-custom-email.html): Lifetime $0/mo business email using Cloudflare email routing and free Gmail forwarding. (Pricing: Rs. 2,500 / $19)
- [Cloudflare Security Hardening & Speed Optimization](https://aidigitools.tech/services/cloudflare-security-hardening.html): DDoS defense, WAF rules, SSL, and cache optimization for zero origin leaks. (Pricing: Rs. 7,500 / $45)
- [Coolify & Docker Self-Hosted VPS Deployment](https://aidigitools.tech/services/coolify-docker-vps.html): Open-source PaaS setup replacing Heroku and Vercel with unlimited container hosting. (Pricing: Rs. 12,000 / $70)
- [SaaS Cost Optimization & Architecture Audit](https://aidigitools.tech/services/saas-cost-optimization.html): Detailed software stack audit identifying 40%–80% savings via open-source alternatives. (Pricing: Rs. 15,000 / $90)

### Turnkey Business Packages
- [Launch Package: Complete Digital Identity](https://aidigitools.tech/services/launch-package.html): Domain, Cloudflare, custom email, fast landing page, and analytics. 3–5 days delivery. (Pricing: Rs. 45,000 / $250)
- [Grow Package: E-Commerce & Lead Engine](https://aidigitools.tech/services/grow-package.html): High-converting e-commerce or lead generation website with WhatsApp CRM automation. (Pricing: Rs. 55,000 / $320)
- [Automate Package: Operations On Autopilot](https://aidigitools.tech/services/automate-package.html): End-to-end multi-app workflow pipelines, webhooks, and AI task routing. (Pricing: Rs. 65,000 / $380)
- [Business Brain Package: Enterprise AI Suite](https://aidigitools.tech/services/business-brain-package.html): Custom RAG private AI assistant, voice bot integration, and staff training. (Pricing: Rs. 120,000 / $700)
- [Secure & Save Package: Cloud Cost Reducer](https://aidigitools.tech/services/secure-save-package.html): Coolify VPS setup, Cloudflare WAF, zero-cost email, and SaaS audit. (Pricing: Rs. 35,000 / $200)`;

// Update llms.txt
let llms = fs.readFileSync(llmsPath, 'utf8');
const regex = /## Digital, AI & Automation Services Hub[\s\S]*?(?=## Tool Category Hubs)/;
if (regex.test(llms)) {
  llms = llms.replace(regex, servicesListMarkdown + '\n\n');
  fs.writeFileSync(llmsPath, llms, 'utf8');
  console.log('Updated llms.txt successfully!');
} else {
  console.log('Regex match failed for llms.txt');
}

// Update llms-full.txt
let llmsFull = fs.readFileSync(llmsFullPath, 'utf8');
if (regex.test(llmsFull)) {
  llmsFull = llmsFull.replace(regex, servicesListMarkdown + '\n\n');
  fs.writeFileSync(llmsFullPath, llmsFull, 'utf8');
  console.log('Updated llms-full.txt successfully!');
} else if (llmsFull.includes('## Digital, AI & Automation Services Hub')) {
  // If no '## Tool Category Hubs' exists or different structure
  const regexFull = /## Digital, AI & Automation Services Hub[\s\S]*?(?=\n##|$)/;
  llmsFull = llmsFull.replace(regexFull, servicesListMarkdown + '\n\n');
  fs.writeFileSync(llmsFullPath, llmsFull, 'utf8');
  console.log('Updated llms-full.txt via regexFull!');
} else {
  llmsFull += '\n\n' + servicesListMarkdown + '\n';
  fs.writeFileSync(llmsFullPath, llmsFull, 'utf8');
  console.log('Appended to llms-full.txt!');
}
