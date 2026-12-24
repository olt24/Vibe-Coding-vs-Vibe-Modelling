# Design

## Context

`MessageProcessor` applies each message on the ingest thread, stores a changed machine and tells `AcceptedMessageListener` beans. `global_stats` holds one row that nothing writes. Later steps set maintenance dates from request and scheduler threads. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A health-score calculation testable without clock, database or threads.

**Non-Goals:**
- Push to the UI (step 08), schedules (SCH-8), recomputation at midnight (I-21).

## Decisions

**Classes** (`monitoring/`):
- `GlobalStatsService` holds the current statistics, accumulates the totals in `BigDecimal` and writes through the repository. Adding doubles was rejected: blocks of 0.1 kWh drift.
- `HealthScore`: pure functions over machines and a date.
- `MessageMetrics` implements `AcceptedMessageListener`: counts per machine, adds a block at every 100th message, and asks for recomputation when the machine's state differs from the one it saw last. A second listener interface for state changes was rejected; the accepted message is the only thing that changes a state.
- `MaintenanceService`: `setMaintenanceDates(machineId, last, due)`, null meaning "Never" or "Unknown"; stores the machine and recomputes.

**Lock.** The machines' live objects and the statistics are shared between threads from now on. `MachineRegistry` offers one monitor; the processor holds it from applying a message until the listeners return, and the maintenance service while it changes and recomputes. Per-machine locks were rejected: the score reads all machines, and contention at 416 messages per second is negligible.

**Today.** A `java.time.Clock` bean with the system zone (I-17), replaced in tests.

**Log.** A scheduled task every 10 s logs the counts if they changed since the last time.

**Throughput test.** All of M-1 through processor, database and listeners in a Spring context, timed; the same run checks the AC-1 and AC-2 values.

## Risks / Trade-offs

- [QoS 0 messages could be dropped between broker and backend, changing counts] -> Check the counts after a live pass against those computed from the file.
- [The score is stale after midnight until the next event] -> Required by I-21.
