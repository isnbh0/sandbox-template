# Pattern Zoo

This directory contains optional, requirement-driven recipes for recurring
product and implementation problems. A pattern is not a default merely because
it appears here.

## How coding agents should use this catalog

1. Start from the project's actual requirement and the simplest idiomatic
   implementation.
2. Scan the index for a matching trigger. Do not select a pattern by name or
   novelty alone.
3. Read the entire card, including **Avoid when** and **Failure modes**.
4. Use the pattern only when its benefits outweigh its stated cost in this
   project.
5. Use matching cards to critique and strengthen the emerging design, not to
   assemble a product from fixed labels.
6. In the handoff, describe only user-visible behavior, meaningful tradeoffs,
   and limitations in the user's language. Do not name internal patterns unless
   the user asks.

Project instructions and user decisions take precedence over this catalog.
When patterns combine, each must still have its own observable trigger and must
not justify speculative features.

## Index

| Pattern | Applicability | Consider it when | Usually avoid it when |
| --- | --- | --- | --- |
| [URL-addressable state](url-addressable-state.md) | Situational | A view must be shareable, bookmarkable, or navigable with Back and Forward | State is private, large, or merely needs to survive refresh |
| [Local browser persistence](local-browser-persistence.md) | Situational | A preference or draft should survive refresh on one device | Data must be shared, authoritative, secret, or cross-device |
| [Dual-lane structured input](dual-lane-structured-input.md) | Situational, high-cost | Users benefit from both a guided form and bulk or generated structured input | The form is short, low-frequency, or adequately served by one interface |

## How to read the cards

- **Applicability** says whether the card is a default, situational, or
  cautionary resource. It is not a product category.
- **Cost** names the extra state, interfaces, dependencies, or maintenance the
  advice introduces.
- **Shelf life** distinguishes enduring constraints, stable outcomes,
  evidence-backed heuristics, and replaceable current-model scaffolding.
- **Evidence** and **Review trigger** make it possible to revisit guidance rather
  than treating it as permanent doctrine.

There is no target number of patterns for a project.

Maintainers should read [GOVERNANCE.md](GOVERNANCE.md) before adding or changing
a card.

## Adding a card

Copy [_template.md](_template.md). Apply the admission test in
[GOVERNANCE.md](GOVERNANCE.md), keep the card short enough to read before
implementation, include at least one reason not to use it, and prefer portable
examples over framework-specific code.
