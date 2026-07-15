import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

const RUNNER = new URL('../tools/run-project-quality.mjs', import.meta.url);

function withRepository(callback) {
  const root = mkdtempSync(join(tmpdir(), 'project-quality-'));
  mkdirSync(join(root, 'projects'));
  try {
    callback(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

function makeProject(root, name, commands, extraFiles = {}) {
  const project = join(root, 'projects', name);
  mkdirSync(project, { recursive: true });
  if (commands !== null) {
    writeFileSync(join(project, '.quality-gate.json'), JSON.stringify({ commands }));
  }
  for (const [path, contents] of Object.entries(extraFiles)) {
    writeFileSync(join(project, path), contents);
  }
}

function command(name, exit = 0) {
  return { name, run: [process.execPath, '-e', `process.exit(${exit})`] };
}

function run(root, ...args) {
  return spawnSync(process.execPath, [RUNNER.pathname, `--root=${root}`, ...args], {
    encoding: 'utf8',
  });
}

test('runs the changed project quality gate', () => {
  withRepository(root => {
    makeProject(root, 'web', [command('format'), command('lint')]);
    const result = run(root, 'projects/web/src/main.js');
    assert.equal(result.status, 0);
    assert.match(result.stdout, /✓ format/);
    assert.match(result.stdout, /✓ lint/);
  });
});

test('propagates a quality command failure', () => {
  withRepository(root => {
    makeProject(root, 'web', [command('format'), command('lint', 1)]);
    const result = run(root, 'projects/web/src/main.js');
    assert.equal(result.status, 1);
    assert.match(result.stdout, /lint failed with exit 1/);
  });
});

test('rejects a changed project without a quality manifest', () => {
  withRepository(root => {
    makeProject(root, 'web', null);
    const result = run(root, 'projects/web/src/main.js');
    assert.equal(result.status, 2);
    assert.match(result.stderr, /has no \.quality-gate\.json/);
  });
});

test('requires typecheck for TypeScript and colors when a color manifest exists', () => {
  withRepository(root => {
    makeProject(root, 'web', [command('format'), command('lint')], {
      'tsconfig.app.json': '{}',
      'color-pairs.json': '{}',
    });
    const result = run(root, 'projects/web/src/main.ts');
    assert.equal(result.status, 2);
    assert.match(result.stderr, /typecheck, colors/);
  });
});

test('requires tests when package.json defines a test script', () => {
  withRepository(root => {
    makeProject(root, 'web', [command('format'), command('lint')], {
      'package.json': JSON.stringify({ scripts: { test: 'node --test' } }),
    });
    const result = run(root, 'projects/web/src/main.js');
    assert.equal(result.status, 2);
    assert.match(result.stderr, /missing required commands: test/);
  });
});

test('--all discovers and runs every project directory', () => {
  withRepository(root => {
    makeProject(root, 'one', [command('format'), command('lint')]);
    makeProject(root, 'two', [command('format'), command('lint')]);
    const result = run(root, '--all');
    assert.equal(result.status, 0);
    assert.match(result.stdout, /projects\/one/);
    assert.match(result.stdout, /projects\/two/);
  });
});
