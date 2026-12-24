## 1. Statistics

- [x] 1.1 Add `GlobalStatsRepository.update` and a `Clock` bean
- [x] 1.2 Write `HealthScore` (pure calculator)
- [x] 1.3 Add `MachineStateListener` and call it from `IngestService` on state changes
- [x] 1.4 Write `MonitoringStats`: counters, totals every 100th message, persistence, health recompute, `applyMaintenance`, periodic count log

## 2. Tests

- [x] 2.1 Write `HealthScore` unit tests
- [x] 2.2 Write `MonitoringStats` tests (counting rules, totals, persistence and `/api/stats`, recompute events, count log)
- [x] 2.3 Write the AC-2 test (all of M-1) and the PER-1 tests (busiest second, full-speed throughput)

## 3. Verification

- [x] 3.1 Run `gradle build`
- [x] 3.2 With broker and replay, check `GET /api/stats` shows 41000.0, 109.21 and -1; update `README.md`
