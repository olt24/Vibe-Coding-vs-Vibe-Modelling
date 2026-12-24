# Proposal

## Why

The live twins exist only in memory: every restart of the backend sets all machines back to their initial values. This change stores timestamped snapshots and restores the twins from them (PLAN.md step 05). It also introduces the database that simulation runs will use later.

## What Changes

- Add an embedded H2 database whose schema is created or updated at every start without losing data.
- Store a snapshot of a live twin within 1 s after its state or an attribute changes, at most one per machine per second, always including the last change of a burst. Writing never delays message processing.
- At start, restore each twin from its latest snapshot before subscribing to the broker.
- Add the configuration keys `ftdt.db.url`, `ftdt.db.username` and `ftdt.db.password`.
- Give the backend a Docker volume `/data`, so that the data survives `docker compose down`.
- Tests use in-memory databases.

Out of scope: simulation runs and their tables (step 11), reading the snapshot history, deleting or thinning old snapshots.

## Capabilities

### New Capabilities

- `twin-persistence`: which twin snapshots are stored and when, how twins are restored, and what the database guarantees.

### Modified Capabilities

- `live-twins`: the requirements "Six live twins" and "Reading the twins" now allow restored values: the initial values apply to a twin without a stored snapshot.
- `deployment`: adds that stored data survives stopping and restarting the system.

## Impact

- Code: new backend package `persistence/`, settings in `config/`, `src/main/resources/schema.sql`.
- Dependencies: `com.h2database:h2:2.1.214`.
- Files: `compose.yaml` gains a named volume. `gradle bootRun` creates `data/` in the project directory (already ignored by Git).
- The database grows for as long as twins change; snapshots are never removed (PLAN.md Decision "Snapshot storage").
- Covers: ING-8, DAT-1 (snapshots; run entities follow in step 11), DAT-3, CON-4, CON-5, SEC-2, SEC-3.
