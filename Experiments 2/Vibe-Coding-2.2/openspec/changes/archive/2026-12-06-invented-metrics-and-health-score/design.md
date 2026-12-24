# Design

## Context

Step 05 exposes `AcceptedMessageListener` and persists changed machines; `GlobalStats` is an immutable class read by `GlobalStatsRepository.load()` and served by `StatsController`; `global_stats` is reset at start by `schema.sql`. I verified from M-1 that the accepted counts are 117, 13407, 538, 374, 11368 and 6080 (31,884) and give exactly 41,000.00 g and 109.21 kWh. See proposal.md for scope.

## Goals / Non-Goals

**Goals:** exact totals, correct score, recompute events, evidence for PER-1.
**Non-Goals:** WebSocket push, schedules (SCH-8), UI.

## Decisions

- **`MonitoringStats`** (`monitoring`, `@Service`, `synchronized` methods) implements `AcceptedMessageListener` and a new `MachineStateListener` (`ingestion`). Per-machine counters in a map keyed by machine ID; on every 100th message add `100 × factor` to `BigDecimal` totals (`BigDecimal.valueOf(factor)`), persist `GlobalStats` through the new `GlobalStatsRepository.update`. `BigDecimal` avoids drift; totals are written as `double`.
- **`HealthScore`** (pure, static): `compute(machines, today)` returns the int score or -1. Dates are parsed with `LocalDate.parse`; "Never", "Unknown" and unparseable text exclude a machine. Rounding is `Math.round` (half up) for machine scores and the mean.
- **State hook**: `IngestService` calls `MachineStateListener.onStateChanged` after persisting when `ProcessResult.stateChanged()`; listeners injected via `ObjectProvider` like the accepted listeners.
- **Maintenance method**: `MonitoringStats.applyMaintenance(machineId, lastMaintenance, maintenanceDue)` validates the strings (ISO date, "Never" or "Unknown"), sets the live machine, persists it and recomputes.
- **Clock**: a `Clock` bean (`Clock.systemDefaultZone()`) in `config`; tests supply a fixed clock. No scheduled recompute (I-21).
- **Count log**: a daemon single-thread `ScheduledExecutorService` every 10 s logs `Accepted messages: <displayName>=<n>, ...` only if any count changed since the last log; started in `@PostConstruct`, shut down in `@PreDestroy`.
- **Serving**: `StatsController` is unchanged and still reads the database.
- **Tests**: `HealthScore` unit tests; `MonitoringStats` tests in a Spring context with its own database URL and fixed clock; the AC-2 test pushes all of M-1 through `IngestService.handle`; PER-1 tests enqueue the busiest second (grouped by `floor(receive time)`) and all of M-1 through the queue and measure time.

## Risks / Trade-offs

- [Per-message persistence may be slow] -> measured by the PER-1 tests; if too slow, batch the updates.
- [`ObjectProvider` order of listeners] -> not relied on.
- [Synchronised stats and the ingest thread] -> only short critical sections.
