# Design

## Context

`models/Ftdt.umlp` holds the twin classes only. Every generated column is `NOT NULL`, composition and list attributes produce extra tables whose constraint names are checked against the 63-byte limit (standing rule 3), and a mandatory `[1]` composition forbids a parameterless draft object. The generated manager offers builders, lists, getters by id and deletes per class; MontiGem never migrates a schema, so a changed model needs a fresh database. The simulation (steps 10 to 13) is not built yet.

## Goals / Non-Goals

**Goals:** the Table 5.1 model with short roles, a tested store for create and finish, durable and never-deleted runs.

**Non-Goals:** results computation (step 12), run control (step 13), listing or comparing runs in the UI.

## Decisions

- **Model.** Classes and attributes as in PLAN step 09: `SimulationRun` with `name`, `timeCreated`, `Optional<LocalDateTime> timeEnded` (a column cannot be null, so "not ended" is an empty optional), `long duration` (real ms), `vectorG` and `vectorMSortingLine01` to `vectorMHighBay01` (the OPT-3 step 2 order: g, then the six multipliers; the order of this vector is that of the plan, not of Table 1.2), `expectedPackages`, `generatedPackages`, `estimatedThroughput`, `realThroughput`, `estimatedTimePerPackage`, `realTimePerPackage`, `List<Integer> packagesPerHour`, `totalEnergy`, `List<Double> energySeries`, `boolean running`; `SimulationParameters` with `simulationDays`, `simulationHours`, `simulationMinutes`, `speedMultiplier`, `packageGenerationInterval`, `List<Double> machinePowerMultipliers` (process order); `MachineResult` with `machineName`, `energy`, `overheatingCounter`, `processedSteps`.
- **Compositions.** `composition [1] SimulationRun (run) -> (params) SimulationParameters [1];` and `composition [1] SimulationRun (run) -> (results) MachineResult [*];` with both ends named; resulting table names stay below 63 bytes (checked by the standing schema check after every model change).
- **Generated builder API (read from the generated code).** `SimulationParametersBuilder` takes boxed values and `machinePowerMultipliers(List<Double>)`; `MachineResultBuilder` takes `machineName`, `energy`, `overheatingCounter`, `processedSteps`; `SimulationRunBuilder` has one setter per attribute (`timeEnded(Optional<LocalDateTime>)`, `packagesPerHour(List<Integer>)`, `energySeries(List<Double>)`, `vectorMSortingLine01(Double)` and so on), `params(SimulationParameters)` and `resultsAdd(MachineResult)`/`results(Set<MachineResult>)` for the compositions. A run is fetched by `FtdtManager.simulationRunOpt(long)`. After creation a list attribute has no whole-list setter, only `add...(int, E)`/`remove...(int)` and `get...List()`, so `finishRun` clears and refills the two lists by index. The results are a set: the read order is not guaranteed, so the store reads and writes the six machine results by machine name and presents them in process order.
- **Builder order.** The store builds the parts first (parameters, six results) and the run last with all mandatory fields, as the builder rules require; the exact generated builder API is read from the generated code before writing the store, and any difference to this plan is recorded here.
- **Store.** `ftdt.sim.RunStore` (`@jsweet.lang.Erased`, static methods over the generated manager): `createRun(RunParameters, LocalDateTime)` returns the new run id and `finishRun(long, RunResultValues, LocalDateTime, long)` completes a run; an unknown id throws `IllegalArgumentException`. The name is `"Run " + yyyy-MM-dd HH:mm:ss` of the creation time. `RunParameters` and `RunResultValues` are plain holders (days, hours, minutes, speed multiplier, g, six multipliers in process order; and the stored Table 4.3 values plus six per-machine results in process order). `createRun` copies g and the six multipliers into the vector of the run.
- **No deletion.** `RunStore` has no delete operation and nothing else in hand-written code calls the generated delete for runs; a test greps the sources for this.
- **Tests.**
  - Mock-based tests for the store logic: created run content, six results in process order, finish writes everything, unknown id rejected, ids positive, distinct and increasing, parameters unchanged by finish.
  - A database-backed test with the generated SQL setup on the in-memory test database (the backend test task already points the environment at it): the same flow, then the DAO factory is initialised again and the run is read back from the database, which proves values come from SQL and not from an object cache.
  - A real restart: the backend is started twice on the same H2 file after a run was stored, and the stored rows are counted with the H2 shell tool (a verification command, not application code).
- **Schema.** The standing 63-byte check runs on the new `Ftdt.sql`; the development database file is deleted before the first start with the new model (no migration).

## Risks / Trade-offs

- [Schema identifiers collide after truncation] → Short role names and the standing check; fix names if it reports anything.
- [Optional or list attributes behave differently from the documentation] → Verified by the generated code and the database-backed test before the store is written against them.
- [Old development database lacks the new tables] → The file `backend/data/ftdt.mv.db` is recreated; recorded as a known step in the tasks.
- [Vector order confusion between Table 1.2 and OPT-3] → The vector fields are named per machine, and a test checks each field against the parameter it came from.
