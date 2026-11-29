const fs = require('fs');
const path = require('path');

const servicesDir = path.join(__dirname, '../services');

function updatePage(filename, component, componentId, targetComment) {
  const filePath = path.join(servicesDir, filename);
  let content = fs.readFileSync(filePath, 'utf8');

  if (content.includes(componentId)) {
    console.log(`- Already contains ${componentId} in ${filename}`);
    return;
  }

  if (!content.includes(targetComment)) {
    console.error(`ERROR: Target comment "${targetComment}" not found in ${filename}`);
    process.exit(1);
  }

  content = content.replace(targetComment, component + '\n    ' + targetComment);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✓ Successfully updated ${filename}`);
}

// 1. Page 15: launch-package.html
const p15Component = `
    <!-- SECTION: STARTUP 14-DAY PRODUCTION GO-LIVE BLUEPRINT -->
    <section class="launch-blueprint-simulation-box" style="background:#0f172a; border:1.5px solid #1e293b; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 20px rgba(15,23,42,0.2); color:#f8fafc;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <div style="width:34px; height:34px; border-radius:8px; background:#2563eb; display:flex; align-items:center; justify-content:center; color:#ffffff; font-weight:800; font-size:1.1rem;">
            🚀
          </div>
          <div>
            <div style="font-weight:700; font-size:0.95rem; display:flex; align-items:center; gap:0.4rem;">
              Startup 14-Day Production Go-Live Roadmap <span style="font-size:0.7rem; background:#1e293b; color:#38bdf8; border:1px solid #0284c7; padding:0.1rem 0.4rem; border-radius:10px; font-weight:700;">Guaranteed Delivery</span>
            </div>
            <div style="font-size:0.72rem; color:#94a3b8;">From Zero to Fully Licensed, Hardened, and Live Production Stack</div>
          </div>
        </div>
        <span style="font-size:0.75rem; background:#064e3b; color:#34d399; border:1px solid #059669; padding:0.25rem 0.65rem; border-radius:20px; font-weight:600;">14-Day Delivery SLA</span>
      </div>

      <!-- 4-Phase Timeline Grid -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:0.85rem; margin-bottom:1rem;">
        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-top:3px solid #38bdf8;">
          <div style="font-size:0.7rem; color:#38bdf8; font-weight:700;">PHASE 1: DAYS 1–3</div>
          <div style="font-size:0.88rem; font-weight:700; color:#f1f5f9; margin:0.25rem 0;">Identity &amp; Foundation</div>
          <div style="font-size:0.75rem; color:#cbd5e1; line-height:1.4;">Domain DNS, Cloudflare SSL/TLS, $0 Lifetime Business Mailboxes, and Brand Guidelines lock-in.</div>
        </div>

        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-top:3px solid #22c55e;">
          <div style="font-size:0.7rem; color:#22c55e; font-weight:700;">PHASE 2: DAYS 4–8</div>
          <div style="font-size:0.88rem; font-weight:700; color:#f1f5f9; margin:0.25rem 0;">Core Engineering</div>
          <div style="font-size:0.75rem; color:#cbd5e1; line-height:1.4;">Custom Next.js/React web app build, responsive mobile design, Raast &amp; local payment gateway wiring.</div>
        </div>

        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-top:3px solid #f59e0b;">
          <div style="font-size:0.7rem; color:#f59e0b; font-weight:700;">PHASE 3: DAYS 9–11</div>
          <div style="font-size:0.88rem; font-weight:700; color:#f1f5f9; margin:0.25rem 0;">App Store &amp; Testing</div>
          <div style="font-size:0.75rem; color:#cbd5e1; line-height:1.4;">Google Play 20-testers hardware enrollment (if applicable) or deep end-to-end user acceptance QA.</div>
        </div>

        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-top:3px solid #a855f7;">
          <div style="font-size:0.7rem; color:#a855f7; font-weight:700;">PHASE 4: DAYS 12–14</div>
          <div style="font-size:0.88rem; font-weight:700; color:#f1f5f9; margin:0.25rem 0;">Launch &amp; Indexing</div>
          <div style="font-size:0.75rem; color:#cbd5e1; line-height:1.4;">Production deployment, IndexNow instant search engine crawl, telemetry monitoring, and client handoff.</div>
        </div>
      </div>
    </section>
`;
updatePage('launch-package.html', p15Component, 'launch-blueprint-simulation-box', '<!-- SECTION: THREE TRANSPARENT PRICING TIERS -->');

// 2. Page 16: grow-package.html
const p16Component = `
    <!-- SECTION: SCALE-UP GROWTH ARCHITECTURE & TELEMETRY BRIDGE -->
    <section class="grow-architecture-simulation-box" style="background:#ffffff; border:1.5px solid #e2e8f0; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 16px rgba(0,0,0,0.06); color:#0f172a;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #e2e8f0; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h3 style="font-size:1.05rem; font-weight:700; color:#0f172a; margin:0 0 0.2rem;">Connected Scale-Up Growth Infrastructure</h3>
          <div style="font-size:0.75rem; color:#64748b;">Synchronized interaction between Web, WhatsApp AI Concierge, and Back-Office Automation</div>
        </div>
        <span style="font-size:0.75rem; background:#ecfdf5; color:#059669; border:1px solid #a7f3d0; padding:0.25rem 0.65rem; border-radius:20px; font-weight:700;">3.4x Conversion Multiplier</span>
      </div>

      <!-- Growth Pipeline Step Cards -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:1rem; margin-bottom:1.25rem;">
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:1rem;">
          <div style="font-weight:700; font-size:0.88rem; color:#2563eb; margin-bottom:0.35rem;">1. High-Speed Web Storefront</div>
          <div style="font-size:0.78rem; color:#475569; line-height:1.45;">Next.js SSR architecture delivering 0.4s load times, capturing organic traffic with zero bounce rate.</div>
          <div style="font-size:0.72rem; color:#059669; font-weight:700; margin-top:0.4rem;">✓ 99/100 Lighthouse Performance</div>
        </div>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:1rem;">
          <div style="font-weight:700; font-size:0.88rem; color:#075e54; margin-bottom:0.35rem;">2. WhatsApp AI Concierge</div>
          <div style="font-size:0.78rem; color:#475569; line-height:1.45;">Meta Cloud API agent instantly responds to leads in Roman Urdu &amp; English, answers FAQs, and qualifies buyers.</div>
          <div style="font-size:0.72rem; color:#059669; font-weight:700; margin-top:0.4rem;">✓ Sub-second response SLA</div>
        </div>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:1rem;">
          <div style="font-weight:700; font-size:0.88rem; color:#d97706; margin-bottom:0.35rem;">3. n8n Back-Office Sync</div>
          <div style="font-size:0.78rem; color:#475569; line-height:1.45;">Orders auto-populate in Google Sheets/CRM, dispatch instant Telegram manager alerts, and trigger accounting receipts.</div>
          <div style="font-size:0.72rem; color:#059669; font-weight:700; margin-top:0.4rem;">✓ 100% Zero Manual Copy-Paste</div>
        </div>
      </div>
    </section>
`;
updatePage('grow-package.html', p16Component, 'grow-architecture-simulation-box', '<!-- SECTION: THREE TRANSPARENT PRICING TIERS -->');

// 3. Page 17: automate-package.html
const p17Component = `
    <!-- SECTION: ENTERPRISE AUTONOMOUS OPERATIONS FLOWCHART -->
    <section class="automate-flow-simulation-box" style="background:#18181b; border:1.5px solid #27272a; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 20px rgba(0,0,0,0.25); color:#f4f4f5;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #27272a; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <div style="width:34px; height:34px; border-radius:8px; background:#ea580c; display:flex; align-items:center; justify-content:center; color:#ffffff; font-weight:700; font-size:1.1rem;">
            ⚙️
          </div>
          <div>
            <div style="font-weight:700; font-size:0.95rem; display:flex; align-items:center; gap:0.4rem;">
              Autonomous Business Operations Engine <span style="font-size:0.7rem; background:#431407; color:#fdba74; padding:0.1rem 0.4rem; border-radius:10px; font-weight:700;">Live Dispatch</span>
            </div>
            <div style="font-size:0.72rem; color:#a1a1aa;">Self-Hosted n8n + Webhook Queue + WhatsApp Cloud API Integration</div>
          </div>
        </div>
        <span style="font-size:0.75rem; background:#064e3b; color:#34d399; border:1px solid #059669; padding:0.25rem 0.65rem; border-radius:20px; font-weight:600;">18 Hrs/Wk Labor Saved</span>
      </div>

      <!-- Execution Node Pipeline -->
      <div style="display:flex; flex-direction:column; gap:0.65rem; font-size:0.8rem; font-family:monospace; margin-bottom:1rem;">
        <div style="background:#27272a; border-radius:6px; padding:0.65rem 0.85rem; display:flex; justify-content:space-between; align-items:center;">
          <div><span style="color:#22c55e;">[NODE 1: TRIGGER]</span> Inbound Webhook / WhatsApp Order Received</div>
          <div style="color:#a1a1aa;">Execution Time: 4ms</div>
        </div>
        <div style="background:#27272a; border-radius:6px; padding:0.65rem 0.85rem; display:flex; justify-content:space-between; align-items:center;">
          <div><span style="color:#38bdf8;">[NODE 2: VALIDATE]</span> Raast / Bank Alfalah IBFT Transaction Match</div>
          <div style="color:#a1a1aa;">Match: 100% Confirmed</div>
        </div>
        <div style="background:#27272a; border-radius:6px; padding:0.65rem 0.85rem; display:flex; justify-content:space-between; align-items:center;">
          <div><span style="color:#a855f7;">[NODE 3: FULFILL]</span> Automated License Generation &amp; PDF Receipt Dispatch</div>
          <div style="color:#a1a1aa;">Delivery: WhatsApp + Email</div>
        </div>
        <div style="background:#27272a; border-radius:6px; padding:0.65rem 0.85rem; display:flex; justify-content:space-between; align-items:center;">
          <div><span style="color:#22c55e;">[NODE 4: ARCHIVE]</span> Record Stored in Private PostgreSQL Database</div>
          <div style="color:#a1a1aa;">Zero Cloud Data Tax</div>
        </div>
      </div>
    </section>
`;
updatePage('automate-package.html', p17Component, 'automate-flow-simulation-box', '<!-- SECTION: THREE TRANSPARENT PRICING TIERS -->');

// 4. Page 18: business-brain-package.html
const p18Component = `
    <!-- SECTION: MULTI-AGENT KNOWLEDGE MESH & RBAC SECURITY MATRIX -->
    <section class="brain-package-mesh-simulation-box" style="background:#0f172a; border:1.5px solid #1e293b; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 20px rgba(15,23,42,0.25); color:#f8fafc;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <div style="width:34px; height:34px; border-radius:8px; background:#7c3aed; display:flex; align-items:center; justify-content:center; color:#ffffff; font-weight:700; font-size:1.1rem;">
            🧠
          </div>
          <div>
            <div style="font-weight:700; font-size:0.95rem; display:flex; align-items:center; gap:0.4rem;">
              Enterprise Multi-Agent Intelligence Topology <span style="font-size:0.7rem; background:#2e1065; color:#c4b5fd; padding:0.1rem 0.4rem; border-radius:10px; font-weight:700;">RBAC Partitioned</span>
            </div>
            <div style="font-size:0.72rem; color:#94a3b8;">Granular Access Controls • Private Embedding Shards • Zero Cross-Department Leakage</div>
          </div>
        </div>
        <span style="font-size:0.75rem; background:#064e3b; color:#34d399; border:1px solid #059669; padding:0.25rem 0.65rem; border-radius:20px; font-weight:600;">Air-Gapped Privacy</span>
      </div>

      <!-- Agent Roles Grid -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:0.85rem; margin-bottom:1rem;">
        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-left:3px solid #38bdf8;">
          <div style="font-size:0.75rem; color:#38bdf8; font-weight:700;">Agent 1: Support Concierge</div>
          <div style="font-size:0.74rem; color:#94a3b8; margin:0.25rem 0;">Reads: Public SOPs, Product Docs, FAQ base</div>
          <div style="font-size:0.7rem; color:#34d399; font-weight:600;">✓ Public Facing • Roman Urdu / English</div>
        </div>

        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-left:3px solid #22c55e;">
          <div style="font-size:0.75rem; color:#22c55e; font-weight:700;">Agent 2: Sales &amp; Quotations</div>
          <div style="font-size:0.74rem; color:#94a3b8; margin:0.25rem 0;">Reads: Current Rate Cards, Discount Rules</div>
          <div style="font-size:0.7rem; color:#34d399; font-weight:600;">✓ Invoicing &amp; CRM Pipeline Sync</div>
        </div>

        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-left:3px solid #f59e0b;">
          <div style="font-size:0.75rem; color:#f59e0b; font-weight:700;">Agent 3: Internal Operations</div>
          <div style="font-size:0.74rem; color:#94a3b8; margin:0.25rem 0;">Reads: Employee Handbook, IT Guides, Tickets</div>
          <div style="font-size:0.7rem; color:#34d399; font-weight:600;">✓ Staff Intranet Restricted (Slack/Teams)</div>
        </div>

        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-left:3px solid #ec4899;">
          <div style="font-size:0.75rem; color:#ec4899; font-weight:700;">Agent 4: Executive Intel</div>
          <div style="font-size:0.74rem; color:#94a3b8; margin:0.25rem 0;">Reads: Financials, Payroll, Master Contracts</div>
          <div style="font-size:0.7rem; color:#f43f5e; font-weight:700;">🔒 Biometric / 2FA Cryptographic Access</div>
        </div>
      </div>
    </section>
`;
updatePage('business-brain-package.html', p18Component, 'brain-package-mesh-simulation-box', '<!-- SECTION: TIERED PRICING ARCHITECTURE -->');

// 5. Page 19: secure-save-package.html
const p19Component = `
    <!-- SECTION: CYBER FORTRESS & 60-DAY ROI RECOVERY GUARANTEE -->
    <section class="secure-save-guarantee-simulation-box" style="background:#ffffff; border:1.5px solid #e2e8f0; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 16px rgba(0,0,0,0.06); color:#0f172a;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #e2e8f0; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h3 style="font-size:1.05rem; font-weight:700; color:#0f172a; margin:0 0 0.2rem;">Cyber Fortress Architecture &amp; SaaS Bill Elimination Guarantee</h3>
          <div style="font-size:0.75rem; color:#64748b;">Enterprise-grade security combined with 60–80% recurring cloud spend recovery</div>
        </div>
        <span style="font-size:0.75rem; background:#ecfdf5; color:#059669; border:1px solid #a7f3d0; padding:0.25rem 0.65rem; border-radius:20px; font-weight:700;">100% ROI in 60 Days</span>
      </div>

      <!-- Hardening & Savings Matrix -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:1rem; margin-bottom:1rem;">
        <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:1rem;">
          <div style="font-size:0.85rem; font-weight:700; color:#0f172a; margin-bottom:0.25rem;">1. Cloudflare Zero Trust Tunnel</div>
          <div style="font-size:0.78rem; color:#475569;">Origin server IP 100% cloaked from public internet. Ports 80 and 443 closed against automated port scans.</div>
        </div>

        <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:1rem;">
          <div style="font-size:0.85rem; font-weight:700; color:#0f172a; margin-bottom:0.25rem;">2. Self-Hosted Coolify PaaS</div>
          <div style="font-size:0.78rem; color:#475569;">Migrate expensive Vercel, Render, and Heroku workloads onto private $10/mo Hetzner VPS instances.</div>
        </div>

        <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:1rem;">
          <div style="font-size:0.85rem; font-weight:700; color:#0f172a; margin-bottom:0.25rem;">3. $0 Lifetime Business Mail</div>
          <div style="font-size:0.78rem; color:#475569;">Eliminate Google Workspace / Microsoft 365 per-seat fees with Cloudflare Email Routing and Gmail Aliases.</div>
        </div>

        <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:1rem;">
          <div style="font-size:0.85rem; font-weight:700; color:#0f172a; margin-bottom:0.25rem;">4. Automated S3 Encrypted Backups</div>
          <div style="font-size:0.78rem; color:#475569;">Daily automated disaster recovery snapshots stored in private Cloudflare R2 object storage with 0 egress fees.</div>
        </div>
      </div>

      <!-- ROI Callout Bar -->
      <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:0.85rem 1.1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <span style="font-size:0.85rem; color:#166534; font-weight:700;">Contractual Payback SLA:</span>
          <span style="font-size:0.95rem; color:#15803d; font-weight:800; margin-left:0.4rem;">Setup costs recovered in recurring software bill savings within 60 days.</span>
        </div>
        <span style="font-size:0.75rem; background:#16a34a; color:#ffffff; padding:0.25rem 0.65rem; border-radius:15px; font-weight:700;">Guaranteed Contract Terms</span>
      </div>
    </section>
`;
updatePage('secure-save-package.html', p19Component, 'secure-save-guarantee-simulation-box', '<!-- SECTION: TIERED PRICING ARCHITECTURE -->');

console.log('Group 5 craft script complete.');
