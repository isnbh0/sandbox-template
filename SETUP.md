# Set Up Your Sandbox

This repository is a template, not a software package. Setting it up means
creating an independent copy where you can make projects without changing the
template repository.

You can follow these steps yourself or give this page's link to a coding agent
and say, “Set this up for me.” The agent needs file and terminal access; an
ordinary chat without those capabilities cannot install files on your device.

These steps use the latest version of the template. A link pinned to an older
commit may not describe the latest version.

## 1. Choose the copy

Choose a short name and a new folder. If either was not provided, ask for it.
Do not overwrite an existing folder or place this sandbox inside an unrelated
project.

Choose one destination, asking one short question at a time if needed:

- **Private GitHub copy:** backed up and available from other devices.
- **Local-only copy:** stored only in the chosen local location.

Creating a GitHub repository changes an external account. Do it only with the
user's approval, and default to private rather than public.

## 2. Create the copy

`<owner>/<template>` below means the GitHub repository containing this file.

### Private GitHub copy

Use this route when GitHub CLI is installed and signed in, and this repository
is configured as a GitHub template:

```sh
gh repo create <name> --private --template <owner>/<template> --clone
```

This creates and clones a new repository owned by the user. Do not create a
fork or keep the template repository as the new copy's writable remote.

### Local-only copy

Use this route when GitHub access is unavailable or the user wants no remote
repository:

```sh
git clone <template-url> <name>
git -C <name> remote remove origin
```

Remove `origin` only from the newly created copy. Tell the user that this copy
is not backed up or connected to GitHub.

## 3. Verify the copy

Before reporting success, confirm that:

- the new folder is an independent Git repository;
- `origin` points to the user's repository, or no `origin` exists for a
  local-only copy;
- `AGENTS.md` exists;
- `CLAUDE.md` and `GEMINI.md` open the same instructions as `AGENTS.md`;
- `.claude/skills/start-project/SKILL.md` resolves to the canonical workflow
  under `.agents/skills/`;
- no project dependencies or global development tools were installed.

Some Windows Git configurations check out symlinks as small text files. If the
compatibility paths do not resolve and symlinks cannot be enabled safely, copy
`AGENTS.md` to `CLAUDE.md` and `GEMINI.md`, and copy `.agents/skills/` to
`.claude/skills/`. Explain that these fallback copies must be refreshed when
their canonical files change.

The repository itself needs no package installation. Install pnpm only when a
JavaScript project needs it, and uv only when Python or the optional root checks
need it.

## 4. Open the new workspace

Open the new folder as the active workspace and start a new task or session so
the repository instructions and workflows are discovered.

Then send:

> Help me start a new project. Ask only if a missing answer would materially
> change what you build; otherwise create a coherent first version and show me
> how to use it.

Setup is complete when the new workspace is open—not merely when its folder has
been cloned.

## Troubleshooting

- **The template command is rejected:** confirm that the source repository is
  configured as a GitHub template, or use the local-only route.
- **GitHub asks for authentication:** let the user sign in, or use the
  local-only route. Never request or expose their credentials.
- **The destination already exists:** stop and choose another name or location;
  do not merge or delete existing files.
- **The link or clone cannot be reached:** report the network or access problem;
  do not claim that setup succeeded.

Independent copies do not receive later template updates automatically. This
copy also includes the template's [Mozilla Public License 2.0](LICENSE); review
the license before publishing work from the repository.
