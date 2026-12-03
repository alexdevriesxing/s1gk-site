import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runGuard } from './affiliate-guard.mjs';

const DISCLOSURE = 'As an Amazon Associate I earn from qualifying purchases.';
const good = `<p>${DISCLOSURE}</p><a href="https://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20" rel="sponsored nofollow noopener">Check current price on Amazon</a>`;
const bad = '<a href="https://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20&creatorsDisableRedirect=true">Buy</a>';

async function scan(files, options = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'guard-'));
  try {
    for (const [name, body] of Object.entries(files)) await writeFile(join(dir, name), body);
    return await runGuard({ roots: ['.'], baseDir: dir, ...options });
  } finally { await rm(dir, { recursive: true, force: true }); }
}

test('a clean page passes', async () => {
  const result = await scan({ 'index.html': good });
  assert.deepEqual(result.errors, []);
  assert.equal(result.productLinks, 1);
});

test('redirect parameter, missing rel and missing disclosure all fail', async () => {
  const codes = new Set((await scan({ 'index.html': bad })).errors.map((e) => e.code));
  for (const code of ['REDIRECT_DISABLED_PARAM', 'REDIRECT_DISABLED_PARAM_IN_SOURCE', 'MISSING_REL_SPONSORED', 'MISSING_DISCLOSURE']) assert.ok(codes.has(code), code);
});

test('a disclosure hidden only inside a script does not count', async () => {
  const page = `<script>const x="${DISCLOSURE}"</script><a rel="sponsored" href="https://www.amazon.com/dp/B08N5WRWNW?tag=xelarindo-20">x</a>`;
  assert.ok((await scan({ 'a.html': page })).errors.some((e) => e.code === 'MISSING_DISCLOSURE'));
});

test('excluded paths are not scanned and a missing scan root is an error', async () => {
  assert.deepEqual((await scan({ 'notes.test.js': bad }, { exclude: ['*.test.js'] })).errors, []);
  const missing = await runGuard({ roots: ['does-not-exist'], baseDir: tmpdir() });
  assert.equal(missing.errors[0].code, 'SCAN_ROOT_MISSING');
});
