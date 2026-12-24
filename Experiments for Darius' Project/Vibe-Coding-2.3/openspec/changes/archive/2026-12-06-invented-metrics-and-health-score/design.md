# Design

## Context

Step 05 delivers `MessageProcessor` with an `AcceptedMessageListener` hook, `MachineRegistry`, and `GlobalStatsRepository.find()`. `global_stats` holds the single row. SRS: MON-5, MON-6, PER-1, Table 1.3 (`STATS_UPDATE_INTERVAL` 100, `ERROR_STATE_SCORE_CAP` 25). Hand calculation from M-1 gives exactly 41,000.00 g and 109.21 kWh with all 31,884 registered-machine messages counted.

## Goals / Non-Goals

**Goals:** exact counters and totals, exact integer health formula, hooks for scheduling (dates) later, proof of PER-1.
**Non-Goals:** pushing stats to the UI (later step), schedules themselves (SCH-8), persistence of counters.

## Decisions

- **`MetricsService`** (`monitoring`): implements `AcceptedMessageListener`; `ConcurrentHashMap<String, long>`-like counters keyed by machine ID; `synchronized onAccepted`: increments; when `count % 100 == 0` adds `100 * co2PerEvent` and `100 * electricityKwhPerEvent` to in-memory totals and calls `StatsService.addTotals`. Constants `STATS_UPDATE_INTERVAL = 100` in a `Constants` class with `ERROR_STATE_SCORE_CAP = 25`.
- **`StatsService`** owns the single stats record: fields `healthScore`, `totalCo2`, `totalEnergy` guarded by `synchronized`; every change writes through `GlobalStatsRepository.update`. Totals accumulate in a `double`; to avoid visible floating-point dust the stored value is rounded to 6 decimals at write time (`Math.round(x*1e6)/1e6`), which keeps 41000.0 and 109.21 exact.
- **`HealthScoreCalculator`** (pure, static): `machineScore(LocalDate last, LocalDate due, LocalDate today, MachineState state)` returns `OptionalInt`; `D = DAYS.between(last, due)`, `d = DAYS.between(last, today)`; score = `Math.floorDiv(200*(D-d) + D, 2*D)` (exact half-up of 100·(D−d)/D), clamped 0 to 100, capped at 25 for ERROR; `healthScore(List<Integer>)` = `-1` if empty else `Math.floorDiv(2*sum + n, 2*n)`. Dates parse with `LocalDate.parse` (ISO); anything else (Never, Unknown, unparsable) means not participating.
- **`HealthScoreService`**: implements new `StateChangeListener`; `recompute()` reads all machines from `MachineRegistry`, uses the injected `Clock` for today (`LocalDate.now(clock)`), and calls `StatsService.setHealthScore`; `applyMaintenanceDates(machineId, last, due)` sets the strings, persists via `MonitoringMachineRepository.update`, and recomputes. All three methods synchronized on the service.
- **State-change hook**: `StateChangeListener.onStateChanged(MonitoringMachine)`; `MessageProcessor` compares the state before and after each message and calls the listeners after persisting; failures in listeners are caught like accepted listeners. `MessageProcessor` gets its listener lists through `ObjectProvider`s (existing pattern).
- **`Clock` bean** in `config`: `Clock.systemDefaultZone()` (I-17); tests pass fixed clocks.
- **Count logging**: `@EnableScheduling` config class; `MetricsService.logCounts()` annotated `@Scheduled(fixedRate = 10_000)`, logs one INFO line per machine only if a message was accepted since the last log (dirty flag).
- **Stats endpoint**: `StatsController` unchanged; it reads `GlobalStatsRepository.find()`, and `GlobalStatsRepository` gains `update(GlobalStats)`.
- **Initial state**: on startup `StatsService` leaves the persisted initial row (-1, 0, 0) untouched; the in-memory totals start at 0.
- **Tests**: calculator table; metrics counting with the registry and a fake stats sink; AC-2 with the real recorded data (reusing `RecordedPassTest` reading helper); PER-1 through `IngestService` with the real repository (Spring-less, `RegistryTestSupport` H2), asserting counters equal the recorded counts and elapsed time below the recorded pass time by a wide margin (rate at least 5x 416 msg/s).

## Risks / Trade-offs

- Health score is a snapshot at events only (I-21), so it can be stale after midnight until the next event or the 30-minute transfer in a later step → accepted by the SRS.
- Listener calls happen on the ingest thread; `synchronized` sections must stay short → they only do arithmetic and one H2 update per hundredth message or state change.
