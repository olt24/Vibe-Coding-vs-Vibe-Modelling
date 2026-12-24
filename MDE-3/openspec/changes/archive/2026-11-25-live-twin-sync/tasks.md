# Tasks

## 1. State helpers

- [x] 1.1 Add `TwinValues.sameAttributes` (all attributes except `timestamp` and the transition counter) and `TwinState.restore` (replace a machine's values from a copy without marking it changed); verify unit tests for equality ignoring timestamp, inequality on any attribute, and restore not setting the changed marker pass via `gradle :backend:test`

## 2. Flush

- [x] 2.1 Add `LiveTwinSync.flush()` with the attribute mapping of all five types, writing only differing attributes and `timestamp` to the live twin of the machine; verify mock-setup tests: a changed attribute appears on the twin, an unchanged attribute is not set again (observer sees only the changed ones), `VacuumGripper01` leaves `VacuumGripper02` unchanged, every attribute of every type reaches its twin

## 3. Snapshots and samples

- [x] 3.1 Add `LiveTwinSync.snapshotTick()` (compare with last snapshot or initial values, build the type's snapshot with all attributes); verify tests: 1,000 messages for one machine then one tick give exactly one snapshot for it and none for others, snapshot content equals the machine values with the write time as timestamp, a timestamp-only change and a quiet machine write nothing, a second tick without change writes nothing
- [x] 3.2 Add `LiveTwinSync.activityTick()` with the 60-sample limit; verify tests: 100 ticks leave exactly 60 samples per machine and they are the newest, `running` is true exactly when the state is RUNNING

## 4. Resume

- [x] 4.1 Add `LiveTwinSync.resume()` and the `resumed` gate on all jobs; verify tests: with several snapshots per machine the twin and the in-memory state equal the latest, a machine without a snapshot keeps the initial values, a tick before the resume writes nothing, the first snapshot after a resume is not repeated when nothing changed

## 5. Spring wiring

- [x] 5.1 Add `LiveTwinSyncService` with the 200 ms flush, the 1 s snapshot and activity jobs (try/catch with log line), a 10 s counts log line and the highest-precedence `ApplicationReadyEvent` resume listener; verify `gradle :backend:build -x test` passes
- [x] 5.2 Add a test with a Spring context and the real scheduler: apply a message and find the changed attribute on the twin within 300 ms, repeated several times with the worst delay reported; verify it passes (if the mock manager cannot be used from the scheduler thread, record the finding and use a reflection check of the schedule plus the manual run)

## 6. Database-backed check

- [x] 6.1 Point the backend `test` task at an in-memory H2 database through the environment and add a test with the generated SQL setup: flush, snapshot and activity writes reach the database and a new `LiveTwinSync` resumes from them; verify it passes and `backend/data/ftdt.mv.db` is unchanged by the test run

## 7. End to end

- [x] 7.1 Manual run with Mosquitto, the replay and the backend: verify the log shows growing snapshot and sample counts with at most 6 snapshots per second, stop the backend and start it again on the same H2 file and verify the resume log lists restored machines and the Start page shows the restored states; record the observed lines

## 8. Integration checks

- [x] 8.1 Run `gradle build -x testApp` and the standing greps (no carrental, no jdbc, no `publish(` under `ftdt/service` and `ftdt/ingest`) and the schema check; verify the build passes and the greps print nothing

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
