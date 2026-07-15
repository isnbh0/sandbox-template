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
5. In the handoff, name any selected pattern and give the requirement that
   justified it. If none apply, do not add one.

Project instructions and user decisions take precedence over this catalog.
Combining patterns requires separate justification for each one.

## Index

| Pattern | Classification | Consider it when | Usually avoid it when |
| --- | --- | --- | --- |
| [URL-addressable state](url-addressable-state.md) | Situational | A view must be shareable, bookmarkable, or navigable with Back and Forward | State is private, large, or merely needs to survive refresh |
| [Local browser persistence](local-browser-persistence.md) | Situational | A preference or draft should survive refresh on one device | Data must be shared, authoritative, secret, or cross-device |
| [Dual-lane structured input](dual-lane-structured-input.md) | Advanced | Users benefit from both a guided form and bulk or generated structured input | The form is short, low-frequency, or adequately served by one interface |

## Classification

- **Default:** broadly useful and cheap enough to expect unless requirements
  contradict it.
- **Situational:** useful only when a named product requirement is present.
- **Advanced:** introduces multiple interfaces or state paths and needs stronger
  evidence, tests, and maintenance ownership.
- **Cautionary:** documented mainly so known hazards and safer alternatives are
  easy to find.

There is no target number of patterns for a project.

## Adding a card

Copy [_template.md](_template.md). Keep the card short enough to read before
implementation, include at least one reason not to use the pattern, and prefer
portable examples over framework-specific code.
