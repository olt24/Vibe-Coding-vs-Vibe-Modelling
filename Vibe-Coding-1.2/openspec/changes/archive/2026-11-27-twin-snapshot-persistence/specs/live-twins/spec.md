# Spec Delta

## MODIFIED Requirements

### Requirement: Six live twins
The system SHALL keep one live twin for each of `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01` and `HighBay01`, with `machineName`, `state` (IDLE, RUNNING or OVERHEATED; initially IDLE), `timestamp` (initially none) and the attributes of its type under their exact SRS Table 3.1 names and initial values. The initial values apply to a twin that has no stored snapshot (see `twin-persistence`).

#### Scenario: Initial values
- **WHEN** no message has been processed and no snapshot is stored
- **THEN** every twin is IDLE with no timestamp; booleans are false, numbers are 0 and `colorPresent`, `ejectedToBranch` and `gripperPosition` are unset

### Requirement: Reading the twins
`GET /api/twins` SHALL return an array of the six twins in process order, each as `{machineName, state, timestamp, attributes}`. `timestamp` is an ISO-8601 UTC string or null; an unset enumeration attribute is null. Each returned twin SHALL be consistent, never partly updated.

#### Scenario: Initial response
- **WHEN** a client sends `GET /api/twins` before any message, with no stored snapshot
- **THEN** it receives six IDLE twins in process order with `timestamp` null and the initial attribute values

#### Scenario: After a message
- **WHEN** a message has been applied to a twin
- **THEN** the response shows the new value and the arrival time as that twin's `timestamp`
