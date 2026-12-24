## Context

`models/Ftdt.umlp` holds twins, snapshots and activity samples; it has no associations and no list attributes yet. PLAN step 09 fixes the classes, attribute names, role names and the helper `ftdt.sim.RunStore`. Later steps use it: the runner (13) creates and finishes runs, `RunResults` (12) computes the results, the views (18, 19) read them, the optimizer (20) reads the vector.

## Goals / Non-Goals

**Goals:** a model that matches SRS Table 5.1, one narrow way to write runs, verified persistence across a restart.

**Non-Goals:** computing results, range checks of Table 3.2 (step 13), reading helpers for the views, any UI.

## Decisions

**D1 – Model as in PLAN, with an optional end time.** `Optional<LocalDateTime> timeEnded` is how "unset" is expressed; a mandatory attribute would need an invented placeholder date. All numeric results default to 0 and the lists start empty, so a run can be built at its start.

**D2 – Short role names.** `composition [1] SimulationRun (run) -> (params) SimulationParameters [1];` and `composition [1] SimulationRun (run) -> (results) MachineResult [*];`, checked against the 63-byte limit.

**D3 – `RunStore` takes plain values.** `ftdt.sim` gets the records `RunParameters`, `RunTotals` and `MachineTotals`. `createRun(RunParameters, LocalDateTime start)` returns the stored run; `finishRun(long runId, RunTotals, LocalDateTime end, long realDurationMs)` writes the results. Passing domain objects instead was rejected: building a domain object already stores it, and the engine of step 10 must stay free of persistence. `RunTotals` holds only what Table 5.1 stores; step 12 produces it.

**D4 – The store checks what would corrupt a run.** It rejects, before writing anything: not exactly six multipliers; results without exactly one entry per machine; an unknown run; a run that is already finished. Ranges are the job of the start command.

**D5 – Name and vector.** The name is `"Run " + start time` as `yyyy-MM-dd HH:mm:ss`. `vectorG` is the interval; `vectorM<Machine>` are the multipliers by machine name, filled from the list in process order.

**D6 – Machine results are found by name.** They are created in process order, but readers select them by `machineName` and do not rely on the order of an association.

**D7 – No deletion path.** No code calls a delete operation for the three classes.

**D8 – Restart test shares its plumbing.** The class-loader trick of `LiveTwinSyncApplicationTest` that points the whole backend at a temporary H2 file moves into a test helper used by both tests.

**D9 – The two lists are written once.** The generated `add…` methods of a list attribute reread, delete and reinsert the whole stored list for every entry, so 8760 entries would mean tens of millions of row operations. A hand-written `ftdt.SimulationRunDbObserver` (TOP mechanism) stores an added entry by writing the list as it now is. `finishRun` adds all entries but the last with `NotificationScope.MINIMAL` (memory only), sending clients the same generated command the `add…` method would send, and adds the last one normally, which stores the list in one write. Calling the DAO from `RunStore` was tried first and rejected: the mock persistence of the test setups has no DAO factory, so no GUI test could end a run. The end of a run is not one database transaction; `running` is cleared last.

## Risks / Trade-offs

- [List attributes may lose order or repeated values] → the generated schema keys each list table by `(id, index)`; equal multipliers and 8760 series entries are tested across a restart.
- [D9 leans on generator internals] → the tests read the lists back after a restart and from a subscribed client, so a change in a later MontiGem version shows up.
- [One energy series only] → PLAN interpretation 8 picks its granularity from T. SRS Table 4.3 also words it as an hourly series plus the most recent 300 minutes; for T > 300 min those minutes are not kept. Followed PLAN; to be confirmed before step 12.
- [The frontend build also transpiles backend Java] → mark the backend-only helper so that it is skipped, if the build reports it.
- [Schema is never migrated] → delete `backend/data/` before the next local start.

## Migration Plan

Delete `backend/data/`; the schema is created on the next start. It only holds twins and snapshots of test runs.

## Open Questions

None for this step.
