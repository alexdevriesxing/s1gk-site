// Runs the browser scripts in a minimal fake DOM to check the views that only render client-side.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { affiliate, amazonAnchors, attr, loadCatalog, loadReview, readText, unlinkedEntries, visibleText } from './helpers.mjs';

const catalog = loadCatalog();
const review = loadReview();
const unlinkedIds = new Set(unlinkedEntries(review).map(([id]) => id));

function el(extra = {}) {
  const node = { innerHTML: '', textContent: '', attrs: {}, handlers: {}, value: '', classList: { add() {}, remove() {}, contains: () => false }, ...extra };
  node.getAttribute = (k) => node.attrs[k] ?? null;
  node.setAttribute = (k, v) => { node.attrs[k] = v; };
  node.addEventListener = (type, fn) => { node.handlers[type] = fn; };
  node.querySelectorAll = () => [];
  node.querySelector = () => null;
  return node;
}

function context(elements, extra = {}) {
  const docHandlers = {};
  const document = {
    readyState: 'complete',
    getElementById: (id) => elements[`#${id}`] || null,
    querySelector: (q) => elements[q] || null,
    querySelectorAll: () => [],
    addEventListener: (type, fn) => { docHandlers[type] = fn; },
    dispatchEvent() {},
    createElement: () => el(),
    body: el({ appendChild() {} }),
  };
  const ctx = { document, console, setTimeout: () => 0, localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, CustomEvent: class {}, Promise, ...extra };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(readText('assets/js/affiliate.js'), ctx);
  return ctx;
}

function checkLinkSet(html, label) {
  const anchors = amazonAnchors(html);
  assert.ok(anchors.length > 0, `${label} renders links`);
  for (const a of anchors) {
    const asin = attr(a, 'data-asin');
    assert.equal(attr(a, 'href'), affiliate.buildAmazonProductUrl(asin), label);
    assert.equal(attr(a, 'rel'), affiliate.REL, label);
    const id = attr(a, 'data-product-id');
    assert.ok(id && !unlinkedIds.has(id), `${label}: ${id}`);
  }
  const text = visibleText(html);
  assert.ok(text.includes(affiliate.DISCLOSURE), `${label} carries the disclosure`);
  assert.ok(html.indexOf(affiliate.DISCLOSURE) < html.indexOf(anchors[0]), `${label}: disclosure comes before the links`);
  assert.doesNotMatch(text, /Sold by Amazon|Verified|Check Price on Amazon|null|undefined/, label);
}

test('glove and boot finder results: builder links, disclosure, unlinked cards without a link', () => {
  const gloveForm = el({ values: { age: 'adult', surface: 'grass', weather: 'all', cut: 'any', protection: 'no', priority: 'balanced' } });
  const bootForm = el({ values: { surface: 'fg', position: 'gk', width: 'wide', age: 'adult', brand: 'any' } });
  const elements = { '#gloveFinderForm': gloveForm, '#bootFinderForm': bootForm, '#gloveFinderResults': el(), '#bootFinderResults': el() };
  const ctx = context(elements, { FormData: class { constructor(form) { this.form = form; } get(k) { return this.form.values[k] ?? null; } } });
  vm.runInContext(readText('assets/js/finders.js'), ctx);
  ctx.S1GK_FINDERS.init(catalog);
  gloveForm.handlers.submit({ preventDefault() {} });
  bootForm.handlers.submit({ preventDefault() {} });
  checkLinkSet(elements['#gloveFinderResults'].innerHTML, 'glove finder');
  const boots = elements['#bootFinderResults'].innerHTML;
  checkLinkSet(boots, 'boot finder');
  assert.ok(boots.includes('/products/puma-future-ultimate-fg/'), 'the unlinked boot keeps its card');
  assert.ok(visibleText(boots).includes(affiliate.NO_LINK_NOTE));
});

function runApp(elements, { preset, compare = [], gearPick } = {}) {
  const responses = {
    '/data/catalog.json': catalog, '/data/brands.json': [], '/data/guides.json': [], '/data/originals.json': [],
    '/api/gear-pick': gearPick || { ok: false },
  };
  const ctx = context(elements, { fetch: (url) => Promise.resolve({ ok: true, json: () => Promise.resolve(responses[url]) }) });
  vm.runInContext(readText('assets/js/mykit.js'), ctx);
  if (preset) ctx.S1GK_MYKIT.loadPreset(preset);
  for (const id of compare) ctx.S1GK_MYKIT.toggleCompare(id);
  vm.runInContext(readText('assets/js/app.js'), ctx);
  return new Promise((resolve) => setImmediate(() => setImmediate(resolve)));
}

test('catalogue grid re-rendered in the browser matches the static rules', async () => {
  const grid = el({ attrs: { 'data-category': 'footwear' } });
  await runApp({ '#catalogGrid': grid });
  checkLinkSet(grid.innerHTML, 'catalogue grid');
  assert.ok(grid.innerHTML.includes('/products/puma-future-ultimate-fg/'), 'unlinked card keeps its place');
});

test('My Kit preset and comparison (real mykit.js): links only for linked cards, disclosure beside each set', async () => {
  const elements = { '#myKitContainer': el(), '#compareContainer': el() };
  await runApp(elements, { preset: 'matchday-gk', compare: ['reusch-attrakt-regrip', 'puma-future-ultimate-fg', 'adidas-copa-mundial'] });
  const kit = elements['#myKitContainer'].innerHTML;
  checkLinkSet(kit, 'my kit');
  checkLinkSet(elements['#compareContainer'].innerHTML, 'compare');
  assert.equal(amazonAnchors(kit).length, 3, 'three of the four Matchday preset cards are linked');
  assert.ok(kit.includes('/products/puma-future-ultimate-fg/') && visibleText(kit).includes(affiliate.NO_LINK_NOTE));
});

test('Gear Pick of the Day hydrates with the builder link and the plain disclosure', async () => {
  const p = catalog.find((x) => x.id === 'reusch-attrakt-infinity');
  const elements = Object.fromEntries(['#gearPickSection', '#gearPickVisual', '#gearPickKicker', '#gearPickTitle', '#gearPickGuidance', '#gearPickSpecs', '#gearPickActions', '#gearPickDisclosure'].map((k) => [k, el()]));
  await runApp(elements, { gearPick: { ok: true, pickType: 'amazon_affiliate', date: '2026-12-01', dayIndex: 3, slotWeight: 'Goalkeeper Equipment', disclosure: affiliate.DISCLOSURE, product: { ...p, authorizedImageUrl: 'https://m.media-amazon.com/images/I/x.jpg' } } });
  const actions = elements['#gearPickActions'].innerHTML;
  assert.equal(amazonAnchors(actions).length, 1);
  assert.equal(attr(amazonAnchors(actions)[0], 'href'), affiliate.buildAmazonProductUrl(p.asin));
  assert.equal(attr(amazonAnchors(actions)[0], 'rel'), affiliate.REL);
  assert.equal(elements['#gearPickDisclosure'].textContent, affiliate.DISCLOSURE);
  assert.doesNotMatch(elements['#gearPickVisual'].innerHTML, /media-amazon|<img|Verified/);
});

test('browser scripts carry no stale wording or rel values', () => {
  for (const file of ['assets/js/app.js', 'assets/js/finders.js', 'assets/js/affiliate.js', 'assets/js/consent.js', 'assets/js/mykit.js']) {
    const src = readText(file);
    assert.doesNotMatch(src, /noreferrer|Sold by Amazon|verified|genuine|Check Price on Amazon|CHECK PRICE|Global Earning|Specs &amp; Sizing/i, file);
  }
});
