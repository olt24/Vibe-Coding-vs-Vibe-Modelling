## Why

Runs and suggestions cannot be repeated, as the one random generator is always seeded randomly (SIM-11). And the log does not tell enough to follow what happened: a run's start line lacks its parameters, its end lacks the reason and the simulated duration, and overheating is not logged at all (MAI-1).

## What Changes

- A setting, `ftdt.random.seed` (`FTDT_RANDOM_SEED`, passed through `compose.yaml`), seeds the shared generator. Without it the seed stays random. A check keeps any other random source out of simulation and optimization.
- The log tells of each run's start with its parameters, of each end with its reason and real and simulated duration, and of each overheating event.
- The messages about the broker connection already exist; tests now cover all of them.
- Spring's startup lines are switched off: they hold the name of the operating-system user and a home directory, which are personal data.

## Capabilities

### New Capabilities

- `random-seed`: where random draws come from, how their seed is set, and what the same seed repeats.
- `event-logging`: what the backend logs about runs, overheating and the broker connection, and what it never logs.

### Modified Capabilities

None.

## Impact

- Backend: the bean of the random generator, the run service, `application.properties`; `compose.yaml` gains one environment variable.
- The log of the backend changes: more lines about runs, and no "Starting" and "Started" lines of Spring.
- No change to the API, the UI, the database or the dependencies.
- `README.md` describes the setting and the log.
