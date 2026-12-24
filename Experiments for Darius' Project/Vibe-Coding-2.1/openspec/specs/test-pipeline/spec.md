# test-pipeline Specification

## Purpose

Defines how DTPS, backend and UI, is started and tested with Gradle on a developer machine and in continuous integration.

## Requirements

### Requirement: UI starts with one command
The UI SHALL start on `http://localhost:4200` with the single command `gradle :frontend:serve`, on Linux, macOS or Windows with only JDK 21 and Gradle 8.14 installed (DEP-1).

#### Scenario: No Node installation
- **WHEN** `gradle :frontend:serve` is run on a machine without Node
- **THEN** Gradle provides Node and the packages, and the UI is served on port 4200

### Requirement: One command builds and tests everything
`gradle build` SHALL build backend and UI and run the backend tests, the frontend unit tests and the browser tests. A failing test SHALL fail the build.

#### Scenario: Full build
- **WHEN** `gradle build` is run
- **THEN** JUnit, Karma/Jasmine and Playwright tests run and the build succeeds only if all pass

### Requirement: Browser tests are isolated
The browser tests SHALL start their own backend on port 8090, with MQTT disabled, and their own UI on port 4300, SHALL be runnable alone with `gradle testApp`, and SHALL NOT assume an empty database.

#### Scenario: Developer instance running
- **WHEN** a backend runs on port 8080 and a UI on port 4200 while `gradle testApp` is run
- **THEN** the browser tests run against their own instances and do not clash with the running ones

### Requirement: Continuous integration build
The repository SHALL define a GitLab CI pipeline that runs `gradle build -x testApp` on a Gradle 8 / JDK 21 image.

#### Scenario: CI build
- **WHEN** `gradle build -x testApp` is run on that image
- **THEN** the build, the JUnit tests and the frontend unit tests pass and no browser test runs

### Requirement: Broker tests
`gradle brokerTest` SHALL run the JUnit tests tagged `broker` against a real broker on `127.0.0.1:1883`. They SHALL start the backend's ingestion with a unique client ID, publish the AC-3 messages and assert the AC-3 states, then, on a fresh backend context, publish all of M-1 in recorded order without its delays, with retain off and at most 2,000 messages a second, and assert the AC-1 and AC-2 values (MAI-2, I-7).

#### Scenario: AC-3 through the broker
- **WHEN** `not json` and then `{"value": true}` are published to the conveyor belt's `isExecuting` topic, followed by a message of a machine that is not registered
- **THEN** ConveyorBelt #1 becomes ERROR, then RUNNING, and the last message changes nothing

#### Scenario: AC-1 and AC-2 through the broker
- **WHEN** all of M-1 has been published to a fresh backend
- **THEN** the machines end as in Table 7.1, with the state changes, counts, CO2 and energy totals of AC-1

#### Scenario: Paced publishing
- **WHEN** the test publishes M-1
- **THEN** it sends no more than 2,000 messages in any second

### Requirement: Broker tests are separate
The tag `broker` SHALL be excluded from `gradle test` and `gradle build`, which need no broker. Without a reachable broker `brokerTest` SHALL fail at once with a message telling to run `docker compose up -d broker`.

#### Scenario: No broker
- **WHEN** `gradle brokerTest` is run while nothing listens on port 1883
- **THEN** it fails with that message and runs no test

#### Scenario: Build without a broker
- **WHEN** `gradle build` is run while no broker runs
- **THEN** it passes

### Requirement: Tests of what MAI-2 lists
Automated tests SHALL cover topic parsing, payload parsing, the machine registry, message processing, and the simulation model: the cycle time of each of the six processes, the error model with recoverable, retry-limit and non-recoverable cases, and seeds (MAI-2).

#### Scenario: Cycle times
- **WHEN** the tests run
- **THEN** one asserts the cycle times 4,000, 7,000, 4,000, 7,000, 12,000 and 10,000 ms of the six processes
