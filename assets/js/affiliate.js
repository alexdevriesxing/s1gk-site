/* S1GK Centralized Amazon Associates & Global Earning Module
 * - Enforces canonical URL: https://www.amazon.com/dp/<ASIN>?tag=xelarindo-20
 * - Global Earning active for all 10 supported countries via Amazon.com (xelarindo-20)
 * - Validates ASIN format (^[A-Z0-9]{10}$)
 * - Zero search fallbacks, zero geo-redirection blocking, zero unapproved regional routing
 * - Applies rel="sponsored noopener noreferrer"
 * - Independent of analytics cookie consent (essential commerce navigation)
 */
(function (global) {
  'use strict';

  var DEFAULT_MARKETPLACE = 'US';
  var CANONICAL_DOMAIN = 'www.amazon.com';
  var TRACKING_ID = 'xelarindo-20';
  var STORAGE_KEY = 's1gk-marketplace';

  var MARKETPLACES = {
    US: { code: 'US', name: 'United States', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.com', currency: 'USD', trackingId: TRACKING_ID, configured: true, globalEarning: true },
    NL: { code: 'NL', name: 'Netherlands', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.nl', currency: 'EUR', trackingId: TRACKING_ID, configured: true, globalEarning: true },
    DE: { code: 'DE', name: 'Germany', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.de', currency: 'EUR', trackingId: TRACKING_ID, configured: true, globalEarning: true },
    UK: { code: 'UK', name: 'United Kingdom', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.co.uk', currency: 'GBP', trackingId: TRACKING_ID, configured: true, globalEarning: true },
    FR: { code: 'FR', name: 'France', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.fr', currency: 'EUR', trackingId: TRACKING_ID, configured: true, globalEarning: true },
    IT: { code: 'IT', name: 'Italy', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.it', currency: 'EUR', trackingId: TRACKING_ID, configured: true, globalEarning: true },
    ES: { code: 'ES', name: 'Spain', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.es', currency: 'EUR', trackingId: TRACKING_ID, configured: true, globalEarning: true },
    CA: { code: 'CA', name: 'Canada', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.ca', currency: 'CAD', trackingId: TRACKING_ID, configured: true, globalEarning: true },
    AU: { code: 'AU', name: 'Australia', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.com.au', currency: 'AUD', trackingId: TRACKING_ID, configured: true, globalEarning: true },
    JP: { code: 'JP', name: 'Japan', domain: CANONICAL_DOMAIN, localDomain: 'www.amazon.co.jp', currency: 'JPY', trackingId: TRACKING_ID, configured: true, globalEarning: true }
  };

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
    return MARKETPLACES[code] || MARKETPLACES[DEFAULT_MARKETPLACE];
  }

  function buildAmazonProductUrl(asin) {
    if (!isValidAsin(asin)) return null;
    var cleanAsin = asin.trim();
    return 'https://' + CANONICAL_DOMAIN + '/dp/' + cleanAsin + '?tag=' + TRACKING_ID;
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
    TRACKING_ID: TRACKING_ID,
    isValidAsin: isValidAsin,
    getSelectedMarketplaceCode: getSelectedMarketplaceCode,
    setSelectedMarketplaceCode: setSelectedMarketplaceCode,
    getActiveMarketplace: getActiveMarketplace,
    buildAmazonProductUrl: buildAmazonProductUrl,
    hydrateAffiliateLinks: hydrateAffiliateLinks
  };
})(window);
