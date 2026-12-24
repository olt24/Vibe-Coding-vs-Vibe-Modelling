# Tasks

## 1. Database

- [x] 1.1 Add `config.DatabaseProperties`, `persistence.Database` and `schema.sql`, make H2 a compile dependency, and give the test configuration its own in-memory database per application. Verify: tests show the shipped defaults and environment overrides, a masked password, schema creation, running the schema twice with data kept, and a start failure for an unusable URL; the existing tests still pass
- [x] 1.2 Add the guard test against unprepared statements and destructive SQL. Verify: it passes on the sources and its patterns detect each forbidden form in a sample

## 2. Snapshot storage

- [x] 2.1 Add `persistence.SnapshotStore` (insert, latest per machine) with the attribute conversion. Verify: tests store all five types, close and reopen a file database and compare equal values including nanosecond timestamps, unset enumerations and decimal high bay counts, check the stored columns, and show that unreadable stored values keep initial values with a warning
- [x] 2.2 Verify the latest-snapshot query: a test with several hundred thousand snapshots checks that the query plan uses the index in order and that all six lookups finish quickly

## 3. Writing and restoring

- [x] 3.1 Add `LiveTwins.restore` and `persistence.SnapshotWriter` with restore at construction and the rate-limited writer. Verify: tests show an immediate write for a single change, writes at least 1 s apart in a burst with the final value stored within about 1 s, no write for a new timestamp alone, independent machines, and restore without notification or new snapshots
- [x] 3.2 Verify robustness with tests: a slow store does not block message processing, failed writes are logged once per series and retried until the current values are stored, and closing the writer stores pending changes
- [x] 3.3 Verify the wiring in the whole application: a test starts it on a file database, processes messages, closes it, starts it again and sees the twins restored before any message, and that the restore happens before the MQTT subscription

## 4. Deployment and documentation

- [x] 4.1 Add the `/data` volume and `FTDT_DB_URL` to `compose.yaml` and describe the database, its settings and restart behaviour in `README.md`. Verify: `docker compose config` shows the volume, and the documented commands work as written in the checks of 4.2
- [x] 4.2 Check the step's Done when: `gradle build` passes; `gradle composeUp`, some replay, `docker compose stop replay`, note `GET /api/twins`, `docker compose down`, `gradle composeUp` with `COMPOSE_PROFILES` empty; `GET /api/twins` shows the noted states and attribute values. Also check that `down -v` yields initial values and that `gradle bootRun` starts
