# Tasks

## 1. Definitions

- [x] 1.1 Add `RunParameters`, `PackageOrder`, `Colour`, `Workpiece`, `Batch.create`; verify `BatchTest`: numbering, colour-sorted order, RANDOM reproducible with the same seed, numbers and colours preserved, different seeds differ, zero red or blue counts
- [x] 1.2 Add `InternalState`, `Transition`, `SlotKey` and `Processes` with every transition, duration and effect of Table 4.1; verify `ProcessesTest`: cycle times 4,000, 7,000, 4,000, 7,000, 12,000, 10,000 (sum 44,000), transition counts 4, 6, 3, 6, 9, 8 (36), slot keys, machine and process names, and the states in order

## 2. Slot processing

- [x] 2.1 Add `Pacer`, `InstantPacer`, `SlotListener`, `SlotResult` and `SlotProcessor` (transitions, plant clock, energy, errors, retries, extras, results, outcomes, seeded randomness); verify `SlotProcessorTest` for every row of Table 7.2 (processed, plant duration, consumption, throughput, 0 errors, 0 downtime)
- [x] 2.2 Verify the AC-6 values (sortingLine and highBay with 2 red and 3 blue: 21,000 ms, 40 Wh, 857.1 pkg/h, exactly 2 tool-swap events; 59,600 ms, 80 Wh, 302.0 pkg/h) and that extras are added only to successful transitions
- [x] 2.3 Verify the AC-7 values (FAILED, one of the two reasons, 0 processed, 0 errors, 500 ms, 2 Wh, 0 pkg/h) and the AC-8 values (3 errors, downtime 30,000 ms, plant 1,500 ms, 12 Wh, 0 processed, reason one of the two recoverable messages)
- [x] 2.4 Verify recovery then success (one error then none), internal attributes (`itemGrabbed`, MPO and high-bay attributes, resets, `storedItems`, no effect on a failed transition), the STOPPED outcome through a pacer that returns false, and the listener events (workpiece started, retry counts, surcharge once per workpiece)

## 3. Determinism and integration

- [x] 3.1 Add `DeterminismTest`: equal seeds with errors and RANDOM order give equal results for all six slots, a slot gives the same result alone or after others, different seeds can differ; verify it passes
- [x] 3.2 Run `gradle build` and start `gradle bootRun` to confirm the application still starts and `GET /api/stats` answers; verify both

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
