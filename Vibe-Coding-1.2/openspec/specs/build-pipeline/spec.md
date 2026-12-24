# build-pipeline Specification

## Purpose

Defines how developers, operators and CI build, test and start FT-DT with the fixed technology stack.

## Requirements

### Requirement: One Gradle build for backend and UI
The backend SHALL be Java 21 with Spring Boot, built with an installed Gradle 8.x; the repository SHALL contain no Gradle wrapper. `gradle build` SHALL install the UI's packages, build the UI into the backend and run all tests, with no separately installed Node and no Docker.

#### Scenario: Full build
- **WHEN** a developer runs `gradle build` with JDK 21, Gradle 8 and network access
- **THEN** it succeeds after executing JUnit, Karma and browser tests

#### Scenario: No wrapper
- **WHEN** the repository is inspected
- **THEN** it has no `gradlew`, `gradlew.bat` or `gradle/wrapper/`

### Requirement: Separate test tasks
`gradle test` SHALL run only the JUnit tests, needing no MQTT broker and no Docker. `gradle testApp` SHALL run only the browser tests and SHALL start the application itself. `gradle build` SHALL include both as well as the UI unit tests.

#### Scenario: Browser tests on their own
- **WHEN** a developer runs `gradle testApp` with no application running
- **THEN** a headless browser opens the start page and a deep link of an application started by the test, and the test passes

#### Scenario: Failing UI unit test
- **WHEN** a UI unit test fails during `gradle build`
- **THEN** the build fails

### Requirement: Start with one Gradle command
`gradle bootRun` SHALL start the application with the built UI and the API at `http://localhost:8080`.

#### Scenario: Start the application
- **WHEN** a developer runs `gradle bootRun`
- **THEN** `/` shows the UI and `/api/status` reports `UP`, both on port 8080

### Requirement: Continuous integration build
The repository SHALL define a GitLab CI job on a Gradle 8 / JDK 21 image that runs `gradle build -x testApp`.

#### Scenario: CI command
- **WHEN** `gradle build -x testApp` runs
- **THEN** it builds the UI and backend, executes the JUnit and Karma tests and runs no browser test
