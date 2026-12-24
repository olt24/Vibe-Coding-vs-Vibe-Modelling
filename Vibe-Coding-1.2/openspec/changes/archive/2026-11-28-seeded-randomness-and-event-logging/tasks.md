# Tasks

## 1. Seeded randomness

- [x] 1.1 Seed the generator from `ftdt.random.seed`, blank meaning unset and anything but a whole number failing the start; test each case
- [x] 1.2 Test that two fresh applications with the same seed give identical colour sequences and suggestions over the same operations, and others with another seed

## 2. Logging

- [x] 2.1 Log run starts, run ends with their reason and durations, and overheating events; test each, including shutdown and results that cannot be stored
- [x] 2.2 Test the broker lines with a whole application: retries, refused logins and a second outage, each change logged once (probes showed that the code needs no change for this)
- [x] 2.3 Turn off Spring Boot's start-up lines and hide the broker user name; test the real output of an application for credentials and personal data

## 3. Completion

- [x] 3.1 Pass `FTDT_RANDOM_SEED` through `compose.yaml`; document the seed, its limits and the log in the README and `.env`
- [x] 3.2 Run `gradle clean build`; check the log of an app started with `gradle bootRun`
- [x] 3.3 With `gradle composeUp` under a separate project name: a run with AC-4 parameters and `docker compose restart mosquitto`, then read `docker compose logs backend`

## 4. Verification fixes

- [x] 4.1 Write the home folder as `~` in all console output, so that a failed start no longer names the account; tests with a whole application that failed first, and of the filter itself
