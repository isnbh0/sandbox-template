# Local browser persistence

| | |
| --- | --- |
| **Applicability** | Situational |
| **Problem** | A preference, draft, or local working set should survive refresh without requiring an account |
| **Risk prevented** | Accidental data loss, unsafe restoration of obsolete data, and false expectations of backup or synchronization |
| **Cost** | Storage lifecycle, validation, migrations, quota handling, and recovery behavior |
| **Shelf life** | Evidence-backed heuristic with stable recovery outcomes |
| **Evidence** | Browser storage specifications and documented quota, eviction, and private-browsing behavior |
| **Last reviewed** | 2026-07-15 |
| **Review trigger** | Supported-browser storage behavior changes, the repository adds a remote data layer, or held-out evaluations show the guidance no longer improves recovery behavior |

## Choose when

- Losing a local draft or preference on refresh would be meaningfully harmful.
- The data belongs to one browser profile and does not need to be authoritative
  or shared across devices.
- Offline access is a real requirement.

## Avoid when

- The data is a secret or authentication credential.
- Users reasonably expect collaboration, backup, or cross-device access.
- The server is already the authoritative source.
- Recreating the state is cheaper and clearer than maintaining stored data.

## Core contract

Persisted data is not implicitly trusted or guaranteed to be backed up. It may
be the app's working record, but reads still pass through a versioned validation
boundary, durability limits stay visible, and valuable user-authored data has a
portable recovery path.

Use `localStorage` for small preferences and modest serialized drafts. Use
IndexedDB when the requirement includes larger collections, blobs, indexed
queries, transactions, or substantial offline data. Do not add IndexedDB merely
because it is more capable.

## Minimal implementation

1. Name and version the stored payload.
2. Validate reads and recover from absent, corrupt, or obsolete data.
3. Persist at meaningful checkpoints or with bounded debouncing.
4. Define whether explicit URL state, a server value, or a local draft wins
   when more than one exists.
5. Provide a visible reset or clear action when retained state affects users.

## Failure modes

- Silent data loss from quota limits, private browsing, eviction, or disabled
  storage.
- Old payloads crashing new code after a schema change.
- Multiple tabs overwriting one another.
- Treating browser storage as secure or backed up.
- Restoring stale state when the user expected a clean start.

## Verification

- Reload after representative edits and preferences.
- Test missing, corrupt, and older stored payloads.
- Exercise quota or write failures without breaking the main interaction.
- Verify reset behavior and precedence with URL or server state.
- Test multiple tabs when concurrent use is plausible.

## References

- [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
  explains the synchronous, origin-scoped storage model used for small values.
- [IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
  covers asynchronous structured storage, indexes, and transactions.
- [Storage quotas and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
  documents best-effort persistence, quota failures, eviction, and private-mode
  behavior that make recovery and honest durability claims necessary.
