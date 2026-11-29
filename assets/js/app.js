/* S1GK Core Application Controller */
(function () {
  'use strict';

  var catalog = [];
  var brands = [];
  var guides = [];
  var originals = [];

  function $(q, ctx) { return (ctx || document).querySelector(q); }
  function $$(q, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(q)); }

  function toast(msg) {
    var holder = $('#toast');
    if (!holder) {
      holder = document.createElement('div');
      holder.id = 'toast';
      holder.className = 'toast';
      holder.setAttribute('role', 'status');
      holder.setAttribute('aria-live', 'polite');
      document.body.appendChild(holder);
    }
    var el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    holder.appendChild(el);
    setTimeout(function () { el.remove(); }, 2800);
  }

  function wireMegaMenu() {
    var items = $$('.mega-item');
    items.forEach(function (item) {
      var btn = $('.mega-trigger', item);
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = item.classList.contains('open');
        items.forEach(function (i) {
          i.classList.remove('open');
          var b = $('.mega-trigger', i);
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.mega-item')) {
        items.forEach(function (i) {
          i.classList.remove('open');
          var b = $('.mega-trigger', i);
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        items.forEach(function (i) {
          i.classList.remove('open');
          var b = $('.mega-trigger', i);
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        closeDrawers();
      }
    });
  }

  function closeDrawers() {
    $$('.mobile-drawer, .search-drawer').forEach(function (d) {
      d.classList.remove('active');
      d.setAttribute('aria-hidden', 'true');
    });
    document.body.classList.remove('no-scroll');
  }

  function wireDrawers() {
    var menuBtn = $('#menuBtn');
    var searchBtn = $('#searchBtn');
    var mobileDrawer = $('.mobile-drawer');
    var searchDrawer = $('.search-drawer');

    if (menuBtn && mobileDrawer) {
      menuBtn.addEventListener('click', function () {
        mobileDrawer.classList.add('active');
        mobileDrawer.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
      });
    }
    if (searchBtn && searchDrawer) {
      searchBtn.addEventListener('click', function () {
        searchDrawer.classList.add('active');
        searchDrawer.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        setTimeout(function () {
          var inp = $('#siteSearch');
          if (inp) inp.focus();
        }, 80);
      });
    }
    $$('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', closeDrawers);
    });
  }

  function wireUtilitySelectors() {
    var mpSelect = $('#marketplaceSelect');
    if (mpSelect && window.S1GK_AFFILIATE) {
      var mps = window.S1GK_AFFILIATE.MARKETPLACES;
      mpSelect.innerHTML = Object.keys(mps).map(function (code) {
        var m = mps[code];
        return '<option value="' + code + '">' + m.code + ' · ' + m.name + ' (Global Earning)</option>';
      }).join('');
      mpSelect.value = window.S1GK_AFFILIATE.getSelectedMarketplaceCode();
      mpSelect.addEventListener('change', function () {
        window.S1GK_AFFILIATE.setSelectedMarketplaceCode(mpSelect.value);
        window.S1GK_AFFILIATE.hydrateAffiliateLinks();
        var active = window.S1GK_AFFILIATE.getActiveMarketplace();
        toast('Region set to ' + active.name + ' · Global Earning active via Amazon.com');
      });
    }
  }

  function wireSearch() {
    var input = $('#siteSearch');
    var results = $('#searchResults');
    if (!input || !results) return;

    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      if (!q) { results.innerHTML = ''; return; }

      var productHits = catalog.filter(function (p) {
        return (p.name + ' ' + p.brand + ' ' + p.productType + ' ' + p.editorialDescription + ' ' + (p.asin || '')).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 6).map(function (p) {
        return '<a class="card" style="display:block;" href="/products/' + p.slug + '/"><strong>' + p.name + '</strong><br><span style="color:var(--muted);font-size:0.84rem;">' + p.brand + ' · ' + p.productType + ' · ASIN ' + p.asin + '</span></a>';
      });

      var guideHits = guides.filter(function (g) {
        return (g.title + ' ' + g.category + ' ' + g.summary).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 4).map(function (g) {
        return '<a class="card" style="display:block;" href="/guides/' + g.slug + '/"><strong>' + g.title + '</strong><br><span style="color:var(--accent);font-size:0.84rem;">Keeper Academy · ' + g.category + '</span></a>';
      });

      var origHits = originals.filter(function (o) {
        return (o.name + ' ' + o.category + ' ' + o.description).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 3).map(function (o) {
        return '<a class="card" style="display:block;" href="' + o.slug + '"><strong>' + o.name + '</strong><br><span style="color:var(--muted);font-size:0.84rem;">S1GK Originals (Coming Soon)</span></a>';
      });

      var html = productHits.concat(guideHits, origHits).join('');
      results.innerHTML = html || '<p style="color:var(--muted);">No matching products or guides found. Try Reusch, Uhlsport, Storelli, Puma, or glove sizing.</p>';
    });
  }

  function wireForms() {
    document.addEventListener('submit', function (e) {
      var form = e.target;
      if (form.classList.contains('newsletter-form')) {
        e.preventDefault();
        var emailInp = $('input[type="email"]', form);
        var nameInp = $('input[name="name"]', form);
        var roleInp = $('select[name="role"]', form);
        var consentInp = $('input[name="consent"]', form);
        var email = emailInp ? emailInp.value.trim() : '';
        if (!email) { toast('Please enter a valid email address.'); return; }
        if (consentInp && !consentInp.checked) { toast('Please confirm marketing consent to subscribe.'); return; }

        fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: email,
            name: nameInp ? nameInp.value.trim() : null,
            role: roleInp ? roleInp.value : 'player',
            consent: true,
            locale: window.S1GK_I18N ? window.S1GK_I18N.getLang() : 'en',
            marketplace: window.S1GK_AFFILIATE ? window.S1GK_AFFILIATE.getSelectedMarketplaceCode() : 'US'
          })
        }).then(function (r) { return r.json(); }).then(function (res) {
          if (res && res.ok) {
            toast('Subscribed to S1GK Keepers Club.');
            if (window.S1GK_CONSENT) window.S1GK_CONSENT.track('newsletter_signup', { role: roleInp ? roleInp.value : 'player' });
            form.reset();
          } else {
            toast('Could not complete signup. Please check your email.');
          }
        }).catch(function () { toast('Network error while subscribing.'); });
      }

      if (form.classList.contains('waitlist-form')) {
        e.preventDefault();
        var wEmail = $('input[name="email"]', form)?.value.trim();
        var wName = $('input[name="name"]', form)?.value.trim();
        var wProd = $('input[name="productId"]', form)?.value || $('select[name="productId"]', form)?.value;
        var wSize = $('input[name="size"]', form)?.value.trim();
        var wConsent = $('input[name="consent"]', form);
        if (!wEmail || !wProd) { toast('Please provide your email and product selection.'); return; }

        fetch('/api/waitlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: wEmail,
            name: wName,
            productId: wProd,
            size: wSize,
            consent: wConsent ? wConsent.checked : true,
            locale: window.S1GK_I18N ? window.S1GK_I18N.getLang() : 'en'
          })
        }).then(function (r) { return r.json(); }).then(function (res) {
          if (res && res.ok) {
            toast('Added to S1GK Originals waitlist.');
            if (window.S1GK_CONSENT) window.S1GK_CONSENT.track('originals_waitlist_signup', { productId: wProd });
            form.reset();
          } else {
            toast('Please check your waitlist details.');
          }
        }).catch(function () { toast('Network error submitting waitlist.'); });
      }

      if (form.classList.contains('enquiry-form')) {
        e.preventDefault();
        var fd = new FormData(form);
        fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: fd.get('type') || 'partnership',
            name: fd.get('name'),
            organization: fd.get('organization'),
            email: fd.get('email'),
            country: fd.get('country'),
            subject: fd.get('subject'),
            message: fd.get('message'),
            website: fd.get('website')
          })
        }).then(function (r) { return r.json(); }).then(function (res) {
          if (res && res.ok) {
            toast('Enquiry sent. We will reply via email.');
            if (window.S1GK_CONSENT) window.S1GK_CONSENT.track('partnership_enquiry', { category: fd.get('type') || 'partnership' });
            form.reset();
          } else {
            toast('Please complete all required fields.');
          }
        }).catch(function () { toast('Network error submitting enquiry.'); });
      }
    });
  }

  function renderCatalogCard(p) {
    var url = window.S1GK_AFFILIATE ? window.S1GK_AFFILIATE.buildAmazonProductUrl(p.asin) : p.affiliateUrl;
    var specs = [p.ageGroup, p.skillLevel, p.gloveCut || p.soleType || p.productType].filter(Boolean).slice(0, 3);
    return (
      '<article class="product-card">' +
        '<div class="product-visual">' +
          (p.authorizedImageUrl
            ? '<img src="' + p.authorizedImageUrl + '" alt="' + p.name + '" loading="lazy">'
            : '<div class="product-placeholder-spec">' +
                '<span class="product-brand-pill">' + p.brand + '</span>' +
                '<div><strong>' + p.model + '</strong><div class="product-asin-note">ASIN: ' + p.asin + ' · Amazon.com</div></div>' +
              '</div>') +
        '</div>' +
        '<div class="product-body">' +
          '<h3><a href="/products/' + p.slug + '/">' + p.name + '</a></h3>' +
          '<div class="product-specs-row">' + specs.map(function (s) { return '<span class="spec-tag">' + s + '</span>'; }).join('') + '</div>' +
          '<p class="product-desc">' + p.editorialDescription + '</p>' +
        '</div>' +
        '<div class="product-foot">' +
          '<div class="product-cta-row">' +
            '<a class="btn btn-primary btn-sm" href="' + url + '" data-asin="' + p.asin + '" data-product-id="' + p.id + '" data-brand="' + p.brand + '" data-category="' + p.primaryCategory + '" rel="sponsored noopener noreferrer" target="_blank">Check Price on Amazon</a>' +
            '<button class="btn btn-secondary btn-sm" type="button" data-save-kit="' + p.id + '">Save</button>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-compare-kit="' + p.id + '" title="Compare">⇄</button>' +
          '</div>' +
          '<span class="affiliate-micro">Sold by Amazon · As an Amazon Associate I earn from qualifying purchases.</span>' +
        '</div>' +
      '</article>'
    );
  }

  function wirePLPFilters() {
    var grid = $('#catalogGrid');
    if (!grid) return;
    var presetCat = grid.getAttribute('data-category') || '';
    var presetBrand = grid.getAttribute('data-brand') || '';

    var fBrand = $('#filterBrand');
    var fAge = $('#filterAge');
    var fSurface = $('#filterSurface');
    var fCut = $('#filterCut');
    var fSort = $('#filterSort');
    var countEl = $('#catalogCount');

    function apply() {
      var list = catalog.filter(function (p) {
        if (presetCat && p.primaryCategory !== presetCat && (p.secondaryCategories || []).indexOf(presetCat) === -1) return false;
        if (presetBrand && p.brand.toLowerCase().replace(/\s+/g, '-') !== presetBrand) return false;
        if (fBrand && fBrand.value && p.brand !== fBrand.value) return false;
        if (fAge && fAge.value && p.ageGroup !== fAge.value && p.ageGroup !== 'Youth / Adult') return false;
        if (fSurface && fSurface.value && (p.playingSurface || []).indexOf(fSurface.value) === -1) return false;
        if (fCut && fCut.value && (!p.gloveCut || p.gloveCut.toLowerCase().indexOf(fCut.value) === -1)) return false;
        return true;
      });

      var sortVal = fSort ? fSort.value : 'featured';
      if (sortVal === 'brand') list.sort(function (a, b) { return a.brand.localeCompare(b.brand); });
      else if (sortVal === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name); });
      else list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });

      if (countEl) countEl.textContent = list.length + ' verified products';
      grid.innerHTML = list.length ? list.map(renderCatalogCard).join('') : '<div class="card"><p>No products match the selected filters.</p></div>';
      if (window.S1GK_AFFILIATE) window.S1GK_AFFILIATE.hydrateAffiliateLinks(grid);
    }

    [fBrand, fAge, fSurface, fCut, fSort].forEach(function (el) {
      if (el) el.addEventListener('change', apply);
    });
    apply();
  }

  function wireMyKitPage() {
    var container = $('#myKitContainer');
    var compareContainer = $('#compareContainer');
    if (!container && !compareContainer) return;

    function render() {
      if (container && window.S1GK_MYKIT) {
        var saved = window.S1GK_MYKIT.getSaved();
        if (!saved.length) {
          container.innerHTML = '<div class="card"><h3>Your My Kit list is empty</h3><p style="color:var(--muted);">Save goalkeeper gloves, boots, sportswear, or training equipment from the catalogue or load a preset kit below.</p><a class="btn btn-primary" href="/gloves/">Browse Goalkeeper Gloves</a></div>';
        } else {
          container.innerHTML = '<div class="grid-3">' + saved.map(function (item) {
            var p = catalog.find(function (x) { return x.id === item.id; });
            if (!p) return '';
            var url = window.S1GK_AFFILIATE ? window.S1GK_AFFILIATE.buildAmazonProductUrl(p.asin) : p.affiliateUrl;
            return (
              '<article class="card">' +
                '<span class="kicker">' + p.brand + '</span>' +
                '<h3><a href="/products/' + p.slug + '/">' + p.name + '</a></h3>' +
                '<p style="color:var(--muted);font-size:0.86rem;">' + p.productType + ' · ASIN: ' + p.asin + '</p>' +
                '<div class="product-cta-row" style="margin-top:1rem;">' +
                  '<a class="btn btn-primary btn-sm" href="' + url + '" data-asin="' + p.asin + '" rel="sponsored noopener noreferrer" target="_blank">View on Amazon</a>' +
                  '<button class="btn btn-ghost btn-sm" type="button" data-remove-kit="' + p.id + '">Remove</button>' +
                '</div>' +
              '</article>'
            );
          }).join('') + '</div>';
        }
      }

      if (compareContainer && window.S1GK_MYKIT) {
        var cmpIds = window.S1GK_MYKIT.getCompare();
        var cmpProds = cmpIds.map(function (id) { return catalog.find(function (x) { return x.id === id; }); }).filter(Boolean);
        if (!cmpProds.length) {
          compareContainer.innerHTML = '<p style="color:var(--muted);">Click ⇄ on any product card to compare up to 4 items side by side.</p>';
        } else {
          compareContainer.innerHTML =
            '<div class="table-wrap"><table><thead><tr><th>Attribute</th>' +
            cmpProds.map(function (p) { return '<th>' + p.name + '</th>'; }).join('') +
            '</tr></thead><tbody>' +
            '<tr><td>Brand</td>' + cmpProds.map(function (p) { return '<td>' + p.brand + '</td>'; }).join('') + '</tr>' +
            '<tr><td>Type</td>' + cmpProds.map(function (p) { return '<td>' + p.productType + '</td>'; }).join('') + '</tr>' +
            '<tr><td>Age / Level</td>' + cmpProds.map(function (p) { return '<td>' + p.ageGroup + ' · ' + p.skillLevel + '</td>'; }).join('') + '</tr>' +
            '<tr><td>Cut / Sole</td>' + cmpProds.map(function (p) { return '<td>' + (p.gloveCut || p.soleType || '—') + '</td>'; }).join('') + '</tr>' +
            '<tr><td>Surface</td>' + cmpProds.map(function (p) { return '<td>' + ((p.playingSurface || []).join(', ') || '—') + '</td>'; }).join('') + '</tr>' +
            '<tr><td>Amazon Link</td>' + cmpProds.map(function (p) {
              var u = window.S1GK_AFFILIATE ? window.S1GK_AFFILIATE.buildAmazonProductUrl(p.asin) : p.affiliateUrl;
              return '<td><a class="btn btn-primary btn-sm" href="' + u + '" data-asin="' + p.asin + '" rel="sponsored noopener noreferrer" target="_blank">View on Amazon</a></td>';
            }).join('') + '</tr>' +
            '</tbody></table></div>';
        }
      }
    }

    document.addEventListener('s1gk:mykit-updated', render);
    render();
  }

  function wireKitActions() {
    document.addEventListener('click', function (e) {
      var saveBtn = e.target.closest('[data-save-kit]');
      if (saveBtn && window.S1GK_MYKIT) {
        window.S1GK_MYKIT.addProduct(saveBtn.getAttribute('data-save-kit'));
        toast('Saved to My Kit.');
      }
      var removeBtn = e.target.closest('[data-remove-kit]');
      if (removeBtn && window.S1GK_MYKIT) {
        window.S1GK_MYKIT.removeProduct(removeBtn.getAttribute('data-remove-kit'));
        toast('Removed from My Kit.');
      }
      var cmpBtn = e.target.closest('[data-compare-kit]');
      if (cmpBtn && window.S1GK_MYKIT) {
        window.S1GK_MYKIT.toggleCompare(cmpBtn.getAttribute('data-compare-kit'));
        toast('Updated comparison list.');
      }
      var presetBtn = e.target.closest('[data-load-preset]');
      if (presetBtn && window.S1GK_MYKIT) {
        window.S1GK_MYKIT.loadPreset(presetBtn.getAttribute('data-load-preset'));
        toast('Loaded kit preset into My Kit.');
      }
    });
  }

  function hydrateGearPick() {
    var section = $('#gearPickSection');
    if (!section) return;

    function renderGearPickData(data) {
      if (!data || !data.ok) return;
      var visualEl = $('#gearPickVisual');
      var kickerEl = $('#gearPickKicker');
      var titleEl = $('#gearPickTitle');
      var guidanceEl = $('#gearPickGuidance');
      var specsEl = $('#gearPickSpecs');
      var actionsEl = $('#gearPickActions');
      var disclosureEl = $('#gearPickDisclosure');

      if (data.pickType === 'amazon_affiliate' && data.product) {
        var p = data.product;
        var url = window.S1GK_AFFILIATE ? window.S1GK_AFFILIATE.buildAmazonProductUrl(p.asin) : data.affiliateUrl;
        if (visualEl) {
          visualEl.innerHTML =
            '<div class="gear-pick-badge-row">' +
              '<span class="gear-pick-live-pill">OWN THE BOX · GEAR PICK OF THE DAY</span>' +
              '<span class="spec-tag">' + (data.slotWeight || p.productType) + '</span>' +
            '</div>' +
            (p.authorizedImageUrl
              ? '<img src="' + p.authorizedImageUrl + '" alt="' + p.name + '" loading="eager">'
              : '<div style="padding:1.25rem 0;">' +
                  '<span class="product-brand-pill">' + p.brand + '</span>' +
                  '<h3 style="margin:0.75rem 0 0.25rem;font-size:1.35rem;">' + p.model + '</h3>' +
                  '<p class="product-asin-note" style="margin:0;">Verified ASIN: ' + p.asin + ' · Authorized photo pending Creators API</p>' +
                '</div>') +
            '<div class="product-asin-note">' + data.date + ' (' + (data.timezone || 'Europe/Amsterdam') + ') · Day ' + (data.dayIndex || 1) + ' of 30</div>';
        }
        if (kickerEl) kickerEl.textContent = p.brand + ' · ' + p.productType;
        if (titleEl) titleEl.innerHTML = '<a href="/products/' + p.slug + '/">' + p.name + '</a>';
        if (guidanceEl) guidanceEl.textContent = p.buyingAdvice || p.editorialDescription;
        if (specsEl) {
          var specs = [p.brand, p.productType, p.gloveCut || p.soleType || p.skillLevel].concat((p.playingSurface || []).slice(0, 2)).filter(Boolean);
          specsEl.innerHTML = specs.map(function (s) { return '<span class="spec-tag">' + s + '</span>'; }).join('');
        }
        if (actionsEl) {
          actionsEl.innerHTML =
            '<a class="btn btn-primary" id="gearPickCta" href="' + url + '" data-asin="' + p.asin + '" data-product-id="' + p.id + '" data-brand="' + p.brand + '" data-category="' + p.primaryCategory + '" data-gear-pick="true" rel="sponsored noopener noreferrer" target="_blank">CHECK PRICE ON AMAZON</a>' +
            '<a class="btn btn-secondary" href="/products/' + p.slug + '/">Full Specs &amp; Sizing</a>' +
            '<button class="btn btn-ghost" type="button" data-save-kit="' + p.id + '">Save to My Kit</button>';
        }
        if (disclosureEl) disclosureEl.textContent = 'Sold by Amazon · ' + (data.disclosure || 'As an Amazon Associate I earn from qualifying purchases.');
        if (window.S1GK_CONSENT) {
          window.S1GK_CONSENT.track('gear_pick_impression', { productId: p.id, brand: p.brand, asin: p.asin, category: p.primaryCategory, metadata: { date: data.date, dayIndex: data.dayIndex } });
        }
      } else if (data.editorial) {
        var ed = data.editorial;
        if (visualEl) {
          visualEl.innerHTML =
            '<div class="gear-pick-badge-row">' +
              '<span class="gear-pick-live-pill">OWN THE BOX · S1GK ORIGINALS CONCEPT</span>' +
              '<span class="spec-tag">Forthcoming Release</span>' +
            '</div>' +
            '<div style="padding:1.25rem 0;">' +
              '<span class="product-brand-pill">S1GK ORIGINALS</span>' +
              '<h3 style="margin:0.75rem 0 0.25rem;font-size:1.35rem;">' + ed.name + '</h3>' +
              '<p class="product-asin-note" style="margin:0;">Forthcoming proprietary concept — not yet available for purchase</p>' +
            '</div>' +
            '<div class="product-asin-note">' + data.date + ' (' + (data.timezone || 'Europe/Amsterdam') + ')</div>';
        }
        if (kickerEl) kickerEl.textContent = 'S1GK Originals · ' + (ed.category || 'Concept');
        if (titleEl) titleEl.innerHTML = '<a href="' + (ed.slug || '/originals/') + '">' + ed.name + '</a>';
        if (guidanceEl) guidanceEl.textContent = ed.description;
        if (specsEl) specsEl.innerHTML = '<span class="spec-tag">Forthcoming Concept</span><span class="spec-tag">Waitlist Open</span>';
        if (actionsEl) actionsEl.innerHTML = '<a class="btn btn-primary" href="' + (ed.slug || '/originals/') + '">Explore S1GK Originals Concept</a>';
        if (disclosureEl) disclosureEl.textContent = data.disclosure || 'Forthcoming S1GK Originals concept — not yet available for purchase.';
      }
    }

    fetch('/api/gear-pick')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && data.ok) {
          renderGearPickData(data);
        }
      })
      .catch(function () { /* Keep static SSR fallback if offline */ });
  }

  function init() {
    wireMegaMenu();
    wireDrawers();
    wireUtilitySelectors();
    wireForms();
    wireKitActions();
    hydrateGearPick();
    if (window.S1GK_MYKIT) window.S1GK_MYKIT.updateBadge();
    if (window.S1GK_AFFILIATE) window.S1GK_AFFILIATE.hydrateAffiliateLinks();

    Promise.all([
      fetch('/data/catalog.json').then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
      fetch('/data/brands.json').then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
      fetch('/data/guides.json').then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
      fetch('/data/originals.json').then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; })
    ]).then(function (res) {
      catalog = res[0];
      brands = res[1];
      guides = res[2];
      originals = res[3];
      wireSearch();
      wirePLPFilters();
      wireMyKitPage();
      if (window.S1GK_FINDERS) window.S1GK_FINDERS.init(catalog);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
