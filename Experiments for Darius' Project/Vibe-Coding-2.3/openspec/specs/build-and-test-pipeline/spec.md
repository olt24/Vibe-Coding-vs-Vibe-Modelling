# build-and-test-pipeline Specification

## Purpose
Defines how the whole project is built and tested with one command, including the CI build that leaves out browser tests.

## Requirements

### Requirement: One build for everything
`gradle build` SHALL compile and test the backend and the UI, running the Java tests, the Karma/Jasmine unit tests and the Playwright browser tests, and SHALL need only JDK 21 and Gradle 8 on the machine (Node and browsers are fetched by the build).

#### Scenario: Full build
- **WHEN** `gradle build` is run
- **THEN** JUnit, Karma and Playwright tests run and the build passes

### Requirement: Browser tests are separable
The browser tests SHALL be a Gradle task `testApp` of the UI project, so that `gradle build -x testApp` runs every other check and skips them. Browser tests SHALL run the backend on port 8090 with MQTT disabled and the UI on port 4300, so a running development instance does not conflict.

#### Scenario: Build without browser tests
- **WHEN** `gradle build -x testApp` is run
- **THEN** the build passes and no Playwright test runs

### Requirement: Navigation is tested end to end
The browser tests SHALL check that opening `/` lands on `/monitoring` and that all seven views are reachable through the navigation from every view.

#### Scenario: Navigation test
- **WHEN** `gradle :frontend:testApp` is run
- **THEN** the test opens `/`, sees `/monitoring`, and reaches each view from each view

### Requirement: Continuous integration build
The repository SHALL contain a GitLab CI configuration that builds with `gradle build -x testApp` on a Gradle 8 / JDK 21 image after installing the system libraries headless Chrome needs.

#### Scenario: CI job
- **WHEN** the CI pipeline runs
- **THEN** it executes `gradle build -x testApp`

### Requirement: Tests against a real broker
`gradle brokerTest` SHALL run the backend against a real MQTT broker (`DTPS_TEST_BROKER_URL`, default `tcp://127.0.0.1:1883`) with its own client ID, publish the AC-3 messages and, on a fresh backend, the whole recording M-1 at no more than 2,000 messages per second with retain off, and check the AC-3, AC-1 and AC-2 values.

#### Scenario: Broker running
- **WHEN** the broker runs, the replay is stopped and `gradle brokerTest` is executed
- **THEN** it passes

### Requirement: Broker tests are separate
Broker tests SHALL not run as part of `test` or `build`. Without a reachable broker `brokerTest` SHALL fail with a message telling to run `docker compose up -d broker`.

#### Scenario: Broker stopped
- **WHEN** no broker answers
- **THEN** `brokerTest` fails with that message and `gradle build` still passes
