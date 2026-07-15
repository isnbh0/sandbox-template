# Pattern Zoo

This directory contains optional, requirement-driven recipes for recurring
product and implementation problems.

## How coding agents should use this catalog

1. Start from the project's requirement and the simplest idiomatic solution.
2. Read matching cards in full, including **Avoid when**, **Cost**, and
   **Failure modes**.
3. Apply a card only when its trigger is present and its benefit outweighs its
   cost. Combined cards still need independent triggers.
4. In the handoff, describe user-visible behavior, tradeoffs, and limitations in
   the user's language. Name internal patterns only when asked.

Project instructions and user decisions take precedence.

## Index

| Pattern | Applicability | Consider it when | Usually avoid it when |
| --- | --- | --- | --- |
| [URL-addressable state](url-addressable-state.md) | Situational | A view must be shareable, bookmarkable, or navigable with Back and Forward | State is private, large, or merely needs to survive refresh |
| [Local browser persistence](local-browser-persistence.md) | Situational | A preference or draft should survive refresh on one device | Data must be shared, authoritative, secret, or cross-device |
| [Dual-lane structured input](dual-lane-structured-input.md) | Situational, high-cost | Users benefit from both a guided form and bulk or generated structured input | The form is short, low-frequency, or adequately served by one interface |
