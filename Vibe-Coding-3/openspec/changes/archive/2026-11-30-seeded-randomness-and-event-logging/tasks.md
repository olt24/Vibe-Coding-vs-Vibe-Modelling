# Tasks

## 1. Randomness

- [x] 1.1 Add the seed setting to the generator, `application.properties` and `compose.yaml`; verify with JUnit: seeded, unset and empty, the environment variable, the compose file, and that `simulation/` and `optimization/` use no other random source
- [x] 1.2 Add the repeatability test: two fresh applications with the same seed and the same sequence of runs and optimization requests give identical colour sequences and suggestions; other seeds and no seed give other colours; verify that it passes

## 2. Logging

- [x] 2.1 Hide secrets where addresses are shown: the broker's log lines and start-up error, and the database's error; verify with JUnit on the function and on both error messages
- [x] 2.2 Log the run start with all parameters, the run end with reason and both durations when it happens, and each overheating event; verify with JUnit against a process of its own: start, the three reasons, a run that cannot be stored at once, and the overheating lines of AC-4
- [x] 2.3 Verify the broker lines against a process of its own with the stand-in broker: one line for a first-connect failure over several retries, connected, lost, reconnected, and no configured or address credentials anywhere in the output

## 3. Whole system

- [x] 3.1 Describe the seed and the log lines in the README; verify it against the running application
- [x] 3.2 Run `gradle build`; check `gradle bootRun`; then with `gradle composeUp` run the AC-4 parameters and restart the broker, and verify in `docker compose logs backend` the start, two overheating events, the end, the loss and the reconnect; remove only this project's containers and volume afterwards
