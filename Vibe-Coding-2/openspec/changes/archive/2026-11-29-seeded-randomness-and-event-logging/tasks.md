## 1. Random draws

- [x] 1.1 Seed the shared generator from `ftdt.random.seed`, with the property and the variable in `compose.yaml`; verify with tests that two fresh applications with the same seed and operations give identical colour sequences and suggestions, that another seed and no seed differ, and that an unusable seed stops the start
- [x] 1.2 Add the check that simulation and optimization use no other random source; verify that it passes and fails for a source added on purpose

## 2. Log

- [x] 2.1 Log each run's start, end and overheating events; verify with tests of the lines for an AC-4 run with its 2 events, a stopped run, a shutdown, a stop after T and an end stored only later
- [x] 2.2 Test the lines about the broker connection and that no credentials appear; verify with tests of connected, lost, reconnected and one line for an absent broker
- [x] 2.3 Switch off Spring's startup information; verify with a test of the running application's setting

## 3. Whole system

- [x] 3.1 Describe the seed and the log in `README.md`; verify against the running system
- [x] 3.2 Run `gradle clean build`; check the log of `gradle bootRun` for the user's name and home directory; run `gradle composeUp` and check `docker compose logs backend` for an AC-4 run (start, two overheating events, end), for `docker compose restart mosquitto` (lost and reconnected) and for a seed passed on; verify each line is there

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
