# Design

## Context

`dtps.simulation` executes a run on its own thread and reports to a `SimulationObserver`; it knows nothing of domain objects. Domain objects are changed outside commands only on the `DomainWriter` thread, which holds `DomainWriter.LOCK` (decision "Backend domain writes"). MontiGem's test setups keep the active backend or client context in global singletons, so a test cannot let another thread write domain objects while it switches contexts.

## Goals / Non-Goals

**Goals:** runs as domain objects fed from the engine; three service commands; the engine never waits for domain writes; the whole path testable on the test thread.

**Non-Goals:** any view (steps 11–14); changes to the simulation model; persistence beyond the backend's lifetime.

## Decisions

### Model
- `Simulation`, `SimConfig`, abstract `SimMachine` with five subclasses, `SimMachineResult`; enums `SimulationState`, `PackageOrder`, `SlotState`, `TurntablePosition`, `CranePosition`. The enum names differ from the engine's (`BatchOrder`, `ProcessState`) so that the pure engine and the generated domain types cannot be confused; values are mapped by name.
- Associations as in decision "Run ownership", roles `config`, `slots` (ordered), `result`.
- Counts and speed are `int`; times in ms, consumption and seed-independent sums that can grow are `long`; chances and throughput `double`.
- The package order is a `String` argument (`COLOR_SORTED` or `RANDOM`), because MontiGem passes an enum-typed service argument as an object identifier; machine keys as one comma-separated string, empty for a full run.
- No `slotKey` attribute: a slot is identified by its configuration's `processName`, which is unique per slot type (Table 4.1).

### Backend code in `dtps.runs`
- `RunRequest`: the parameters of Table 3.3 as a record, with the checks, the normalisation of machine keys and the conversion to `RunParameters`.
- `RunPublisher`: the observer of one run. Callbacks only update an in-memory picture under the publisher's own lock. `publish(now)` copies that picture into the domain objects, setting only values that differ.
- `SimulationRuns`: creates domain objects, owns the active engines, and implements start, stop, restart and `publishAll`. One instance installed as `RunActions`, which the command implementations use.
- `RunObjects` (helper): builds and writes the domain objects.

### Publishing rhythm
`publishAll` is repeated on the `DomainWriter` every 200 ms. Slot start, slot end and run end additionally submit an immediate publish to the writer. State, flags, internals, results and totals are written at each publish; logs and the run duration at most once per second and always at slot start, slot end and run end. 1 s is well inside the 5 s of PER-5. `ActionLog.text()` is built only when it is written, not per line.
Within one publish the slots are written first and the run's state last, so a client that sees an ended run sees final slots.

### Injected writer
`SimulationRuns` receives the `Executor` for immediate publishes, a clock for start time and log timestamps and a seed source. Production passes the `DomainWriter`; tests pass a queue that the test thread drains, and call `publishAll` themselves.

### Commands
MontiGem compiles command classes and everything they import into the browser application. The commands therefore import only `dtps.RunActions`, a small browser-compilable class that `SimulationRuns` extends, and their `doAction` is marked backend-only. `doAction` delegates to it; the service takes `DomainWriter.LOCK`, and the command returns `StatusResult.ok` or `error`; the reason of a refusal is logged. Stop and restart take the run object; they check its stored state. Restart rebuilds the request from the stored configuration, which includes the actual seed.

### Not Table 3.3 limits
The command accepts any speed ≥ 1 (I-23: import allows speeds outside the presets) and seeds 0 to 2^31 − 1 (I-21). The form restricts further in step 11.

## Risks / Trade-offs

- [A long `actionLog` may not fit the generated database column] → check the generated schema and cover a 400-line log with a database test.
- [Publishing a stale picture after the run ended] → a publisher that has written the final picture is removed from the active runs; later publishes do nothing.
- [Domain writes at speed 10,000] → writes happen at most every 200 ms and never on the engine thread.
- [A failing domain write] → the writer logs it; the next publish compares and retries because values are compared with the domain objects.
