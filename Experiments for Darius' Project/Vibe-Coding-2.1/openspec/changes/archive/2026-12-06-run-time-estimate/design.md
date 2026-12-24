## Context

The form keeps its values in a `RunForm` object bound with `ngModel`, and `problemOf` already knows which numbers are valid. The estimate is needed only in the UI.

## Goals / Non-Goals

**Goals:** the MOD-9 formula in one pure, well-tested function; an estimate that follows every edit. **Non-Goals:** backend changes; colour surcharges; checking the whole form (name, seed and retries do not matter for the estimate).

## Decisions

- **`estimateRun(form)` in `run-estimate.ts`** returns `{ plantMs, realMs, tooLong }` or null. It uses only red, blue, error chance, recovery time, speed and the machine choice; null if one of those is invalid or N is 0 or a partial run has no machine. Validity is the rule of the form's checks, so the helper for it is shared with `problemOf`.
- **Cycle choice** by scanning the slots in line order and taking a later one only if its cycle is strictly larger, so ties go to the earlier slot, the sorting line first.
- **Plain arithmetic in milliseconds**; real time is plant ÷ speed with no rounding. The flag is real > 600,000 ms.
- **Display** is computed in the template from a getter on the form component, as change detection runs on every edit. Seconds are shown with at most one decimal, with minutes added from 60 s, in a block with `data-field` attributes; the flag is a separate line.

## Risks / Trade-offs

- [The estimate ignores colour surcharges and retries] → stated by the SRS and PLAN.md; it is an estimate.
