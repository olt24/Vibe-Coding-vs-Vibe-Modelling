# Tasks

## 1. Backend

- [x] 1.1 Add `RunReport` with the derived values of I-15 and I-18; verify with unit tests for shares, energy per package, divisors of 0, one machine, ties and no overheating
- [x] 1.2 Read results, machine results and package totals in the repository and give them with a single run; verify with repository tests against the engine's results (also with no completed package, and none for runs without an end) and HTTP tests for the shape, an active run and unknown IDs, with `gradle :test` passing

## 2. Frontend

- [x] 2.1 Add the results to the models and the results component with the values, the machine table and the most overheated machines; verify with Karma tests for every value and its format, "—", the table, one machine, a tie and no overheating
- [x] 2.2 Add the six charts; verify with Karma tests for each chart's data and titles, the energy series at T = 300 and 301 and of a run stopped early, bar labels, and that they are drawn
- [x] 2.3 Show the results on the run view, with the sentences for active and interrupted runs; verify with Karma tests, including results appearing when the run ends

## 3. Whole system

- [x] 3.1 Extend the browser test of the runs: a finished run shows all charts and the table after its view saw it end, and `/runs/999999` shows "not found"; verify with `gradle :testApp`
- [x] 3.2 Describe the results in `README.md`; verify the text against the running application
- [x] 3.3 Run `gradle clean build`, then check `gradle bootRun` by hand (headless browser) with the AC-4 parameters (T 60, s 60, g 1.5): 40/36/33, packages per hour [36], real throughput 36.00, real time per package 1.67 min, about 293.40 Wh and VacuumGripper01 with 2 events, within SRS tolerances; also open a long run, with no page errors, and look at screenshots

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
