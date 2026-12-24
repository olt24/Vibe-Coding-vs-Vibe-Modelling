# runtime-configuration Specification

## Purpose
Defines how the backend is configured (database settings from the environment with a local H2 default), schema creation on first start, and the opt-in handling of slow tests.

## Requirements

### Requirement: Environment-driven database configuration
The system SHALL read the database driver, URL, user and password from the environment variables `jdbc_driver`, `database_url`, `user` and `password`, and SHALL default to the local H2 file database `jdbc:h2:file:./data/ftdt` when they are not set. Credentials SHALL NOT be hard-coded in source for any deployment database.

#### Scenario: Defaults for a local run
- **WHEN** the backend starts with none of the four variables set
- **THEN** it uses the H2 file database `./data/ftdt`

#### Scenario: Environment overrides defaults
- **WHEN** `database_url` is set in the environment
- **THEN** the backend uses that URL instead of the default

### Requirement: Schema creation on first start
The system SHALL create the database schema automatically on the first start against an empty database, without manual steps, and SHALL log that it did so.

#### Scenario: Empty database
- **WHEN** the backend starts against a database that has no schema
- **THEN** the schema exists afterwards and the log shows schema creation

### Requirement: No login and no personal data
The application SHALL be usable without any login and SHALL NOT store personal data.

#### Scenario: Open access
- **WHEN** a user opens the web application
- **THEN** the start page is shown without any authentication prompt

### Requirement: Local data is not versioned
Locally created database files under `data/` SHALL be excluded from version control.

#### Scenario: Ignored data directory
- **WHEN** the backend has created `data/ftdt`
- **THEN** version control does not list the file as untracked

### Requirement: Slow tests are opt-in
Tests tagged `slow` SHALL be excluded from the default build and SHALL run only when the build is invoked with `-PincludeSlow=true`.

#### Scenario: Default build skips slow tests
- **WHEN** the tests run without `-PincludeSlow=true`
- **THEN** no test tagged `slow` is executed

#### Scenario: Opt-in runs slow tests
- **WHEN** the tests run with `-PincludeSlow=true`
- **THEN** tests tagged `slow` are executed
