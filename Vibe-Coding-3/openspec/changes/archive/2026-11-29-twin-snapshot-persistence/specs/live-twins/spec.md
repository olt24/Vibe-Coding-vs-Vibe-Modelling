# Spec Delta

## MODIFIED Requirements

### Requirement: Six live twins
FT-DT SHALL hold one live twin for each machine, in the process order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`. Each has `machineName`, `state` (IDLE, RUNNING or OVERHEATED; initially IDLE), `timestamp` (initially none) and the attributes of its type with the initial values of SRS Table 3.1: booleans false, numbers 0, enumerations unset.

#### Scenario: Before any message
- **WHEN** the application has processed no message and no snapshot is stored
- **THEN** all six twins are IDLE, have no timestamp and hold their initial values

### Requirement: Reading the twins
`GET /api/twins` SHALL return the six twins in process order, each as `{machineName, state, timestamp, attributes}`, with exactly the attribute names of SRS Table 3.1. `timestamp` is an ISO-8601 UTC string; a missing timestamp and an unset enumeration are null.

#### Scenario: Initial response
- **WHEN** a client requests the twins before any message and no snapshot is stored
- **THEN** it receives six IDLE twins in process order with null timestamps and their initial attribute values
