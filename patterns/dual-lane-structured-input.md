# Dual-lane structured input

| | |
| --- | --- |
| **Applicability** | Situational, high-cost |
| **Problem** | Users need both a guided editor and an efficient way to import, generate, or bulk-edit structured data |
| **Risk prevented** | Competing sources of truth, partial destructive imports, schema drift, and inaccessible recovery from invalid input |
| **Cost** | Two interfaces, synchronization, schema evolution, import safety, and additional accessibility work |

## Choose when

- The input is large, repetitive, nested, or commonly produced by another tool.
- Some users need guidance while others benefit materially from bulk editing or
  structured import and export.
- The structured payload is a useful portable artifact outside the interface.

## Avoid when

- A short conventional form solves the task.
- Structured editing would serve only hypothetical power users.
- The team cannot maintain import compatibility and migrations.
- Either input path would expose sensitive data outside the app.

## Core contract

Both lanes operate on one canonical, versioned data model. The guided lane edits
validated fields. The artifact lane keeps raw input separate, then parses,
validates, previews when necessary, and atomically applies only acceptable
data. Export is produced from canonical state.

## Minimal implementation

1. Define one canonical schema and choose validation tooling proportional to
   its complexity.
2. Derive validators, structured schema, examples, and prompt instructions from
   that source where practical; do not hand-maintain equivalent schemas.
3. Keep raw artifact text separate from the last valid canonical object.
4. Parse, validate, and show actionable errors before applying an import.
5. Include a payload version and migrations when saved artifacts must remain
   usable across releases.
6. Make import, export, replacement, cancellation, and recovery explicit and
   keyboard-accessible.

## Failure modes

- Form state and artifact text becoming competing sources of truth.
- Partially applying invalid data through a type assertion or permissive cast.
- Schema, examples, prompts, and UI labels drifting apart.
- Destructive imports without preview, undo, or confirmation.
- Exposing private input outside the app without a clear user choice.
- A code-oriented lane intimidating users who only need the guided path.

## Verification

- Round-trip canonical data through export and import.
- Confirm invalid syntax and schema-invalid data leave canonical state intact.
- When compatibility is promised, test older supported payload versions and
  unsupported future versions.
- Edit both lanes in succession and confirm there is only one committed value.
- Exercise keyboard navigation, focus movement, error association, cancellation,
  and recovery.

## References

- [JSON Schema 2020-12](https://json-schema.org/draft/2020-12) demonstrates a
  portable way to describe and validate structured data independently of a
  particular form implementation.
- [WAI form validation guidance](https://www.w3.org/WAI/tutorials/forms/validation/)
  covers actionable error identification and accessible recovery behavior.
- [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
  explains why validation belongs at the trust boundary and should use explicit
  allowlists and semantic constraints where practical.
