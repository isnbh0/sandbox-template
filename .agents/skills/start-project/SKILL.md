---
name: start-project
description: Start a new self-contained project from a rough idea through a brief plain-language interview, scoped first version, implementation, preview, verification, README, and project-index update. Use when a user asks to start, create, or build a new project, app, site, tool, experiment, or script, especially when the idea is non-technical or still fuzzy.
---

# Start a project

Turn the user's desired outcome into the smallest useful working project.

## 1. Understand the idea

Read the repository instructions, inspect `projects/README.md`, and check for a
conflicting project path.

Ask only questions whose answers materially change the result. Ask one short
plain-language question at a time and skip anything the user already answered.
Usually establish:

- what the user wants to accomplish and for whom;
- the essential first-version behavior;
- an example, tone, or visual direction when relevant;
- important exclusions or constraints;
- what the user expects to see when it works.

Do not ask the user to choose a framework, package, or architecture unless that
choice changes the product they receive. Make reversible technical decisions
using the repository defaults.

## 2. Set the first-version boundary

Briefly state the proposed project name, outcome, first-version scope, notable
exclusions, and how success will be checked. Resolve only consequential
ambiguity; otherwise proceed without another approval round.

Use a short kebab-case directory name under `projects/`. Never overwrite an
existing path.

## 3. Create and build

For a browser project, default to the smallest suitable TypeScript/Vite setup
with pnpm. Prefer `vanilla-ts` and native browser features unless the requested
experience benefits materially from a framework:

```sh
pnpm create vite projects/<name> --template vanilla-ts --no-interactive
```

For Python, use uv. Run standalone scripts with explicit dependencies such as
`uv run --with rich projects/<name>/script.py`; let a full Python project own
its `pyproject.toml` and `uv.lock`.

Keep all dependencies and tooling inside the project. Implement one coherent,
useful slice rather than speculative features. Preserve accessibility basics,
validate untrusted input, and never place secrets in tracked files.

Give the project a concise README covering:

- what it is;
- how a person uses or opens it;
- the development and verification commands;
- its current status and known limitation, if any.

## 4. Verify

Install dependencies with the project's package manager. Run every relevant
format, lint, typecheck, test, and build command the project defines. Leave one
small runnable check for non-trivial new logic.

For a visual project, launch it and inspect the result when the active runtime
provides a preview or browser capability. Otherwise perform the strongest local
check available and explain how the user can open it. Fix visible errors and
obvious usability problems before handoff.

## 5. Hand off

Replace the `_None yet_` row or add one row in `projects/README.md` with the
project link, one-sentence purpose, status, and simplest opening instruction.
Update the index later only when the project is renamed or archived.

Tell the user in plain language:

- what now works;
- how to see or use it;
- what verification passed;
- any meaningful limitation or deferred request.

Do not publish, deploy, send messages, spend money, or alter an external account
without explicit approval. Do not create a Git commit unless requested.
