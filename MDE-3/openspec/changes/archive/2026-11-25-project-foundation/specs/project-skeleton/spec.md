# Spec Delta

## Purpose

Defines the FT-DT application skeleton that every feature builds on: the twin domain model, a runnable server and start page, environment-driven persistence and the absence of login and personal data.

## ADDED Requirements

### Requirement: Twin domain model
The system SHALL define the machine-state, colour, branch and gripper-position enumerations (each with a `NONE` value where SRS Table 3.1 has no initial value) and, for each of the five machine types, a live-twin type and a snapshot type carrying the Table 3.1 attributes with their initial values, plus an activity-sample type.

#### Scenario: Initial attribute values
- **WHEN** a new twin of any machine type is created without setting attributes
- **THEN** `state` is IDLE, all booleans are false, all counters are 0 and `colorPresent`, `ejectedToBranch` and `gripperPosition` are NONE

#### Scenario: One snapshot type per twin type
- **WHEN** the domain model is inspected
- **THEN** each of SortingLine, VacuumGripper, ConveyorBelt, MultiProcessing and HighBay has both a twin type and a snapshot type

### Requirement: No tutorial remnants
The system SHALL contain no Carrental tutorial code, models, pages, tests or references in hand-written sources.

#### Scenario: Search for tutorial names
- **WHEN** the hand-written backend, frontend and model sources are searched case-insensitively for "carrental"
- **THEN** nothing is found

### Requirement: Start page
The system SHALL show a start page containing the text "FT-DT" as the default route.

#### Scenario: Open the application
- **WHEN** a user opens the application root
- **THEN** the page shows "FT-DT" inside the navigation container

### Requirement: Environment-driven database configuration
The system SHALL read the database driver, URL, user and password from the environment, defaulting to a local H2 file database, and SHALL contain no credentials other than local defaults.

#### Scenario: Default configuration
- **WHEN** the backend starts with no database variables set
- **THEN** it uses the H2 file database `./data/ftdt`

#### Scenario: Overridden configuration
- **WHEN** `jdbc_driver`, `database_url`, `user` and `password` are set in the environment
- **THEN** the backend uses those values

### Requirement: Automatic schema creation
The system SHALL create its database schema automatically on first start and keep the data across restarts.

#### Scenario: First start
- **WHEN** the backend starts on an empty database
- **THEN** the schema is created and the log shows the schema creation

### Requirement: No hand-written SQL
The system SHALL perform all persistence through generated managers, DAOs and builders, with no hand-written SQL or JDBC in backend sources.

#### Scenario: Search for JDBC usage
- **WHEN** `backend/src/main/java` is searched for "jdbc", "prepareStatement" and "createStatement"
- **THEN** nothing is found

### Requirement: No login and no personal data
The system SHALL offer no login or user accounts and SHALL store no personal data.

#### Scenario: Open without credentials
- **WHEN** a user opens the application
- **THEN** no authentication is requested

### Requirement: Slow tests opt-in
The build SHALL skip tests tagged `slow` unless the property `includeSlow` is `true`.

#### Scenario: Default build
- **WHEN** the tests run without `-PincludeSlow=true`
- **THEN** tests tagged `slow` are not executed

#### Scenario: Opt-in build
- **WHEN** the tests run with `-PincludeSlow=true`
- **THEN** tests tagged `slow` are executed
