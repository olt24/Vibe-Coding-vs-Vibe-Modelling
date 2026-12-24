# Tasks

## 1. State restore

- [x] 1.1 Add a public `TwinState.restore(String machineName, MachineRecord source)` that copies all attribute values, the state and the timestamp into the in-memory record without counting a state change and without setting the changed marker; verify with tests in `TwinStateTest` (values and state are restored, transition counter stays 0, `drainChanged()` stays empty, copies stay independent)

## 2. Mapping between records, twins and snapshots

- [x] 2.1 Add `TwinMapper` (interface) and one implementation per machine type (SortingLine, VacuumGripper, ConveyorBelt, MultiProcessing, HighBay) in `ftdt.service`, each with `applyToTwin(record, twin)` that sets only differing attributes plus `state` and `timestamp` and returns the number of setters called, `newSnapshot(record, now)` that builds the generated `...Snapshot` with all attributes, `state`, machine name and timestamp, and `toRecord(twinOrSnapshot)`; verify with a mapper test on `FtdtMockTestSetup` for each type (all attributes round trip, an unchanged twin gets zero setter calls, one changed attribute gives three setter calls counting `state` and `timestamp` only when they differ)

## 3. The synchronisation bean

- [x] 3.1 Add `LiveTwinSync` (`@Component`) with the `resumed` guard, `resume()` as `@EventListener(ApplicationReadyEvent.class) @Order(0)` (latest snapshot per machine by highest gemId loaded from the end, twins and in-memory state set, baseline set, samples loaded and trimmed to 60), `flushTwins()` every 200 ms, and give `MqttSubscriber.start()` `@Order(100)`; verify with tests on `FtdtMockTestSetup`: (a) a message then one flush shows the changed attribute on the twin and the elapsed time of message plus flush is below 300 ms, only differing attributes are written, resume sets twins and in-memory state from snapshots including interleaved `VacuumGripper01` and `VacuumGripper02`, a machine without snapshot keeps its initial values, resume neither counts a transition nor marks a change, and no tick writes anything before `resume()` has finished
- [x] 3.2 Add `writeSnapshots()` every second and `recordActivity()` every second with the baseline logic and the per-machine sample deques, the 10-second statistics line and the try/catch with a visible log line in every scheduled body; verify with tests: (b) 1,000 messages for one machine then one snapshot tick give at most one new snapshot of the right type and content, timestamp-only messages give none, a fresh start gives none, after a resume with an unchanged state no snapshot is written, (d) after more than 60 ticks exactly 60 samples exist per machine with the newest kept and the running flag following the state, a trim after a restart with 100 stored samples leaves 60, and a failing tick is logged and the next tick still works

## 4. Restart on a real database file

- [x] 4.1 Spike and write the restart test on `FtdtSQLDBTestSetup`: redirect `database_url` to a file under `backend/build/` through `ftdt.config.EnvironmentDatabaseProperties` as thread context class loader, write twins, snapshots and samples, emulate the restart by re-initialising without `DROP ALL OBJECTS`, run `resume()` and verify each twin equals its latest snapshot and the dev file `backend/data/ftdt` is untouched; if the emulation proves brittle, record that, implement the fallback (fresh `MessageIngest` and new `LiveTwinSync` over the existing snapshot objects on the mock manager) and cover the real file in task 5.1

## 5. Manual run

- [x] 5.1 Start Mosquitto, the backend and the replay source (step 04) and verify with the log statistics line and a query of the H2 file (`org.h2.tools.Shell` while the backend is stopped) that the twins hold the recorded values, that snapshots grow by at most 6 per second, and that after restarting the backend each twin is resumed from its latest snapshot and no duplicate snapshot appears for an unchanged state

## 6. Final checks

- [x] 6.1 Run `gradle build -x testApp`, `grep -rn "publish(" backend/src/main/java/ftdt/service backend/src/main/java/ftdt/ingest` (must print nothing), the SEC-2 grep (`grep -rniE "jdbc|prepareStatement|createStatement" backend/src/main/java`), `grep -ri carrental backend/src frontend/src models`, the 63-byte schema check on `Ftdt.sql` (model unchanged) and check that the frontend sync prints no transpiler warnings for `ftdt/service` or `ftdt/ingest`; verify all print nothing and the build passes without Docker

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code, then verify (`openspec-verify-change`) and archive (`openspec-archive-change`) the change.
