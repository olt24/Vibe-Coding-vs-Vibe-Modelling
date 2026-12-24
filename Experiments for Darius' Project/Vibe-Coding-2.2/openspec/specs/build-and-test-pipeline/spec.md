# build-and-test-pipeline Specification

## Purpose
Defines how the UI is started, tested and built with Gradle (serve, Karma, Playwright, isolated test ports) and the GitLab CI build.

## Requirements

### Requirement: UI start with Gradle
`gradle :frontend:serve` SHALL start the UI on port 4200 using a Node toolchain downloaded by Gradle, proxying `/api` and `/ws` (WebSocket enabled) to port 8080.

#### Scenario: Proxy
- **WHEN** the backend runs and the UI is served
- **THEN** `http://localhost:4200/api/stats` returns the backend data

### Requirement: Tests are part of the build
`gradle build` SHALL run the Karma/Jasmine unit tests (`:frontend:testUnit`) and the Playwright browser tests (`:frontend:testApp`). `gradle build -x testApp` SHALL pass without running Playwright.

#### Scenario: Full build
- **WHEN** `gradle build` is run
- **THEN** the JUnit, Karma and Playwright tests run and pass

#### Scenario: CI build
- **WHEN** `gradle build -x testApp` is run
- **THEN** it passes and no browser test is run

### Requirement: Isolated browser test environment
The Playwright tests SHALL start the backend jar on port 8090 with `--dtps.mqtt.enabled=false` and the UI on port 4300, and SHALL NOT assume an empty database.

#### Scenario: Running instance
- **WHEN** a backend runs on 8080 and the UI on 4200
- **THEN** the browser tests still run without clashing

### Requirement: CI configuration
A `.gitlab-ci.yml` SHALL run `gradle build -x testApp` on a Gradle 8 / JDK 21 image after installing the system libraries headless Chrome needs.

#### Scenario: CI file
- **WHEN** `.gitlab-ci.yml` is read
- **THEN** it names image `gradle:8-jdk21` and the script `gradle build -x testApp`
