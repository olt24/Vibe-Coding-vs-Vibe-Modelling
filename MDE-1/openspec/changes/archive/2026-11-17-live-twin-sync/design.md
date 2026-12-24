# Design

## Context

Step 03 provides `TwinState` (copies out, `drainChanged()`, `sameAttributesAs`), step 05 the shared `MessageIngest` and the subscriber, step 02 the six live twins. See proposal.md for motivation. Findings from exploring the generated code and test setup:

- Each generated attribute setter exists as `setX(value)` and `setX(value, NotificationScope)`; the default scope is `ALL`. A setter notifies observers: the database observer runs one `UPDATE` per attribute, client observers broadcast. A null value throws.
- `getXSnapshotList()` is a list of ids read with `SELECT id ... ` and no `ORDER BY`. `deleteActivitySample(gemId)` exists. Builders need all mandatory fields set before `build().get()`.
- `FtdtMockTestSetup` is an in-memory backend context. `FtdtSQLDBTestSetup` uses the real database, but its `_init()` runs `DROP ALL OBJECTS` and reads the classpath `database.properties`, whose default is the development file `./data/ftdt`.
- Scheduled tasks start when the Spring context is refreshed, before `ApplicationReadyEvent`; the live twins are created in `FtdtServerApplication.init`, the subscriber starts on `ApplicationReadyEvent`.

## Goals / Non-Goals

**Goals:**
- Twins, snapshots and samples that follow the in-memory state, survive a restart and never contain values from before a resume.
- Logic that is testable without Spring and without Docker.

**Non-Goals:**
- Any UI, showing the data (steps 07, 08), propagation of changes to client contexts in the SimulatedGUI test setup (open risk for step 07), snapshot retention or cleanup, simulation runs.

## Decisions

1. **One bean, three scheduled methods.** `LiveTwinSync` is a `@Component` in `ftdt.service` with `@Scheduled(fixedRate = 200)` `flushTwins()`, `@Scheduled(fixedRate = 1000)` `writeSnapshots()` and `@Scheduled(fixedRate = 1000)` `recordActivity()`. Each body is a try/catch that logs failures and counts nothing as written on failure. The scheduler of Spring runs them one after another on one thread; with at most six machines and a few `UPDATE`s per tick this is acceptable, and the flush stays well inside 300 ms. All three return at once while the `resumed` flag is false.
2. **Resume before everything.** `resume()` is an `@EventListener(ApplicationReadyEvent.class)` with `@Order(0)` and `MqttSubscriber.start()` gets `@Order(100)`, so the order is fixed: twins exist (from `init`), resume, subscriber. The `volatile boolean resumed` flag is set last and guards the three ticks, because Spring starts them before `ApplicationReadyEvent`.
3. **Latest snapshot per machine.** For each snapshot type the ids are read, sorted descending (gemIds only grow, the list has no order guarantee) and objects are loaded from the highest id downwards until every machine of the type has been found or the ids run out. This loads a handful of objects, not the whole table. VacuumGripper has two machines, so the loop continues until both are found.
4. **`TwinState.restore(machineName, snapshotRecord)`** is public, copies all attribute values and the state into the in-memory record, sets the timestamp, and neither counts a state change nor sets the changed marker. The twin object is set directly through the setters during the resume. Alternative: feed snapshots through `MessageProcessor`; rejected, there are no messages for them and it would count transitions.
5. **Flush by difference.** For each record returned by `drainChanged()`, a mapper for the machine type compares every attribute with the twin's getters and calls a setter only where they differ; `state` and `timestamp` are handled the same way. Because each setter is a `UPDATE` plus a broadcast, writing only differences keeps both small. Mapping code is one class per machine type behind a small `TwinMapper` interface (`applyToTwin`, `newSnapshot`, `toRecord`) so the five types are handled uniformly and tested on their own.
6. **Snapshots by comparison with the last snapshot.** The bean keeps, per machine, a copy of the record of the last snapshot (the baseline). At resume the baseline is the resumed record; without a snapshot it is the initial state at that moment. Every second, per machine: if `current.sameAttributesAs(baseline)` is false, build a snapshot through the generated builder (all attributes, `state`, machine name, `timestamp = LocalDateTime.now()`), and make the current copy the baseline. This gives "at most one per machine per second", "none without a change" and "none on a fresh start" without a separate marker. Alternative: write a snapshot whenever `drainChanged()` returns a machine; rejected, it would also store timestamp-only changes (plan interpretation 10).
7. **Activity samples.** The bean holds `Map<String, ArrayDeque<ActivitySample>>` per machine. At resume it loads the existing samples once, groups them by machine, sorts by id and deletes the surplus beyond 60. Every second it builds one sample per machine (`running = state == RUNNING`, `timestamp = now`), appends it to the deque and deletes the oldest when the deque exceeds 60, so no tick reads the table. The deque holds the objects and not only their ids: the generated manager keeps loaded objects in a soft-reference cache, and `deleteActivitySample(gemId)` throws a `NullPointerException` for an object that is no longer cached. This was found in the first manual run (the in-memory test manager holds objects strongly and hid it). The delete comes first and the deque forgets the sample only afterwards, so a failed delete is retried on the next run.
8. **Statistics.** Counters for twin updates, snapshots and samples are `long` fields guarded by a lock; a fourth `@Scheduled(fixedRate = 10_000)` method logs them in a try/catch.
9. **Tests.** Flush, snapshot and sample behaviour run on `FtdtMockTestSetup` with the tick methods called directly (deterministic); the 300 ms check measures message plus flush. The restart test on a real H2 file uses `FtdtSQLDBTestSetup`: a spike first checks that `database_url` can be redirected to a file under `backend/build/` by running the setup with `ftdt.config.EnvironmentDatabaseProperties` as thread context class loader and a test map, and that a restart can be emulated by repeating the initialisation without the `DROP ALL OBJECTS`. If this turns out to be brittle, the fallback is a restart emulation on the mock manager (a fresh `MessageIngest` and a new `LiveTwinSync` over the existing snapshot objects) plus a manual restart check of the real H2 file. Alternative for the redirect: a `database.properties` in the test resources; rejected, it would also change what `EnvironmentDatabasePropertiesTest` reads.

## Risks / Trade-offs

- [One database row per second and machine for samples (about 500,000 writes per day)] Acceptable for the stated scale; the 60-sample limit bounds the table.
- [Snapshots grow without bound] Retention is not in the SRS; the number of snapshots is bounded by the number of changes and at most one per machine per second.
- [A slow database delays the 200 ms flush] The three tasks share Spring's single scheduler thread; mitigated by writing only differences. If measurements show a problem, the scheduler pool size can be raised.
- [Resume order depends on `@Order`] A test starts both listeners through the Spring event mechanism and asserts the order.
- [Retained messages after a restart] The broker keeps the retained message of each topic (in recording M-1 the first value of each of the 118 topics). When the backend subscribes again, these old values are delivered and move the machines away from the resumed state, which produces a few new snapshots. This is MQTT semantics, not a defect of the sync; with a broker that holds no retained messages an idle restart changes nothing (verified).
- [Twin objects deleted behind the bean's back] Twins are only deleted by the start-up initialiser, which runs before the bean's resume; the bean looks the twins up by machine name at resume.
