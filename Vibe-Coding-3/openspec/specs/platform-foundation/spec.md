# platform-foundation Specification

## Purpose

Defines how FT-DT is built, tested and started, and the technology constraints every later change must keep.

## Requirements

### Requirement: Java Spring Boot backend built with Gradle
The backend SHALL be written in Java 21 with Spring Boot 2.7.18 and built with a system-installed Gradle 8.x. The repository MUST NOT contain a Gradle wrapper. (CON-1)

#### Scenario: Build without a wrapper
- **WHEN** a developer runs `gradle build` in the project root
- **THEN** the backend is compiled and tested and the build succeeds
- **AND** the project contains no `gradlew`, `gradlew.bat` or `gradle/wrapper/`

#### Scenario: Application starts
- **WHEN** a developer runs `gradle bootRun`
- **THEN** the application starts and listens on HTTP port 8080

### Requirement: Angular single-page UI in TypeScript
The UI SHALL be an Angular 17.3 single-page application written in TypeScript. The Gradle build MUST build it, including obtaining Node and the npm packages itself, and package it with the backend. (CON-2)

#### Scenario: UI is part of the build
- **WHEN** `gradle build` runs on a host that has JDK 21 and Gradle 8 but need not have Node
- **THEN** the UI is built and included in the backend application

### Requirement: All test suites run in the build
`gradle build` SHALL run the JUnit tests, the Karma tests in headless Chrome and the browser tests. A failure in any of them MUST fail the build. The JUnit tests MUST need no MQTT broker and no Docker.

#### Scenario: Full build
- **WHEN** a developer runs `gradle build`
- **THEN** at least one JUnit test, one Karma test and one browser test are executed

#### Scenario: Build without browser tests
- **WHEN** a developer runs `gradle build -x testApp`
- **THEN** the JUnit and Karma tests are executed, the browser tests are not, and the build succeeds

#### Scenario: Browser tests on their own
- **WHEN** a developer runs `gradle testApp` with no application running
- **THEN** the browser tests start the application themselves and run against it

### Requirement: Continuous integration pipeline
The project SHALL provide a GitLab CI pipeline on a Gradle 8 / JDK 21 image that runs `gradle build -x testApp`.

#### Scenario: CI definition
- **WHEN** GitLab runs the pipeline
- **THEN** the job prepares what headless Chrome needs and runs `gradle build -x testApp`
