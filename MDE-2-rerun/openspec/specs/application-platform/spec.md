# application-platform Specification

## Purpose

Defines how FT-DT is built, started, configured and where it keeps its data, so that every functional capability runs on the same platform.

## Requirements

### Requirement: Application stack and build
The system SHALL consist of a Java Spring Boot backend built with Gradle and an Angular single-page frontend written in TypeScript, and the whole project SHALL build and pass its unit tests with one Gradle command (CON-1, CON-2).

#### Scenario: Full build
- **WHEN** `gradle build -x testApp` is run on a clean checkout
- **THEN** backend and frontend build and all unit tests pass

### Requirement: Start page without login
The application SHALL open on the monitoring page, which shows "FT-DT" inside the common navigation container, without asking the user to log in (SEC-1).

#### Scenario: Opening the application
- **WHEN** a user opens the root URL of the running frontend
- **THEN** the monitoring page with the text "FT-DT" is shown without any login step

#### Scenario: No tutorial content
- **WHEN** a user looks at the navigation
- **THEN** it has an entry "Monitoring" and no car or customer entries

### Requirement: No personal data
The system SHALL NOT store or process personal data (CON-5).

#### Scenario: Stored entities
- **WHEN** the database schema is inspected
- **THEN** it contains no entity describing a person

### Requirement: Persistent relational storage
The system SHALL keep persistent data in a relational database, by default a local H2 file database at `./data/ftdt`, so that data survives a backend restart (CON-4, DAT-1).

#### Scenario: Restart keeps the database
- **WHEN** the backend is stopped and started again on the same database file
- **THEN** it reuses the existing database instead of creating a new one

### Requirement: Automatic schema creation
The system SHALL create its database schema automatically on the first start against an empty database, without manual steps (DAT-3).

#### Scenario: First start
- **WHEN** the backend starts and no database exists
- **THEN** the schema is created and the log shows the schema creation

### Requirement: Database settings from the environment
The database driver, URL, user and password SHALL be overridable through the environment variables `jdbc_driver`, `database_url`, `db_user` and `password`, and no credential SHALL be part of the source code (SEC-3).

#### Scenario: Environment override
- **WHEN** the backend starts with `database_url` set to another database
- **THEN** it uses that database

#### Scenario: Source contains no credentials
- **WHEN** the database configuration in the repository is read
- **THEN** it holds no password

### Requirement: Persistence only through the model layer
Persistence SHALL happen only through the layer generated from the domain model; hand-written code SHALL contain no SQL and no direct database connection (SEC-2).

#### Scenario: Source inspection
- **WHEN** the hand-written backend sources are searched for JDBC and statement APIs
- **THEN** nothing is found

### Requirement: Slow tests are opt-in
Tests tagged `slow` SHALL be skipped by default and SHALL run when the build is invoked with `-PincludeSlow=true`.

#### Scenario: Default test run
- **WHEN** `gradle :backend:test` runs
- **THEN** no test tagged `slow` is executed

#### Scenario: Including slow tests
- **WHEN** `gradle :backend:test -PincludeSlow=true` runs
- **THEN** tests tagged `slow` are executed
