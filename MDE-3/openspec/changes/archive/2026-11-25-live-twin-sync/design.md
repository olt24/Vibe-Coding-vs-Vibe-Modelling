# Design

## Context

Steps 02 to 05 provide the live twins (`LiveTwinInitializer`), the message core with its thread-safe `TwinState` (copies, changed markers, transition counts), the replay source and the MQTT subscriber, which starts on `ApplicationReadyEvent`. The generated twin setters notify the database observer and the UI synchronisation, so setting an attribute persists it and pushes it to the UI. Snapshots and activity samples are created through the generated builders. Spring scheduling is already enabled by `IngestConfig`; its default scheduler has a single thread, so scheduled bodies never run at the same time. The generated SQL test setup runs `DROP ALL OBJECTS` against whatever database the environment names, by default the development H2 file, so database-backed tests need a protected target.

## Goals / Non-Goals

**Goals:** UI-fast twin updates, bounded snapshot and sample writes, restart resume, no junk data from unrestored state.

**Non-Goals:** UI pages (steps 07 and 08), snapshot retention or deletion, simulated twins.

## Decisions

- **Logic in plain Java:** `ftdt.ingest.LiveTwinSync` (`@jsweet.lang.Erased`) holds `flush()`, `snapshotTick()`, `activityTick()` and `resume()`, working on the shared `TwinState` and the generated manager, so tests can drive it with the mock setup without Spring or timers. `ftdt.service.LiveTwinSyncService` is a thin Spring bean that owns the schedules.
- **Flush:** `TwinState.takeChanged()` gives copies of the changed machines in process order. For each, the live twin of that name and type is found in the type's twin list and every attribute whose value differs is set through its setter, plus `timestamp`. The field names of `TwinValues` map to the twin attributes (`gripperHeight` to `height`, `armForward` to `forward` for grippers, `beltForward` to `forward` for the belt, `bayHeight` and `bayHorizontal` to `height` and `horizontal` for the high bay).
- **Snapshot tick:** for each machine the current values are compared with the last snapshot's values (or with the initial values when none exists, so quiet machines write nothing) ignoring `timestamp` and the transition counter; if they differ, one snapshot of the machine's snapshot type is built with all attributes, the state and `timestamp = now`, and becomes the new last snapshot. One tick per second gives at most one snapshot per machine per second and a snapshot within one second of a change.
- **Activity tick:** one sample per machine with `running = (state == RUNNING)`, then the samples of that machine beyond the newest 60 (by `gemId`, which grows with creation) are deleted through the generated manager.
- **Resume:** for each machine the latest snapshot (highest `timestamp`, ties by `gemId`) is found in the snapshot list of its type, copied into `TwinState` (a package-private `restore`) and into the live twin through the same differing-attribute writer, and becomes the last snapshot. The listener for `ApplicationReadyEvent` has the highest precedence so it runs before the subscriber's listener.
- **Gate:** a volatile `resumed` flag is set when `resume()` has finished; flush, snapshot tick and activity tick return at once while it is false, so an early tick cannot write a snapshot of an unrestored initial state that the resume would then load.
- **Scheduling:** `@Scheduled(fixedRate = 200)` flush, `@Scheduled(fixedRate = 1000)` snapshot tick and activity tick, each with `try/catch` and a log line; a 10-second log line shows flushed machines, snapshots and samples written so far. The single scheduler thread keeps database access sequential; if measurements show the flush delayed by the 1-second jobs, the pool size is raised in a follow-up decision.
- **Equality helper:** `TwinValues.sameAttributes(other)` compares all attributes except `timestamp` and the transition counter.
- **Tests:**
  - Mock setup for the logic: differing attributes only, type and machine selection, 1,000 messages give at most one snapshot per tick, no snapshot for timestamp-only changes or quiet machines, 100 activity ticks leave 60 samples, resume, gate.
  - A Spring scheduling test for the 300 ms latency.
  - A database-backed test with the generated SQL setup against an in-memory H2 database; the backend `test` task sets `database_url` to an in-memory URL so no test can wipe `backend/data/ftdt`.
  - A manual restart on the same H2 file.
- **Retention:** snapshots grow without bound (about one per machine per change); resume reads the snapshot list of each type once at start. Accepted for this release; a retention policy would be a requirement change.

## Risks / Trade-offs

- [Single scheduler thread delays the flush] → Snapshot and sample ticks write a handful of rows; the latency test and the manual run measure it.
- [Resume slow with a long history] → One read per snapshot type at start; documented as accepted.
- [Setter notifications fan out to many UIs] → Only changed attributes are written, at most five flushes per second.
- [In-memory tests cannot prove SQL persistence] → The database-backed test and the manual restart on the H2 file cover it.
- [A crash between flush and snapshot loses at most one second of history] → Accepted by ING-8's one-second bound.
