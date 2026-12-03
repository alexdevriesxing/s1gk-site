/* S1GK Amazon affiliate links: the one builder for the static build, the browser and the tests.
 * - Product links are exactly https://www.amazon.com/dp/<ASIN>?tag=xelarindo-20; no argument, setting or data field changes them.
 * - ASINs must be B0 plus 8 capitals/digits, or a valid ISBN-10. Anything else gets no link.
 * - Links are normal anchors with rel="sponsored nofollow noopener"; they work without consent or scripts.
 * - The ten active marketplaces are listed for description only; every link goes to amazon.com.
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  if (root) root.S1GK_AFFILIATE = api;
})(typeof window !== 'undefined' ? window : null, function (root) {
  'use strict';

  var TRACKING_ID = 'xelarindo-20';
  var CANONICAL_HOST = 'www.amazon.com';
  var REL = 'sponsored nofollow noopener';
  var DISCLOSURE = 'As an Amazon Associate I earn from qualifying purchases.';
  var CTA_LABEL = 'Check current price on Amazon';
  var NO_LINK_NOTE = 'No Amazon link for this exact product.';
  var DEFAULT_MARKETPLACE = 'US';
  var STORAGE_KEY = 's1gk-marketplace';

  // Descriptive only: shoppers in these countries use the same amazon.com links.
  var ACTIVE_MARKETPLACES = Object.freeze([
    Object.freeze({ code: 'US', name: 'United States', storefront: 'amazon.com' }),
    Object.freeze({ code: 'CA', name: 'Canada', storefront: 'amazon.ca' }),
    Object.freeze({ code: 'UK', name: 'United Kingdom', storefront: 'amazon.co.uk' }),
    Object.freeze({ code: 'DE', name: 'Germany', storefront: 'amazon.de' }),
    Object.freeze({ code: 'FR', name: 'France', storefront: 'amazon.fr' }),
    Object.freeze({ code: 'IT', name: 'Italy', storefront: 'amazon.it' }),
    Object.freeze({ code: 'ES', name: 'Spain', storefront: 'amazon.es' }),
    Object.freeze({ code: 'NL', name: 'Netherlands', storefront: 'amazon.nl' }),
    Object.freeze({ code: 'PL', name: 'Poland', storefront: 'amazon.pl' }),
    Object.freeze({ code: 'SE', name: 'Sweden', storefront: 'amazon.se' })
  ]);

  var MARKETPLACES = {};
  ACTIVE_MARKETPLACES.forEach(function (m) { MARKETPLACES[m.code] = m; });
  Object.freeze(MARKETPLACES);

  function isValidIsbn10(value) {
    if (!/^\d{9}[\dX]$/.test(value)) return false;
    var sum = 0;
    for (var i = 0; i < 10; i += 1) sum += (value[i] === 'X' ? 10 : Number(value[i])) * (10 - i);
    return sum % 11 === 0;
  }

  function isValidAsin(asin) {
    return typeof asin === 'string' && (/^B0[A-Z0-9]{8}$/.test(asin) || isValidIsbn10(asin));
  }

  function buildAmazonProductUrl(asin) {
    if (!isValidAsin(asin)) return null;
    return 'https://' + CANONICAL_HOST + '/dp/' + asin + '?tag=' + TRACKING_ID;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var DATA_ATTRS = { productId: 'data-product-id', brand: 'data-brand', category: 'data-category', gearPick: 'data-gear-pick' };

  /* One product anchor, or '' when the identifier is not valid. */
  function linkHtml(asin, options) {
    var url = buildAmazonProductUrl(asin);
    if (!url) return '';
    var opts = options || {};
    var data = opts.data || {};
    var attrs = (opts.className ? ' class="' + escapeHtml(opts.className) + '"' : '') +
      (opts.id ? ' id="' + escapeHtml(opts.id) + '"' : '') +
      ' href="' + url + '" data-asin="' + asin + '"';
    Object.keys(DATA_ATTRS).forEach(function (key) {
      if (data[key] != null && data[key] !== '') attrs += ' ' + DATA_ATTRS[key] + '="' + escapeHtml(data[key]) + '"';
    });
    return '<a' + attrs + ' rel="' + REL + '" target="_blank">' + escapeHtml(opts.label || CTA_LABEL) + '</a>';
  }

  function disclosureHtml(className) {
    return '<p class="' + escapeHtml(className || 'affiliate-set-disclosure') + '">' + DISCLOSURE + '</p>';
  }

  function storage() {
    try { return root && root.localStorage ? root.localStorage : null; } catch (e) { return null; }
  }

  function getSelectedMarketplaceCode() {
    var store = storage();
    try {
      var saved = store && store.getItem(STORAGE_KEY);
      if (saved && MARKETPLACES[saved]) return saved;
    } catch (e) { /* storage unavailable */ }
    return DEFAULT_MARKETPLACE;
  }

  function setSelectedMarketplaceCode(code) {
    if (!MARKETPLACES[code]) return false;
    var store = storage();
    try { if (store) store.setItem(STORAGE_KEY, code); } catch (e) { /* storage unavailable */ }
    try {
      if (root && root.document && typeof root.CustomEvent === 'function') {
        root.document.dispatchEvent(new root.CustomEvent('s1gk:marketplace-change', { detail: { code: code } }));
      }
    } catch (e) { /* events unavailable */ }
    return true;
  }

  function getActiveMarketplace() {
    return MARKETPLACES[getSelectedMarketplaceCode()];
  }

  /* Re-applies the builder to anchors carrying data-asin; anchors with an invalid identifier lose their link. */
  function hydrateAffiliateLinks(scope) {
    var base = scope || (root && root.document);
    if (!base || !base.querySelectorAll) return;
    Array.prototype.forEach.call(base.querySelectorAll('a[data-asin]'), function (a) {
      var url = buildAmazonProductUrl(a.getAttribute('data-asin'));
      if (url) {
        a.setAttribute('href', url);
        a.setAttribute('rel', REL);
        a.setAttribute('target', '_blank');
      } else {
        a.removeAttribute('href');
      }
    });
  }

  return Object.freeze({
    TRACKING_ID: TRACKING_ID,
    CANONICAL_HOST: CANONICAL_HOST,
    REL: REL,
    DISCLOSURE: DISCLOSURE,
    CTA_LABEL: CTA_LABEL,
    NO_LINK_NOTE: NO_LINK_NOTE,
    DEFAULT_MARKETPLACE: DEFAULT_MARKETPLACE,
    ACTIVE_MARKETPLACES: ACTIVE_MARKETPLACES,
    MARKETPLACES: MARKETPLACES,
    isValidAsin: isValidAsin,
    buildAmazonProductUrl: buildAmazonProductUrl,
    escapeHtml: escapeHtml,
    linkHtml: linkHtml,
    disclosureHtml: disclosureHtml,
    getSelectedMarketplaceCode: getSelectedMarketplaceCode,
    setSelectedMarketplaceCode: setSelectedMarketplaceCode,
    getActiveMarketplace: getActiveMarketplace,
    hydrateAffiliateLinks: hydrateAffiliateLinks
  });
});
