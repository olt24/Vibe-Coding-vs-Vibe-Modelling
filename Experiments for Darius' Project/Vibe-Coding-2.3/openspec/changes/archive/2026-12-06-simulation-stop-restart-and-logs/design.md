# Design

## Context

Step 10 delivers `RunExecution` (slots, pacing on a stop latch with `requestStop()`, write-through, `pickFailureReason` already returning "Stopped by user" for a stopped slot), `SimulationService`, `SimulationRepository` and the REST controller. The model reports events through `SlotListener`. The WebSocket push (`PushHandler`) exists for machines and stats. PLAN.md fixes the log text formats, the 400-line window ("N lines skipped" + newest 399), persistence as text in `sim_machine`, push timing (250 ms tick, 1 s logs, once more at slot end) and interpretations I-13 and I-14.

## Goals / Non-Goals

**Goals:** stop within 1 s, restart with equal results, bounded and cheap logs, live push of runs and logs.
**Non-Goals:** UI, export/import, comparison (later steps).

## Decisions

- **`SlotLog`** (package `simulation.run`): thread-safe (synchronized methods); fields `ArrayDeque<String> tail` (at most 400 lines), `long total`. `add(String text)` prepends the timestamp (`DateTimeFormatter` constant `yyyy-MM-dd HH:mm:ss.SSS`, `LocalDateTime.now()`), appends to the tail, drops the oldest beyond 400, increments `total`. `window()` returns an immutable list: all lines if `total ≤ 400`, else `[(total - 399) + " lines skipped"] + last 399 of the tail`. `total()` returns the line counter. Memory is bounded by 400 strings.
- **`LoggingSlotListener implements SlotListener`**: writes the fixed texts into the `SlotLog`: `toolSwap`, `surcharge`, `errorOccurred` (every error, recoverable or not), `retry`, `fatalError`, `slotEnded` (finished: `Slot finished: p/t workpieces`; failed or stopped: `Slot ended: ...`); with `verbose`: `workpieceStarted` and `stateEntered`. Colours are lower case. `SlotProcessor.fail` passes the plain message to `fatalError` (the reason with the machine prefix stays the result's `failureReason`).
- **Stop** in `RunExecution.stop()`: under the lock, mark `stopRequested`, pick the stop slot (the running slot with the highest line index; if none is running the started slot with the highest line index), set its `logStop` flag, then `stopLatch.countDown()`. In `runSlot`, after the processor returns, if the slot's outcome is STOPPED or it carries `logStop`, append `Stopped by user` after the already-logged slot-ended line. The coordinator checks `stopRequested` before starting the next slot of a full run. `finish()` treats `stopRequested` as FAILED with "Stopped by user" (also when no slot got the STOPPED outcome). An `endLatch` is counted down at the end of `finish()`; `awaitEnd(timeout)` lets the service wait up to 1 s.
- **Service**: `stop(id)`: 404 if unknown; if the run is not active (`activeRun(id) == null`) throw `ConflictException("... has already ended")`; `run.stop(); run.awaitEnd(1000 ms)`; return `get(id)`. `restart(id)`: 404/409 as above (a RUNNING run, known by the active map or the persisted state, is refused); rebuild `RunConfig` from the stored view (`errorChancePercent = round(errorChance × 100)`, `errorRecoveryTimeSec = errorRecoveryTimeMs / 1000`, slots from the stored slot keys, machine keys as sent, seed as stored) and call the common start path (a method `startConfigured(RunConfig)` shared with `start(JsonNode)`).
- **Persistence of logs**: `sim_machine.action_log VARCHAR(2000000)` (text, lines joined by `\n`); `RunExecution` writes it in `writeSlot` only when `SlotLog.total()` changed since the last write, or at slot end; the repository reads it into `SimMachineView.actionLog` (`List<String>`, empty for an empty text) and `findAllSummaries` does not load slots.
- **Views**: `SimMachineView` gets `@JsonInclude(NON_NULL) List<String> actionLog`; `SimulationView.withoutLogs()` nulls them for the pushed message.
- **Push**: `SimulationEvents` interface in `simulation.run` with default no-op methods `runChanged(long simulationId)` and `logChanged(long simulationId, long simMachineId, String slotKey, List<String> lines)`; constant `NONE`. `SimulationPushService` (package `push`) implements it: `runChanged` loads `SimulationRepository.find(id)` (via `SimulationService.get`), applies `withoutLogs()` and `PushHandler.broadcast("simulation", view)`; `logChanged` broadcasts `{simulationId, simMachineId, slotKey, lines}` as type `simulationLog`. `SimulationService` and `RunExecution` receive the events (ObjectProvider with NONE fallback). Calls: `runChanged` after the run's insert (start), after every `persistProgress`, after slot end and after `finish`; `logChanged` from `persistProgress` at most once per second per slot with new lines (a per-slot `lastLogPush` time) and always at slot end; all outside the database lock.
- **Performance**: a log call costs one `LocalDateTime.now()`, one format and a deque add; the verbose PER-4 case (7,000 lines for a slot) is tested.
- **Tests**: `SlotLogTest` (window rules at 399, 400, 401, 1,000 and 100,000 lines, timestamp format, change flag), listener text tests, run tests for AC-6 (2 swaps), failure lines, stop (full run AC-10 backend at speed 1, recovery wait, partial run with an earlier failure, one stop line, stop on an ended run), restart equality (AC-9), REST tests with MockMvc, and WebSocket tests with a Spring test client for `simulation` and `simulationLog` timing.

## Risks / Trade-offs

- Waiting for a run to end inside the stop request blocks one request thread for at most 1 s → acceptable.
- Real-time AC-10 takes about 6 s of test time → one such test only; shorter ones use fast speeds.
- A tick and a slot end may both push the same state twice → harmless for the UI, which replaces by id.
