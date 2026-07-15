# Knowledge governance

This repository curates expert judgment without turning it into a fixed product
classifier or assembly system. Rules are enforced according to the kind of
knowledge they contain and how long that knowledge is expected to remain useful.

This is maintainer and coding-agent guidance. Do not expose these labels or the
internal pattern-selection process to novice users.

## Knowledge layers

| Layer | Contains | Treatment |
| --- | --- | --- |
| **Enduring invariant** | User authority, privacy, platform constraints, project boundaries, trust boundaries, and high-stakes limits | Keep short and prominent. Require compliance or a material clarification. |
| **Stable outcome contract** | Observable behavior such as a successful build, completed primary task, safe recovery, keyboard use, and narrow-width reflow | Verify the outcome. Allow the implementation and test tool to change. |
| **Evidence-backed heuristic** | Conditional product or engineering advice supported by recurring failures, standards, research, or evaluation results | Store as a pattern with triggers, counterindications, evidence, and review metadata. |
| **Current-model scaffold** | Prompt wording, routing vocabulary, question cadence, decomposition, stack defaults, and tool-specific instructions | Version and evaluate. Keep while it improves results; give it a retirement condition. |
| **Example or inspiration** | Archetypes, reference projects, worked combinations, and failure stories | Retrieve for ideas and coverage. Never require imitation. |

A rule can be useful today without being permanent. Classification makes its
shelf life visible; it is not an instruction to delete model-dependent guidance
immediately.

## Rule admission test

Add a rule or pattern to the default path only when all applicable questions
have good answers:

1. What recurring costly failure or external constraint does it address?
2. What observable signal tells an agent that it applies?
3. Does it materially affect behavior, safety, recovery, architecture, or
   verification?
4. Do capable baseline models still miss it often enough for explicit guidance
   to improve representative results?
5. When does the guidance become unnecessary, harmful, or excessive?
6. Can the claimed improvement be observed or tested?
7. Which knowledge layer owns it, and what should trigger review or retirement?

Rules with neither an external-risk rationale nor demonstrated evaluation lift
do not belong in the default path.

## Pattern contract

A pattern is a conditional critique resource, not a product template. Each card
must state:

- the observable signals that justify retrieving it;
- the costly failure it is meant to prevent;
- counterindications and implementation cost;
- the smallest behavior that satisfies it;
- acceptance probes, including material unhappy paths;
- evidence, last review date, shelf-life class, and review trigger.

Patterns may compose, but composition does not justify feature accumulation.
Start from the smallest coherent experience and use each card only to correct a
relevant weakness.

## Current rule inventory

This inventory records the present direction. It is not a substitute for the
source files or for evaluation evidence.

| Rule family | Current home | Layer | Direction |
| --- | --- | --- | --- |
| Match the user's language; ask only consequential questions | `AGENTS.md`, `start-project/SKILL.md` | Enduring invariant | Keep. Make question cadence adaptive rather than always serial. |
| Permission before publishing, deletion, external messages, spending, or account changes | `AGENTS.md`, `start-project/SKILL.md` | Enduring invariant | Keep as a hard authority boundary. |
| Self-contained `projects/<name>/` directories and secrets discipline | `AGENTS.md`, `.gitignore` | Enduring invariant | Keep and verify repository hygiene. |
| TypeScript, Vite, pnpm, and `vanilla-ts` defaults | `AGENTS.md`, `start-project/SKILL.md` | Current-model scaffold | Retain as a versioned static-web profile; re-test when the supported model or scaffold changes. |
| Prefer native browser features and the smallest coherent version | `AGENTS.md`, `start-project/SKILL.md` | Evidence-backed heuristic | Keep with counterindications; do not treat minimalism as permission to omit costly failure handling. |
| Strict types and validation of stored, imported, URL, and API data | `AGENTS.md`, pattern cards | Enduring invariant and stable outcome | Keep; verify boundaries rather than prescribing one validation library. |
| Named format and lint commands in every quality manifest | `start-project/SKILL.md`, quality runner | Current-model scaffold and proxy | Rebalance toward build, behavior, and risk-selected acceptance evidence. |
| Semantic HTML, labels, keyboard use, focus, and non-color-only meaning | `start-project/SKILL.md` | Stable outcome contract | Keep the outcomes and verify them in the rendered app. |
| Manual `color-pairs.json` plus a five-run correction cap | `start-project` assets and skill | Current tooling | Replace the duplicated manifest and arbitrary attempt count with rendered evidence. |
| Local browser persistence guidance | `local-browser-persistence.md` | Evidence-backed heuristic | Keep; scale migration and recovery work to the cost of data loss. |
| URL-addressable state guidance | `url-addressable-state.md` | Evidence-backed heuristic and stable outcome | Keep; it captures non-obvious privacy and browser-history behavior. |
| Dual-lane structured input guidance | `dual-lane-structured-input.md` | Evidence-backed heuristic and stable outcome | Keep the canonical-model, atomic-import, and recovery contract; avoid mandatory library choices. |
| Pattern names and selection rationale in novice handoffs | `AGENTS.md`, `patterns/README.md` | Internal process leakage | Remove. Describe only user-visible behavior, tradeoffs, and limitations unless asked. |
| Project README and index updates | `start-project/SKILL.md` | Stable user outcome plus current bookkeeping | Keep discoverability; automate or verify duplicated metadata over time. |
| Symlink compatibility and Windows fallback copies | `SETUP.md` | Current platform scaffold | Keep the compatibility insight; prefer detection and tooling over copied files that drift. |
| Turn-level undo promise without a checkpoint mechanism | `README.md` | Unsupported promise | Remove until independently reliable checkpoints exist. |

## Review and retirement

Review current-model scaffolding when the supported model, agent harness, or
project baseline changes. Compare a capable agent with only invariants and tools
against the same agent with the scaffold added. Use held-out novice prompts,
multiple trials, and final application behavior rather than pattern usage or
implementation shape.

Retire or demote a scaffold when it no longer produces meaningful reliability
lift, when its cost exceeds its benefit, or when it begins anchoring otherwise
valid solutions. Preserve the outcome contract and relevant failure knowledge
even when the original mechanism is removed.
