# URL-addressable state

| | |
| --- | --- |
| **Applicability** | Situational |
| **Problem** | A user needs a link that reconstructs a meaningful application view or artifact |
| **Risk prevented** | Links that leak private state, fail to reconstruct the intended view, or break browser history and navigation |
| **Cost** | Serialization, validation, history semantics, compatibility, and privacy review |
| **Shelf life** | Evidence-backed heuristic with stable reconstruction and privacy outcomes |
| **Evidence** | WHATWG URL and HTML navigation standards plus recurring state-synchronization and privacy failure modes |
| **Last reviewed** | 2026-07-15 |
| **Review trigger** | Browser navigation standards, supported routing behavior, or the application's sharing and privacy model changes |

## Choose when

- Copying a link should reproduce filters, search, sorting, a selected view, or
  a self-contained artifact.
- Reload, bookmarks, and browser Back and Forward should restore meaningful
  states.
- The encoded state is non-sensitive and reasonably bounded.

## Avoid when

- State only needs to survive a refresh on one device; use local persistence.
- State contains secrets, authentication material, personal data, or private
  drafts.
- The URL would change for noisy intermediate state without user benefit.
- A stable server-side identifier can represent the resource more safely and
  compactly.

## Core contract

Opening the URL in a fresh browser context reconstructs the intended state.
The URL is an external input: decode it defensively into one typed, validated
state model rather than letting UI components interpret parameters ad hoc.

Use query parameters for navigational or server-visible state. A fragment can
hold client-only state because it is not sent in the HTTP request, but it still
appears in browser history and copied links and must not be treated as secret.

## Minimal implementation

1. Define the serializable subset of canonical application state.
2. Parse and validate it at one boundary, with explicit defaults for missing or
   malformed values.
3. Encode only non-default values with stable names. Add a version when the
   payload shape may evolve.
4. Use `history.replaceState` for continuous refinements and `pushState` only
   for states that should become Back-button stops.
5. Handle `popstate` and define precedence between explicit URL state, locally
   persisted state, and defaults.

## Failure modes

- Leaking information through copied links, screenshots, history, analytics,
  logs, or referrers.
- Turning every keystroke into a history entry.
- URLs that exceed practical limits or become impossible to inspect and debug.
- Two sources of truth drifting between the URL and in-memory state.
- Old links breaking after an unversioned schema change.

## Verification

- Open a copied URL in a fresh browser context and compare the reconstructed
  state.
- Reload, then exercise Back and Forward.
- Test missing, unknown, malformed, and older parameters.
- Check the URL for sensitive fields and ensure default state stays compact.
- Round-trip representative states through decode and encode.

## References

- The [WHATWG URL Standard](https://url.spec.whatwg.org/) defines parsing and
  serialization behavior for URLs treated as application input.
- The [HTML navigation and session history specification](https://html.spec.whatwg.org/multipage/nav-history-apis.html)
  defines the History API and browser navigation behavior this pattern must
  preserve.
- [Mermaid Live](https://mermaid.live/) demonstrates a product where the artifact
  itself is central to sharing, so encoding it in a URL fragment earns its added
  complexity. It is an example, not a default for ordinary application state.
