/* S1GK My Kit & Product Comparison Engine
 * Replaces the premature shopping cart with a genuine affiliate kit planner:
 * - Save favorite products & assign to kits (Goalkeeper, Football Training, Matchday, Gym)
 * - Side-by-side comparison for gloves, boots, and gear
 * - Preserves direct Amazon affiliate links (xelarindo-20) per product
 * - Never fabricates combined prices when authorized pricing is unavailable
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 's1gk-mykit-v1';

  var KIT_PRESETS = {
    'beginner-gk': {
      title: 'Beginner Goalkeeper Starter Kit',
      audience: 'Youth & Grassroots Keepers',
      items: ['adidas-predator-training-junior', 'adidas-tiro-24-pants-junior', 'adidas-stadium-shoe-bag']
    },
    'academy-gk': {
      title: 'Academy Training Kit',
      audience: '3x Weekly Turf & Academy Sessions',
      items: ['reusch-attrakt-infinity', 'storelli-bodyshield-34-leggings', 'sklz-agility-ladder', 'adidas-defender-duffel-small']
    },
    'matchday-gk': {
      title: 'Matchday Goalkeeper Kit',
      audience: 'Competitive Weekend Matchdays',
      items: ['reusch-pure-contact-gold-x', 'storelli-bodyshield-ls-undershirt', 'puma-future-ultimate-fg', 'adidas-stadium-ii-backpack']
    },
    'adult-competitive': {
      title: 'Adult Competitive & Conditioning Kit',
      audience: 'Full-Week Pitch + Gym Program',
      items: ['uhlsport-comfort-absolutgrip-hn', 'ua-tech-2-tshirt-men', 'adidas-tiro-23-pants-men', 'asics-gel-excite-10-men']
    }
  };

  var state = { saved: [], compare: [] };

  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && Array.isArray(raw.saved)) state.saved = raw.saved;
      if (raw && Array.isArray(raw.compare)) state.compare = raw.compare;
    } catch (e) { /* ignore */ }
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    updateBadge();
    document.dispatchEvent(new CustomEvent('s1gk:mykit-updated', { detail: state }));
  }

  function updateBadge() {
    document.querySelectorAll('#kitBadge, .kit-count-badge').forEach(function (el) {
      el.textContent = String(state.saved.length);
    });
  }

  function addProduct(productId, kitType) {
    if (!productId) return;
    if (!state.saved.some(function (x) { return x.id === productId; })) {
      state.saved.push({ id: productId, kitType: kitType || 'goalkeeper', addedAt: new Date().toISOString() });
      save();
    }
    if (global.S1GK_CONSENT) {
      global.S1GK_CONSENT.track('save_product', { productId: productId });
    }
  }

  function removeProduct(productId) {
    state.saved = state.saved.filter(function (x) { return x.id !== productId; });
    save();
  }

  function toggleCompare(productId) {
    if (!productId) return;
    var idx = state.compare.indexOf(productId);
    if (idx !== -1) {
      state.compare.splice(idx, 1);
    } else {
      if (state.compare.length >= 4) state.compare.shift();
      state.compare.push(productId);
      if (global.S1GK_CONSENT) {
        global.S1GK_CONSENT.track('compare_product', { productId: productId });
      }
    }
    save();
  }

  function loadPreset(presetKey) {
    var preset = KIT_PRESETS[presetKey];
    if (!preset) return;
    preset.items.forEach(function (id) {
      if (!state.saved.some(function (x) { return x.id === id; })) {
        state.saved.push({ id: id, kitType: presetKey, addedAt: new Date().toISOString() });
      }
    });
    save();
  }

  load();

  global.S1GK_MYKIT = {
    PRESETS: KIT_PRESETS,
    getSaved: function () { return state.saved.slice(); },
    getCompare: function () { return state.compare.slice(); },
    addProduct: addProduct,
    removeProduct: removeProduct,
    toggleCompare: toggleCompare,
    loadPreset: loadPreset,
    clearSaved: function () { state.saved = []; save(); },
    clearCompare: function () { state.compare = []; save(); },
    updateBadge: updateBadge
  };
})(window);
