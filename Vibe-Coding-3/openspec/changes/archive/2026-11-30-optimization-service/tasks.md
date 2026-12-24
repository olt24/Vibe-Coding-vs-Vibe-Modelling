# Tasks

## 1. Computation

- [x] 1.1 Add the optimizer: candidates, the nearest runs by a scan that keeps 5, and the predictions; verify with JUnit on hand-made runs: hand-computed neighbours and means, equal distance by ID, fewer than five, no runs, zero packages, and the draws (order, count, ranges, ends, fixed values) with a scripted generator
- [x] 1.2 Choose the best candidate per goal; verify with JUnit that each goal gets the best value of all candidates, that ties go to the earlier one, also with the same runs at distances in another order, and that fixing everything gives the run's parameters
- [x] 1.3 Read the history from the database: the parameters of one run, and all runs reduced to vector and rates; verify with JUnit against stored runs: an ended run, a stopped run divided by its configured T, an unended run as 0, ID order, and the vector order of the columns

## 2. API

- [x] 2.1 Add `POST /api/runs/{id}/optimize` with its body parser; verify with JUnit on a real port: AC-9, the three goals with parameters a start accepts, stored data unchanged, 404 for unknown and non-numeric IDs, 400 for an unknown machine and unusable bodies, 415, and that the draws come from the application's generator
- [x] 2.2 Describe the request, its answer and the effect of runs without results in the README; verify its example against the running application

## 3. Performance

- [x] 3.1 Add the fixture for synthetic complete runs; verify with JUnit that the run API reads an inserted run with all its results and that its numbers agree with each other
- [x] 3.2 Add the PER-4 test with 20,000 stored runs in a database file and a freshly started application; verify that it passes and prints the time

## 4. Whole system

- [x] 4.1 Make the "not found" browser checks independent of whether the first run state arrives before or after the first answer (found by this step's full build: a view just opened loads once more when it arrives, which is intended); verify with a Karma test of that second load and both browser tests
- [x] 4.2 Run `gradle build`; start with `gradle bootRun`, run AC-3 parameters to the end and request suggestions with g fixed; verify AC-9 and that the schema is unchanged
