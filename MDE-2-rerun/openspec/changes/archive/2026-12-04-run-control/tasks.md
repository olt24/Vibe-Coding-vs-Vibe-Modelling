## 1. Model

- [x] 1.1 Add `<<singleton>> class SimulationService` to `models/Ftdt.umlp`; backend build and 63-byte schema check; inspect the generated commands and singleton

## 2. Control

- [x] 2.1 `ftdt.sim.Pacing` and `ftdt.sim.RunController`: validation, start, tick, publish, stop, end, logging (D1, D2, D4–D6, D8)
- [x] 2.2 `RunStore.endInterrupted` and recovery at start (D7)
- [x] 2.3 Hand-written commands `startRun` and `stopRun`
- [x] 2.4 `ftdt.service.SimulationRunner` with its thread, recovery and shutdown (D3, D7)

## 3. Tests and verification

- [x] 3.1 Tests with a fake clock: ranges and limits, second start, start, pacing, progress, end at T, AC-7, AC-8, nothing to stop, log lines, live twins untouched
- [x] 3.2 The whole backend: a run started by command is driven by the runner, survives a restart; recovery after a crash
- [x] 3.3 A client test: starting and stopping from a client updates the client's view of the singleton
- [x] 3.4 `gradle :backend:test` and `gradle build -x testApp` pass
- [x] 3.5 Set the old local database aside; start the backend and check a run from a real browser client
