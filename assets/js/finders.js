/* S1GK Interactive Glove Finder & Football Boot Finder
 * Matches verified catalogue products based on genuine attributes:
 * - Glove Finder: age group, size, experience, frequency, surface, weather, cut, finger protection, grip vs durability
 * - Boot Finder: playing surface, position, foot width, age group, preferred brand, soleplate safety notes
 */
(function (global) {
  'use strict';

  function scoreGlove(p, prefs) {
    if (p.productType !== 'Goalkeeper Gloves') return -1;
    var score = 10;
    var reasons = [];

    if (prefs.age === 'junior') {
      if (p.ageGroup === 'Junior' || p.ageGroup === 'Youth / Adult') {
        score += 30;
        reasons.push('Sized for junior hands');
      } else {
        score -= 20;
      }
    } else if (p.ageGroup !== 'Junior') {
      score += 15;
    }

    if (prefs.surface === 'turf' && p.playingSurface && p.playingSurface.indexOf('Artificial Grass') !== -1) {
      score += 20;
      reasons.push('Suitable for artificial turf');
    }
    if (prefs.weather === 'wet' && p.weatherSuitability && p.weatherSuitability.indexOf('Wet Weather') !== -1) {
      score += 20;
      reasons.push('Wet-weather latex grip');
    }
    if (prefs.cut !== 'any' && p.gloveCut && p.gloveCut.toLowerCase().indexOf(prefs.cut) !== -1) {
      score += 20;
      reasons.push(p.gloveCut + ' profile');
    }
    if (prefs.protection === 'yes') {
      if (p.fingerProtection && p.fingerProtection !== 'None') {
        score += 35;
        reasons.push('Includes ' + p.fingerProtection);
      } else {
        score -= 10;
      }
    }
    if (prefs.priority === 'durability' && (p.secondaryCategories || []).indexOf('training-gloves') !== -1) {
      score += 18;
      reasons.push('High-durability training latex');
    }
    if (prefs.priority === 'grip' && (p.secondaryCategories || []).indexOf('match-gloves') !== -1) {
      score += 18;
      reasons.push('Match-grade catching tackiness');
    }
    if (prefs.size && p.sizes && p.sizes.indexOf(prefs.size) !== -1) {
      score += 10;
      reasons.push('Available in size ' + prefs.size);
    }

    return { product: p, score: score, reasons: reasons };
  }

  function scoreBoot(p, prefs) {
    var cats = p.secondaryCategories || [];
    var isBoot = p.productType === 'Football Boots' || p.productType === 'Futsal Shoes' || p.productType === 'Indoor & Lifestyle Footwear';
    if (!isBoot) return -1;
    var score = 10;
    var reasons = [];

    if (prefs.age === 'junior') {
      if (p.ageGroup === 'Junior') { score += 30; reasons.push('Junior last and sizing'); }
      else score -= 25;
    } else if (p.ageGroup !== 'Junior') {
      score += 15;
    }

    if (prefs.surface === 'indoor') {
      if (p.soleType && p.soleType.indexOf('IC') !== -1) {
        score += 45; reasons.push('Non-marking indoor court outsole');
      } else {
        return -1; // Never recommend cleated FG/SG/AG boots for indoor courts
      }
    } else if (prefs.surface === 'turf') {
      if (p.soleType && (p.soleType.indexOf('TF') !== -1 || p.soleType.indexOf('FG/AG') !== -1)) {
        score += 38; reasons.push('Turf-safe outsole (' + p.soleType + ')');
      } else if (p.soleType && p.soleType.indexOf('SG') !== -1) {
        return -1; // Never recommend metal SG studs on turf
      }
    } else if (prefs.surface === 'ag') {
      if (p.soleType && p.soleType.indexOf('SG') !== -1) return -1;
      if (p.soleType && (p.soleType.indexOf('AG') !== -1 || p.soleType.indexOf('FG/AG') !== -1 || p.soleType.indexOf('MG') !== -1)) {
        score += 35; reasons.push('Artificial turf compatible (' + p.soleType + ')');
      }
    } else if (prefs.surface === 'fg' && p.soleType && (p.soleType.indexOf('FG') !== -1 || p.soleType.indexOf('SG') !== -1)) {
      score += 30; reasons.push('Natural grass traction (' + p.soleType + ')');
    }

    if (prefs.width === 'wide' && (p.attributes || []).indexOf('Wide-Foot Friendly') !== -1) {
      score += 25; reasons.push('Adaptive fit for wider feet');
    }

    if (prefs.brand !== 'any' && p.brand.toLowerCase() === prefs.brand.toLowerCase()) {
      score += 15; reasons.push(p.brand + ' build');
    }

    if (prefs.position === 'gk' && p.soleType && p.soleType.indexOf('FG/AG') !== -1) {
      score += 10; reasons.push('Stable lateral traction for goalkeepers');
    }

    return { product: p, score: score, reasons: reasons };
  }

  function renderRecommendations(container, results, eventName) {
    if (!container) return;
    if (!results.length) {
      container.innerHTML = '<div class="card"><p>No exact matches found in the verified catalogue. Try broadening your surface or cut filter.</p></div>';
      return;
    }
    container.innerHTML = '<div class="grid-3">' + results.map(function (r) {
      var p = r.product;
      var url = global.S1GK_AFFILIATE ? global.S1GK_AFFILIATE.buildAmazonProductUrl(p.asin) : p.affiliateUrl;
      return (
        '<article class="product-card">' +
          '<div class="product-visual">' +
            '<div class="product-placeholder-spec">' +
              '<span class="product-brand-pill">' + p.brand + '</span>' +
              '<div>' +
                '<strong>' + p.model + '</strong>' +
                '<div class="product-asin-note">Verified ASIN: ' + p.asin + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="product-body">' +
            '<h3><a href="/products/' + p.slug + '/">' + p.name + '</a></h3>' +
            '<p class="product-desc"><strong>Why it fits:</strong> ' + (r.reasons.join(' · ') || p.buyingAdvice) + '</p>' +
          '</div>' +
          '<div class="product-foot">' +
            '<div class="product-cta-row">' +
              '<a class="btn btn-primary btn-sm" href="' + url + '" data-asin="' + p.asin + '" data-product-id="' + p.id + '" data-brand="' + p.brand + '" rel="sponsored noopener noreferrer" target="_blank">View on Amazon</a>' +
              '<button class="btn btn-secondary btn-sm" type="button" data-save-kit="' + p.id + '">Save</button>' +
            '</div>' +
            '<span class="affiliate-micro">Sold by Amazon · As an Amazon Associate I earn from qualifying purchases.</span>' +
          '</div>' +
        '</article>'
      );
    }).join('') + '</div>';

    if (global.S1GK_CONSENT) {
      global.S1GK_CONSENT.track(eventName, { count: results.length });
    }
  }

  function initFinders(catalog) {
    var gloveForm = document.getElementById('gloveFinderForm');
    if (gloveForm) {
      gloveForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(gloveForm);
        var prefs = {
          age: fd.get('age') || 'adult',
          size: fd.get('size') || '',
          surface: fd.get('surface') || 'grass',
          weather: fd.get('weather') || 'all',
          cut: fd.get('cut') || 'any',
          protection: fd.get('protection') || 'no',
          priority: fd.get('priority') || 'balanced'
        };
        var scored = catalog
          .map(function (p) { return scoreGlove(p, prefs); })
          .filter(function (x) { return x !== -1; })
          .sort(function (a, b) { return b.score - a.score; })
          .slice(0, 6);
        renderRecommendations(document.getElementById('gloveFinderResults'), scored, 'glove_finder_complete');
      });
    }

    var bootForm = document.getElementById('bootFinderForm');
    if (bootForm) {
      bootForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(bootForm);
        var prefs = {
          surface: fd.get('surface') || 'fg',
          position: fd.get('position') || 'gk',
          width: fd.get('width') || 'medium',
          age: fd.get('age') || 'adult',
          brand: fd.get('brand') || 'any'
        };
        var scored = catalog
          .map(function (p) { return scoreBoot(p, prefs); })
          .filter(function (x) { return x !== -1; })
          .sort(function (a, b) { return b.score - a.score; })
          .slice(0, 6);
        renderRecommendations(document.getElementById('bootFinderResults'), scored, 'boot_finder_complete');
      });
    }
  }

  global.S1GK_FINDERS = { init: initFinders };
})(window);
