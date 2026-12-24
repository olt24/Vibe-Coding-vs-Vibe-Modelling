# Tasks

## 1. Performance

- [x] 1.1 Add the year-long run to the fixture and give the browser tests the backend's compiled test classes without their resources; verify with JUnit that the run API reads the year-long run with 525,600 packages, and that the other browser tests still get the real UI
- [x] 1.2 Add the performance browser test: 20,000 runs and the year-long run in a database file, every view of the requirement in a fresh page, including the first and last list page, visible and reacting within 3 s; verify that it passes, prints each time, and fails when a view is made slow or does not react

## 2. First-time use

- [x] 2.1 Add the hint to the simulation view; verify with Karma its text, that it is there at once, and that the defaults it speaks of take 1:15:00
- [x] 2.2 Add the browser test of the USE-1 path, finding every control by visible text; verify that it passes

## 3. Whole system

- [x] 3.1 Describe the hint and the measured times in the README; verify it against the running application
- [x] 3.2 Run `gradle build`; check `gradle bootRun`; start with `gradle composeUp` and go the path of USE-1 in a browser, also in a narrow window; remove only this project's containers and volume afterwards
- [ ] 3.3 A person who has not seen the application, starting from `http://localhost:8080` after `gradle composeUp` and without help, starts a default run, stops it and opens its results within 5 minutes; verify by observing it and noting the time taken. Only a person can do this task
