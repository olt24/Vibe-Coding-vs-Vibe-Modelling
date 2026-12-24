# Tasks

## 1. Tests

- [x] 1.1 Write the slow scale test with 20,000 seeded runs (optimization request, run list first page, run comparison data, run view load) and run it with `-PincludeSlow=true`; verify it passes and prints the times
- [x] 1.2 Write the source rule test (no SQL, no hard-coded credentials) in the backend; verify it passes and that a planted pattern would be found
- [x] 1.3 Write the first-use path test (navigation, Start, Stop, Open results) in the frontend; verify it passes and counts four clicks

## 2. Checks on the running system

- [x] 2.1 Start the compose system; walk through USE-1 in a headless browser from the Monitoring page and time and count the clicks; verify at most five clicks and under five minutes
- [x] 2.2 REL-1: publish a malformed message and a bad topic with `mosquitto_pub` while the replay runs; verify the count line keeps growing and the backend stays up
- [x] 2.3 Run the AC-5 parameters at s = 50 through the user interface; verify 86 generated packages within 4 and 731.10 Wh within 5 %
- [x] 2.4 Run the same at s = 100 (AC-8) and a stopped default run (AC-7); verify the results agree within the tolerance and the stopped run is stored as ended
- [x] 2.5 Run `docker compose down -v`; verify nothing of this check is left running

## 3. Acceptance table

- [x] 3.1 Tie AC-1 to AC-9 to their tests and run the whole build; verify every criterion has a passing test or a recorded check and `gradle build -x testApp` and `gradle test -PincludeSlow=true` pass

## 4. Integration checks

- [x] 4.1 Run the standing greps (SQL, `publish(` in service/ingest) and check `frontend/src` is intact; verify they are clean

## Workflow follow-up

- [x] 5.1 Run the backend, jsweet and implementation reviewers, `/openspec-verify-change scale-and-usability-check`, then archive and validate the specs
