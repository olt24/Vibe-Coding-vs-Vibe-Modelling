# Design

## Context

`SlotProcessor` already writes the PLAN.md log texts to an `ActionLog` (without timestamps) and the `RealPacer` already ends a wait when the run's stop latch is released (also during recovery waits), reporting `SlotOutcome.STOPPED`. The service passes `ActionLog.NONE` and has no stop entry point, no restart and no push.

## Goals / Non-Goals

- Goals: stop within 1 s, exact I-13 log semantics, restart with equal results (AC-9), bounded log memory, live pushes, PER-4 with verbose logging.
- Non-Goals: UI, export/import, comparison.

## Decisions

1. **`LogBuffer` per slot.** Keeps the newest 400 lines and the total count under its own lock. `window()` returns all lines while the total is at most 400, otherwise `"{N} lines skipped"` (N = total - 399) followed by the newest 399. Each line is `yyyy-MM-dd HH:mm:ss.SSS <text>` in backend local time. A change counter lets the tick see "changed since last push" without comparing text.
2. **Logging is wired by the service.** Each `SlotRunner` owns a `LogBuffer`; the processor gets `text -> buffer.add(text)`. The `verboseLog` switch stays inside the processor (it already guards the verbose lines).
3. **Stop.** `stop(id)` returns not-found, not-running (409, "The simulation has ended") or ok. It sets `stopRequested` and counts down the run's latch. The full-run loop checks `stopRequested` before starting the next slot, so a slot that never started stays INIT with no result. At the end, the run is FAILED "Stopped by user" when a stop was requested and not every slot completed; if all completed first, the run stays FINISHED and nothing is logged. The stop line `Stopped by user` goes, once, to the started slot with outcome STOPPED that is latest in line order (I-13), after that slot's own `Slot ended` line; if no slot was stopped but the run is stopped (between full-run slots), to the last started slot. A stop overrides an earlier slot failure's reason.
4. **Restart.** `restart(id)` accepts ended runs only (409 for RUNNING) and rebuilds a `RunRequest` from the stored run: name, full flag, `machineKeys` as sent, the slot keys, configuration (chances x 100, recovery in s) and the actual seed, then calls `create`. Equal seeds make equal results (SIM-11).
5. **Persistence.** `sim_machine` gets `action_log CLOB`: the window text, lines joined by `\n`, written with the slot's persist (tick when the buffer changed, slot end, run end). `MachineView` gets `actionLog` (list of strings). `findDetails(id, withLogs)` lets pushes omit logs.
6. **Push through a listener.** `SimulationListener` (`onRun(Details)` and `onLog(simulationId, slotKey, lines)`) lives in the `simulation` package; `PushService` implements it and the service takes all listeners, so the model stays free of the push package. `simulation` message data = run details with `actionLog` null; `simulationLog` data = `{simulationId, slotKey, lines}`. `simulation` goes out at run start, from every tick and at run end; `simulationLog` every second for slots whose buffer changed since the last send and once at slot end (so never more than 5 s apart).
7. **Controller.** Stop and restart answer 200/201 with the details; 404 for an unknown id, 409 `{"message"}` when the state does not allow it.

## Risks / Trade-offs

- A restart request racing with the end of a run is serialised by reading the persisted state; a stale RUNNING answer is a 409, harmless.
- CLOB rewriting every tick for running slots costs a little; only changed buffers are written.
- A stop that arrives after all slots completed changes nothing (the run is FINISHED); documented, not an error.
