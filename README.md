# Sandbox Template

A place to turn ideas into small, independent projects with a coding agent.
You can describe what you want in ordinary language; you do not need to choose
the technology or know terminal commands.

**Need your own copy?** Follow [SETUP.md](SETUP.md), or give its link to a
coding agent and say, “Set this up for me.”

## Start here

1. Open this folder in your coding agent.
2. Send a message like this:

   > Help me start a new project. I want to **[describe your idea]**. Ask only
   > if a missing answer would materially change what you build, then create a
   > coherent first version and show me how to use it.

3. Answer any consequential question that comes up. The agent will create the
   project under `projects/`, verify it, and explain how to open it.

Useful follow-ups:

- “Show me the current project.”
- “Change **[describe the result you want]**.”
- “Explain what changed without technical jargon.”
- “Check that everything still works.”
- “Save a checkpoint before the next change.”
- “Return this project to the last checkpoint.”

See the [project index](projects/README.md) for everything currently in this
sandbox.

## Pattern zoo

The [pattern zoo](patterns/README.md) is a small catalog of optional design
recipes for coding agents and people. Each card says when a pattern earns its
complexity, when to avoid it, and how to verify it. The catalog is guidance,
not a list of features every project should include.

## Technical setup

You need Git and [pnpm](https://pnpm.io/installation). pnpm supports Windows,
macOS, and Linux; its maintainers recommend npm or Corepack on Windows. Install
[uv](https://docs.astral.sh/uv/) only when using Python or the optional root
checks.

To create the default TypeScript/Vite project manually:

```sh
pnpm create vite projects/my-project --template vanilla-ts
cd projects/my-project
pnpm install
pnpm dev
```

Projects are self-contained; this repository is intentionally not a JavaScript
workspace. Commit each project's lockfile.

For a standalone Python script with dependencies:

```sh
uv run --with rich projects/my-script.py
```

Run the optional root hygiene checks with:

```sh
uvx pre-commit run --all-files
```

To install the commit gate:

```sh
uv tool install pre-commit
pre-commit install
```

The gate runs repository hygiene checks, tests the reusable template tools when
they change, and runs `.quality-gate.json` for every changed project. A
TypeScript project's gate normally checks formatting, lint, strict types,
tests, and custom color contrast. Each project owns its dependencies and exact
commands.

Run every project gate without committing:

```sh
node tools/run-project-quality.mjs --all
```

Repository conventions live in [AGENTS.md](AGENTS.md).
Reusable workflows follow the open Agent Skills format under `.agents/skills/`;
runtime-specific discovery paths are symlinks to the same canonical files.
The start-project workflow also carries a zero-dependency color contrast
checker. Visual projects with custom colors receive their own copy and a small
manifest of the foreground/background pairs they render; the agent corrects
failing combinations before handoff.

To verify the reusable tools and pattern governance:

```sh
node --test .agents/skills/start-project/tests/color-lint.test.mjs tests/project-quality.test.mjs tests/pattern-governance.test.mjs
```

## License

Mozilla Public License 2.0. See [LICENSE](LICENSE).
