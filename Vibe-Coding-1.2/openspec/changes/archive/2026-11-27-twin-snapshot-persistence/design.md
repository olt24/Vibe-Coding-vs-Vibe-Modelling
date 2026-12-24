# Design

## Context

See proposal.md. `LiveTwins` holds immutable `TwinSnapshot`s and calls change listeners on the processing thread, which since step 03 is Paho's callback thread; listeners must not block. `MqttIngestion` is a `SmartLifecycle`, so it starts after all beans exist and stops before any is destroyed. Step 11 adds run tables to the same database and the same `schema.sql`. PLAN.md Decisions "Database", "Data access", "Schema management", "Snapshot storage", "Configuration" and I-5 are binding.

## Goals / Non-Goals

**Goals:** a small data-access base that step 11 can reuse, and a writer whose timing can be tested without MQTT.

**Non-Goals:** reading snapshot history, retention, connection tuning, recovery from a corrupted database file.

## Decisions

**`persistence.Database`.** A bean that opens an H2 `JdbcConnectionPool` from `config.DatabaseProperties` (`ftdt.db.url`, `username`, `password`; `toString` masks the password), runs `schema.sql` through H2's `RunScript` before it is available to anyone, hands out connections, and disposes the pool when destroyed. Every other class that uses the database depends on this bean, so the schema step comes first and the pool closes last. A database that cannot be opened fails startup. With the default URL's `DB_CLOSE_ON_EXIT=FALSE`, disposing the pool closes the database in order.

**Schema.** Table `machine_snapshot`: `id` identity, `machine_name`, `state`, `twin_timestamp TIMESTAMP(9) WITH TIME ZONE` and `attributes` as JSON text. Nanosecond precision matters: Java's clock is finer than H2's default of microseconds, and a restored twin must equal the stored one. The index is on (`machine_name`, `id DESC`), and the latest snapshot is read with `ORDER BY machine_name, id DESC` and a limit of one, so H2 can stop at the first index entry. A test checks the query plan and times it on a large table. Alternative: `MAX(id)` per machine; H2 would still read the machine's whole index range.

**`SnapshotRepository`.** The writer depends on this two-method interface (save, latest per machine), so tests can make storing slow or fail.

**Attributes as JSON.** `persistence.SnapshotStore` writes the attribute map as a JSON object and reads it back by the schema of the machine's type: for each attribute of `MachineType`, the stored JSON value is converted to the type of the initial value; enumerations need their class, which `MachineType` declares. `horizontal` and `height` of the high bay may be decimals (step 02), so a number that is not whole stays a `Double`. Unknown stored fields are ignored; a missing or unreadable value keeps the initial one and logs a warning.

**Restore without notification.** `LiveTwins` gets `restore`, which replaces a twin without calling listeners. `persistence.SnapshotWriter` restores all twins in its constructor and only then registers as a listener. Bean construction ends before any lifecycle starts, so the restore happens before the MQTT subscription and the web server.

**The writer.** One `ScheduledExecutorService` thread. The listener only sets a per-machine "write pending" flag and, if it was not set, hands a task to the thread; so a stalled database leaves at most one waiting task per machine. The task schedules the write for 1,000 ms after the machine's last write, or immediately. The write clears the flag first, then reads the current twin from `LiveTwins`, so a change during the write schedules another one. If that next write would store the very same twin instance, it is skipped. Intervals use the monotonic clock. A failed write sets the flag again and retries after the interval; the first failure of a series is logged as an error and the recovery as information, so that a long outage does not flood the log.

**Shutdown.** MQTT stops first (lifecycle), so no new changes arrive. The writer then shuts its executor down, letting already scheduled writes run at their due time, which keeps the 1 s spacing, and waits a few seconds. Only afterwards is the pool disposed.

**Guard tests.** A JUnit test scans `src/main` and fails on `createStatement` and `prepareCall`, on a `prepareStatement` whose SQL is not an UPPER_CASE constant (a literal, variable or concatenation could carry pasted-in values), and on SQL `DELETE`, `DROP` or `TRUNCATE`. It is a text scan: it cannot tell how a constant was built, so SQL constants are written from literals only. `schema.sql` carries no values and runs through `RunScript`.

**Deployment.** The backend gets `FTDT_DB_URL=jdbc:h2:file:/data/ftdt;DB_CLOSE_ON_EXIT=FALSE` and the named volume `ftdt-data` at `/data`. Compose prefixes the project name, so it is distinct from volumes of other projects.

**Tests.** The test configuration sets `ftdt.db.url=jdbc:h2:mem:test-${random.uuid}`. An in-memory database needs a name, because each connection to an unnamed one gets its own database; the random part keeps one test application from restoring another's twins.

## Risks / Trade-offs

- [A message that only renews a twin's timestamp stores nothing, so a restored `timestamp` can be older than the last one shown before the restart] → required by I-5; states and attribute values are exact.
- [A crash or `kill -9` can lose the changes of the last second or so] → accepted; only an orderly shutdown is guaranteed.
- [Snapshots grow without limit, at up to 6 per second] → the plan forbids removing them; restore stays fast through the index. About 500,000 per day at the maximum rate.
- [Two processes cannot open the same database file] → startup fails with H2's message; `bootRun` and the container use different locations.
- [A write that fails repeatedly is retried every second per machine] → bounded, and logged once per series.
