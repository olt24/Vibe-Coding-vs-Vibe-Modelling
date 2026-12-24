# Design

## Context

`LiveTwinStore` holds the twins, replaces them atomically and calls listeners, under its lock, on each change of state or attributes (step 02). `MqttSubscriber` is a `SmartLifecycle` with the default phase, so it starts last and stops first (step 03). There is no database. See proposal.md for motivation.

PLAN.md I-5 and the Decisions "Database", "Data access", "Schema management", "Snapshot storage" and "Configuration" are binding and not repeated.

## Goals / Non-Goals

**Goals:**
- A database layer that later steps extend with run tables.
- Write timing and restoring that are testable with real time and a real database.

**Non-Goals:**
- Run storage (step 11), reading old snapshots, retention or compaction (snapshots are never removed).
- Surviving a crash without loss: a change that waits for its interval is lost if the process is killed.

## Decisions

### Classes
- `config.DatabaseProperties` binds `ftdt.db.*`, without `toString`.
- `persistence.Database` owns the `JdbcConnectionPool`. Its constructor runs `schema.sql` with H2's `RunScript`, so no other code can reach the database before the schema is there. It disposes the pool when destroyed; with `DB_CLOSE_ON_EXIT=FALSE` that closes the database.
- `persistence.SnapshotRepository` inserts a `LiveTwin` and reads a machine's latest one. `persistence.SnapshotCodec` turns attributes into JSON text and back.
- `persistence.SnapshotWriter` decides when to write.
- `persistence.TwinPersistence` is the Spring component: its constructor restores the twins and then registers the writer as listener, and it is the `SmartLifecycle`.

### Table
`machine_snapshot(id identity, machine_name, state, snapshot_timestamp TIMESTAMP(9) WITH TIME ZONE, attributes)`, index on `(machine_name, id)`. The latest snapshot is the one with the highest ID, not the latest time, so a corrected clock cannot reorder history. The time column keeps nanoseconds, so a restored timestamp is equal to the stored one. `timestamp` is not used as a column name because it is an SQL word.

### Typed attributes from JSON
JSON does not say whether `"RED"` is a colour or how a number is held, but equality of twins depends on it: a restored `5.0` that should be `5L` would make the next identical message look like a change. The codec starts from the machine's initial attributes and converts each stored value to the form the signal rules use: booleans; enumerations by attribute name; `rotation` as `Double`; other numbers as `Long` when written as a whole number that fits, else `Double`. A value that does not fit its attribute makes the snapshot unreadable. The store gets a `restore` method that replaces a twin without notifying listeners.

### Restore before anything runs
Restoring happens while Spring creates the beans, before any `SmartLifecycle` starts, so both the MQTT subscription and the web server come later.

### Write timing
The listener only marks the machine as due and, if it was not already, schedules one task on the writer's single thread, delayed until 1,000 ms after that machine's last write (monotonic clock; no delay if longer ago). The task clears the mark and reads the current twin as one step under the store's lock (`LiveTwinStore.read`), so every change is either in this snapshot or schedules the next one. The lock order is always store, then writer, as in the listener. The listener never calls the database, and the writer holds no lock while it writes.
An earlier version cleared the mark just before reading and accepted a further snapshot with the same values as a rare case. It was not rare: when two messages follow each other closely, the read waits for the second one's update, which schedules another write of what the read then returns. The check of the running system produced two identical snapshots, and a test now reproduces the case.
A failed write keeps the machine due and tries again after 1 s. The first failure of a series is logged with its cause, and the recovery once; the retries between are not logged.
The 1 s limit of ING-8 is met by starting the write at the end of the interval, which is at most 1,000 ms after the change; the insert itself takes a few milliseconds more.

### Shutdown
`TwinPersistence` has a lifecycle phase below the subscriber's and the web server's, so it stops after both. Stopping shuts the executor down but lets already delayed tasks run at their due time, which writes every pending change without breaking the 1,000 ms spacing and takes at most about 1 s. It waits at most 5 s. A write that still fails then is logged as lost.

### SQL rules as tests
A test scans `src/main` and fails on `createStatement`, on a `prepareStatement` whose text is concatenated, and on SQL that drops, deletes or truncates. Behaviour tests confirm that values with SQL characters come back unchanged.

### Tests and local runs
`src/test/resources/config/application.properties` points tests at `jdbc:h2:mem:` with a random name per application context. Browser tests already set their own. Reopen tests use a file database in a temporary folder. `gradle bootRun` uses `data/` in the project folder.

### Compose
The backend mounts the named volume `data` at `/data` and sets `FTDT_DB_URL` to the file database there. The broker's `tmpfs` mounts stay.

## Risks / Trade-offs

- [Snapshots accumulate: up to 6 a second while the line is busy] → accepted: the Decision "Snapshot storage" says never to remove them; the latest-snapshot query uses the index.
- [Only changes are stored, so a restored `timestamp` is that of the last change, not of a later message that repeated the values] → follows I-5; state and attributes are what is restored.
- [A second process on the same file database cannot open it] → the start fails with H2's message; `bootRun` and the Compose backend use different files.
- [A killed process loses at most the last second of changes] → accepted; an orderly stop loses nothing.
