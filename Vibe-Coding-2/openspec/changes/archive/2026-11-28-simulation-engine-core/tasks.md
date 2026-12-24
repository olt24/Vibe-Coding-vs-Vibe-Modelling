# Tasks

## 1. The model's rules

- [x] 1.1 Add `SimulationParameters`, `ModelConstants` and `ModelState`; verify JUnit tests list every state with its name and duration against Table 4.2, check activity durations divided by mᵢ, and reject unusable parameters with a message
- [x] 1.2 Add `ModelRules`; verify JUnit tests cover every exit of Table 4.2 and every edge of Table 4.1, with conditions met and not met, the P1 and P4 conditions, and the priority (a), (b), (c) in Idle3

## 2. The engine

- [x] 2.1 Add `SimulationEngine` with creation, transfers, exits, completion, ending and the state for views; verify JUnit tests show the three times of the AC-2 package to the microsecond, creation waiting for an empty sorting line and counting from the actual creation, positions along the path, nothing happening at or after an end time, and no change when time would go back
- [x] 2.2 Add exact energy with its hourly and minute series; verify JUnit tests check energies against hand-computed values, the split at minute and hour boundaries, a final partial interval, no empty entry at an exact boundary and only the latest 300 minutes
- [x] 2.3 Add the results of Table 4.3; verify JUnit tests check expected packages and estimated values in integers, real values, packages per hour and per colour, the average lead time with and without completions, energy per package and processed packages

## 3. Proof

- [x] 3.1 Add `SimulationAcceptanceTest` with AC-2 and AC-3; verify every expected value of SRS chapter 7 for them is asserted within its tolerance and passes
- [x] 3.2 Add tests that different step sizes give identical results, other random generators change only colours, nothing changes after the end, invariants hold over many parameter sets including a 365-day run, and the engine's sources use no framework, clock, input/output or threads; verify the source check fails when such a use is added
- [x] 3.3 Describe the simulation engine in `README.md`; verify its statements against the tests

## 4. Integration checks

- [x] 4.1 Run `gradle clean build`; verify it passes with all new tests executed and none skipped
- [x] 4.2 Run `gradle bootRun`; verify the application starts and serves the view, then stop it

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
