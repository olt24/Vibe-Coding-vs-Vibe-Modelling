# Design

## Context

See proposal.md for motivation. The "UI actions", "Run ownership", "Identifiers", "Publishing run progress", "Action log" and "Backend domain writes" decisions of `PLAN.md` and Interpretations I-16 and I-22 apply and are not repeated.

Observed:

- The engine of step 09 (`dtps.simulation`) takes a `RunConfig` and a `RunObserver` and runs on its own thread; its observer calls must stay short. A slot's log is read as text from the run.
- `DomainWriter` runs submitted tasks one at a time on its own thread, holding `DomainWriter.LOCK`; a command that changes the domain must hold the same lock. Tests give it `Runnable::run`, because the managers are static and depend on the context a test activated.
- The monitoring service writes only differences, in one task per change and a periodic flush; this is the pattern to follow.
- A mock test setup lists an abstract class only through an override in `backend/src/main/java/dtps/DtpsMock.java`; every further abstract class needs one.
- Generated builders of subclasses share no builder type; `MachineRegistry` shows the pattern.
- `GlobalStatsTest` and `MonitoringServiceTest` show how a test starts the backend's data on the backend context and reads it on a client.

## Goals / Non-Goals

**Goals:**

- Runs as ordinary domain data that every view can load and watch.
- A model whose progress writes are cheap enough for the engine's fastest runs.

**Non-Goals:**

- Views, forms and messages for user input (steps 11 to 14), the estimate, export and import, comparison.
- Deleting runs or limiting how many are kept.

## Decisions

**Model.** Added to `Dtps.umlp` as the "Run ownership" and "Identifiers" decisions and SRS Table 5.1 say:

- `Simulation`: `simulationId`, `name`, `state` (enum `SimulationState`: RUNNING, FINISHED, FAILED), `failureReason`, `fullSimulation`, `machineKeys`, `startTime`, `duration`, `totalConsumption`, `avgConsumption`, `countMachines`; a composition to one `SimConfig`; an ordered composition to its `SimMachine` slots.
- `SimConfig`: `speedModifier`, `errorChance`, `nonRecoverableErrorChance` (0 to 1), `maxRetriesPerPackage`, `errorRecoveryTimeMs`, `randomSeed`, `redPackagesCount`, `bluePackagesCount`, `packageOrder` (enum), `verboseLog`, `processName`.
- abstract `SimMachine`: `name`, `currentState` (enum with every state of the model), `running`, `actionLog`; a composition to its own `SimConfig` and an association to at most one `SimMachineResult`. Subtypes `SimSortingLine`, `SimVacuumGripper` (`itemGrabbed`), `SimConveyorBelt`, `SimMultiProcessing` (`ovenLight`, `itemInOven`, `sawRunning`, `turntablePosition`), `SimHighBay` (`itemOnCantilever`, `cranePosition`, `storedItems`).
- `SimMachineResult`: `simMachineResultId`, `machineName` and the slot results of Table 4.3.
- Enums for the states, the order and the positions. The `<<singleton>>` service `SimulationService` with `startSimulation`, `stopSimulation(Simulation)` and `restartSimulation(Simulation)`.

Types settled by generating the code: `long`, `int`, `double` and `boolean` attributes and command arguments are supported, as are enums as attributes. An enum as a command argument is not: the generator turns it into the identifier of a domain object. So `startSimulation` takes the order as the text `COLOR_SORTED` or `RANDOM`, which it converts and refuses if it is neither. The generator also requires a hand-written class for each command (`dtps.commands.StartSimulation` and so on, extending the generated base class and returning a `StatusResult` from `doAction`), and domain objects arrive as their identifiers (`simulationGemId`).

**As built:** the hand-written commands are translated for the browser and so cannot name backend-only classes. They call `SimulationCommands.handler()` (a scalar interface, empty in the browser); the erased `SimulationCommandHandling` does the work below, and `SimulationRuns.install` sets it. Names avoid `publish`, which the read-only guard test forbids in backend sources.

**Commands do the domain work under the lock.** The commands are generated; their behaviour is written in the backend. A start builds the run and its slots and results holders in one go while holding `DomainWriter.LOCK`, draws a seed for 0, then starts the engine. Parameters are checked by building the engine's `RunConfig`, which refuses what no run can have; the check comes before anything is created. A stop asks the engine's run to stop if the run is RUNNING; a restart reads the ended run's configuration and starts a new run from it. Stop and restart of a run the engine does not know about (for example after a restart of DTPS, as no run survives one) change nothing.

**A registry of active runs and one publisher.** A small backend service, started with the application and given to the commands, keeps the engine runs of the active simulations by the run's id and one periodic task on the `DomainWriter`. The observer of a run only stores the latest snapshot of each slot and marks it as changed; it never writes. Every 200 ms the task writes the changed values of every active run; at slot start (when the result and the slot's holders are created), slot end and run end an immediate task writes them; every second it also writes the run's duration and the slots' log texts. A run leaves the registry after a final write. Alternative: a timer per run; rejected, as it needs a handle to cancel on `DomainWriter` and multiplies threads that wait.

**Only differences are written**, as in monitoring: a value that is the same is not set again. Totals are computed from the slots in the same task, so that run and slots agree.

**Identifiers.** `simulationId` and `simMachineResultId` are set to the object's identifier right after it is created, as text.

**A restart reads the stored seed.** The configuration holds the seed that was used, so a restart does not draw again.

**Tests.** Plain JUnit tests of the publisher with a recorded sequence of snapshots and a recording writer, without timing. Tests with the generated mock setup and one client: start, stop and restart by command on the backend context, reading on the client; AC-5; two concurrent runs; restart with equal plant results while the old run remains; a seed of 0; refused parameters; monitored machines and statistics unchanged; the 1,000-workpiece run with writes under 3 s. The runs in these tests take real time, so they wait for the run's end with a limit, never for a fixed time.

## Risks / Trade-offs

- [The mock setup may bind its active context to the test's thread, so that the engine's and the publisher's threads cannot write] → The first tasks prove a write from another thread; if it fails, tests run the publisher on the test's thread (a writer with `Runnable::run`), as the monitoring tests do.
- [Resolved in task 1.2: a second thread can write the objects while a backend context is active, so the engine's and the publisher's threads may write in tests too. Trap found: `getResult()` of an optional association without a value logs a MontiGem error that ends the JVM; code reads `getResultGem().isPresent()` first]
- [A generated command may not accept an enum, a long or a boolean argument, or may report an invalid argument badly] → Checked first; fall back to `String`/`int` arguments that the command converts.
- [Progress writes of fast runs load the writer and every open view] → Only differences, one write round per 200 ms; the 1,000-workpiece test measures it, and the log text, the largest value, changes once a second.
- [A run in RUNNING when DTPS stops would stay RUNNING in no data, as nothing survives a restart (DAT-1)] → Nothing to do; the engine's threads are daemons.
