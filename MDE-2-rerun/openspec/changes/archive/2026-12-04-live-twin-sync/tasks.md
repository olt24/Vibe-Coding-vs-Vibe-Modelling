# Tasks

## 1. Values

- [x] 1.1 Add factories and the comparison to `MachineValues` and `TwinState.resume`; tests for comparison ignoring `timestamp` and resume without transition or change marker pass

## 2. Synchronisation

- [x] 2.1 Add `TwinMapping` and `LiveTwinSync` with flush, snapshots, activity samples and resume, and let it start the subscriber; mock tests pass for: only differing attributes written, all attributes of every type, 1,000 messages giving at most one snapshot, no snapshot for a timestamp-only change or without differences, resume from the latest snapshot, at most 60 samples per machine, and a failing round being logged
- [x] 2.2 Add the application test booting the backend twice on one H2 file: twin updated within 300 ms, snapshots about 1 s apart, after the restart every twin equals its latest snapshot and samples stay at most 60; verify `gradle :backend:test` passes
- [x] 2.3 Document the synchronisation in the project context of `AGENTS.md` and `openspec/config.yaml`; verify `openspec context --json` succeeds

## 3. Integration checks

- [x] 3.1 Run `gradle build -x testApp`; verify success
- [x] 3.2 Run the 63-byte schema check and the SEC-2 and `publish(` searches; verify all find nothing
- [x] 3.3 Run backend, frontend, Mosquitto and `ReplayMain`: the log shows snapshot counts growing by at most 6 per second, the start page in a browser shows twins changing without reload, and after a backend restart the twins show the resumed values

## Workflow follow-up

- Run the MontiGem reviewers after apply, then `/openspec-verify-change` and `/openspec-archive-change`.
