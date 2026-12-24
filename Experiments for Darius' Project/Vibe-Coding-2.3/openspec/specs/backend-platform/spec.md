# backend-platform Specification

## Purpose
Defines how the DTPS backend is started and exposed: one start command on all three desktop systems, a fixed port, in-memory storage, open access and no personal data.

## Requirements

### Requirement: Single-command start
The backend SHALL start with the single command `gradle bootRun` from the project root on Linux, macOS and Windows, needing only JDK 21 and Gradle 8, and no Gradle wrapper SHALL exist in the repository.

#### Scenario: Backend starts
- **WHEN** `gradle bootRun` is run on a machine with JDK 21 and Gradle 8
- **THEN** the backend listens on port 8080 without further setup

#### Scenario: No wrapper
- **WHEN** the repository root is listed
- **THEN** neither `gradlew`, `gradlew.bat` nor `gradle/wrapper/` exists

### Requirement: In-memory storage
The backend SHALL keep its data in an in-memory H2 database that is created at startup, and data SHALL NOT survive a restart.

#### Scenario: Fresh state after restart
- **WHEN** the backend is restarted
- **THEN** the database holds only its initial data

### Requirement: Open access
The backend SHALL require no login or credentials, SHALL have no user accounts and SHALL NOT store personal data.

#### Scenario: Request without credentials
- **WHEN** any API endpoint is requested without credentials
- **THEN** the request is served normally

### Requirement: Fixed dependency stack
The runtime classpath SHALL use Spring Boot 2.7.18, H2 2.1.214 and SLF4J Simple 1.7.10 as its only logging binding, and SHALL NOT contain Logback, WebFlux, Spring Shell, java-jwt, the PostgreSQL driver or Jib.

#### Scenario: Runtime classpath
- **WHEN** `gradle dependencies --configuration runtimeClasspath` is run
- **THEN** it lists Spring Boot 2.7.18, H2 2.1.214 and slf4j-simple 1.7.10 and no Logback
