/* S1GK Centralized Amazon Associates & Marketplace Module
 * - Enforces tracking ID xelarindo-20 for Amazon.com
 * - Validates ASIN format (^[A-Z0-9]{10}$)
 * - Validates marketplace domains against an approved allowlist
 * - Prevents duplicate/stripped tracking parameters
 * - Applies rel="sponsored noopener noreferrer"
 * - Independent of analytics cookie consent (essential commerce navigation)
 */
(function (global) {
  'use strict';

  var DEFAULT_MARKETPLACE = 'US';
  var STORAGE_KEY = 's1gk-marketplace';

  var MARKETPLACES = {
    US: { code: 'US', name: 'United States', domain: 'www.amazon.com', currency: 'USD', trackingId: 'xelarindo-20', configured: true },
    NL: { code: 'NL', name: 'Netherlands', domain: 'www.amazon.nl', currency: 'EUR', trackingId: null, configured: false },
    DE: { code: 'DE', name: 'Germany', domain: 'www.amazon.de', currency: 'EUR', trackingId: null, configured: false },
    UK: { code: 'UK', name: 'United Kingdom', domain: 'www.amazon.co.uk', currency: 'GBP', trackingId: null, configured: false },
    FR: { code: 'FR', name: 'France', domain: 'www.amazon.fr', currency: 'EUR', trackingId: null, configured: false },
    IT: { code: 'IT', name: 'Italy', domain: 'www.amazon.it', currency: 'EUR', trackingId: null, configured: false },
    ES: { code: 'ES', name: 'Spain', domain: 'www.amazon.es', currency: 'EUR', trackingId: null, configured: false },
    BE: { code: 'BE', name: 'Belgium', domain: 'www.amazon.com.be', currency: 'EUR', trackingId: null, configured: false },
    SE: { code: 'SE', name: 'Sweden', domain: 'www.amazon.se', currency: 'SEK', trackingId: null, configured: false },
    PL: { code: 'PL', name: 'Poland', domain: 'www.amazon.pl', currency: 'PLN', trackingId: null, configured: false },
    CA: { code: 'CA', name: 'Canada', domain: 'www.amazon.ca', currency: 'CAD', trackingId: null, configured: false },
    AU: { code: 'AU', name: 'Australia', domain: 'www.amazon.com.au', currency: 'AUD', trackingId: null, configured: false },
    JP: { code: 'JP', name: 'Japan', domain: 'www.amazon.co.jp', currency: 'JPY', trackingId: null, configured: false }
  };

  var DOMAIN_ALLOWLIST = Object.keys(MARKETPLACES).map(function (k) {
    return MARKETPLACES[k].domain;
  });

  function isValidAsin(asin) {
    return typeof asin === 'string' && /^[A-Z0-9]{10}$/.test(asin.trim());
  }

  function getSelectedMarketplaceCode() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && MARKETPLACES[saved]) return saved;
    } catch (e) { /* ignore */ }
    return DEFAULT_MARKETPLACE;
  }

  function setSelectedMarketplaceCode(code) {
    if (!MARKETPLACES[code]) return false;
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) { /* ignore */ }
    document.dispatchEvent(new CustomEvent('s1gk:marketplace-change', { detail: { code: code } }));
    return true;
  }

  function getActiveMarketplace() {
    var code = getSelectedMarketplaceCode();
    var m = MARKETPLACES[code];
    // Only use marketplace-specific tracking IDs once configured and verified;
    // otherwise fall back to configured US Amazon.com + xelarindo-20.
    if (m && m.configured && m.trackingId) return m;
    return MARKETPLACES[DEFAULT_MARKETPLACE];
  }

  function buildAmazonProductUrl(asin, preferredMarketplace) {
    if (!isValidAsin(asin)) return null;
    var cleanAsin = asin.trim();
    var m = (preferredMarketplace && MARKETPLACES[preferredMarketplace] && MARKETPLACES[preferredMarketplace].configured)
      ? MARKETPLACES[preferredMarketplace]
      : getActiveMarketplace();

    if (DOMAIN_ALLOWLIST.indexOf(m.domain) === -1) return null;
    var url = new URL('https://' + m.domain + '/dp/' + cleanAsin);
    if (m.trackingId) {
      url.searchParams.set('tag', m.trackingId);
    }
    return url.toString();
  }

  function hydrateAffiliateLinks(root) {
    var scope = root || document;
    var links = scope.querySelectorAll('a[data-asin]');
    links.forEach(function (a) {
      var asin = a.getAttribute('data-asin');
      var url = buildAmazonProductUrl(asin);
      if (url) {
        a.setAttribute('href', url);
        a.setAttribute('rel', 'sponsored noopener noreferrer');
        a.setAttribute('target', '_blank');
      }
    });
  }

  global.S1GK_AFFILIATE = {
    MARKETPLACES: MARKETPLACES,
    DEFAULT_MARKETPLACE: DEFAULT_MARKETPLACE,
    isValidAsin: isValidAsin,
    getSelectedMarketplaceCode: getSelectedMarketplaceCode,
    setSelectedMarketplaceCode: setSelectedMarketplaceCode,
    getActiveMarketplace: getActiveMarketplace,
    buildAmazonProductUrl: buildAmazonProductUrl,
    hydrateAffiliateLinks: hydrateAffiliateLinks
  };
})(window);
