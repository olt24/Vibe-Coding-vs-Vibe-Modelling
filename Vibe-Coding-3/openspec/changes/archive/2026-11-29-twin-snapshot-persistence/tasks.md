# Tasks

## 1. Database

- [x] 1.1 Add H2 2.1.214, `DatabaseProperties` with the defaults, `Database` and `schema.sql`; give tests their own in-memory databases. Tests: shipped defaults and environment overrides; the schema script run twice keeps data; only the five intended columns; a file database keeps data after close and reopen; an unusable URL fails with the cause. Verify: `gradle test` passes
- [x] 1.2 Add the source test for SQL rules (no `createStatement(` under `src/main`; no `DROP`, `DELETE` or `TRUNCATE` in `schema.sql`) with samples that must and must not match. Verify: `gradle test` passes

## 2. Snapshots

- [x] 2.1 Add the attribute value types to `MachineType` and `SnapshotStore`. Tests: all five twin types, with set, unset, fractional and huge values, are equal after close and reopen of a file database; latest wins; hostile text is plain data; unreadable, missing and unknown attributes; the latest-row query uses the index. Verify: `gradle test` passes
- [x] 2.2 Add `SnapshotWriter`. Tests with real time and a recording save: a first change is saved at once; a burst gives saves at least 1 s apart and the final value within about 1 s; machines are independent; a change during a save is not lost. Verify: `gradle test` passes
- [x] 2.3 Test the writer's failures and shutdown: a slow save does not delay the caller; a failed save is retried until it succeeds and is logged once; close stores waiting changes and keeps the spacing. Verify: `gradle test` passes
- [x] 2.4 Add `SnapshotPersistence` and its wiring. Tests with the whole application on a file database: changes by messages are stored, not on the processing thread; after a restart the twins are restored, nothing new is written, and an empty database leaves initial values; restore is complete when the broker subscription happens (with `FakeBroker`). Verify: `gradle test` passes

## 3. Deployment and documentation

- [x] 3.1 Add the backend's `/data` volume and database URL to `compose.yaml` and update the deployment file test. Verify: `gradle test` passes and `docker compose config` shows the volume under this project's name
- [x] 3.2 Document the database settings, where data is kept, how to reset it and how fast it grows in `README.md`. Verify: the documented commands run as written

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, and `gradle bootRun` twice. Verify: both builds pass; `bootRun` creates `data/` and a second start restores what was stored
- [x] 4.2 By hand with Docker: after `gradle composeUp` and some replay, `docker compose stop replay`, note `GET /api/twins`, `docker compose down`, set `COMPOSE_PROFILES` empty, `gradle composeUp`. Verify: `GET /api/twins` shows the noted state and attribute values (timestamps compared and reported); then `down -v` shows initial values again, `.env` is restored and no other project's volume changed
- [x] 4.3 With the replay running, check the snapshot rate and database growth from a copy of the data. The stored timestamp is the arrival of the last message, not the write time, so spacing is checked by count. Verify: over a measured period no machine gains more rows than the elapsed seconds plus one, no write errors are logged, and the measured growth is recorded in `README.md`

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
