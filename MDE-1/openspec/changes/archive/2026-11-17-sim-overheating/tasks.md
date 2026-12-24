# Tasks

## 1. Heat and overheating

- [x] 1.1 Add `OverheatingEvent` and the heat, cooling and overheating logic (D1 to D6) to `SimulationEngine`, with the accessors. Verify: `SimulationEngineTest` (step 10) still passes unchanged.
- [x] 1.2 Write `OverheatingTest` for heat and cooling (0, 1, 1, 2, 1, 1; 0, 0, 0, 1, 0, 0; floor), the power and shown state during the two phases, the visible entered state and the delayed timer, and the invariants. Verify: the tests pass.
- [x] 1.3 Add the acceptance tests AC-4, AC-5 and AC-6 with the tolerances of the plan and a timing check for AC-6. Verify: they pass; if one does not, apply D8 (test the alternative readings one at a time, report which fits, ask if none does) and do not tune silently.
- [x] 1.4 Add the step-size and seed tests with overheating (50 ms steps against one step, same seed same events) and run a mutation check (break one heat rule, for example the threshold, and see tests fail; restore). Verify: `gradle :backend:test` passes after the restore.

## 2. Wrap-up

- [x] 2.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 2.2 Run `gradle build -x testApp`. Verify: the build passes; no model change, so no schema check is needed.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
