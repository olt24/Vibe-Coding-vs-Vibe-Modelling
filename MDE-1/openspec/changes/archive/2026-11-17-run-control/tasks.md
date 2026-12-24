# Tasks

## 1. Model and commands

- [x] 1.1 Add the singleton `SimulationService` to `models/Ftdt.umlp` as in PLAN step 13 and run `gradle :backend:build -x test`; read the build message for the required command classes. Verify: the build reports what is missing (or passes).
- [x] 1.2 Run the 63-byte schema check over every identifier of `backend/build/umlp2java/resources/Ftdt.sql` (with `$` allowed). Verify: it prints nothing.
- [x] 1.3 Find the generated singleton accessors and the command names and package; implement the two HWC commands as thin delegations to `RunController` (D5). Verify: `gradle :backend:build -x test` passes.

## 2. Plain classes

- [x] 2.1 Create `RunLimits` and write `RunLimitsTest` with every boundary and message check. Verify: the tests pass.
- [x] 2.2 Create `RunClock`, `SystemRunClock`, `RunProgress` and `RunSession`; write `RunSessionTest` with a fake clock: simulated time = real time × s, cap at T, tick at T, stop at an arbitrary time, AC-7 at engine level, AC-8 at s = 10 and s = 500 (no threads, no sleeping). Verify: the tests pass and finish quickly.

## 3. Controller

- [x] 3.1 Create `RunStatusSink` with the production implementation, and `RunController` (D3, D4, D6, D7) with the static accessor, locking, the runner thread and manual `tick()` for tests. Verify: `gradle :backend:compileJava` passes.
- [x] 3.2 Write `RunControllerTest` on the generated mock manager with a fake clock: second start rejected, invalid parameters rejected (no run created, message set), AC-7 end to end (stored values, service reset, `lastEndedRunId`), completion at T, progress pushes (not more often than every 250 ms), stop when idle, start after the end, log lines (start, end, overheating), live twins, snapshots and samples unchanged, and the production sink. Verify: the tests pass.
- [x] 3.3 Write `RunControllerRestartTest` on a real H2 file (a controlled run readable after a context restart with parameters and six results), and a smoke test of the commands where feasible. Then run the mutation check (a wrong stop time, or a second start let through; see tests fail, restore). Verify: `gradle :backend:test` passes after the restore.

## 4. Real start and wrap-up

- [x] 4.1 Delete `backend/data/`, start the backend once (`gradle :backend:bootRun`), check that the schema is created and the log shows no error, then stop only that process. Verify: the log shows the schema creation and the sync resumed; port 8081 is free again.
- [x] 4.2 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 4.3 Run `gradle build -x testApp`, the 63-byte schema check and `grep -rn deleteSimulationRun backend/src frontend/src`. Verify: build green, the check and the grep print nothing.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
