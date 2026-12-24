# Design

## Context

`dtps.simulation` (step 09) runs a configuration on its own thread and reports to a `RunObserver` called outside its lock; `stop()` returns at once. Domain writes outside commands go through the one `DomainWriter`, whose lock command implementations also take. The diagram has no singleton service and no composition yet. The generated mock manager cannot list abstract classes without help (`DtpsMock`).

## Goals / Non-Goals

**Goals:**
- Runs as synchronised domain data, controlled only by commands.

**Non-Goals:**
- Any view, the form checks with messages, the estimate, export and import (later steps).

## Decisions

**Model** as `PLAN.md` (Run ownership), every association role named; both ends named so that table names stay short and distinct. Slots are ordered. Enums of the model (`SimulationState`, `SimSlotState`, `PackageOrder`, `TurntablePosition`, `CranePosition`) are mapped from the engine's by name.

**Service.** `startSimulation` takes the package order as its name (`String`): this MontiGem version generates code that does not compile for an enum parameter of a service method. `SimulationService` is a `<<singleton>>`; its generated commands are implemented in backend HWC. Each takes the writer lock and delegates to `dtps.simulation.RunService` (erased), which is installed once at application start, and by tests. Refusals return an error result and change nothing.

**Seed.** A configured 0 is replaced before the configuration is stored, so a restart only has to copy the stored configuration.

**Publishing** (`PLAN.md`, Publishing run progress). The observer only asks the writer for a publication when a slot starts or ends and when the run ends. A periodic writer task publishes every 200 ms; logs and run duration are included every fifth time, and whenever a slot started or ended or the run ended. A publication reads the engine's snapshot and calls only setters whose value differs. The run state is written last, so a client that sees a run ended sees it complete.

**Tests** use a writer whose queued tasks and periodic task the test runs itself, because the mock domain is bound to the test thread. The test client subscribes to new runs as a page does; without it a client keeps the list it loaded first.

**Internal faults.** The run thread catches a runtime exception, logs it, marks all slots ended and ends the run FAILED with `Internal error`.

**Shutdown** stops all active runs.

## Risks / Trade-offs

- Every setter writes and broadcasts. Publishing at intervals and only changes bounds this.
- The action log is one string attribute that is resent whole when it changed (at most 400 lines, once a second).
- Generated names of commands and the mock's support for compositions are only known after generating; the first task builds the model alone.
