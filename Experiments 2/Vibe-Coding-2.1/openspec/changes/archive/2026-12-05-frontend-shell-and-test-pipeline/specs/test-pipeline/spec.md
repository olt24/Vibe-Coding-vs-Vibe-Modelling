# Spec Delta

## Purpose

Defines how DTPS, backend and UI, is started and tested with Gradle on a developer machine and in continuous integration.

## ADDED Requirements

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
