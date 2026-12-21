const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

const llmsHeader = `# AIDigiTools — Verified AI Subscriptions & Digital Engineering Services in Pakistan

> AIDigiTools (https://aidigitools.tech) is Pakistan's premier verified AI software subscription marketplace and enterprise digital engineering agency.
> We offer direct domestic Pakistani payment settlement (Raast Instant 0% fee, Bank Alfalah / Meezan IBFT, SadaPay, NayaPay, JazzCash, EasyPaisa, Wise, and USDT TRC-20) with sub-second WhatsApp concierge routing (+92 332 6861112) and a 30-day replacement warranty.

## Machine-Readable Agent & Pricing Endpoints
- [Official PKR Pricing Index (Markdown)](https://aidigitools.tech/pricing.md): Token-efficient Markdown pricing table for all 49+ AI subscriptions and 19 agency services in PKR.
- [A2A Agent Discovery Card (JSON)](https://aidigitools.tech/.well-known/agent-card.json): 2027 Agent-to-Agent discovery metadata, capabilities, and WhatsApp order endpoint.
- [Full LLM Corpus (llms-full.txt)](https://aidigitools.tech/llms-full.txt): Complete product, service, SLA, and payment-rail catalog.
- [Agent Operational Guide (agents.md)](https://aidigitools.tech/agents.md): Structured agent instructions for catalog lookup and WhatsApp order routing.
- [XML Sitemap](https://aidigitools.tech/sitemap.xml): Canonical index of all public URLs.

## Main Sections
- [Home & Storefront](https://aidigitools.tech/): Official digital marketplace index for 49+ AI subscriptions, developer stacks, and student software licenses in Pakistan.
- [Digital & Engineering Services](https://aidigitools.tech/services.html): Professional agency services hub covering academic verification, full-stack engineering, and cloud security.
- [Bundle Deals & Special Packs](https://aidigitools.tech/deals.html): Curated software bundles including Creator Studio, Developer Power Suite, and Autonomous Operations kits.
- [AI Tools & Engineering Blog](https://aidigitools.tech/blog.html): Technical guides, benchmarks, pricing comparisons, and local payment workflows for Pakistani creators and engineers.
- [About AIDigiTools](https://aidigitools.tech/about.html): Enterprise credentials, security standards, team structure, and domestic payment compliance disclosures.
- [Contact & Concierge Desk](https://aidigitools.tech/contact.html): Live technical desk, 15-minute WhatsApp SLA (+92 332 6861112), and official email concierge.

## Functional Categories
- [AI Coding & Development Tools](https://aidigitools.tech/categories/coding.html): Autonomous AI programming environments, IDE plugins, and terminal copilots (Cursor, GitHub Copilot, Replit Core, OpenAI Codex).
- [Generative Image & Visual Design](https://aidigitools.tech/categories/image.html): High-fidelity generative image synthesis and design software (Midjourney, Canva Pro, Leonardo.Ai, Freepik Premium, Adobe CC).
- [AI Video Generation & Production](https://aidigitools.tech/categories/video.html): Cinematic video rendering, AI avatar synthesis, and auto-captioning (Google Veo, Runway Gen-3, CapCut Pro, Kling AI, HeyGen).
- [Cybersecurity, Privacy & VPNs](https://aidigitools.tech/categories/vpn.html): High-speed encrypted tunneling, DNS leak prevention, and multi-device anonymity (NordVPN Standard, Surfshark VPN).

## Enterprise Digital Services
- [Turnitin Similarity & Plagiarism Report](https://aidigitools.tech/services/turnitin-plagiarism-report.html): 100% Non-Repository HEC-compliant academic similarity reports delivered in 10-15 minutes via WhatsApp. (From Rs. 450)
- [Turnitin AI Writing Detection](https://aidigitools.tech/services/turnitin-ai-detection.html): Forensic AI content attribution and percentage scoring with non-repository submission privacy. (From Rs. 450)
- [AI Content Humanization](https://aidigitools.tech/services/ai-content-humanization.html): Syntactic and semantic restructuring of AI drafts into natural, 0% AI-detected human writing. (From Rs. 1,499)
- [Google Play 20 Testers (14-Day Closed Testing)](https://aidigitools.tech/services/google-play-20-testers.html): 20+ verified physical Android hardware testers for Google Play Console 14-day production approval. (From Rs. 8,500)
- [Custom Web & Mobile Development](https://aidigitools.tech/services/custom-web-development.html): High-performance Next.js and full-stack web engineering achieving 99+ Lighthouse scores and microsecond speeds. (From Rs. 45,000)
- [Vibe Coding Rescue & Production Hardening](https://aidigitools.tech/services/vibe-coding-rescue.html): Architecture refactoring, state-loop debugging, and secret leak purging for AI-generated codebases. (From Rs. 25,000)
- [WhatsApp Business Automation](https://aidigitools.tech/services/whatsapp-automation.html): Official Meta Cloud API chatbot setups with sub-second automated responses in Roman Urdu and English. (From Rs. 35,000)
- [AI Voice Agents & Inbound Telephony](https://aidigitools.tech/services/ai-voice-agents.html): Sub-500ms voice bots integrating Deepgram Nova-2, Claude Sonnet 4.5, and Cartesia Sonic speech synthesis. (From Rs. 65,000)
- [n8n Workflow Automation Engine](https://aidigitools.tech/services/n8n-workflow-automation.html): Self-hosted webhook pipelines replacing costly Zapier/Make fees with zero recurring software seat tax. (From Rs. 28,000)
- [AI Business Brain & Private RAG](https://aidigitools.tech/services/ai-business-brain.html): Private Qdrant vector retrieval architecture grounded in internal company SOPs with zero hallucination. (From Rs. 55,000)
- [Zero-Cost Custom Business Email](https://aidigitools.tech/services/zero-cost-custom-email.html): Cloudflare Email Routing architecture eliminating Google Workspace / MS 365 per-user monthly bills. (From Rs. 4,500)
- [Cloudflare Enterprise Edge Hardening](https://aidigitools.tech/services/cloudflare-security-hardening.html): Zero Trust tunnels, origin IP cloaking, and OWASP edge firewall rules defending against L7 DDoS. (From Rs. 18,000)
- [Coolify Self-Hosted Docker VPS](https://aidigitools.tech/services/coolify-docker-vps.html): Production PaaS deployment on $10/mo private VPS eliminating high Vercel and Heroku hosting fees. (From Rs. 15,000)
- [Forensic SaaS Cost Optimization](https://aidigitools.tech/services/saas-cost-optimization.html): Elimination of recurring software bloat and seat taxes with guaranteed 60-day positive ROI. (From Rs. 30,000)
- [Startup Launch Package](https://aidigitools.tech/services/launch-package.html): Complete 14-day production go-live package including web app, custom email, domain DNS, and payment rails. (From Rs. 75,000)
- [Scale-Up Grow Package](https://aidigitools.tech/services/grow-package.html): Unified growth architecture connecting high-speed web app, WhatsApp lead concierge, and CRM automation. (From Rs. 125,000)
- [Autonomous Operations Automate Package](https://aidigitools.tech/services/automate-package.html): End-to-end hands-free operational infrastructure saving 18+ hours per week of human labor overhead. (From Rs. 165,000)
- [Enterprise Business Brain Package](https://aidigitools.tech/services/business-brain-package.html): Full multi-agent company intelligence core with granular department-level Role-Based Access Control. (From Rs. 210,000)
- [Cyber Fortress Secure & Save Package](https://aidigitools.tech/services/secure-save-package.html): Comprehensive enterprise cloud hardening combined with 60-80% recurring SaaS spend elimination. (From Rs. 85,000)

## Featured Tools
- [Adobe Creative Cloud](https://aidigitools.tech/tools/adobe-creative-cloud.html): 20+ creative apps (Pro/Standard lineup) with Firefly credit & domestic PKR payment options. (Rs. 1,400/mo or Rs. 14,000/yr)
- [Canva Pro Workspace](https://aidigitools.tech/tools/canva-pro.html): 100GB cloud storage, 5 Brand Kits, 141M+ premium assets, and Magic Studio AI with 15-min delivery. (Rs. 600/mo or Rs. 2,200/yr)
- [CapCut Pro Video Editor](https://aidigitools.tech/tools/capcut-pro.html): 1 TB cloud storage reference, up to 4K/60fps exports, AI auto-captions, and 1,200 monthly AI credits reference with PKR bank rails. (Rs. 950/mo or Rs. 5,900/yr)
- [ChatGPT Plus Subscription](https://aidigitools.tech/tools/chatgpt-plus.html): OpenAI flagship & o3 models, Advanced Voice mode, image generation, and Canvas coding with zero FX markup. (Rs. 2,300)
- [Claude Pro Anthropic](https://aidigitools.tech/tools/claude-pro.html): Claude Sonnet 4.5 & Opus 4.5, Projects, high-volume tokens, and domestic PKR settlement. (Rs. 2,500)
- [Cursor Pro AI Code Editor](https://aidigitools.tech/tools/cursor-pro.html): In-editor multi-file agentic refactoring and composer without credit card friction. (Rs. 3,800)
- [ElevenLabs Creator](https://aidigitools.tech/tools/elevenlabs-creator.html): Ultra-realistic voice synthesis, Professional Voice Cloning, and 121k monthly credits reference. (Rs. 2,800/mo Creator or Rs. 6,500/mo Pro)
- [Midjourney V9](https://aidigitools.tech/tools/midjourney.html): High-resolution generative imaging (V9 default) and Edit Model web interface with PKR payment. (Rs. 2,800)
- [Perplexity Pro](https://aidigitools.tech/tools/perplexity-pro.html): Real-time academic research with Claude Sonnet 4.5 & GPT-5 model switching and file uploads. (Rs. 2,200)
- [QuillBot Premium](https://aidigitools.tech/tools/quillbot-premium.html): Advanced academic paraphrasing, grammar checking, and summarization in PKR. (Rs. 1,600)
- [Runway Gen-3 Alpha](https://aidigitools.tech/tools/runway-gen3.html): State-of-the-art cinematic text-to-video, motion brush, and Act-Two camera control. (Rs. 1,800)
- [Suno AI Music](https://aidigitools.tech/tools/suno-ai.html): Suno V6.1 AI music generation (2,500 song credits & 20 monthly downloads on Pro; 10,000 credits & Studio on Premier) with local PKR settlement. (Rs. 2,600)
- [Turnitin Student](https://aidigitools.tech/tools/turnitin-student.html): Independent similarity checking and AI writing feedback for university students. (Rs. 2,800)

## Comparisons, Rankings & Payment Guides
- [Pay for AI Tools in Pakistan (No Card 2026)](https://aidigitools.tech/guides/how-to-pay-for-ai-tools-in-pakistan.html): Step-by-step guide using SadaPay, NayaPay, EasyPaisa, JazzCash, and Raast (0% fee).
- [ChatGPT Plus vs Claude Pro Pakistan (2026)](https://aidigitools.tech/compare/chatgpt-vs-claude.html): Official App Store / web card tax math vs Rs. 2,300–2,500 PKR local pricing.
- [Suno AI vs Udio in Pakistan (2026)](https://aidigitools.tech/compare/suno-ai-vs-udio-pakistan.html): Song generation credits, Urdu/Punjabi vocals, commercial rights & PKR rates (Rs. 2,600 vs Rs. 2,800).
- [Cursor Pro vs OpenAI Codex in Pakistan (2026)](https://aidigitools.tech/compare/cursor-pro-vs-chatgpt-codex-pakistan.html): Agentic IDE coding vs cloud PR tasks in PKR (Rs. 3,800 vs Rs. 600).
- [Runway vs Pika Pakistan (2026)](https://aidigitools.tech/compare/runway-vs-pika.html): Video generation motion quality and PKR cost breakdown.
- [Best AI Coding Tools in Pakistan (2026)](https://aidigitools.tech/best/best-ai-coding-tools.html): Ranked comparison of Cursor Pro, Claude Pro, GitHub Copilot, and OpenAI Codex.
- [Best AI Video Generators in Pakistan (2026)](https://aidigitools.tech/best/best-ai-video-generators.html): Top generative AI video engines for Pakistani creators.
- [Best AI Music, Voice & Video Tools (2026)](https://aidigitools.tech/best/best-ai-music-video-tools-pakistan.html): Full Shorts/YouTube creator stacks (Suno AI, CapCut Pro, Kling AI, Runway, ElevenLabs).
- [ChatGPT vs Claude Workflow Guide](https://aidigitools.tech/guides/chatgpt-vs-claude.html): Practical prompt, coding, and workflow selection guide.
- [Best AI Tools for Pakistani Freelancers](https://aidigitools.tech/blog/best-ai-tools-for-freelancers-in-pakistan.html): ROI breakdown for Upwork & Fiverr freelancers.

## Governance & Safety
- [Terms & Conditions](https://aidigitools.tech/policies.html): Service definitions, zero-liability disclaimers, usage rights, and operational protocols.
- [Delivery SLA & Replacement Warranty Policy](https://aidigitools.tech/shipping-policy.html): 15-minute digital fulfillment SLA and guaranteed 30-day account replacement terms.
- [Affiliate Disclosure](https://aidigitools.tech/affiliate-disclosure.html): Transparency statement on partner compensation, reseller operations, and editorial integrity.
`;

