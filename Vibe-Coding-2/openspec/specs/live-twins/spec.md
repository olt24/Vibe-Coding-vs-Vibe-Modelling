# live-twins Specification

## Purpose

Holds the current picture of the six machines of the physical line, one live twin per machine, and lets other parts of FT-DT and clients read it and learn of its changes.

## Requirements

### Requirement: Six live twins
FT-DT SHALL hold one live twin for each machine, in this process order: `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`. Each twin SHALL have `machineName` without an island prefix (AS-1), `state` (IDLE, RUNNING or OVERHEATED; initially IDLE) and `timestamp` (initially unset). A twin with a stored snapshot SHALL start with the snapshot's values instead of the initial ones.

#### Scenario: Before any message
- **WHEN** the application has started on a database without snapshots and processed no message
- **THEN** there are exactly six twins in process order, each IDLE with no timestamp

### Requirement: Attributes and initial values
Each twin SHALL have exactly the attributes of SRS Table 3.1 for its machine, under those names. Booleans SHALL be initially false, numbers initially 0, and `colorPresent`, `ejectedToBranch` and `gripperPosition` initially unset.

#### Scenario: SortingLine01
- **WHEN** `SortingLine01` has no stored snapshot and has processed no message
- **THEN** its attributes are `conveyorRunning` false, and `colorPresent` and `ejectedToBranch` unset

#### Scenario: Vacuum grippers
- **WHEN** `VacuumGripper01` or `VacuumGripper02` has no stored snapshot and has processed no message
- **THEN** its attributes are `rotation`, `height` and `forward`, each 0

#### Scenario: ConveyorBelt01
- **WHEN** `ConveyorBelt01` has no stored snapshot and has processed no message
- **THEN** its attributes are `forward` and `conveyorRunning`, both false

#### Scenario: MultiProcessing01
- **WHEN** `MultiProcessing01` has no stored snapshot and has processed no message
- **THEN** its attributes are `gripperPosition` unset, and `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight` and `compressorOn` false

#### Scenario: HighBay01
- **WHEN** `HighBay01` has no stored snapshot and has processed no message
- **THEN** its attributes are `cantileverForward`, `cantileverBackward`, `cantileverUp`, `cantileverDown`, `conveyorForward` and `conveyorBackward` false, and `horizontal` and `height` 0

### Requirement: Change notification
FT-DT SHALL notify registered listeners once for each message that changes a twin's state or an attribute value, with the twin's values after the change, in the order of the changes. A new timestamp alone SHALL NOT count as a change. A failing listener SHALL NOT stop message processing or other listeners.

#### Scenario: Value changes
- **WHEN** a message changes an attribute
- **THEN** each listener is notified once with the twin holding the new value

#### Scenario: Same value again
- **WHEN** a message sets an attribute to the value it already has
- **THEN** no listener is notified, although the twin's timestamp advances

#### Scenario: Failing listener
- **WHEN** a listener fails during a notification
- **THEN** the twin keeps the new value, the other listeners are notified and later messages are processed

### Requirement: Read live twins over HTTP
`GET /api/twins` SHALL return a JSON array of the six twins in process order, each as `{machineName, state, timestamp, attributes}`. `timestamp` SHALL be an ISO-8601 UTC string or null, and an unset enumeration attribute SHALL be present with the value null. Each returned twin SHALL be consistent: its values are those after one whole message.

#### Scenario: Initial response
- **WHEN** a client sends `GET /api/twins` before any message to a backend whose database has no snapshots
- **THEN** the response is 200 with six IDLE twins in process order, `timestamp` null and the initial attribute values

#### Scenario: After a message
- **WHEN** a client sends `GET /api/twins` after a message was applied to a twin
- **THEN** that twin shows the new value and the arrival time as an ISO-8601 UTC string
