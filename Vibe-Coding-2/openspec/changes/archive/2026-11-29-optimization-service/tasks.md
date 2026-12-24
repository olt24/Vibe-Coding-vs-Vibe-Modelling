# Tasks

## 1. Computation

- [x] 1.1 Add predictions from the nearest runs; verify with hand-computed tests of the selection, equal distances in any reading order, fewer than 5 runs, no run, a stopped run, a run without results, energy per package and identical predictions for equal neighbour values
- [x] 1.2 Add the candidates and the choice for each goal; verify with tests for the order of drawing, fixed and free values with their ranges, one decimal, that both ends are drawn, ties going to the earlier candidate and the three goals picking their own best

## 2. Request

- [x] 2.1 Read the parameters of one run and all past runs in the repository; verify with repository tests for the vector order, rates over the configured T, a stopped run, runs without results, and `SqlRulesTest` passing
- [x] 2.2 Add the service and `POST /api/runs/{id}/optimize`; verify with HTTP tests for AC-9, the response's form, starting a run with a suggestion, 400, 404 and 415 with their messages, and that nothing changes
- [x] 2.3 Add the `SyntheticRuns` fixture and the PER-4 test with 20,000 runs in a database file; verify that the request takes under 10 s, with `gradle :test` passing

## 3. Whole system

- [x] 3.1 Describe the request in `README.md`; verify its example against the running application
- [x] 3.2 Run `gradle clean build`, then check `gradle bootRun` by hand with `curl`: runs with different parameters, a request with g fixed and one with machines fixed, a suggestion checked by hand against the stored runs, and the time of a request; verify the recomputed predictions agree

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
