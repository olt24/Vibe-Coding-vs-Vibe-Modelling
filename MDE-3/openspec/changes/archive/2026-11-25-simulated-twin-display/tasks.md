# Tasks

## 1. Model

- [x] 1.1 Add `SimulatedTwin` and `SimulatedSample` to `models/Ftdt.umlp`, run `gradle :backend:build -x test` and the 63-byte schema check; read the generated builder and manager API and record it in `design.md`; verify the build passes, the check prints nothing and the API is recorded

## 2. Backend

- [x] 2.1 Add `TwinSource` (implemented by the engine), `TwinMirror` and `SimulatedTwinMirror` (reset, change-only sync, overload mapping, one sample per machine per second, newest 60 kept); verify mock tests: 21 gives 105 %, initial values after reset, OVERHEATED and counter 1 after a real event, the sample cadence and the 60 limit, samples cleared by reset, unchanged values cause no writes
- [x] 2.2 Let `RunController` drive the twin mirror (reset at start and at backend start-up, sync at start, with the 250 ms step and at the end, failures logged and ignored); verify tests with the fake clock: twins follow the run, a new run resets them, a failing mirror does not stop the run, live twins are unchanged, and a SQL restart test

## 3. Frontend

- [x] 3.1 Extend `Monitoring` (list parameters, source switch, simulated state in cards and schematic, state name, simulated chart through `ChartSample`, label, details with "live" and "simulation" lines) and sync the GUI; verify the sync succeeds and the existing `Monitoring` tests still pass
- [x] 3.2 Add tests: the label switches with `runActive`, the card and the schematic follow the simulated twin, the chart reads simulated samples during a run, the details are labelled, the live display returns after the run; verify they pass

## 4. Browser check

- [x] 4.1 Start backend and frontend (junction guard first), start a run and look at Monitoring: the schematic colours differ from the live ones, the label names the run, the card shows the state name, the details show "live" and "simulation" lines, and after the run the live display and the label "Live" are back; verify with screenshots and the log

## 5. Integration checks

- [x] 5.1 Run `gradle build -x testApp`, check `frontend/src` is intact, the schema check and the standing greps; verify the build passes and the greps are clean

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
