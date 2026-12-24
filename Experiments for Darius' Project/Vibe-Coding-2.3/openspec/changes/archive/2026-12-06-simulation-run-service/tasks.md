# Tasks

## 1. Model additions and persistence

- [x] 1.1 Add `SlotOutcome.RUNNING` and `SlotProcessor.snapshot()` (thread-safe progress); verify tests that a snapshot taken from another thread during a run shows growing counters and that the final result equals the snapshot after the end
- [x] 1.2 Add the four tables to `schema.sql` and `SimulationRepository` (insert run with config and slot copies, update run and slot, upsert result, load summaries and details); verify a repository round-trip test including the per-slot config copy with `processName`, null results for unstarted slots and internal attributes

## 2. Request handling and pacing

- [x] 2.1 Implement `SimulationRequestParser`, `RunConfig` and `ValidationException`; verify tests for the defaults, key order, machine keys as sent, and every refusal (blank name, speed below 1, no machines, unknown and repeated key, chances above 100, negative counts, no workpiece, bad order, seed range, fractional, text numbers, 32-bit overflow, unknown keys ignored, any integer speed)
- [x] 2.2 Implement `RealTimePacer` (absolute deadlines, waits only when at least 1 ms ahead, stop latch); verify tests for deadline accuracy over many calls, no accumulated delay, and that releasing the latch returns false at once

## 3. Execution

- [x] 3.1 Implement `RunExecution` (full run sequential, partial run parallel on virtual threads, results, run totals, failure rule of I-12, synchronous writes at slot and run end, 250 ms tick) and `SimulationService` (start, list, get, seed draw); verify service tests that a full run ends FINISHED and a failed first slot leaves five slots in INIT without results
- [x] 3.2 Verify AC-5 (FINISHED after about 1 s, Table 7.2 slot values, total 144 Wh, average 24 Wh, 6 machines, average throughput 548.6) and AC-6 without log lines (about 6 s, 21,000 ms/40 Wh/857.1 and 59,600 ms/80 Wh/302.0, total 120, average 60, average throughput 579.6, partial slots working in parallel)
- [x] 3.3 Verify AC-7 (FAILED with one of two reasons, only sortingLine has a result, five slots INIT, 1 machine, total 2 Wh), AC-8 (3 errors, 30,000 ms, 1,500 ms, 12 Wh, about 0.3 s), equal non-real results at speeds 100 and 10,000, the failure-reason rule for a partial run, and live progress read while running
- [x] 3.4 Add the real-paced PER-4 test (1,000 workpieces, gripper slot, speed 10,000, under 3 s) and a test that a run leaves the monitored machines unchanged; verify both pass

## 4. REST and integration

- [x] 4.1 Implement `SimulationController`, views and the `@RestControllerAdvice`; verify MockMvc tests for POST (201 RUNNING, defaults), each 400 with a message and no run created, GET list (all states, summaries without slots), GET by id (names of Table 5.1, chances as fractions, recovery in ms, null result for INIT slots) and 404
- [x] 4.2 Live check: `curl` POST of the AC-5 configuration returns a RUNNING run and `GET` shows FINISHED about 1 s later with total 144 Wh; update `README.md`; run `gradle build`

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
