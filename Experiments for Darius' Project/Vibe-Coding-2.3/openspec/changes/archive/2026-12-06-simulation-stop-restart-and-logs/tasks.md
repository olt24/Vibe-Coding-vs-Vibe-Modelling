# Tasks

## 1. Action log

- [x] 1.1 Add `SlotLog` (bounded window, timestamps, change flag) and `LoggingSlotListener` with the fixed texts and verbose mode; change `SlotProcessor` to pass the plain message to `fatalError`; verify unit tests: window at 399, 400, 401, 1,000 and 100,000 lines (count and "lines skipped" number), timestamp format, every text, verbose on and off, colours in lower case
- [x] 1.2 Add the `action_log` column, wire the log into `RunExecution` (write at tick when changed and at slot end), read it into `SimMachineView.actionLog`; verify tests: AC-6 sorting-line log has exactly 2 tool-swap lines, failure lines of an AC-8 style run, a verbose run with more than 400 lines returns exactly 400 lines through `get` with a correct "lines skipped" count, an unstarted slot has an empty log

## 2. Stop and restart

- [x] 2.1 Implement stop in `RunExecution` and `SimulationService` (latch, stop slot choice, one stop line after the slot-ended line, `stopRequested`, later full-run slots never start, `endLatch`); verify tests: AC-10 backend values (50 red 50 blue, speed 1, stop after 5 s: FAILED "Stopped by user" within 1 s, sortingLine ERROR with duration 0, last log line "Stopped by user", one stop line in the whole run, run duration about 5 s), stop during a 60-second recovery wait ends within 1 s, partial run with an earlier failure ends "Stopped by user", results kept, stop of an ended run refused
- [x] 2.2 Implement restart (rebuild the configuration from the stored run, shared start path); verify AC-9 (two seed-42 runs with 5 red 5 blue RANDOM, 30 % errors, 10 % non-recoverable, 2 retries, 1 s recovery, speed 1000, and a restart of one give equal state, reason and per-slot figures), the old run stays, and a RUNNING run cannot be restarted

## 3. REST

- [x] 3.1 Add `POST /{id}/stop` and `POST /{id}/restart` with 409 and 404 answers (`ConflictException`); verify MockMvc tests: stop of a running run answers 200 with FAILED "Stopped by user", stop and restart conflicts answer 409 with a message, unknown ids 404, restart answers 201 with a new id and the same configuration, `actionLog` arrays in the details and not in the list

## 4. Push

- [x] 4.1 Add `SimulationEvents`, `SimulationPushService`, and the calls at start, tick, slot end and run end plus the 1 s and slot-end log pushes; verify a WebSocket test: a client sees a `simulation` message with state RUNNING at the start, several during the run, and a final FINISHED or FAILED one, all without logs, and `simulationLog` messages with growing windows, one at slot end with the complete window, none for quiet slots, and never more than about 1.5 s between log pushes while lines arrive

## 5. Performance and integration

- [x] 5.1 Add the PER-4 test with verbose logging (1,000 workpieces, gripper slot, speed 10,000, under 3 s) and a memory-bound test (a slot logging 200,000 lines keeps 400); verify both pass
- [x] 5.2 Live check: start the AC-10 run with `curl`, stop it after 5 s and read the details (FAILED, stop line); restart it; update `README.md`; run `gradle build`

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
