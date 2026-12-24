# Tasks

## 1. API

- [x] 1.1 Add `results` to `GET /api/runs/{id}` with the values from the package records and stored totals. Verify: API tests that each result equals that of the stored simulation, of nothing completed, of no results for unfinished runs and of the number of statements pass
- [x] 1.2 Add the machine figures and the machines that overheated most. Verify: API tests of the shares, energy per package, one machine, a tie and no overheating pass

## 2. Run view

- [x] 2.1 Add the function that describes the six charts. Verify: Karma tests of each chart's values and description, T = 300 and 301 minutes, bars and lines pass
- [x] 2.2 Add the results to the run view: the figures, the charts, the machine table, the overheating sentence and the series values. Verify: Karma tests for every figure with two decimals, the lead time dash, the table, one, tied and no overheating, the values on demand, and active, interrupted and ended runs pass, and `gradle testFrontend buildFrontend` has no new warnings

## 3. Browser test and documentation

- [x] 3.1 Add the browser test: an ended run with all charts and the table, an active run that gets its results, and `/runs/999999`. Verify: `gradle testApp` passes
- [x] 3.2 Describe the results and the new field in `README.md`. Verify: the text matches the running application

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, then with `gradle bootRun` make a run with the AC-4 parameters and check by hand 40/36/33, packages per hour 36, real throughput 36.00, real time per package 1.67 min, about 293.40 Wh and `VacuumGripper01` with 2 events within the SRS tolerances; also open a long run, and review screenshots including a narrow window. Verify: both builds pass, the observations hold, and no page errors occur

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
