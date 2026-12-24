# Tasks

## 1. Counting and totals

- [x] 1.1 Add `Constants`, `GlobalStatsRepository.update`, `StatsService` (synchronized, write-through, 6-decimal rounding) and `MetricsService` (accepted-message listener, update step at every 100th message); verify unit tests for accepted-only counting, per-machine counters, no change at 99, 120 g and 0.12 kWh at the 100th gripper message, and different types
- [x] 1.2 Add the periodic count log (`@EnableScheduling`, `logCounts` every 10 s only while counts changed); verify a test of `logCounts` for changed and quiet periods

## 2. Health score

- [x] 2.1 Implement `HealthScoreCalculator` with the exact integer formula, clamping, ERROR cap and mean rounding; verify a table test (no machines, Never/Unknown, due not after last, d = 0, d = D, d > D, d < 0, half-up cases, ERROR cap 25 and low score kept, mean 50 and 75 gives 63)
- [x] 2.2 Add the `Clock` bean, `StateChangeListener`, the state-change call in `MessageProcessor`, and `HealthScoreService` (recompute, `applyMaintenanceDates`); verify tests that the score is recomputed on a state change, not on a non-state change, and when dates are applied, with a fixed clock and stored values

## 3. Acceptance and performance

- [x] 3.1 Add the AC-2 test (full recorded pass: counters 117, 13407, 538, 374, 11368, 6080; totals 41000.0 and 109.21; health -1) and an API test that `/api/stats` shows live totals and a score after dates are applied; verify they pass
- [x] 3.2 Add the PER-1 test (all 31,911 messages through `IngestService` with the real repository; no loss, counters match, rate well above 416 messages per second); verify it passes
- [x] 3.3 Live check: broker up, backend started, one replay pass; verify `GET /api/stats` shows 41000.0, 109.21 and -1 and the count log appears; update `README.md`; run `gradle build`

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
