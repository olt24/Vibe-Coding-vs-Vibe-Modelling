# Tasks

## 1. Computation

- [x] 1.1 Write tests with hand-computed expectations for candidates (copied and fixed values, ranges, one decimal, draw order, no draw for fixed values)
- [x] 1.2 Write tests with hand-computed expectations for neighbours and predictions (ties by ID in any row order, own T, fewer than 5, none, zero packages, equal figures in another order, best per goal and tie)
- [x] 1.3 Implement the constants, candidates, nearest-run selection, predictions and best candidate per goal in `optimization/`

## 2. Stored runs and request

- [x] 2.1 Add the `java-test-fixtures` plugin and the fixture that bulk-inserts synthetic complete runs; test that the stored runs read back complete
- [x] 2.2 Implement the repository and service: the basis run's parameters and one pass over all runs with bound-parameter SQL; test with a stopped run, a run without results and the number of statements
- [x] 2.3 Implement `POST /api/runs/{id}/optimize` with 404, 400 and 415; test on the running application, also AC-9, other origins, nothing stored, and that a suggestion starts a run

## 3. Time and completion

- [x] 3.1 Add the PER-4 test: 20,000 stored runs in a file database, the request over HTTP within 10 s
- [x] 3.2 Document the request in the README
- [x] 3.3 Run `gradle clean build`; then, in the app started with `gradle bootRun`, make runs and request suggestions

## 4. Verification fixes

- [x] 4.1 Compare predictions as exact fractions, so that rounding never decides a tie; a test for each goal that failed first, and one that a tiny real difference still decides
- [x] 4.2 Test that deeply nested request bodies are refused with 400
