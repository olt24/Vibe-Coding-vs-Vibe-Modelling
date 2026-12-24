# Tasks

## 1. API

- [x] 1.1 Let `RunService` tell which runs it started. Verify: JUnit tests that the ID is known before the start is committed, stays after the end, and is dropped when the start fails pass
- [x] 1.2 Add `GET /api/runs` with paging. Verify: API tests for order, three pages over 120 runs, changed machines, empty pages, unusable paging and the number of statements per page pass
- [x] 1.3 Add the run states and `GET /api/runs/recent`. Verify: API tests for active, ended and interrupted runs, the three most recent, fewer, the difference in % and null results pass
- [x] 1.4 Add `GET /api/runs/{id}`. Verify: API tests for the parameters of a stored run and 404 for unknown and unusable IDs pass, and the existing no-delete test still holds

## 2. Views

- [x] 2.1 Add the API service and the stream that says when to load again, and the list at `/runs` with route and navigation. Verify: Karma tests for rows, links, pages, no runs, marks, loading again, a failure with retry and the navigation pass
- [x] 2.2 Add the comparison at `/runs/compare`. Verify: Karma tests for three columns, fewer, none, dashes, marks, two decimals and signs pass
- [x] 2.3 Add the run view at `/runs/:id`. Verify: Karma tests for the parameters, "Run not found", marks and loading again pass, and `gradle testFrontend buildFrontend` has no new warnings

## 3. Browser test and documentation

- [x] 3.1 Add the browser test with four runs: list order, opening a run, exactly the three newest compared, and an unknown run. Move the two tests of an unknown address off `/runs/42`. Verify: `gradle testApp` passes
- [x] 3.2 Describe the views and the three endpoints in `README.md`. Verify: the text matches the running application

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, then with `gradle bootRun` and more than 50 runs check the list, its pages, a run view, the comparison and an unknown run, and review screenshots including a narrow window. Verify: both builds pass, the observations hold, and no unexpected page errors occur

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
