# Tasks

## 1. Rules

- [x] 1.1 Add `DtpsConstants` and `MonitoringModel`; verify backend tests for every rule of Table 3.1, unlisted signals, counting at the 100th message and the status figures
- [x] 1.2 Add `HealthScore`; verify backend tests for rounding, clamping, excluded machines, the ERROR cap and −1
- [x] 1.3 Verify with a backend test that all of M-1 through parsing and the model gives Table 7.1, the state changes, RUNNING phases, counts, totals and health −1

## 2. Domain

- [x] 2.1 Add `DomainWriter` and `MonitoringService` and wire them into `DtpsServerApplication`; verify `DtpsMockTestSetup` tests for AC-3, immediate state writes, flushed attributes and totals, health recomputation and what a client sees
- [x] 2.2 Verify with a `DtpsMockTestSetup` test that all of M-1 through the pipeline leaves the domain objects as in Table 7.1
- [x] 2.3 Document the monitoring behaviour and the status line in `README.md`; verify the text matches a logged status line

## 3. Integration checks

- [x] 3.1 Verify `python .agents/skills/quiet-gradle/scripts/quiet-gradle.py build -x testApp` passes
- [x] 3.2 Restart the broker, start only the broker, start the backend, run one replay pass; verify the last status line shows the expected counts and totals and queue length 0, and no status line of the pass shows a delay of 1 s or more
- [x] 3.3 Send the three messages of AC-3 with `mosquitto_pub`; verify ConveyorBelt #1 becomes ERROR then RUNNING and nothing else changes
- [x] 3.4 Verify backend and UI start and the seven views work

## Workflow follow-up

- Verify the change with `openspec-verify-change`.
- Archive the change with `openspec-archive-change`.