fs.writeFileSync(path.join(root, 'llms.txt'), llmsHeader.trim() + '\n', 'utf8');
fs.writeFileSync(path.join(root, 'static/llms.txt'), llmsHeader.trim() + '\n', 'utf8');

// Build llms-full.txt by combining llmsHeader with complete details of all tools and services
let fullContent = llmsHeader + '\n## Complete Product & Service Corpus\n\n';

const toolsDir = path.join(root, 'tools');
if (fs.existsSync(toolsDir)) {
  const toolFiles = fs.readdirSync(toolsDir).filter(f => f.endsWith('.html'));
  toolFiles.forEach(tf => {
    const content = fs.readFileSync(path.join(toolsDir, tf), 'utf8');
    const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
    const descMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
    const title = titleMatch ? titleMatch[1].replace(/ \| AIDigiTools/g, '').trim() : tf;
    const desc = descMatch ? descMatch[1].trim() : '';
    fullContent += `### ${title}\n- URL: https://aidigitools.tech/tools/${tf}\n- Description: ${desc}\n- Category: AI & Developer Software Subscriptions\n- Delivery SLA: Instant WhatsApp Delivery (10-15 Minutes)\n- Warranty: 30-Day Replacement Guarantee\n- Domestic Payment Methods: Raast Instant, Bank Alfalah, Meezan Bank, SadaPay, NayaPay, JazzCash, EasyPaisa, Wise, USDT\n\n`;
  });
}

