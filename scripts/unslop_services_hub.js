const fs = require('fs');
const path = require('path');

const filePath = 'c:\\Users\\Dell\\.gemini\\antigravity\\scratch\\aidigitools\\services.html';
let content = fs.readFileSync(filePath, 'utf8');

// SVG Icon definitions
const svgShield = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>';
const svgMobile = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>';
const svgZap = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
const svgGear = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
const svgGlobe = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
const svgBox = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>';
const svgGrad = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>';
const svgCode = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
const svgCpu = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>';
const svgClock = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
const svgChat = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
const svgMail = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>';

// Package Icons (36x36)
const pkgLaunch = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0284C7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-2.05 9-1 1.2-2.5 2-3.95 2l-3 3z"/></svg>';
const pkgGrow = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#047857" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>';
const pkgAutomate = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
const pkgBrain = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>';
const pkgSecure = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>';

// Replace trust pills
content = content.replace('🛡️ 100% No-Repository Privacy Guarantee', `${svgShield} 100% No-Repository Privacy Guarantee`);
content = content.replace('📱 14-Day Google Play Real Device QA', `${svgMobile} 14-Day Google Play Real Device QA`);
content = content.replace('⚡ 15-Min Fast-Track Digital SLA', `${svgZap} 15-Min Fast-Track Digital SLA`);
content = content.replace('⚙️ 28-Day Bug-Fixing Warranty', `${svgGear} 28-Day Bug-Fixing Warranty`);
content = content.replace('🌐 Zero Platform Markup on Direct APIs', `${svgGlobe} Zero Platform Markup on Direct APIs`);

// Replace filter tabs
content = content.replace('📦 5 All-in-One Bundles', `${svgBox} 5 All-in-One Bundles`);
content = content.replace('🎓 Turnitin &amp; Academic', `${svgGrad} Turnitin &amp; Academic`);
content = content.replace('💻 Web, Apps &amp; 20-Testers', `${svgCode} Web, Apps &amp; 20-Testers`);
content = content.replace('🧠 AI Agents &amp; Voice', `${svgCpu} AI Agents &amp; Voice`);
content = content.replace('⚡ n8n &amp; Workflows', `${svgZap} n8n &amp; Workflows`);
content = content.replace('🛡️ Cloud &amp; Security', `${svgShield} Cloud &amp; Security`);

// Replace package icons
content = content.replace('<div class="package-icon">🚀</div>', `<div class="package-icon">${pkgLaunch}</div>`);
content = content.replace('<div class="package-icon">📈</div>', `<div class="package-icon">${pkgGrow}</div>`);
content = content.replace('<div class="package-icon">⚡</div>', `<div class="package-icon">${pkgAutomate}</div>`);
content = content.replace('<div class="package-icon">🧠</div>', `<div class="package-icon">${pkgBrain}</div>`);
content = content.replace('<div class="package-icon">🛡️</div>', `<div class="package-icon">${pkgSecure}</div>`);

// Replace section headers
content = content.replace('<h2>🎓 Academic &amp; Student Integrity Suite</h2>', `<h2>${svgGrad} Academic &amp; Student Integrity Suite</h2>`);
content = content.replace('<h2>💻 Developer Compliance, QA &amp; Full-Stack Development</h2>', `<h2>${svgCode} Developer Compliance, QA &amp; Full-Stack Development</h2>`);
content = content.replace('<h2>🧠 AI Solutions, Conversational Agents &amp; Automation</h2>', `<h2>${svgCpu} AI Solutions, Conversational Agents &amp; Automation</h2>`);
content = content.replace('<h2>🛡️ Cloud Infrastructure, Email &amp; Security</h2>', `<h2>${svgShield} Cloud Infrastructure, Email &amp; Security</h2>`);

// Replace SLA tags
content = content.replace(/⚡ 10–15 Mins/g, `${svgClock} 10–15 Mins`);
content = content.replace(/🕒 1–4 Hours/g, `${svgClock} 1–4 Hours`);
content = content.replace(/🕒 12–24 Hours/g, `${svgClock} 12–24 Hours`);
content = content.replace(/📱 14 Days Continuous/g, `${svgMobile} 14 Days Continuous`);
content = content.replace(/⚙️ 28-Day Warranty/g, `${svgGear} 28-Day Warranty`);
content = content.replace(/🕒 2–5 Days/g, `${svgClock} 2–5 Days`);
content = content.replace(/🕒 2–4 Weeks/g, `${svgClock} 2–4 Weeks`);
content = content.replace(/🕒 7–14 Days/g, `${svgClock} 7–14 Days`);
content = content.replace(/🕒 5–7 Days/g, `${svgClock} 5–7 Days`);
content = content.replace(/🕒 3–7 Days/g, `${svgClock} 3–7 Days`);
content = content.replace(/🕒 2–3 Weeks/g, `${svgClock} 2–3 Weeks`);
content = content.replace(/⚡ 2–4 Hours/g, `${svgClock} 2–4 Hours`);
content = content.replace(/⚡ 24 Hours/g, `${svgClock} 24 Hours`);
content = content.replace(/🕒 24–48 Hours/g, `${svgClock} 24–48 Hours`);

// Replace footer contact buttons
content = content.replace('<span>💬 Chat on WhatsApp (+92 332 6861112)</span>', `<span>${svgChat} Chat on WhatsApp (+92 332 6861112)</span>`);
content = content.replace('<span>📧 Send Detailed Project RFP</span>', `<span>${svgMail} Send Detailed Project RFP</span>`);

fs.writeFileSync(filePath, content, 'utf8');
console.log('services.html successfully unslopped and replaced all emojis with bespoke SVGs!');
