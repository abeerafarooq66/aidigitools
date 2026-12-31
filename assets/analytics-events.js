// AIDigiTools Google Analytics 4 Custom Conversion & Event Delegation Engine
// Captures WhatsApp Concierge Checkout, Quick Order Inquiries, and Plan Interactions with Beacon Reliability

(function () {
  'use strict';

  function extractDetailsFromWaUrl(urlStr) {
    if (!urlStr) return { name: '', price: 0 };
    try {
      var decoded = decodeURIComponent(urlStr);
      var matchOrder = decoded.match(/(?:order|availability for|terms for)\s+([^()]+?)(?:\s*\([^\)]*\))?\s+for\s+Rs\.?\s*([0-9,]+)/i);
      if (matchOrder) {
        return {
          name: matchOrder[1].replace(/^(Hi AIDigiTools!?\s*I want to\s*)/i, '').trim(),
          price: parseFloat(matchOrder[2].replace(/,/g, '')) || 0
        };
      }
      var nameMatch = decoded.match(/(?:order|availability for|terms for)\s+([a-zA-Z0-9\s+]+?)(?:\s*\([^\)]*\)|\s+for|\.|$)/i);
      var priceMatch = decoded.match(/Rs\.?\s*([0-9,]+)/i);
      return {
        name: nameMatch ? nameMatch[1].trim() : '',
        price: priceMatch ? (parseFloat(priceMatch[1].replace(/,/g, '')) || 0) : 0
      };
    } catch (e) {
      return { name: '', price: 0 };
    }
  }

  function trackWaCheckout(linkEl) {
    if (!linkEl) return;
    var parsedFromUrl = extractDetailsFromWaUrl(linkEl.href);

    var toolName = linkEl.getAttribute('data-tool-name') ||
                   linkEl.getAttribute('data-product') ||
                   (window.currentTool ? window.currentTool.name : '') ||
                   parsedFromUrl.name ||
                   document.title.split('|')[0].replace('AIDigiTools', '').replace(/^[—\-\s]+|[—\-\s]+$/g, '').trim();

    var toolPrice = linkEl.getAttribute('data-tool-price') ||
                    linkEl.getAttribute('data-price') ||
                    (window.currentPlan ? window.currentPlan.price_pkr : '') ||
                    parsedFromUrl.price ||
                    '0';

    var parsedPrice = parseFloat(toolPrice.toString().replace(/[^0-9.]/g, '')) || 0;

    if (typeof gtag === 'function') {
      var waParams = {
        'tool_name': toolName,
        'value': parsedPrice,
        'currency': 'PKR',
        'link_url': linkEl.href,
        'page_location': window.location.href,
        'transport_type': 'beacon'
      };
      // Primary custom concierge event (single canonical fire to avoid GA4 double-counting)
      gtag('event', 'wa_concierge_checkout', waParams);
    }
  }

  function trackQuickOrderOpen(btnEl) {
    if (!btnEl) return;
    var onclickAttr = btnEl.getAttribute('onclick') || '';
    var match = onclickAttr.match(/openQuickOrderModal\(['"]([^'"]+)['"]/);
    var toolSlug = match ? match[1] : (btnEl.getAttribute('data-tool') || 'general');

    if (typeof gtag === 'function') {
      var qoParams = {
        'tool_slug': toolSlug,
        'page_location': window.location.href,
        'transport_type': 'beacon'
      };
      // Primary custom modal event (single canonical fire to avoid GA4 double-counting)
      gtag('event', 'initiate_quick_order', qoParams);
    }
  }

  // Tactile Copy Contact Phone / WhatsApp Helper
  window.copyContactPhone = function (btn, phone) {
    if (!phone) phone = '+923326861112';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(phone).then(function () {
        var origText = btn.innerHTML;
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span style="color:#047857; font-weight:700;">Copied +92 332 6861112!</span>';
        setTimeout(function () {
          btn.innerHTML = origText;
        }, 2200);
      }).catch(function () {
        window.open('https://wa.me/' + phone.replace(/[^0-9]/g, ''), '_blank');
      });
    } else {
      window.open('https://wa.me/' + phone.replace(/[^0-9]/g, ''), '_blank');
    }
  };

  // Document-level event delegation (captures dynamically created elements from cart.js / simulator)
  document.addEventListener('click', function (e) {
    var qoBtn = e.target.closest('[onclick*="openQuickOrderModal"], .btn-quick-order');
    if (qoBtn) {
      trackQuickOrderOpen(qoBtn);
      return;
    }

    var waLink = e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
    if (waLink) {
      trackWaCheckout(waLink);
      return;
    }
  }, true);

  // Privacy-safe form funnel tracking (zero PII: never reads or sends field values)
  var startedForms = (typeof WeakSet === 'function') ? new WeakSet() : null;

  function getFormMeta(formEl) {
    return {
      'form_id': formEl.id || formEl.getAttribute('name') || 'unnamed_form',
      'form_role': formEl.getAttribute('role') || 'inquiry',
      'page_path': window.location.pathname,
      'transport_type': 'beacon'
    };
  }

  document.addEventListener('focusin', function (e) {
    var formEl = e.target && e.target.closest ? e.target.closest('form') : null;
    if (!formEl) return;
    if (startedForms) {
      if (startedForms.has(formEl)) return;
      startedForms.add(formEl);
    } else {
      if (formEl.getAttribute('data-ga-form-started') === '1') return;
      formEl.setAttribute('data-ga-form-started', '1');
    }
    if (typeof gtag === 'function') {
      gtag('event', 'form_start', getFormMeta(formEl));
    }
  }, true);

  document.addEventListener('submit', function (e) {
    var formEl = e.target && e.target.closest ? e.target.closest('form') : null;
    if (!formEl) return;
    if (typeof gtag === 'function') {
      gtag('event', 'form_submit', getFormMeta(formEl));
    }
  }, true);
})();
