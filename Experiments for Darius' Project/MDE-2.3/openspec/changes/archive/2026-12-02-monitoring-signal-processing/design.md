# Design

## Context

`IngestionPipeline` hands `SignalEvent`s in arrival order to a handler that only logs them. The monitored machines and `GlobalStats` exist as domain objects. The decisions "Ingestion processing", "Backend domain writes" and "Constants" of `PLAN.md` apply. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**

- Table 3.1, counting and the health formula testable as pure Java, without database or broker.
- One place through which the backend changes domain data outside commands.

**Non-Goals:**

- No views (step 06) and no transfer of maintenance dates (step 18).

## Decisions

### Model and writer
- `dtps.monitoring.MonitoringModel` (pure): one snapshot per machine (state, attributes by name, message count), the CO2 and energy totals and the figures of the next status line. `apply(event)` changes the snapshot and returns the state change, if any. It is synchronised, because the consumer thread writes and the writer thread reads.
- `dtps.monitoring.HealthScore` (pure): the formula over (last, due, in ERROR) and today.
- `dtps.monitoring.MonitoringService`: connects both to the domain. It looks the domain objects up once at start and keeps them. A state change is handed to the writer at once; every 200 ms the writer copies the other attributes and totals, setting a value only if it differs. `recomputeHealthScore()` is the method for later changes of maintenance dates.
- `dtps.DomainWriter`: a single thread that runs every task under one static lock and logs failures, so that a failing task does not end a periodic one. Commands of later steps take the same lock. It implements `Executor`, so tests run tasks directly.

Alternative: write every changed attribute from the consumer thread; rejected by the "Ingestion processing" decision (PER-1, PER-2).

### Attributes by name
The snapshot keys attributes by their domain attribute names, and one `switch` per machine class in the service writes them. The rules of Table 3.1 are a table from machine type and signal to attribute in the model. The belt keeps the latest `conveyorActBackward` in the snapshot although it is no attribute.

### Delay
The longest delay is measured from arrival to the application of the event to the snapshot, and for state changes also until the domain object is written; the larger figure counts. So a slow database write cannot hide.

### Constants
`dtps.DtpsConstants` holds `STATS_UPDATE_INTERVAL` = 100 and `ERROR_STATE_SCORE_CAP` = 25.

### Tests
Pure backend tests: each rule, counting, health including the cap, and all of M-1 through parsing and the model asserting Table 7.1, state changes, RUNNING phases, counts, totals and health −1. `DtpsMockTestSetup` tests in `frontend/src/test`: AC-3 and the health score on domain objects as seen by a client, and all of M-1 through the pipeline into the domain objects asserting Table 7.1. One further test runs the writes on the generated H2 setup, because the mock replaces persistence. The frontend tests read M-1 with the replay's reader (test dependency).

## Risks / Trade-offs

- [Writing domain objects from a thread of our own is not a command] -> intended by the "Backend domain writes" decision; the live checks confirm that writes succeed and the status delay stays small.
- [Domain objects looked up once could become stale if something else replaced them] -> machines and `GlobalStats` are never recreated while the backend runs.
- [Floating-point totals] -> only additions of a few factors; displayed and compared with two decimals.
