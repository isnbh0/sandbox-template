#!/usr/bin/env node

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const HELP = `run-project-quality — run project-owned quality gates

Usage:
  node tools/run-project-quality.mjs <changed-file>...
  node tools/run-project-quality.mjs --all

Each changed projects/<name>/ directory must contain .quality-gate.json.
`;

class GateError extends Error {}

function isObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseArguments(argv) {
  if (argv.includes('--help') || argv.includes('-h')) return { help: true };
  const all = argv.includes('--all');
  const rootArgument = argv.find(argument => argument.startsWith('--root='));
  const unknown = argv.find(argument => argument.startsWith('--')
    && argument !== '--all'
    && !argument.startsWith('--root='));
  if (unknown) throw new GateError(`unknown option: ${unknown}`);
  return {
    help: false,
    all,
    root: resolve(rootArgument ? rootArgument.slice('--root='.length) : process.cwd()),
    files: argv.filter(argument => !argument.startsWith('--')),
  };
}

function projectNamesFromFiles(files) {
  const names = new Set();
  for (const file of files) {
    const normalized = file.replaceAll('\\', '/').replace(/^\.\//, '');
    const match = normalized.match(/^projects\/([^/]+)\//);
    if (match) names.add(match[1]);
  }
  return names;
}

function allProjectNames(root) {
  const projects = resolve(root, 'projects');
  if (!existsSync(projects)) return new Set();
  return new Set(readdirSync(projects).filter(name => {
    const path = resolve(projects, name);
    return statSync(path).isDirectory();
  }));
}

function readJson(path, description) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    throw new GateError(`${description}: ${error.message}`);
  }
}

function requiredCommandNames(projectPath) {
  const required = new Set(['format', 'lint']);
  const hasTypeScriptConfig = readdirSync(projectPath)
    .some(name => /^tsconfig(?:\.[^.]+)*\.json$/.test(name));
  if (hasTypeScriptConfig) required.add('typecheck');
  if (existsSync(resolve(projectPath, 'color-pairs.json'))) required.add('colors');

  const packagePath = resolve(projectPath, 'package.json');
  if (existsSync(packagePath)) {
    const packageJson = readJson(packagePath, `${packagePath} is invalid`);
    if (isObject(packageJson.scripts) && typeof packageJson.scripts.test === 'string') {
      required.add('test');
    }
  }
  return required;
}

function loadGate(projectPath) {
  const path = resolve(projectPath, '.quality-gate.json');
  if (!existsSync(path)) {
    throw new GateError(`${projectPath} has no .quality-gate.json`);
  }
  const gate = readJson(path, `${path} is invalid`);
  if (!isObject(gate)) throw new GateError(`${path} must contain a JSON object`);

  const unknownTopLevel = Object.keys(gate).filter(key => key !== 'commands');
  if (unknownTopLevel.length > 0) {
    throw new GateError(`${path} has unknown fields: ${unknownTopLevel.join(', ')}`);
  }
  if (!Array.isArray(gate.commands) || gate.commands.length === 0) {
    throw new GateError(`${path} must declare at least one command`);
  }

  const names = new Set();
  const commands = gate.commands.map((command, index) => {
    if (!isObject(command)) throw new GateError(`${path} command ${index + 1} must be an object`);
    const unknown = Object.keys(command).filter(key => !['name', 'run'].includes(key));
    if (unknown.length > 0) {
      throw new GateError(`${path} command ${index + 1} has unknown fields: ${unknown.join(', ')}`);
    }
    if (typeof command.name !== 'string' || command.name.length === 0) {
      throw new GateError(`${path} command ${index + 1} needs a non-empty name`);
    }
    if (names.has(command.name)) throw new GateError(`${path} repeats command name ${JSON.stringify(command.name)}`);
    names.add(command.name);
    if (!Array.isArray(command.run) || command.run.length === 0
      || command.run.some(part => typeof part !== 'string' || part.length === 0)) {
      throw new GateError(`${path} command ${JSON.stringify(command.name)} run must be a non-empty string array`);
    }
    return { name: command.name, run: command.run };
  });

  const missing = [...requiredCommandNames(projectPath)].filter(name => !names.has(name));
  if (missing.length > 0) {
    throw new GateError(`${path} is missing required commands: ${missing.join(', ')}`);
  }
  return commands;
}

function runProject(projectPath, output) {
  const commands = loadGate(projectPath);
  output.write(`\nQuality gate: ${projectPath}\n`);
  for (const command of commands) {
    output.write(`  → ${command.name}\n`);
    const [executable, ...args] = command.run;
    const result = spawnSync(executable, args, {
      cwd: projectPath,
      stdio: 'inherit',
      shell: false,
    });
    if (result.error) {
      throw new GateError(`${command.name} could not start: ${result.error.message}`);
    }
    if (result.status !== 0) {
      output.write(`  ✗ ${command.name} failed with exit ${result.status}\n`);
      return false;
    }
    output.write(`  ✓ ${command.name}\n`);
  }
  return true;
}

export function run(argv, io = process) {
  let options;
  try {
    options = parseArguments(argv);
  } catch (error) {
    io.stderr.write(`project-quality: ${error.message}\n\n${HELP}`);
    return 2;
  }
  if (options.help) {
    io.stdout.write(HELP);
    return 0;
  }

  const names = options.all
    ? allProjectNames(options.root)
    : projectNamesFromFiles(options.files);
  let passed = true;
  try {
    for (const name of [...names].sort()) {
      const projectPath = resolve(options.root, 'projects', name);
      if (!existsSync(projectPath)) continue;
      passed = runProject(projectPath, io.stdout) && passed;
    }
  } catch (error) {
    io.stderr.write(`project-quality: ${error.message}\n`);
    return 2;
  }

  if (names.size === 0) io.stdout.write('No changed projects need a quality gate.\n');
  return passed ? 0 : 1;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  process.exitCode = run(process.argv.slice(2));
}
