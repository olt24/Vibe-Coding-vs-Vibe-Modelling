# Proposal

## Why

The live twins exist only in memory: every restart of FT-DT forgets the state of the line until the line happens to send it again. PLAN.md step 05 introduces the database, stores snapshots of the live twins and restores the twins from them. Covers SRS ING-8, DAT-1 (snapshots), DAT-3, CON-4, CON-5, SEC-2 and SEC-3.

## What Changes

- FT-DT gets an embedded relational database (H2) with a schema that it creates or updates by itself at every start.
- A snapshot of a live twin is stored within 1 s after each change of its state or an attribute, at most once per machine per second. The last change of a burst is always stored, also at an orderly shutdown.
- At start each twin is restored from its latest snapshot before the MQTT subscription begins.
- New configuration keys `ftdt.db.url`, `ftdt.db.username` and `ftdt.db.password`.
- In Compose the backend keeps its database in a volume at `/data`.
- Tests use an in-memory database.

Not included: simulation runs and their tables (step 11). Stored snapshots have no API or view.

## Capabilities

### New Capabilities

- `twin-persistence`: which snapshots of the live twins are stored, when, how twins are restored from them, and the rules for the database.

### Modified Capabilities

- `live-twins`: the initial values hold only for a twin without a stored snapshot.
- `deployment`: stored data survives restarts of the system until it is deleted on purpose.

## Impact

- Backend: new package `persistence`, new `config.DatabaseProperties`, restoring in the twin store, new `schema.sql`.
- Dependency: `com.h2database:h2:2.1.214` (fixed stack).
- Deployment: `compose.yaml` gets the volume `data` for the backend.
- A local `gradle bootRun` now creates the folder `data/` (already ignored by `.gitignore`) and keeps the twins between runs.
- Documentation: `README.md`.
- API unchanged.
