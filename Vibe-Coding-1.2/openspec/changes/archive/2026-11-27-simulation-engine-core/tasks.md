# Tasks

## 1. The model

- [x] 1.1 Add `simulation/engine/` with the parameters (validated), `MachineState` with all states of Table 4.2, and the transfer edges of Table 4.1. Verify: tests compare states, names and durations with a second copy of Table 4.2 typed into the test, compare the edges likewise, and reject unusable parameters.
- [x] 1.2 Add the event loop: activity ends, package creation, transfers, "when" exits, completion, twin states, in the order of I-11. Verify: tests of the single-package timeline (every state change with its time up to completion at 173.28 s), a delayed creation, m dividing durations including rounding, and the view of machines and packages with both positions at VacuumGripper01.
- [x] 1.3 Add tests of single exits that the acceptance runs may not reach: Idle3 (a), (b) and (c) (at most one of which can hold at a time), the gripper condition after an ejection, and invariants over long runs with many different m and g. Verify: the tests pass, and every state of Table 4.2 that lasts any time occurs in them.

## 2. Time and energy

- [x] 2.1 Add `advanceTo` and `stop` with the end rules. Verify: tests of events at, before and after the end and stop times, of times that go back, and that nothing changes after the end.
- [x] 2.2 Add energy per machine and the hourly and per-minute series. Verify: tests that energies match the states' powers and lengths exactly, entries split at boundaries, partial and exact last intervals, the 300-minute limit and sums that equal the total.

## 3. Results

- [x] 3.1 Add the run results of Table 4.3. Verify: tests of exact rounding of expected packages over all g and many T, throughput and times with the configured T for a stopped run, packages per hour with an empty hour, colours, lead time with and without completions, and `processedSteps`.
- [x] 3.2 Add `SimulationAcceptanceTest` with every expected value of AC-2 and AC-3 within the SRS tolerances. Verify: it passes, and prints the computed values beside the expected ones.
- [x] 3.3 Add tests that different step sizes and seeds give identical results (apart from colours) with one random draw per package. Verify: they pass for runs of several hours.

## 4. Integration

- [x] 4.1 Add the test that keeps the engine pure Java. Verify: it passes, and fails for a temporarily added forbidden import.
- [x] 4.2 Check AC-7's numbers at a stop at exactly 5.00 min as an extra, time a 365-day run, describe the engine in the README, and run `gradle clean build` and `gradle bootRun`. Verify: the build passes, the application starts, and the README states what the engine does not do yet.

## Workflow follow-up

- Verify the change, then archive it with the delta specs synced.
