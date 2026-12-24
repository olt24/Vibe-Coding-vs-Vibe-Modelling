# Tasks

## 1. Performance

- [x] 1.1 Write the PER-5 browser test with 20,000 stored runs and the 365-day run, measuring every view in a fresh browser context; run it and record the times
- [x] 1.2 Fix what the test shows too slow, if anything, without changing behaviour, and record the choice in the design

## 2. First run

- [x] 2.1 Name the buttons "Start run" and "Stop run" and update every text and test that names them
- [x] 2.2 Add the hint by the run buttons; test it with and without a run, and that the defaults are unchanged
- [x] 2.3 Add the browser test of the first-time path using only visible labels

## 3. Completion

- [x] 3.1 Document the performance check and the first run in the README
- [x] 3.2 Run `gradle clean build`; check the pages in the app started with `gradle bootRun`, at 1280 and 360 px
- [x] 3.3 With `gradle composeUp`, limited to 4 CPUs and 8 GB, time the views with 20,000 stored runs
- [ ] 3.4 A person who has not seen the application starts a default run, stops it and opens its results within 5 minutes without help, from `http://localhost:8080` after `gradle composeUp` (needs a person; do not tick without one)

## 4. Verification fixes

- [x] 4.1 Keep the test's own waiting and repeated checks out of the times of the PER-5 test; show that it still fails for a view made 1 s slower and without the speed fixes
