# Proposal

## Why

The live twins exist only in memory: after a restart FT-DT knows nothing about the line until every signal arrives again. PLAN.md step 05 (`twin-snapshot-persistence`) introduces the database, stores snapshots of the twins and restores them at startup.

Covers: ING-8, DAT-1, DAT-3, CON-4, CON-5, SEC-2, SEC-3. Depends on: step 04.

## What Changes

- An embedded H2 relational database in file mode, configured by `ftdt.db.url`, `ftdt.db.username` and `ftdt.db.password`.
- The schema is created or updated at every start, without ever removing data.
- A snapshot of a live twin (ID, machine name, state, timestamp and its type's attributes) is stored within 1 s after each change, at most once per machine per second; the last change of a burst is always stored (PLAN.md I-5).
- Snapshots are written on their own thread. A failed write is logged and does not stop ingestion.
- At startup each twin is restored from its latest snapshot before the MQTT subscription starts; restoring writes nothing.
- All queries with values use bound parameters. Only machine data is stored.
- `compose.yaml` gives the backend a volume mounted at `/data`.
- **Behaviour change:** after a restart the twins show their stored values, no longer their initial values.

Out of scope: simulation runs and their tables (step 11), any API or UI for snapshot history, removing or compacting old snapshots.

## Capabilities

### New Capabilities

- `twin-persistence`: how FT-DT stores snapshots of the live twins, keeps them across restarts, restores the twins from them and treats its database.

### Modified Capabilities

- `live-twins`: the initial values apply only to a twin that has no stored snapshot.
- `deployment`: the system's data survives stopping and starting it.

## Impact

- New package `persistence/`, new resource `schema.sql`; `twin/` gains a way to restore a twin silently.
- `build.gradle`: H2 becomes a compile dependency.
- `gradle bootRun` creates the database under `data/` (already ignored by Git); a second instance cannot open it at the same time.
- `compose.yaml`: volume `ftdt-data` at `/data`, and `FTDT_DB_URL` for the backend. `docker compose down` keeps it; `down -v` deletes it.
- Tests use in-memory databases.
- No new dependencies and no API change.
