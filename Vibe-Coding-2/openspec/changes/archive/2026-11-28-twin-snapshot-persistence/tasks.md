# Tasks

## 1. Database

- [x] 1.1 Add H2 2.1.214, `DatabaseProperties`, the `ftdt.db.*` defaults, the in-memory test override, `Database` and `schema.sql`; verify tests show that applying the schema twice succeeds and keeps data (also across a reopen of a file database), that the only columns are the five snapshot columns, that the environment variables override the settings, and that the existing tests pass without creating `data/`
- [x] 1.2 Add `SnapshotCodec` and `SnapshotRepository`; verify tests show all five twin types come back equal, including timestamp, after closing and reopening a file database, the latest snapshot is chosen by ID, values with SQL characters stay plain text, earlier rows stay unchanged, and damaged, incomplete or extended records are handled as specified

## 2. Writing and restoring

- [x] 2.1 Add `SnapshotWriter`; verify tests with the real 1 s interval show an immediate first write, writes at least 1 s apart during a burst with the final value stored within about 1 s, independent machines, no write for a timestamp-only change, writes on its own thread, a hanging write that does not delay updates, a retry after a failure, and a pending change written at stop without breaking the interval
- [x] 2.2 Add `LiveTwinStore.restore` and `TwinPersistence`; verify application tests on a file database show twins restored after a restart with equal API output, no new snapshot from restoring, a restored value in effect for the first message from a broker, a start despite a damaged record, and a pending change stored when the application closes
- [x] 2.3 Add the test that scans `src/main` for unsafe or destructive SQL; verify it passes, matches its samples, and fails when such code is temporarily added

## 3. Deployment and documentation

- [x] 3.1 Add the `data` volume and `FTDT_DB_URL` to `compose.yaml`; verify `docker compose config` shows the volume at `/data`
- [x] 3.2 Document the database settings, where data is kept and how to delete it in `README.md`; verify the statements in the checks of group 4

## 4. Integration checks

- [x] 4.1 Run `gradle clean build`; verify it passes with all new tests executed and none skipped, and that it creates no `data/` folder
- [x] 4.2 Run the step's check by hand: `gradle composeUp`, some replay, `docker compose stop replay`, note `GET /api/twins`, `docker compose down`, start with empty `COMPOSE_PROFILES`; verify the same states and attributes, no new snapshot from the start, then that `down -v` gives initial values, and restore `.env`
- [x] 4.3 Run `gradle bootRun`; verify it starts, stores its database under `data/` and restores from it. Check a clean stop with a pending change by sending SIGTERM to the backend container, which runs the same shutdown (a Ctrl+C cannot be sent to `bootRun` from the development environment)

## 5. Fixes found during the checks

- [x] 5.1 Never store the same twin twice when changes follow each other closely; verify a test that fails before the fix passes after it, repeatedly

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