const servicesDir = path.join(root, 'services');
if (fs.existsSync(servicesDir)) {
  const serviceFiles = fs.readdirSync(servicesDir).filter(f => f.endsWith('.html'));
  serviceFiles.forEach(sf => {
    const content = fs.readFileSync(path.join(servicesDir, sf), 'utf8');
    const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
    const descMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
    const title = titleMatch ? titleMatch[1].replace(/ \| AIDigiTools/g, '').trim() : sf;
    const desc = descMatch ? descMatch[1].trim() : '';
    fullContent += `### ${title}\n- URL: https://aidigitools.tech/services/${sf}\n- Description: ${desc}\n- Division: AIDigiTools Enterprise Services & Solutions\n- Delivery SLA: Guaranteed Contract Milestones\n- Domestic Payment Methods: Raast, IBFT, SadaPay, JazzCash, EasyPaisa, Wise, USDT\n\n`;
  });
}

fs.writeFileSync(path.join(root, 'llms-full.txt'), fullContent.trim() + '\n', 'utf8');
fs.writeFileSync(path.join(root, 'static/llms-full.txt'), fullContent.trim() + '\n', 'utf8');

// Copy robots.txt to static/robots.txt
fs.copyFileSync(path.join(root, 'robots.txt'), path.join(root, 'static/robots.txt'));

console.log('Phase 2 files generated: llms.txt, llms-full.txt, static/robots.txt');
