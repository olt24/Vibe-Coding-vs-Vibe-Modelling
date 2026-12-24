# Tasks

## 1. Engine: energy at every minute

- [x] 1.1 Record the cumulative total energy at every simulated minute in `SimulationEngine` (D3) with `getRecordedMinutes()` and `getTotalEnergyWhAtMinute(int)`. Verify: `SimulationEngineTest` and `OverheatingTest` pass unchanged (energies bit-identical), and new tests show that totals are cumulative, monotone, equal to a shorter engine advanced to exactly that minute, equal under stepwise advancing, and that an out-of-range minute is rejected.

## 2. Results

- [x] 2.1 Create `RunResults` with every Table 4.3 value (D1, D2) and the energy series (D4), and `toOutcome()` (D5). Verify: `RunResultsTest` checks every value of AC-2 to AC-6 (expected, generated, completed, packages per hour `[36]` and `[36, 34, 16]`, real throughput 36.00, real time per package 1.67, total energies, overheating counts, processed steps) with the tolerances of the plan.
- [x] 2.2 Add the engine-level AC-7 check, the energy series tests (counts, sums, partial interval, stopped run, hourly series), and the edge cases (no package, hour boundary, invalid arguments). Verify: the tests pass.
- [x] 2.3 Add the mock-based integration test engine → `RunResults` → `toOutcome` → `RunStore.createRun` / `finishRun` → read back. Verify: the stored values equal those of the results and the run is not running. Then run a mutation check (break the hour boundary or the rounding up, see tests fail, restore). Verify: `gradle :backend:test` passes after the restore.

## 3. Wrap-up

- [x] 3.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 3.2 Run `gradle build -x testApp`. Verify: the build passes; no model change, so no schema check is needed.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta specs.
