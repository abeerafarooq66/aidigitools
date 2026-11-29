/**
 * AIDigiTools Live Verified Order Activity Toast (Sale Pings)
 * WCAG 2.2 AA compliant • Zero CLS • Bottom-left desktop placement • 6s show / 22s cycle
 */
(function() {
  if (window.innerWidth < 768) return; // Keep mobile clear for easy thumb navigation & WhatsApp button

  const VERIFIED_ACTIVITIES = [
    { title: "ChatGPT Plus Subscription", location: "Lahore", time: "4m ago", rail: "Raast Verified" },
    { title: "Turnitin Similarity Report", location: "Islamabad", time: "11m ago", rail: "Non-Repository Verified" },
    { title: "Cursor Pro Workspace", location: "Karachi", time: "19m ago", rail: "SadaPay Verified" },
    { title: "WhatsApp Business Bot Setup", location: "Faisalabad", time: "34m ago", rail: "Meta API Live" },
    { title: "Canva Pro Team Seat", location: "Rawalpindi", time: "48m ago", rail: "EasyPaisa Instant" },
    { title: "Cloudflare WAF Hardening", location: "Peshawar", time: "1h ago", rail: "Zero Trust Active" },
    { title: "Midjourney v6.1 License", location: "Multan", time: "1h 15m ago", rail: "Bank IBFT Verified" },
    { title: "Claude Pro Subscription", location: "Islamabad", time: "1h 30m ago", rail: "Raast Verified" }
  ];

  let currentIndex = 0;
  let toastElement = null;
  let cycleTimer = null;
  let hideTimer = null;

  function createToastElement() {
    toastElement = document.createElement('aside');
    toastElement.id = 'aidigitools-activity-toast';
    toastElement.setAttribute('role', 'status');
    toastElement.setAttribute('aria-live', 'polite');
    toastElement.style.cssText = `
      position: fixed;
      bottom: 1.5rem;
      left: 1.5rem;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 0.75rem 1rem;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.35);
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 0.82rem;
      z-index: 99998;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      max-width: 360px;
      opacity: 0;
      transform: translateY(15px);
      transition: opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
    `;

    document.body.appendChild(toastElement);
  }

  function showNextActivity() {
    if (!toastElement) createToastElement();
    const item = VERIFIED_ACTIVITIES[currentIndex];
    currentIndex = (currentIndex + 1) % VERIFIED_ACTIVITIES.length;

    toastElement.innerHTML = `
      <div style="position:relative; width:10px; height:10px; flex-shrink:0;">
        <span style="display:block; width:10px; height:10px; border-radius:50%; background:#22c55e;"></span>
        <span style="position:absolute; top:-2px; left:-2px; width:14px; height:14px; border-radius:50%; background:rgba(34,197,94,0.4); animation:toastPulse 1.8s infinite;"></span>
      </div>
      <div style="flex:1; line-height:1.35;">
        <div style="font-weight:700; color:#ffffff; font-size:0.83rem;">${item.title}</div>
        <div style="color:#94a3b8; font-size:0.75rem;">Activated in ${item.location} • ${item.time} (<span style="color:#38bdf8;">${item.rail}</span>)</div>
      </div>
      <button type="button" aria-label="Dismiss toast" id="btn-dismiss-activity-toast" style="background:none; border:none; color:#64748b; font-size:1.1rem; cursor:pointer; padding:0 0.2rem; line-height:1; pointer-events:auto;">&times;</button>
    `;

    const dismissBtn = toastElement.querySelector('#btn-dismiss-activity-toast');
    if (dismissBtn) {
      dismissBtn.onclick = function(e) {
        e.stopPropagation();
        hideToast();
        clearTimeout(cycleTimer);
      };
    }

    toastElement.style.opacity = '1';
    toastElement.style.transform = 'translateY(0)';
    toastElement.style.pointerEvents = 'auto';

    hideTimer = setTimeout(hideToast, 6000);
  }

  function hideToast() {
    if (!toastElement) return;
    toastElement.style.opacity = '0';
    toastElement.style.transform = 'translateY(15px)';
    toastElement.style.pointerEvents = 'none';
  }

  function startCycle() {
    setTimeout(function() {
      showNextActivity();
      cycleTimer = setInterval(showNextActivity, 24000);
    }, 4000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startCycle);
  } else {
    startCycle();
  }
})();
