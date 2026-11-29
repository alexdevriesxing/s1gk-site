/* S1GK GDPR Cookie Consent & Privacy-Conscious Analytics
 * - Equally accessible Accept All & Reject Optional controls
 * - Blocks non-essential analytics until explicit consent is granted
 * - Affiliate links remain 100% functional regardless of consent choice
 */
(function (global) {
  'use strict';

  var CONSENT_KEY = 's1gk-consent-v1';

  function readConsent() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function saveConsent(analyticsAllowed) {
    var payload = {
      essential: true,
      analytics: !!analyticsAllowed,
      timestamp: new Date().toISOString()
    };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(payload)); } catch (e) { /* ignore */ }
    removeBanner();
    document.dispatchEvent(new CustomEvent('s1gk:consent-updated', { detail: payload }));
    return payload;
  }

  function hasAnalyticsConsent() {
    var c = readConsent();
    return !!(c && c.analytics === true);
  }

  function track(eventName, data) {
    if (!hasAnalyticsConsent()) return;
    try {
      var payload = Object.assign({
        event: eventName,
        locale: (global.S1GK_I18N && global.S1GK_I18N.getLang) ? global.S1GK_I18N.getLang() : 'en',
        marketplace: (global.S1GK_AFFILIATE && global.S1GK_AFFILIATE.getSelectedMarketplaceCode) ? global.S1GK_AFFILIATE.getSelectedMarketplaceCode() : 'US'
      }, data || {});

      if (navigator.sendBeacon) {
        var blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon('/api/analytics', blob);
      } else {
        fetch('/api/analytics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(function () {});
      }
    } catch (e) { /* ignore */ }
  }

  function removeBanner() {
    var b = document.getElementById('s1gkConsentBanner');
    if (b) b.remove();
  }

  function renderBanner() {
    if (readConsent()) return;
    if (document.getElementById('s1gkConsentBanner')) return;
    var el = document.createElement('aside');
    el.id = 's1gkConsentBanner';
    el.className = 'consent-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Cookie and privacy preferences');
    el.innerHTML =
      '<div class="consent-inner">' +
        '<div class="consent-copy">' +
          '<strong>Privacy &amp; Cookie Preferences</strong>' +
          '<p>S1GK uses essential storage for your language, marketplace, and My Kit list. Optional analytics help us improve equipment guides. Amazon affiliate links work regardless of your choice. <a href="/cookies/">Cookie Policy</a> · <a href="/privacy/">Privacy Policy</a></p>' +
        '</div>' +
        '<div class="consent-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="consentRejectBtn">Reject Optional</button>' +
          '<button type="button" class="btn btn-primary btn-sm" id="consentAcceptBtn">Accept All</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(el);
    document.getElementById('consentRejectBtn').addEventListener('click', function () { saveConsent(false); });
    document.getElementById('consentAcceptBtn').addEventListener('click', function () { saveConsent(true); });
  }

  function wireAffiliateClickTracking() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-asin]');
      if (!a) return;
      var payload = {
        asin: a.getAttribute('data-asin'),
        productId: a.getAttribute('data-product-id') || null,
        brand: a.getAttribute('data-brand') || null,
        category: a.getAttribute('data-category') || null
      };
      track('affiliate_click', payload);
      if (a.getAttribute('data-gear-pick') === 'true') {
        track('gear_pick_click', payload);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      renderBanner();
      wireAffiliateClickTracking();
    });
  } else {
    renderBanner();
    wireAffiliateClickTracking();
  }

  global.S1GK_CONSENT = {
    readConsent: readConsent,
    saveConsent: saveConsent,
    hasAnalyticsConsent: hasAnalyticsConsent,
    openPreferences: function () {
      try { localStorage.removeItem(CONSENT_KEY); } catch (e) { /* ignore */ }
      renderBanner();
    },
    track: track
  };
})(window);
