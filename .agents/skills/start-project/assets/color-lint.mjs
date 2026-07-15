#!/usr/bin/env node

import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const HELP = `color-lint — verify declared foreground/background color pairs

Usage:
  node scripts/color-lint.mjs <color-pairs.json>
  node scripts/color-lint.mjs <color-pairs.json> --json

Exit codes:
  0  every declared pair passes
  1  one or more declared pairs fail
  2  invalid input or command usage
`;

class InputError extends Error {}

function isObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function normalizeHex(value) {
  if (typeof value !== 'string') {
    throw new InputError(`expected a hex color, got ${JSON.stringify(value)}`);
  }

  const match = value.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!match) {
    throw new InputError(`expected #RGB or #RRGGBB, got ${JSON.stringify(value)}`);
  }

  const digits = match[1].length === 3
    ? [...match[1]].map(character => character + character).join('')
    : match[1];
  return `#${digits.toLowerCase()}`;
}

function toLinear(channel) {
  const value = channel / 255;
  return value <= 0.04045
    ? value / 12.92
    : ((value + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex) {
  const normalized = normalizeHex(hex);
  const channels = [
    normalized.slice(1, 3),
    normalized.slice(3, 5),
    normalized.slice(5, 7),
  ].map(channel => Number.parseInt(channel, 16));
  const [red, green, blue] = channels.map(toLinear);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrastRatio(foreground, background) {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseToken(name, value) {
  if (typeof value === 'string') {
    return { default: normalizeHex(value) };
  }
  if (!isObject(value)) {
    throw new InputError(`token ${JSON.stringify(name)} must be a hex color or an object with light/dark colors`);
  }

  const allowed = new Set(['light', 'dark']);
  const unknownKeys = Object.keys(value).filter(key => !allowed.has(key));
  if (unknownKeys.length > 0) {
    throw new InputError(`token ${JSON.stringify(name)} has unknown fields: ${unknownKeys.join(', ')}`);
  }
  if (value.light === undefined && value.dark === undefined) {
    throw new InputError(`token ${JSON.stringify(name)} must declare light, dark, or both`);
  }

  const parsed = {};
  if (value.light !== undefined) parsed.light = normalizeHex(value.light);
  if (value.dark !== undefined) parsed.dark = normalizeHex(value.dark);
  return parsed;
}

function parsePair(pair, index) {
  if (!isObject(pair)) {
    throw new InputError(`pair ${index + 1} must be an object`);
  }

  const allowed = new Set(['label', 'foreground', 'background', 'minimum']);
  const unknownKeys = Object.keys(pair).filter(key => !allowed.has(key));
  if (unknownKeys.length > 0) {
    throw new InputError(`pair ${index + 1} has unknown fields: ${unknownKeys.join(', ')}`);
  }

  const foreground = pair.foreground;
  const background = pair.background;
  const label = pair.label ?? `${foreground} on ${background}`;
  const minimum = pair.minimum ?? 4.5;

  if (typeof foreground !== 'string' || foreground.length === 0) {
    throw new InputError(`pair ${index + 1} needs a foreground token name`);
  }
  if (typeof background !== 'string' || background.length === 0) {
    throw new InputError(`pair ${index + 1} needs a background token name`);
  }
  if (typeof label !== 'string' || label.length === 0) {
    throw new InputError(`pair ${index + 1} label must be a non-empty string`);
  }
  if (typeof minimum !== 'number' || !Number.isFinite(minimum) || minimum < 1 || minimum > 21) {
    throw new InputError(`pair ${index + 1} minimum must be a number from 1 through 21`);
  }

  return { foreground, background, label, minimum };
}

function resolveModes(foreground, background) {
  const modes = new Set();
  for (const token of [foreground, background]) {
    if (token.light !== undefined) modes.add('light');
    if (token.dark !== undefined) modes.add('dark');
  }
  return modes.size === 0 ? ['default'] : [...modes];
}

function resolveToken(token, name, mode) {
  if (token.default !== undefined) return token.default;
  if (token[mode] !== undefined) return token[mode];
  throw new InputError(`token ${JSON.stringify(name)} has no ${mode} value required by a declared pair`);
}

export function lintManifest(manifest) {
  if (!isObject(manifest)) throw new InputError('manifest must be a JSON object');
  if (!isObject(manifest.tokens) || Object.keys(manifest.tokens).length === 0) {
    throw new InputError('manifest.tokens must contain at least one named color');
  }
  if (!Array.isArray(manifest.pairs) || manifest.pairs.length === 0) {
    throw new InputError('manifest.pairs must declare at least one foreground/background pair');
  }

  const tokens = new Map(
    Object.entries(manifest.tokens).map(([name, value]) => [name, parseToken(name, value)]),
  );
  const pairs = manifest.pairs.map(parsePair);
  const checks = [];

  for (const pair of pairs) {
    const foreground = tokens.get(pair.foreground);
    const background = tokens.get(pair.background);
    if (!foreground) throw new InputError(`pair ${JSON.stringify(pair.label)} references unknown token ${JSON.stringify(pair.foreground)}`);
    if (!background) throw new InputError(`pair ${JSON.stringify(pair.label)} references unknown token ${JSON.stringify(pair.background)}`);

    for (const mode of resolveModes(foreground, background)) {
      const foregroundHex = resolveToken(foreground, pair.foreground, mode);
      const backgroundHex = resolveToken(background, pair.background, mode);
      const ratio = contrastRatio(foregroundHex, backgroundHex);
      checks.push({
        ...pair,
        mode,
        foregroundHex,
        backgroundHex,
        ratio,
        pass: ratio >= pair.minimum,
      });
    }
  }

  return {
    passed: checks.every(check => check.pass),
    checks,
    summary: {
      passed: checks.filter(check => check.pass).length,
      failed: checks.filter(check => !check.pass).length,
      total: checks.length,
    },
  };
}

function formatRatio(value) {
  return `${value.toFixed(2)}:1`;
}

function formatHuman(result) {
  const lines = [];
  for (const check of result.checks) {
    const status = check.pass ? 'PASS' : 'FAIL';
    const mode = check.mode === 'default' ? '' : ` [${check.mode}]`;
    lines.push(`${status} ${check.label}${mode}`);
    lines.push(`     ${check.foregroundHex} on ${check.backgroundHex}: ${formatRatio(check.ratio)} (minimum ${check.minimum}:1)`);
  }
  lines.push('');
  lines.push(`${result.summary.passed}/${result.summary.total} checks passed; ${result.summary.failed} failed.`);
  return `${lines.join('\n')}\n`;
}

function parseArguments(argv) {
  if (argv.includes('--help') || argv.includes('-h')) return { help: true };
  const json = argv.includes('--json');
  const positional = argv.filter(argument => !argument.startsWith('--'));
  const unknownFlags = argv.filter(argument => argument.startsWith('--') && argument !== '--json');
  if (unknownFlags.length > 0) throw new InputError(`unknown option: ${unknownFlags[0]}`);
  if (positional.length !== 1) throw new InputError('expected exactly one color-pairs.json path');
  return { help: false, json, file: positional[0] };
}

export async function runCli(argv, io = process) {
  let options;
  try {
    options = parseArguments(argv);
  } catch (error) {
    io.stderr.write(`color-lint: ${error.message}\n\n${HELP}`);
    return 2;
  }

  if (options.help) {
    io.stdout.write(HELP);
    return 0;
  }

  try {
    const source = await readFile(options.file, 'utf8');
    const manifest = JSON.parse(source);
    const result = lintManifest(manifest);
    io.stdout.write(options.json
      ? `${JSON.stringify(result, null, 2)}\n`
      : formatHuman(result));
    return result.passed ? 0 : 1;
  } catch (error) {
    const detail = error instanceof SyntaxError ? `invalid JSON: ${error.message}` : error.message;
    io.stderr.write(`color-lint: ${detail}\n`);
    return 2;
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  process.exitCode = await runCli(process.argv.slice(2));
}
