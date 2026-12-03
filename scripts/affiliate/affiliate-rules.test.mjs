import test from 'node:test';
import assert from 'node:assert/strict';
import { analyseUrl, buildProductUrl, isValidAsinFormat, extractAmazonUrls, BLOCKING } from './affiliate-rules.mjs';

const blocking = (u) => analyseUrl(u).violations.filter((v) => BLOCKING.has(v));

test('canonical product link is clean', () => {
  const result = analyseUrl('https://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20');
  assert.equal(result.kind, 'product');
  assert.equal(result.asin, 'B08N5WRWNW');
  assert.deepEqual(result.violations, []);
});

test('ISBN-10 book ASIN with X check digit is accepted, bad checksum is not', () => {
  assert.equal(isValidAsinFormat('080442957X'), true);
  assert.equal(isValidAsinFormat('0804429570'), false);
});

test('structural defects are blocking', () => {
  const cases = {
    'https://www.amazon.com/dp/B08N5WRWNW': 'MISSING_TAG',
    'https://www.amazon.com/dp/B08N5WRWNW?tag=other-20': 'WRONG_TAG',
    'https://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20&tag=xelarindo-20': 'DUPLICATE_TAG',
    'https://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20&creatorsDisableRedirect=true': 'REDIRECT_DISABLED_PARAM',
    'https://www.amazon.de/dp/B08N5WRWNW?tag=xelarindo-20': 'REGIONAL_STOREFRONT',
    'https://www.amazon.com/s?k=controller&tag=xelarindo-20': 'SEARCH_LINK',
    'https://www.amazon.com/dp/?tag=xelarindo-20': 'EMPTY_ASIN',
    'https://www.amazon.com/dp/NOTANASIN1?tag=xelarindo-20': 'MALFORMED_ASIN',
    'https://amzn.to/3abcdef': 'SHORTLINK',
    'http://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20': 'NOT_HTTPS',
  };
  for (const [url, code] of Object.entries(cases)) {
    assert.ok(blocking(url).includes(code), `${url} should report ${code}, got ${blocking(url)}`);
  }
});

test('non-store Amazon hosts and bare homepage mentions are ignored', () => {
  assert.deepEqual(analyseUrl('https://affiliate-program.amazon.com/help').violations, []);
  assert.deepEqual(analyseUrl('https://aws.amazon.com/s3/').violations, []);
  assert.equal(analyseUrl('https://www.amazon.com/').kind, 'bare-host');
});

test('buildProductUrl rejects anything that is not an ASIN', () => {
  assert.equal(buildProductUrl('B08N5WRWNW'), 'https://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20');
  assert.throws(() => buildProductUrl(''));
  assert.throws(() => buildProductUrl('b08n5wrwnw?x=1'));
});

test('source-code URL templates are not reported as published links', () => {
  const code = 'a(`https://www.amazon.com/dp/${i}?tag=${t}`);const b="https://www.amazon.com/dp/";const c="https://www.amazon.com/dp/[ASIN]?tag=x"';
  assert.deepEqual(extractAmazonUrls(code), []);
});

test('published book links with a failing ISBN-10 checksum are blocking', () => {
  assert.ok(blocking('https://www.amazon.com/dp/1250892324?tag=xelarindo-20').includes('MALFORMED_ASIN'));
});

test('URL extraction handles entities and trailing punctuation, ignores look-alike hosts', () => {
  const html = '<a href="https://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20&amp;linkCode=ll1">x</a> see https://amazon.company.example/x and https://data.coffee/y';
  assert.deepEqual(extractAmazonUrls(html), ['https://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20&linkCode=ll1']);
});
