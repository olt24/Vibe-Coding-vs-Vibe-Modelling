# Tasks

## 1. Rules and metrics (plain Java)

- [x] 1.1 Add `DtpsConstants`, `MachineSnapshot` and `SignalRules` with tests for every rule of Table 3.1, the states, foreign signals and unreadable `isExecuting`; verify `gradle :backend:test` passes
- [x] 1.2 Add `LineMetrics` and `HealthScore` with tests for the 100-message step, the score formula, clamping, rounding, the ERROR cap and unusable dates; verify `gradle :backend:test` passes
- [x] 1.3 Add `MonitoringProcessor` with the status line statistics and tests for state-change reporting, longest delay, and no status line without new messages; add a test that passes all of M-1 through parser and processor and asserts Table 7.1, state changes, RUNNING phases, counts, totals and health score; verify it passes

## 2. Domain

- [x] 2.1 Add `DomainWriter` with tests for order, one task at a time under its lock, and a failing task not stopping later ones; verify `gradle :backend:test` passes
- [x] 2.2 Add `MachineBindings` and `MonitoringService` (state writes with health score, flush of differences, totals, `recomputeHealthScore`, timers); verify it compiles
- [x] 2.3 Add `DtpsMockTestSetup` tests: bindings and initial values complete for all types; all of M-1 giving Table 7.1, totals and health score −1 on the domain objects; AC-3; a brief state written in order; nothing written for repeated values; health score with dates, the ERROR cap and recomputation; a client seeing changes; verify they pass

## 3. Application

- [x] 3.1 Feed the events of the ingestion into the service from `DtpsServerApplication` and close it on shutdown; verify all tests pass
- [x] 3.2 Document the monitoring behaviour and the log lines in `README.md`, and record layout and observed traps in the project notes of `AGENTS.md`; verify only the editable section of `AGENTS.md` changes

## 4. Integration checks

- [x] 4.1 Verify a clean `gradle build -x testApp` passes (through quiet-gradle)
- [x] 4.2 Restart the broker, start only the broker, start the backend and run one replay pass; verify the last status line shows the counts and totals of AC-2 and queue length 0, no status line of the pass shows a delay of 1 s or more, and the log has no new errors
- [x] 4.3 After that pass, send the three messages of AC-3 with `mosquitto_pub` in the broker container; verify ConveyorBelt #1 becomes ERROR then RUNNING, and nothing else changes
- [x] 4.4 With a temporary page, removed afterwards, verify in a real browser that the machines show the values of Table 7.1 after a pass and that a state sent while the page is open appears without reload; verify the UI check of the seven views still passes

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
