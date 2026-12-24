# Tasks

## 1. Backend

- [x] 1.1 Add the reading methods to `RunRepository` with the run states; verify with repository tests for order, pages, the count of changed multipliers, the recent runs and their difference, a single run, null values, and states after reopening the database, with `SqlRulesTest` passing
- [x] 1.2 Add `RunsController`; verify with HTTP tests for ordering, paging and its invalid values, the count of m ≠ 1.0, the difference in %, an active and an ended run, 404 for unknown and non-numeric IDs, and that no request changes anything, with `gradle :test` passing

## 2. Frontend

- [x] 2.1 Add the models, the API service and `RunChanges`; verify with Karma tests for the requests and for when it emits: at once, start, end, a short run and reconnecting, and not for progress
- [x] 2.2 Add the run list with its pages, route and navigation link; verify with Karma tests for the columns, marks and "—", paging through the address, no runs, refreshing and a failed load
- [x] 2.3 Add the comparison; verify with Karma tests for three, two, one and no run, formats and signs, missing values and refreshing
- [x] 2.4 Add the run view; verify with Karma tests for name and parameters, "Run not found", changing the ID and refreshing

## 3. Whole system

- [x] 3.1 Add a browser test with four runs that checks the list order, opening a run and exactly the three newest in the comparison; verify with `gradle :testApp`
- [x] 3.2 Describe the views and requests in `README.md`; verify the requests in the text against the running application
- [x] 3.3 Run `gradle clean build`, then check `gradle bootRun` by hand (headless browser) with ended, active and interrupted runs and more than 50 runs; verify that the pages, marks and comparison are right, with no page errors, and look at screenshots

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
