import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const PATTERNS = join(ROOT, 'patterns');
const NON_CARD_FILES = new Set(['GOVERNANCE.md', 'README.md', '_template.md']);
const REQUIRED_METADATA = [
  'Applicability',
  'Problem',
  'Risk prevented',
  'Cost',
  'Shelf life',
  'Evidence',
  'Last reviewed',
  'Review trigger',
];
const REQUIRED_SECTIONS = [
  'Choose when',
  'Avoid when',
  'Core contract',
  'Minimal implementation',
  'Failure modes',
  'Verification',
  'References',
];

function cardFiles() {
  return readdirSync(PATTERNS)
    .filter(name => name.endsWith('.md') && !NON_CARD_FILES.has(name))
    .sort();
}

function readPattern(name) {
  return readFileSync(join(PATTERNS, name), 'utf8');
}

function escapeRegularExpression(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function metadataValue(source, field) {
  const escaped = escapeRegularExpression(field);
  return source.match(new RegExp(`^\\| \\*\\*${escaped}\\*\\* \\| (.+) \\|$`, 'm'))?.[1].trim();
}

test('every pattern card carries reviewable governance metadata', () => {
  const files = cardFiles();
  assert.ok(files.length > 0, 'expected at least one pattern card');

  for (const file of files) {
    const source = readPattern(file);
    for (const field of REQUIRED_METADATA) {
      assert.ok(metadataValue(source, field), `${file} is missing non-empty ${field} metadata`);
    }
    assert.match(
      metadataValue(source, 'Last reviewed'),
      /^\d{4}-\d{2}-\d{2}$/,
      `${file} Last reviewed must use YYYY-MM-DD`,
    );
    for (const section of REQUIRED_SECTIONS) {
      assert.match(source, new RegExp(`^## ${escapeRegularExpression(section)}$`, 'm'), `${file} is missing ## ${section}`);
    }
  }
});

test('the pattern index links every card', () => {
  const index = readPattern('README.md');
  for (const file of cardFiles()) {
    assert.match(index, new RegExp(`\\]\\(${escapeRegularExpression(file)}\\)`), `${file} is missing from patterns/README.md`);
  }
});

test('the template and governance document define the shelf-life contract', () => {
  const template = readPattern('_template.md');
  const governance = readPattern('GOVERNANCE.md');

  for (const field of REQUIRED_METADATA) {
    assert.ok(metadataValue(template, field), `_template.md is missing ${field}`);
  }
  for (const layer of [
    'Enduring invariant',
    'Stable outcome contract',
    'Evidence-backed heuristic',
    'Current-model scaffold',
  ]) {
    assert.match(governance, new RegExp(escapeRegularExpression(layer)), `GOVERNANCE.md is missing ${layer}`);
  }
});
