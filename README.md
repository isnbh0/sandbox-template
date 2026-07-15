# Sandbox Template

A place to turn ideas into small, independent projects with a coding agent.
You can describe what you want in ordinary language; you do not need to choose
the technology or know terminal commands.

**Need your own copy?** Follow [SETUP.md](SETUP.md), or give its link to a
coding agent and say, “Set this up for me.”

## Start here

1. Open this folder in your coding agent.
2. Send a message like this:

   > Help me start a new project. I want to **[describe your idea]**. Ask me one
   > short question at a time, build the smallest useful version, and show me
   > how to use it.

3. Answer the questions. The agent will create the project under `projects/`,
   verify it, and explain how to open it.

Useful follow-ups:

- “Show me the current project.”
- “Change **[describe the result you want]**.”
- “Explain what changed without technical jargon.”
- “Check that everything still works.”
- “Undo only the changes from my last request.”

See the [project index](projects/README.md) for everything currently in this
sandbox.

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

To run them automatically on commits:

```sh
uv tool install pre-commit
pre-commit install
```

Repository conventions live in [AGENTS.md](AGENTS.md).
Reusable workflows follow the open Agent Skills format under `.agents/skills/`;
runtime-specific discovery paths are symlinks to the same canonical files.

## License

Mozilla Public License 2.0. See [LICENSE](LICENSE).
