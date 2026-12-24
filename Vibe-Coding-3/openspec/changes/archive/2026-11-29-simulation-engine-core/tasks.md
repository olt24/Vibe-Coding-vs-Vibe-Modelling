# Tasks

## 1. Model

- [x] 1.1 Add `ModelConstants`, `SimulationParameters`, `ModelState`, `TransferEdge` and the status records. Verify: JUnit tests that each machine's state names and durations are those of Table 4.2, the edges those of Table 4.1, the constants those of Table 1.3, and that unusable parameters are rejected pass
- [x] 1.2 Add a test that `simulation.engine` imports no Spring, I/O, clock or thread classes and nothing else of the backend than `Machine` and `MachineState`. Verify: it passes, and fails for a trial import of `java.time.Instant`

## 2. Engine

- [x] 2.1 Add `SimulationEngine` with package creation, activities, transfers, "when" exits, the order within an instant and completion. Verify: tests for the start states, the milestone times 17.28, 47.28 and 173.28 s, a waiting creation and the interval after it, faster machines and the colour state of the sorting line pass
- [x] 2.2 Add the tests over long runs: every observed state change is an exit of Table 4.2 and every exit occurs, including the three of `Idle3`; no machine holds two packages and no package is lost. Verify: they pass
- [x] 2.3 Add `advanceTo` and `endAt` and the status of machines and packages. Verify: tests for events due at the target and end time, nothing changing after the end, going back in time, equal outcomes for random step sizes and for other seeds apart from colours, and path positions with progress pass

## 3. Results

- [x] 3.1 Add the energy accounts. Verify: tests against hand-computed machine, minute and hour energies, the split at boundaries, partial intervals, an early end and the 300-entry window pass
- [x] 3.2 Add `RunResults` with every result of Table 4.3. Verify: tests for exact ⌈T ÷ g⌉, throughput and times with T as configured for a stopped run, packages per hour with empty hours, per colour, lead time with none completed, and processed steps pass
- [x] 3.3 Add `SimulationAcceptanceTest` with AC-2 and AC-3. Verify: every expected value of chapter 7 passes within its tolerances
- [x] 3.4 Add a test that a run of one year finishes quickly, and mention the engine in the layout section of `README.md`. Verify: the test passes and prints its time

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, and start `gradle bootRun`. Verify: all pass and the application starts and serves the UI

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
