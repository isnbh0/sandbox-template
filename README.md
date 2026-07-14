# Sandbox Template

A small, reusable repository for independent experiments and mini-projects.

## Requirements

- Git
- Node.js supported by the Vite version used by a project
- [pnpm](https://pnpm.io/installation)
- [uv](https://docs.astral.sh/uv/) when using Python or the optional root checks

pnpm supports Windows, macOS, and Linux. On Windows, its maintainers recommend
installing it through npm or Corepack.

## Start a project

Projects are self-contained; the repository is intentionally not a JavaScript
workspace.

```sh
pnpm create vite projects/my-project --template vanilla-ts
cd projects/my-project
pnpm install
pnpm dev
```

Use another TypeScript Vite template only when the project needs its framework.
Commit each project's lockfile.

For a standalone Python script with dependencies:

```sh
uv run --with rich projects/my-script.py
```

## Optional hygiene checks

```sh
uvx pre-commit run --all-files
```

To run them automatically on commits, install `pre-commit` as a tool and then
install its Git hook:

```sh
uv tool install pre-commit
pre-commit install
```

## Layout

```text
projects/
  <project>/
```

See [AGENTS.md](AGENTS.md) for repository conventions.

## License

Mozilla Public License 2.0. See [LICENSE](LICENSE).
