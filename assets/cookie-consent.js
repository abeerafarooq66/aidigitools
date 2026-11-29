/**
 * AIDigiTools Lightweight Accessible Cookie Consent Component
 * WCAG 2.2 AA compliant • Saves choice in localStorage • 0 CLS impact
 */
(function() {
  const CONSENT_KEY = 'aidigitools_cookie_consent';

  function initCookieConsent() {
    if (localStorage.getItem(CONSENT_KEY)) {
      return; // User already made a choice
    }

    const banner = document.createElement('aside');
    banner.id = 'aidigitools-cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie Consent');
    banner.style.cssText = `
      position: fixed;
      bottom: 1.25rem;
      left: 1.25rem;
      right: 1.25rem;
      max-width: 520px;
      margin: 0 auto;
      background: #0f172a;
      border: 1.5px solid #334155;
      border-radius: 12px;
      padding: 1.15rem 1.35rem;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.3);
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 0.88rem;
      z-index: 999999;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      animation: slideUpConsent 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `;

    banner.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem;">
        <div style="font-weight:700; font-size:0.95rem; display:flex; align-items:center; gap:0.4rem; color:#ffffff;">
          <span>🍪</span> Privacy &amp; Cookie Preferences
        </div>
        <button id="btn-close-cookie-banner" type="button" aria-label="Dismiss cookie notice" style="background:none; border:none; color:#94a3b8; font-size:1.2rem; cursor:pointer; line-height:1; padding:0.1rem 0.3rem;">&times;</button>
      </div>
      <p style="margin:0; font-size:0.83rem; line-height:1.5; color:#cbd5e1;">
        We use essential cookies to maintain checkout security, and privacy-first analytics to measure platform speed. We never sell your personal data. Read our <a href="/privacy.html" style="color:#38bdf8; text-decoration:underline;">Privacy Policy</a>.
      </p>
      <div style="display:flex; gap:0.65rem; justify-content:flex-end; flex-wrap:wrap; margin-top:0.25rem;">
        <button id="btn-cookie-essential" type="button" style="background:#1e293b; color:#f1f5f9; border:1px solid #475569; padding:0.45rem 0.95rem; border-radius:6px; font-size:0.82rem; font-weight:600; cursor:pointer; transition:background 0.2s;">Essential Only</button>
        <button id="btn-cookie-accept" type="button" style="background:#2563eb; color:#ffffff; border:none; padding:0.45rem 1.15rem; border-radius:6px; font-size:0.82rem; font-weight:700; cursor:pointer; transition:background 0.2s;">Accept All</button>
      </div>
    `;

    document.body.appendChild(banner);

    document.getElementById('btn-cookie-accept').addEventListener('click', function() {
      localStorage.setItem(CONSENT_KEY, 'all');
      banner.remove();
    });

    document.getElementById('btn-cookie-essential').addEventListener('click', function() {
      localStorage.setItem(CONSENT_KEY, 'essential');
      banner.remove();
    });

    document.getElementById('btn-close-cookie-banner').addEventListener('click', function() {
      localStorage.setItem(CONSENT_KEY, 'dismissed');
      banner.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieConsent);
  } else {
    initCookieConsent();
  }
})();
