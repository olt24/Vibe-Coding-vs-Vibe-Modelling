# Tasks

## 1. Backend

- [x] 1.1 Exit with status 1 on a failed start; verify `gradle bootRun` with a missing configuration file fails the build, with a busy port too, and a normal start still works
- [x] 1.2 Check machine ID and topic lengths in the loader with tests at and above the limits; verify `gradle test` passes
- [x] 1.3 Disable the H2 console; verify `/h2-console` answers 404 under `gradle bootRun`

## 2. Frontend

- [x] 2.1 Write each of the seven view components out individually; verify `gradle :frontend:testUnit` and `gradle testApp` pass

## 3. Linux

- [x] 3.1 Run `gradle build` including Playwright in a `gradle:8-jdk21` container and document in `README.md` what Linux needs; verify the container run

## 4. Integration check

- [x] 4.1 Verify `gradle build` passes
