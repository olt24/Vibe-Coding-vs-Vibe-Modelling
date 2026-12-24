# Design

## Context

`EventDispatcher` hands `SignalEvent`s to one consumer thread; the consumer only traces them. The generated setters persist through a pooled connection per statement and broadcast to subscribed clients through a synchronized sender, so they work from any backend thread. A prototype of Table 3.1 over M-1 reproduces AC-1 and AC-2. `PLAN.md` fixes the Decisions Ingestion processing, Backend domain writes, Constants, Date-time attributes and I-7.

## Goals / Non-Goals

**Goals:** live machines and metrics, testable without broker or database, and one safe path for later background writes.

**Non-Goals:** any UI (steps 06, 07); setting maintenance dates from schedules (step 18); simulation.

## Decisions

- **Pure core in `dtps.monitoring`.** `MonitoringProcessor` holds one snapshot per machine (state, attributes by their model names, latest backward-conveyor value, accepted count) and the totals. `process` applies one event and returns the state change if any; `takeChanges` returns the machines changed since the last call; `takeStatus` returns a status report if messages were accepted since the last one. It is synchronized, as the writer reads while the consumer writes. `HealthScore` is a pure function of (last, due, error) per machine and today.
- **Decimal totals.** Totals accumulate as `BigDecimal` so that no rounding error builds up; the domain holds the `double`.
- **`DomainWriter`.** One scheduled thread and one reentrant lock. Tasks run on that thread under the lock; later command implementations take the same lock. Failing tasks are logged and do not stop the periodic ones. An immediate variant runs tasks on the calling thread, for tests on the mock setup, whose active manager belongs to the test.
- **`MonitoringService`** connects the parts: the consumer calls the processor and submits each state change to the writer at once; every 200 ms the writer applies the changed snapshots and totals, comparing with the domain values; every 10 s it logs the status line. A state change write also recomputes the health score from the domain objects. `recomputeHealthScore()` is public for step 18. Domain objects are read fresh from the manager for each write.
- **State is written only on the immediate path**, so a periodic write can never put an older state over a newer one.
- **Delay** is measured on the monotonic clock from the arrival stamp of the event to the moment the consumer processes it.
- **Clock.** "Today" comes from an injected `java.time.Clock` in the system zone (I-7).
- **Constants** `STATS_UPDATE_INTERVAL` and `ERROR_STATE_SCORE_CAP` in `dtps.Constants`. All new backend classes are `@jsweet.lang.Erased`; `MachineType` becomes public.
- **Tests.** Backend: rules, counting, status, health, writer, and all of M-1 through parser and processor. `DtpsMockTestSetup` tests: service to domain to client, AC-3, and recomputation after changed dates.

## Risks / Trade-offs

- [Mock tests cannot exercise the writer's own thread against the running backend's manager] → check once that a client of the running backend sees processed changes.
- [A write that fails leaves the machine behind the snapshot until it changes again] → the failure is logged; the database is in memory.
- [Non-state attributes are visible up to 200 ms late] → within the 1 s of PER-2.
