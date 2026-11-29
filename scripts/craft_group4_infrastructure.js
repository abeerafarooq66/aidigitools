const fs = require('fs');
const path = require('path');

const servicesDir = path.join(__dirname, '../services');

function updatePage(filename, component, componentId) {
  const filePath = path.join(servicesDir, filename);
  let content = fs.readFileSync(filePath, 'utf8');

  if (content.includes(componentId)) {
    console.log(`- Already contains ${componentId} in ${filename}`);
    return;
  }

  const target = '<!-- SECTION: THREE TRANSPARENT PRICING TIERS -->';
  if (!content.includes(target)) {
    console.error(`ERROR: Target comment not found in ${filename}`);
    process.exit(1);
  }

  content = content.replace(target, component + '\n    ' + target);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✓ Successfully updated ${filename}`);
}

// 1. Page 10: ai-business-brain.html
const p10Component = `
    <!-- SECTION: INTERACTIVE ENTERPRISE RAG RETRIEVAL SIMULATOR -->
    <section class="rag-retrieval-simulation-box" style="background:#0f172a; border:1.5px solid #334155; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 20px rgba(15,23,42,0.18); color:#f8fafc;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <div style="width:34px; height:34px; border-radius:8px; background:#2563eb; display:flex; align-items:center; justify-content:center; color:#ffffff; font-weight:700; font-size:1rem;">
            RAG
          </div>
          <div>
            <div style="font-weight:700; font-size:0.95rem; display:flex; align-items:center; gap:0.4rem;">
              Hybrid Vector Search &amp; Knowledge Retrieval <span style="font-size:0.7rem; background:#1e293b; color:#38bdf8; border:1px solid #0284c7; padding:0.1rem 0.4rem; border-radius:10px; font-weight:700;">Cosine 0.94 Match</span>
            </div>
            <div style="font-size:0.72rem; color:#94a3b8;">Qdrant Vector DB • text-embedding-3-large • Zero-Hallucination Pipeline</div>
          </div>
        </div>
        <span style="font-size:0.75rem; background:#064e3b; color:#34d399; border:1px solid #059669; padding:0.25rem 0.65rem; border-radius:20px; font-weight:600;">100% Grounded in Private Data</span>
      </div>

      <!-- Retrieval Query & Results Card -->
      <div style="display:flex; flex-direction:column; gap:1rem;">
        <!-- Simulated Query -->
        <div style="background:#1e293b; border-radius:8px; padding:0.85rem 1rem; border-left:3px solid #38bdf8;">
          <div style="font-size:0.7rem; text-transform:uppercase; color:#94a3b8; font-weight:700; letter-spacing:0.04em; margin-bottom:0.25rem;">Enterprise User Query:</div>
          <div style="font-size:0.9rem; color:#f1f5f9; font-weight:600;">"What is our standard SLA for Tier-1 payment gateway outages under the 2026 Master Service Agreement?"</div>
        </div>

        <!-- Retrieved Context Chunks -->
        <div style="background:#020617; border:1px solid #1e293b; border-radius:8px; padding:1rem; font-family:monospace; font-size:0.8rem; color:#cbd5e1;">
          <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem; color:#38bdf8; font-weight:700; font-size:0.74rem;">
            <span>SOURCE CONTEXT CHUNK #418 [Similarity: 94.2%]</span>
            <span style="color:#64748b;">docs/contracts/MSA_Enterprise_2026.pdf (Page 19, Clause 4.2)</span>
          </div>
          <div style="background:#0f172a; padding:0.65rem; border-radius:4px; border-left:2px solid #22c55e; line-height:1.5;">
            "4.2 Service Level Objectives: For Severity-1 incidents affecting automated payment processing or checkout workflows, Vendor guarantees initial human engineering response within 15 minutes and incident remediation deployment within 120 minutes of telemetry alert dispatch."
          </div>
        </div>

        <!-- Synthesized Grounded Response -->
        <div style="background:#1e293b; border-radius:8px; padding:1rem; border:1px solid #334155;">
          <div style="font-size:0.75rem; color:#34d399; font-weight:700; margin-bottom:0.35rem; display:flex; align-items:center; gap:0.3rem;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            Grounded Answer (Zero Hallucination with Exact Source Citation):
          </div>
          <div style="font-size:0.88rem; color:#e2e8f0; line-height:1.55;">
            Under your 2026 Master Service Agreement (Clause 4.2, Page 19), Tier-1 payment outages carry an initial engineering response SLA of <strong>15 minutes</strong> and a complete production remediation SLA of <strong>120 minutes</strong> from telemetry alert generation.
          </div>
        </div>
      </div>
    </section>
`;
updatePage('ai-business-brain.html', p10Component, 'rag-retrieval-simulation-box');

// 2. Page 11: zero-cost-custom-email.html
const p11Component = `
    <!-- SECTION: CLOUDFLARE EMAIL ROUTING VS GOOGLE WORKSPACE COST COMPARISON -->
    <section class="email-cost-deliverability-box" style="background:#ffffff; border:1.5px solid #e2e8f0; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 16px rgba(0,0,0,0.06); color:#0f172a;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #e2e8f0; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h3 style="font-size:1.05rem; font-weight:700; color:#0f172a; margin:0 0 0.2rem;">Email Infrastructure Cost &amp; Deliverability Matrix</h3>
          <div style="font-size:0.75rem; color:#64748b;">Annual expense for a 10-person business team vs Cloudflare Zero-Cost Routing</div>
        </div>
        <span style="font-size:0.75rem; background:#ecfdf5; color:#059669; border:1px solid #a7f3d0; padding:0.25rem 0.65rem; border-radius:20px; font-weight:700;">100% Free Lifetime Mailboxes</span>
      </div>

      <!-- Cost Comparison Grid -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:1rem; margin-bottom:1.25rem;">
        <div style="border:1px solid #fee2e2; background:#fef2f2; border-radius:8px; padding:1rem; text-align:center;">
          <div style="font-size:0.75rem; color:#991b1b; font-weight:700;">Google Workspace (10 Seats)</div>
          <div style="font-size:1.5rem; font-weight:800; color:#dc2626; margin:0.35rem 0;">$720 / yr</div>
          <div style="font-size:0.72rem; color:#7f1d1d;">$6.00/user/month recurring indefinitely</div>
        </div>

        <div style="border:1px solid #fef3c7; background:#fffbeb; border-radius:8px; padding:1rem; text-align:center;">
          <div style="font-size:0.75rem; color:#92400e; font-weight:700;">Microsoft 365 Business Basic</div>
          <div style="font-size:1.5rem; font-weight:800; color:#d97706; margin:0.35rem 0;">$720 / yr</div>
          <div style="font-size:0.72rem; color:#78350f;">$6.00/user/month lock-in</div>
        </div>

        <div style="border:1.5px solid #10b981; background:#ecfdf5; border-radius:8px; padding:1rem; text-align:center;">
          <div style="font-size:0.75rem; color:#065f46; font-weight:700;">AIDigiTools Cloudflare Architecture</div>
          <div style="font-size:1.5rem; font-weight:800; color:#059669; margin:0.35rem 0;">$0 / month</div>
          <div style="font-size:0.72rem; color:#047857; font-weight:700;">One-time Rs. 4,500 setup • Zero monthly bill</div>
        </div>
      </div>

      <!-- DNS Deliverability Verification Card -->
      <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:0.9rem 1.1rem; display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:0.75rem; font-size:0.78rem;">
        <div><strong style="color:#0f172a;">SPF Record:</strong> <span style="color:#059669; font-weight:700;">✓ Pass (Cloudflare Edge)</span></div>
        <div><strong style="color:#0f172a;">DKIM Signature:</strong> <span style="color:#059669; font-weight:700;">✓ Pass (2048-bit RSA)</span></div>
        <div><strong style="color:#0f172a;">DMARC Policy:</strong> <span style="color:#059669; font-weight:700;">✓ Pass (p=reject 100%)</span></div>
        <div><strong style="color:#0f172a;">Spam Score:</strong> <span style="color:#059669; font-weight:700;">10/10 Inboxing Verified</span></div>
      </div>
    </section>
`;
updatePage('zero-cost-custom-email.html', p11Component, 'email-cost-deliverability-box');

// 3. Page 12: cloudflare-security-hardening.html
const p12Component = `
    <!-- SECTION: CLOUDFLARE EDGE WAF & DDOS THREAT TELEMETRY CONSOLE -->
    <section class="edge-waf-telemetry-box" style="background:#0f172a; border:1.5px solid #1e293b; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 20px rgba(15,23,42,0.2); color:#f8fafc;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <div style="width:34px; height:34px; border-radius:8px; background:#f97316; display:flex; align-items:center; justify-content:center; color:#ffffff; font-weight:700; font-size:1rem;">
            CF
          </div>
          <div>
            <div style="font-weight:700; font-size:0.95rem; display:flex; align-items:center; gap:0.4rem;">
              Cloudflare Edge Security &amp; Threat Telemetry <span style="font-size:0.7rem; background:#334155; color:#fdba74; padding:0.1rem 0.4rem; border-radius:10px; font-weight:700;">Shield Active</span>
            </div>
            <div style="font-size:0.72rem; color:#94a3b8;">Zero Trust Cloudflare Tunnel • OWASP ModSecurity Core Ruleset • TLS 1.3 Strict</div>
          </div>
        </div>
        <span style="font-size:0.75rem; background:#064e3b; color:#34d399; border:1px solid #059669; padding:0.25rem 0.65rem; border-radius:20px; font-weight:600;">Origin IP 100% Cloaked</span>
      </div>

      <!-- Telemetry Dashboard Metrics -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:0.85rem; margin-bottom:1rem;">
        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-left:3px solid #f97316;">
          <div style="font-size:0.7rem; color:#94a3b8;">Attacks Mitigated (24h)</div>
          <div style="font-size:1.3rem; font-weight:800; color:#ffffff; margin-top:0.2rem;">412,850</div>
          <div style="font-size:0.68rem; color:#34d399;">DDoS &amp; Bot Traversal Blocked</div>
        </div>

        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-left:3px solid #22c55e;">
          <div style="font-size:0.7rem; color:#94a3b8;">Edge Challenge Latency</div>
          <div style="font-size:1.3rem; font-weight:800; color:#ffffff; margin-top:0.2rem;">12 ms</div>
          <div style="font-size:0.68rem; color:#94a3b8;">Non-interactive Managed Challenge</div>
        </div>

        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-left:3px solid #38bdf8;">
          <div style="font-size:0.7rem; color:#94a3b8;">Origin Server Exposure</div>
          <div style="font-size:1.3rem; font-weight:800; color:#38bdf8; margin-top:0.2rem;">0 Open Ports</div>
          <div style="font-size:0.68rem; color:#94a3b8;">Direct IP probing dropped at edge</div>
        </div>

        <div style="background:#1e293b; border-radius:8px; padding:0.85rem; border-left:3px solid #a855f7;">
          <div style="font-size:0.7rem; color:#94a3b8;">SSL/TLS Security Grade</div>
          <div style="font-size:1.3rem; font-weight:800; color:#c084fc; margin-top:0.2rem;">A+ (Strict)</div>
          <div style="font-size:0.68rem; color:#94a3b8;">HSTS enabled with preloading</div>
        </div>
      </div>

      <!-- Live Rule Log Snippet -->
      <div style="background:#020617; border-radius:8px; padding:0.75rem 1rem; font-family:monospace; font-size:0.75rem; color:#94a3b8; display:flex; flex-direction:column; gap:0.35rem;">
        <div><span style="color:#ef4444;">[BLOCK]</span> 185.220.101.45 • Rule: OWASP-942100 (SQL Injection Detected in URI) • Action: Dropped at Edge</div>
        <div><span style="color:#ef4444;">[BLOCK]</span> 45.154.255.89 • Rule: Rate-Limit (100 req/min exceeded on /wp-login.php) • Action: 24h IP Jail</div>
        <div><span style="color:#22c55e;">[ALLOW]</span> 39.50.128.12 (Islamabad, PK) • Legitimate Customer Session • 0ms Added Latency</div>
      </div>
    </section>
`;
updatePage('cloudflare-security-hardening.html', p12Component, 'edge-waf-telemetry-box');

// 4. Page 13: coolify-docker-vps.html
const p13Component = `
    <!-- SECTION: COOLIFY SELF-HOSTED PAAS OPERATIONS DASHBOARD SIMULATION -->
    <section class="coolify-dashboard-simulation-box" style="background:#18181b; border:1.5px solid #27272a; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 20px rgba(0,0,0,0.25); color:#f4f4f5;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #27272a; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <div style="width:34px; height:34px; border-radius:8px; background:#6366f1; display:flex; align-items:center; justify-content:center; color:#ffffff; font-weight:700; font-size:1.1rem;">
            ⚡
          </div>
          <div>
            <div style="font-weight:700; font-size:0.95rem; display:flex; align-items:center; gap:0.4rem;">
              Coolify Production VPS Management <span style="font-size:0.7rem; background:#312e81; color:#c7d2fe; padding:0.1rem 0.4rem; border-radius:10px; font-weight:700;">Zero Platform Tax</span>
            </div>
            <div style="font-size:0.72rem; color:#a1a1aa;">Self-Hosted PaaS on $10/mo VPS • 100% Owned Hardware &amp; Databases</div>
          </div>
        </div>
        <span style="font-size:0.75rem; background:#064e3b; color:#34d399; border:1px solid #059669; padding:0.25rem 0.65rem; border-radius:20px; font-weight:600;">100% Data Sovereignty</span>
      </div>

      <!-- Active Container Fleet -->
      <div style="display:flex; flex-direction:column; gap:0.65rem; font-size:0.8rem; font-family:monospace; margin-bottom:1rem;">
        <div style="background:#27272a; border-radius:6px; padding:0.65rem 0.85rem; display:flex; justify-content:space-between; align-items:center;">
          <div><span style="color:#22c55e;">●</span> <strong>app-production-web:</strong> Next.js 14 SSR • Docker Compose (healthy)</div>
          <div style="color:#a1a1aa;">RAM: 180MB • Port: 3000 • SSL Auto-Renew</div>
        </div>
        <div style="background:#27272a; border-radius:6px; padding:0.65rem 0.85rem; display:flex; justify-content:space-between; align-items:center;">
          <div><span style="color:#22c55e;">●</span> <strong>postgres-dedicated-db:</strong> PostgreSQL 16 Alpine • Volume Mounted</div>
          <div style="color:#a1a1aa;">RAM: 140MB • Automated Daily S3 Backup</div>
        </div>
        <div style="background:#27272a; border-radius:6px; padding:0.65rem 0.85rem; display:flex; justify-content:space-between; align-items:center;">
          <div><span style="color:#22c55e;">●</span> <strong>n8n-automation-engine:</strong> Workflow Queues • Redis Backend</div>
          <div style="color:#a1a1aa;">RAM: 120MB • Webhook Ingestion Active</div>
        </div>
      </div>

      <div style="background:#09090b; border-radius:8px; padding:0.85rem 1rem; border-left:3px solid #6366f1; font-size:0.84rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <span style="font-weight:700; color:#ffffff;">Monthly Infrastructure Bill:</span>
          <span style="color:#22c55e; font-weight:800; margin-left:0.35rem;">$10.00 / mo</span>
          <span style="color:#71717a; font-size:0.75rem; margin-left:0.5rem;">(vs $280/mo equivalent on Vercel Pro + Supabase + Render)</span>
        </div>
        <span style="font-size:0.75rem; color:#818cf8; font-weight:600;">96% Monthly Operating Cost Reduction</span>
      </div>
    </section>
`;
updatePage('coolify-docker-vps.html', p13Component, 'coolify-dashboard-simulation-box');

// 5. Page 14: saas-cost-optimization.html
const p14Component = `
    <!-- SECTION: FORENSIC SAAS WASTE AUDIT & REPLACEMENT CALCULATOR -->
    <section class="saas-audit-calculator-box" style="background:#ffffff; border:1.5px solid #e2e8f0; border-radius:12px; padding:1.5rem; margin:2.25rem 0; box-shadow:0 4px 16px rgba(0,0,0,0.06); color:#0f172a;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #e2e8f0; padding-bottom:0.75rem; margin-bottom:1.25rem; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h3 style="font-size:1.05rem; font-weight:700; color:#0f172a; margin:0 0 0.2rem;">Forensic SaaS Elimination &amp; Margin Recovery Audit</h3>
          <div style="font-size:0.75rem; color:#64748b;">Typical 15-person company recurring bill vs open-source private replacements</div>
        </div>
        <span style="font-size:0.75rem; background:#ecfdf5; color:#059669; border:1px solid #a7f3d0; padding:0.25rem 0.65rem; border-radius:20px; font-weight:700;">Guaranteed 60–80% Savings</span>
      </div>

      <!-- SaaS Replacement Line-Items Table -->
      <div style="overflow-x:auto; margin-bottom:1.25rem;">
        <table style="width:100%; border-collapse:collapse; font-size:0.83rem; text-align:left;">
          <thead>
            <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0;">
              <th style="padding:0.6rem 0.75rem; color:#475569;">Bloated Commercial SaaS Tool</th>
              <th style="padding:0.6rem 0.75rem; color:#475569;">Current Cost</th>
              <th style="padding:0.6rem 0.75rem; color:#475569;">Self-Hosted / Edge Replacement</th>
              <th style="padding:0.6rem 0.75rem; color:#059669;">Net Annual Savings</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:0.6rem 0.75rem; font-weight:600;">Zapier Professional (50k tasks)</td>
              <td style="padding:0.6rem 0.75rem; color:#dc2626;">$129 / mo</td>
              <td style="padding:0.6rem 0.75rem; color:#2563eb; font-weight:600;">Self-Hosted n8n on Docker</td>
              <td style="padding:0.6rem 0.75rem; color:#059669; font-weight:700;">+$1,428 / yr</td>
            </tr>
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:0.6rem 0.75rem; font-weight:600;">Google Workspace (15 Team Seats)</td>
              <td style="padding:0.6rem 0.75rem; color:#dc2626;">$90 / mo</td>
              <td style="padding:0.6rem 0.75rem; color:#2563eb; font-weight:600;">Cloudflare Routing + Gmail Aliases</td>
              <td style="padding:0.6rem 0.75rem; color:#059669; font-weight:700;">+$1,080 / yr</td>
            </tr>
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:0.6rem 0.75rem; font-weight:600;">Typeform Plus + Hotjar</td>
              <td style="padding:0.6rem 0.75rem; color:#dc2626;">$89 / mo</td>
              <td style="padding:0.6rem 0.75rem; color:#2563eb; font-weight:600;">Self-Hosted Formbricks + Clarity</td>
              <td style="padding:0.6rem 0.75rem; color:#059669; font-weight:700;">+$1,068 / yr</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Total Annual Savings Callout -->
      <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:0.85rem 1.1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <span style="font-size:0.85rem; color:#166534; font-weight:700;">Total Direct Net Margin Recovered:</span>
          <span style="font-size:1.15rem; color:#15803d; font-weight:800; margin-left:0.4rem;">$3,576.00 / year</span>
        </div>
        <span style="font-size:0.75rem; background:#16a34a; color:#ffffff; padding:0.25rem 0.65rem; border-radius:15px; font-weight:700;">Payback in 21 Days</span>
      </div>
    </section>
`;
updatePage('saas-cost-optimization.html', p14Component, 'saas-audit-calculator-box');

console.log('Group 4 craft script complete.');
