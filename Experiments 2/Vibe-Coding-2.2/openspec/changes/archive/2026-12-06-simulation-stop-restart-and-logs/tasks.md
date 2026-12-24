## 1. Log

- [x] 1.1 Write `LogBuffer` (timestamped lines, window of 400, skipped line, change counter) and `LogBufferTest`
- [x] 1.2 Add `action_log` to `schema.sql`; extend repository and views with `actionLog` and `findDetails(id, withLogs)`
- [x] 1.3 Give each `SlotRunner` a `LogBuffer`, pass it to the processor, persist it with the slot

## 2. Control

- [x] 2.1 Add `stopRequested`, `SimulationService.stop` and the stop line (I-13), full-run loop check, final state "Stopped by user"
- [x] 2.2 Add `SimulationService.restart` rebuilding the request from the stored run
- [x] 2.3 Add the stop and restart endpoints with 404 and 409 to `SimulationController`

## 3. Push

- [x] 3.1 Write `SimulationListener`; call it at run start, from the tick, at slot end and run end, and for log windows
- [x] 3.2 Make `PushService` implement it (`simulation` and `simulationLog` messages)

## 4. Tests

- [x] 4.1 Service tests: AC-6 two tool-swap lines, AC-9 (seed 42 and restart), AC-10 backend part, stop in a recovery wait, partial stop line, stop of an ended run (409), restart of a running run (409), 400-line window with correct skipped count, no verbose lines by default
- [x] 4.2 PER-4 with verbose logging under 3 s; push tests (`simulation`, `simulationLog`) with a WebSocket client

## 5. Verification

- [x] 5.1 Run `gradle build`; check stop and restart with `curl`; update `README.md`
