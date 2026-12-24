# backend-platform Specification

## Purpose
Defines the fixed build and runtime stack of the DTPS backend: Gradle 8 without wrapper, Java 21, Spring Boot 2.7.18, in-memory H2, SLF4J Simple, startup with a single command, and no authentication or personal data.

## Requirements

### Requirement: Fixed build stack
The backend SHALL build with Gradle 8 (no wrapper in the repository) on a Java 21 toolchain using Spring Boot 2.7.18, H2 2.1.214 in memory and SLF4J Simple 1.7.10 as the only logging binding.

#### Scenario: Runtime classpath
- **WHEN** `gradle dependencies --configuration runtimeClasspath` is run
- **THEN** it shows Spring Boot 2.7.18, H2 2.1.214 and slf4j-simple 1.7.10, and no logback

#### Scenario: No wrapper
- **WHEN** the repository root is listed
- **THEN** no `gradlew`, `gradlew.bat` or `gradle/wrapper` exists

#### Scenario: Unused components absent
- **WHEN** the dependencies are inspected
- **THEN** WebFlux, Spring Shell, java-jwt, the PostgreSQL driver and Jib are not present

### Requirement: Single-command start
The backend SHALL start on port 8080 with the single command `gradle bootRun` on Linux, macOS and Windows, using only JDK 21 and Gradle.

#### Scenario: Start
- **WHEN** `gradle bootRun` is run
- **THEN** the backend listens on http://localhost:8080

### Requirement: No authentication and no personal data
The backend SHALL expose its API without login, security filter or user accounts, and SHALL store no personal data.

#### Scenario: Anonymous access
- **WHEN** a request is sent without credentials
- **THEN** it is served normally
