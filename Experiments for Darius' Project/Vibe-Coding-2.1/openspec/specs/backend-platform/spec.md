# backend-platform Specification

## Purpose

Defines how the DTPS backend is built, started and accessed: its fixed runtime stack, its embedded relational database and its open, personal-data-free interface.

## Requirements

### Requirement: Backend built with Gradle on the fixed stack
The backend SHALL be a Java 21 Spring Boot application built with an installed Gradle 8.14, without a Gradle wrapper in the repository. Its runtime classpath SHALL contain Spring Boot 2.7.18 and H2 2.1.214 (CON-1).

#### Scenario: Build with installed Gradle
- **WHEN** `gradle build` is run in the project root with JDK 21 and Gradle 8.14
- **THEN** the backend compiles, all tests pass and the build succeeds

#### Scenario: No wrapper
- **WHEN** the repository is inspected
- **THEN** it contains no `gradlew`, `gradlew.bat` or `gradle/wrapper/`

#### Scenario: Resolved versions
- **WHEN** the runtime classpath dependencies are listed
- **THEN** they show Spring Boot 2.7.18 and H2 2.1.214, and none of WebFlux, Spring Shell, java-jwt, the PostgreSQL driver or Jib

### Requirement: Backend starts with one command
The backend SHALL start with the single command `gradle bootRun` on Linux, macOS and Windows and SHALL serve HTTP on port 8080, without any other service running (DEP-1).

#### Scenario: Start on a clean machine
- **WHEN** `gradle bootRun` is run with JDK 21 and Gradle 8.14 and no other service
- **THEN** the backend starts and answers requests on `http://localhost:8080`

### Requirement: Logging through SLF4J Simple
The backend SHALL log through SLF4J Simple 1.7.10 as its only SLF4J binding and SHALL NOT include Logback.

#### Scenario: Single binding
- **WHEN** the runtime classpath dependencies are listed
- **THEN** they show `slf4j-simple` 1.7.10 and no Logback artifact

#### Scenario: Log output at start
- **WHEN** the backend starts
- **THEN** informational log lines appear on the console and no warning about a missing or duplicate SLF4J binding is printed

### Requirement: Embedded relational database
The backend SHALL hold its data in an embedded in-memory relational database that is created and initialised at start. Data SHALL NOT need to survive a restart (CON-4, DAT-1).

#### Scenario: Fresh data after restart
- **WHEN** the backend is restarted
- **THEN** it holds only the initial data

#### Scenario: No external database
- **WHEN** the backend is started without any database server
- **THEN** it starts successfully

### Requirement: Access without login
The backend SHALL answer requests without any login, credentials or token, and SHALL have no user accounts; it is meant for a trusted local network (SEC-1, AS-3).

#### Scenario: Anonymous request
- **WHEN** a client calls an API endpoint without credentials
- **THEN** the request is answered with HTTP 200 and no authentication challenge

### Requirement: No personal data
The backend SHALL NOT process or store personal data (CON-5).

#### Scenario: Stored data
- **WHEN** the database schema and API responses are inspected
- **THEN** they contain no data relating to a person

### Requirement: Failed start ends with a failure status
When the backend cannot start, its process SHALL end with a non-zero exit status, so that `gradle bootRun` reports a failed build.

#### Scenario: Bad configuration under bootRun
- **WHEN** `gradle bootRun` is run with a machine configuration file that does not exist
- **THEN** the report names the problem and Gradle ends with a failure

#### Scenario: Port already in use
- **WHEN** the backend is started while its port is taken
- **THEN** it ends with a non-zero exit status

### Requirement: No database console
The backend SHALL NOT offer a web console for its database.

#### Scenario: Console address
- **WHEN** the backend runs under `gradle bootRun` and `/h2-console` is requested
- **THEN** the response is HTTP 404
