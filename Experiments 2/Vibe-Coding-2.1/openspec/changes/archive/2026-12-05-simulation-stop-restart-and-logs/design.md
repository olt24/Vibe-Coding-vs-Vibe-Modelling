# Design

## Context

`RunExecution` owns the stop latch, one thread per active slot and a coordinator, and writes the run under a `ReentrantLock` at each tick and at slot and run end. `RealPacer` already ends any wait when the latch opens, and `SlotProcessor` checks it before each transition. `PushHandler.broadcast` never blocks. The UI ignores message types it does not know. `PLAN.md` fixes the log texts, window, storage, message types and I-13 to I-15.

## Goals / Non-Goals

**Goals:**
- Exactly one stop line and consistent results however a stop falls between slot ends.

**Non-Goals:**
- UI, export, import, comparison.

## Decisions

**Log.** An `ActionLog` per slot keeps the newest entries in a deque (all up to 400, then 399 plus a count). Entries hold the time and text; the timestamp is formatted only when the window is read, which keeps verbose runs fast. Its methods are synchronized and never block inside. `SlotProcessor` writes the model's lines, including the slot end, so model tests can check them without the service. A processor without a given log gets its own.

**Extra-time lines.** Only a machine knows why a step took longer, so `SimMachine.succeeded` returns the line to log, or null.

**Stop.** `stop()` takes the run lock, refuses an ended run, marks the stop, picks the slot that will log it and opens the latch. Each slot thread records its end under the same lock and, if chosen, appends `Stopped by user` after its end line. If a full run is between two slots there is no running one: `stop()` appends to the last started slot itself, and the coordinator, which chooses the next slot under the lock, starts none. Once no slot is running or still to start, the run counts as ended and the stop is refused. A marked run ends FAILED with `Stopped by user`. `stop()` then waits up to 1 s for the coordinator and answers with the stored run. Shutting down opens the latch without marking a stop.

**Restart.** The service rebuilds a `SimulationRequest` from the stored run (chances back to percent, recovery to seconds, actual seed) and starts it like a new one, so there is one way to create runs.

**Storage and API.** `sim_machine.action_log` holds the window as text with line breaks. `SimMachineData.actionLog` is a list, filled only for a single run; the list, creation and pushed progress omit it. A 409 comes from a new `ConflictException`.

**Push.** `RunExecution` broadcasts inside its lock, right after writing, so messages cannot overtake each other: `simulation` at start, tick and end; `simulationLog` for slots with new lines every fourth tick and at slot end. The slot's final window is sent before the final `simulation` message.

**Failed final write.** A run leaves the active map only after its final state is stored; otherwise the next tick writes it again.

## Risks / Trade-offs

- [Verbose runs write up to 400 lines per slot four times a second] -> The window is bounded; PER-4 is tested with verbose logging.
- [A stop leaves an interrupted transition or recovery uncounted] -> Results hold what was completed, as the model specifies.
