# Proposal

## Why

The dashboard needs the global statistics of the line: invented CO2 and energy totals driven by the number of accepted messages (MON-5), and a health score from maintenance dates (MON-6). Ingestion (step 05) already exposes an accepted-message hook; this step uses it and proves that processing keeps up with the replay (PER-1, AC-2).

## What Changes

- Count accepted messages per machine; at every 100th message of a machine add 100 x `co2PerEvent` to `totalCo2Emissions` and 100 x `electricityKwhPerEvent` to `totalEnergyConsumption`, with the factors of its type; counters and totals start at 0.
- Compute the health score: the rounded mean of the machine scores over machines with valid maintenance dates (ERROR caps a machine's score at 25), or -1 when no machine takes part; recompute on every machine state change and through a method that sets maintenance dates (for SCH-8).
- Persist the global statistics and keep serving them at `GET /api/stats` (unchanged JSON).
- Log the accepted-message count of each machine every 10 s while the counts change.
- Prove PER-1: the busiest second of M-1 (416 messages) is processed within a second, and all of M-1 gives 41,000.00 g, 109.21 kWh and health N/A (AC-2).

## Capabilities

### New Capabilities
- `message-metrics`: per-machine accepted-message counting, CO2 and energy totals, periodic count log and throughput.
- `health-score`: machine scores and the global health score, with their recompute events.

### Modified Capabilities

## Impact

- New classes in `monitoring` (`MonitoringStats`, `HealthScore`), a state-change hook in `ingestion`, `GlobalStatsRepository.update`, a `Clock` bean; tests.
- `GET /api/stats` keeps its shape; values now change. No WebSocket push (later step).
- Covers SRS: MON-5, MON-6, ING-6, PER-1, AC-2.
