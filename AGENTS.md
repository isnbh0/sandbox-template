# Sandbox Repository

This repository contains independent experiments and mini-projects under
`projects/`. Keep the root small and reusable.

## Project boundaries

- Put all work in `projects/<name>/`.
- Treat each project as self-contained: its own dependencies, lockfile, scripts,
  README, tests, and optional nested `AGENTS.md`.
- Do not add a root JavaScript workspace or couple projects unless explicitly
  requested.
- Do not change unrelated projects.

## Defaults

- Start web projects with TypeScript, Vite, and pnpm.
- Prefer the `vanilla-ts` Vite template and native browser features. Add a UI
  framework only when the project requires one.
- Keep TypeScript strict. Avoid `any`; validate data at trust boundaries.
- Commit `pnpm-lock.yaml`. Never commit `node_modules/` or build output.
- Put repeatable commands in the project's `package.json` and document the
  commands people need in its README.

Create the default web project with:

```sh
pnpm create vite projects/<name> --template vanilla-ts
```

## Python

- Use uv for Python dependencies and execution; do not use bare `pip`.
- Run standalone scripts with explicit ephemeral dependencies, for example:
  `uv run --with rich projects/example.py`.
- A full Python project may own a `pyproject.toml` and `uv.lock`; run its commands
  with `uv run`.

## Workflow

1. Read the target project's README and nearest `AGENTS.md` before editing.
2. Reuse what already exists and make the smallest change that solves the task.
3. Keep secrets out of Git. Commit `.env.example`, never `.env`.
4. Run the project's relevant format, lint, typecheck, test, and build commands.
5. For non-trivial new logic, leave one small runnable check behind.
6. Update the project README when setup, commands, behavior, or status changes.

Run root hygiene checks with:

```sh
uvx pre-commit run --all-files
```

Project-specific tooling belongs inside that project, not at the repository root.
