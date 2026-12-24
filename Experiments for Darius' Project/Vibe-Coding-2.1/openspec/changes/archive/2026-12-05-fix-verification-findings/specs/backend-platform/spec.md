# Spec Delta

## ADDED Requirements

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
