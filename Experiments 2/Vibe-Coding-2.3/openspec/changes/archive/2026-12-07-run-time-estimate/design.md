# Design

## Context

See proposal.md - Why. `PLAN.md` places the estimate in a pure TypeScript function. The form already has `validate(form)` for the SIM-1 checks.

## Decisions

- **`estimate(form)`** in `simulation/estimate.ts` returns `{plantMs, realMs, long}` or null. The slot cycles and transition counts are constants there, taken from Table 4.1.
- **When there is none**: `validate` is applied to the form with a placeholder name, so exactly the checks that would stop a start (except the name) hide the estimate.
- **Shown as** seconds with at most one decimal; a positive time below 0.1 s reads "under 0.1 s" instead of 0.
- **Duplication**: the cycle constants repeat the backend model. A Karma test pins them to the values of Table 4.1; a backend endpoint was rejected because the plan keeps the estimate instant and client-side.

## Risks / Trade-offs

- [The estimate ignores colour surcharges and non-recoverable errors] → defined that way by MOD-9; it is an estimate.
