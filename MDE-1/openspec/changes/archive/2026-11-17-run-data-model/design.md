# Design

## Context

The model so far has the twin and snapshot classes and `ActivitySample` (see `live-twin-sync`). Backend helpers that write through the generated manager follow the `LiveTwinSync` pattern: `@jsweet.lang.Erased`, generated builders and setters only, `java.util.logging`, no SQL. The restart test pattern is `LiveTwinSyncRestartTest` (own H2 file under `build/test-db`, re-initialisation without the drop). See proposal.md for the motivation. Constraints: there is no schema migration (the schema is created once, a marker row skips it later), the 63-byte identifier check must print nothing after a model change, and list attributes create extra tables with `$`-style constraint names.

## Goals / Non-Goals

**Goals:**
- The three classes and two compositions exactly as in PLAN step 09.
- `RunStore.createRun` / `finishRun` as the only code that writes runs.
- Everything readable back after a restart; no way to delete a run.

**Non-Goals:**
- The engine, the run control, any UI, the optimisation index (later steps).
- Computing the results (step 12); `finishRun` only stores what it is given.

## Decisions

**D1: Spike result (done).** The plan's model works as written; no model change was needed.
- (a) Order: the generated builders have no circularity. `SimulationParameters` and the six `MachineResult` objects are built first (they hold no reference to the run), then the run is built with `params(...)` and `resultsAdd(...)`; the `results` list keeps the insertion order, so it reads back in process order.
- (b) `timeEnded` cannot stay unset: it has no default value in the model, so the builder is not buildable without it (`build().get()` fails with "No value present"), and the setter rejects `null` (NullPointerException). The "null-equivalent" is therefore the constant `RunStore.NOT_ENDED = 1970-01-01T00:00`; the field `running` is the authoritative marker, and later pages must show `timeEnded` only when `running` is false. Alternative (an `Optional<LocalDateTime>` attribute) rejected: it complicates the GUI and deviates from the plan's model.
- (c) Lists: `packagesPerHour`, `energySeries` and `machinePowerMultipliers` are passed to the builders as `List`s and read back through `get…List()`; after a restart on a real H2 file the lists, the multipliers, the name and the six results in process order read back unchanged. Schema check: no identifier longer than 63 bytes (longest: 56).

**D2: Value classes in `ftdt.sim`.** `RunParameters` (days, hours, minutes, speed multiplier, package generation interval, six multipliers in process order), `MachineOutcome` (machine name, energy, overheating counter, processed steps) and `RunOutcome` (the Table 5.1 values plus six `MachineOutcome`) are plain Java classes without generated types, so the engine and the runner of later steps can fill them. Alternative (passing generated objects) rejected: it ties the engine to the generated layer.

**D3: `RunStore`.** `createRun(RunParameters, LocalDateTime)` returns the run id; `finishRun(long, RunOutcome, LocalDateTime, long)` validates and writes. Name `"Run " + yyyy-MM-dd HH:mm:ss` (the id is not known before insert). `vectorG` is the package generation interval and `vectorM…` are the six multipliers. Finishing checks that the run exists and is running before writing anything, so a rejected call changes nothing. The six results are looked up through the run's `results` association and matched by machine name, not by position.

**D4: No delete.** `RunStore` has no delete method and nothing calls the generated `deleteSimulationRun`; a test searches the source for it. The generated delete methods themselves stay (generated code is not edited).

**D5: Schema and the development database.** After the model change: `gradle :backend:build -x test`, then the 63-byte check over every identifier of `Ftdt.sql` (with `$` allowed). The development database `data/` has the old schema and would be reused without migration, so it is deleted before the next start (it only holds replay data). The file is `backend/data/ftdt.mv.db`, because the backend runs from `backend/`; a first attempt that deleted a `data/` folder at the project root removed nothing and the backend then skipped the schema ("already initialized"). After deleting `backend/data/`, the start created the schema including the run tables.

**D6: Tests.** (a) A restart test like `LiveTwinSyncRestartTest`: create a run, finish it, restart on the same file and read back everything including both lists, the multipliers and the six results in process order. (b) Two runs: distinct positive ids in creation order. (c) An unfinished run reads back as running. (d) Unknown id, finish twice and a not-running run are rejected without change. (e) A fast mock-based test of the values written, if the mock setup supports the compositions. (f) A source search test or a Gradle-free check that `deleteSimulationRun` is not called in `backend/src` or `frontend/src`.

## Risks / Trade-offs

- [The mandatory two-way composition may not be buildable] -> the spike decides; fall-back is to ask before changing the model.
- [Two runs created in the same second get the same name] -> accepted; the id is the identity.
- [List attributes make long constraint names] -> run the whole-file 63-byte check; shorten attribute names only if it fails (and ask, since names come from the plan).
- [Stale schema in `data/`] -> delete `data/`; the test databases are created fresh.
- [A crash between creating the run and its six results leaves a run with fewer results] -> create the parameters and results before the run becomes visible if the spike allows it, and otherwise document the order; no recovery code in this step.
