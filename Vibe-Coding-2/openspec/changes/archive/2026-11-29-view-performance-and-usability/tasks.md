## 1. View speed

- [x] 1.1 Give the browser tests the unit tests' classes, add the large run to the fixture and write the PER-5 test; verify that it seeds 20,000 runs and the large run into a file database and reports the time of every view
- [x] 1.2 Make every view that is over 3 s quicker, without changing what it does, and record the times in the design; verify that the PER-5 test passes and fails with a limit the views cannot meet

## 2. First run

- [x] 2.1 Add the hint to the simulation view; verify with a Karma test of its text, also during a run, and that its 75 minutes are what the defaults take
- [x] 2.2 Add the `testApp` test of the USE-1 path by visible labels only; verify that it passes from `/` to the results of the stopped run

## 3. Whole system

- [x] 3.1 Describe the times and the first run in `README.md`; verify against the running system
- [x] 3.2 Run `gradle clean build`, look at the changed views in `gradle bootRun`, and start the system with `gradle composeUp` and walk the USE-1 path there; verify by screenshots and the log
- [ ] 3.3 A person who has not seen the application starts a default run, stops it and opens its results within 5 minutes without help, starting at `http://localhost:8080` after `gradle composeUp`; verify with that person's time and whether they needed help. **Not done: the user decided on 2026-11-29 to finish without it. USE-1's 5 minutes without help are therefore not verified.**

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
