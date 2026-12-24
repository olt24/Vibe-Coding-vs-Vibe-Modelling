# Tasks

## 1. Logic

- [x] 1.1 Implement `gui.logic.RunComparison` (run choices, totals and machine lines, aggregates, one-decimal formatting) with unit tests

## 2. Views

- [x] 2.1 Build `MachineResult` and `ComparisonSide` (totals, expandable machines)
- [x] 2.2 Build the two choices and sides on `SimulationComparison`

## 3. Tests

- [x] 3.1 SimulatedGUI tests with the generated mock setup: the aggregates of the AC-5, AC-6 and AC-8 runs, the machine results of Table 7.2, machines that never started, choosing runs

## 4. Verification

- [x] 4.1 Run `gradle build -x testApp`, start backend and UI, and check in the running UI the comparison of an AC-5 with an AC-6 run, the expanded AC-5 side, a running run updating, and a run started while the view is open
- [x] 4.2 Update `README.md` to the state after this step
