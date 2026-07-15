import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

import { contrastRatio, lintManifest } from '../assets/color-lint.mjs';

const CLI = new URL('../assets/color-lint.mjs', import.meta.url);

function runCli(manifest, ...args) {
  const directory = mkdtempSync(join(tmpdir(), 'color-lint-'));
  const file = join(directory, 'color-pairs.json');
  writeFileSync(file, JSON.stringify(manifest));
  const result = spawnSync(process.execPath, [CLI.pathname, file, ...args], { encoding: 'utf8' });
  rmSync(directory, { recursive: true, force: true });
  return result;
}

test('black on white has a 21:1 contrast ratio', () => {
  assert.equal(contrastRatio('#000', '#ffffff'), 21);
});

test('a passing declared pair exits cleanly', () => {
  const result = runCli({
    tokens: { text: '#222222', page: '#ffffff' },
    pairs: [{ foreground: 'text', background: 'page', minimum: 4.5 }],
  });
  assert.equal(result.status, 0);
  assert.match(result.stdout, /1\/1 checks passed/);
});

test('a failed declared pair exits one even when it narrowly misses', () => {
  const result = runCli({
    tokens: { text: '#777777', page: '#ffffff' },
    pairs: [{ foreground: 'text', background: 'page', minimum: 4.5 }],
  });
  assert.equal(result.status, 1);
  assert.match(result.stdout, /FAIL text on page/);
});

test('light and dark values are checked independently', () => {
  const result = lintManifest({
    tokens: {
      text: { light: '#111111', dark: '#666666' },
      page: { light: '#ffffff', dark: '#000000' },
    },
    pairs: [{ label: 'Body', foreground: 'text', background: 'page', minimum: 4.5 }],
  });
  assert.equal(result.checks.length, 2);
  assert.equal(result.checks[0].mode, 'light');
  assert.equal(result.checks[0].pass, true);
  assert.equal(result.checks[1].mode, 'dark');
  assert.equal(result.checks[1].pass, false);
});

test('a mode-independent token can pair with a themed token', () => {
  const result = lintManifest({
    tokens: {
      text: '#ffffff',
      action: { light: '#000000', dark: '#111111' },
    },
    pairs: [{ foreground: 'text', background: 'action' }],
  });
  assert.equal(result.checks.length, 2);
  assert.equal(result.passed, true);
});

test('an empty pair list is an input error', () => {
  const result = runCli({ tokens: { text: '#000000' }, pairs: [] });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /must declare at least one/);
});

test('an unknown token is an input error', () => {
  const result = runCli({
    tokens: { text: '#000000' },
    pairs: [{ foreground: 'text', background: 'missing' }],
  });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /unknown token/);
});

test('a misspelled pair field is an input error instead of silently using a default', () => {
  const result = runCli({
    tokens: { text: '#777777', page: '#ffffff' },
    pairs: [{ foreground: 'text', background: 'page', minimun: 3 }],
  });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /unknown fields: minimun/);
});

test('--json returns machine-readable results and preserves failure status', () => {
  const result = runCli({
    tokens: { text: '#999999', page: '#ffffff' },
    pairs: [{ foreground: 'text', background: 'page' }],
  }, '--json');
  assert.equal(result.status, 1);
  const output = JSON.parse(result.stdout);
  assert.equal(output.passed, false);
  assert.equal(output.summary.failed, 1);
});
