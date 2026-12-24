# live-twins Specification

## Purpose

Defines FT-DT's live twins of the six machines: their attributes, how line signals update them, how changes are announced and how clients read them.

## Requirements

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

### Requirement: Updates in arrival order
Each applied message SHALL update its machine's twin in arrival order and set the twin's `timestamp` to its arrival time, even if no value changes (ING-5, PLAN.md I-3).

#### Scenario: No value changes
- **WHEN** an ejector signal with value false is applied
- **THEN** no attribute changes and `timestamp` is that message's arrival time

### Requirement: Execution state
The boolean signal `isExecuting` SHALL set the state to RUNNING if true and IDLE if false. For `ConveyorBelt01` it SHALL also set `conveyorRunning` to the received value.

#### Scenario: Machine starts and stops
- **WHEN** `isExecuting` is true and later false for a machine
- **THEN** its state is RUNNING and later IDLE

#### Scenario: Conveyor belt
- **WHEN** `isExecuting` true arrives for `ConveyorBelt01`
- **THEN** its state is RUNNING and `conveyorRunning` is true

### Requirement: Sorting line conveyor and colour
For `SortingLine01`, the boolean `sortingLineActMotorConveyor` SHALL set `conveyorRunning`, and a string `command` containing `<Color.RED:`, `<Color.BLUE:` or `<Color.WHITE:` SHALL set `colorPresent` to that colour.

#### Scenario: Colour command
- **WHEN** `command` arrives with a value containing `COMMAND SORTING 4 EJECT [<Color.RED: 1>]`, quote characters included
- **THEN** `colorPresent` is RED

### Requirement: Sorting line ejection
A true value of any of the red, blue or white ejector signals SHALL set `ejectedToBranch` from the current `colorPresent`, whichever ejector fired: BLUE gives LEFT, RED gives MIDDLE, WHITE gives RIGHT. A false value, or any value while `colorPresent` is unset, SHALL leave it unchanged.

#### Scenario: Branch follows the colour
- **WHEN** `colorPresent` is BLUE and `sortingLineActRedEjector` is true
- **THEN** `ejectedToBranch` is LEFT

#### Scenario: No colour yet
- **WHEN** an ejector signal is true while `colorPresent` is unset
- **THEN** `ejectedToBranch` stays unset

### Requirement: Vacuum gripper position
For either vacuum gripper, an encoder count c SHALL set: `rotation` = (c / 61.2 × 360) mod 360 from `vacuumSensRotEncoderCounter`, non-negative and unrounded; `height` and `forward` = round(c × 5 / 75) mm from `vacuumSensVerticalEncoderCounter` and `vacuumSensArmEncoderCounter`.

#### Scenario: Rotation
- **WHEN** the rotation count is 2690
- **THEN** `rotation` is about 343.5294 degrees

#### Scenario: Negative and full-turn counts
- **WHEN** the rotation count is negative, or makes whole turns such as 612
- **THEN** `rotation` lies in [0, 360), and is 0 for whole turns

#### Scenario: Millimetres
- **WHEN** the vertical count is 807
- **THEN** `height` is 54

### Requirement: Conveyor belt direction
For `ConveyorBelt01`, the boolean `conveyorActForward` SHALL set `forward` to the received value.

#### Scenario: Forward
- **WHEN** `conveyorActForward` is true
- **THEN** `forward` is true

### Requirement: Multi-processing attributes
For `MultiProcessing01`, each of `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight` and `compressorOn` SHALL take the boolean value of its Table 3.1 source signal.

#### Scenario: Each flag follows its signal
- **WHEN** one of the six source signals is true and later false
- **THEN** exactly its attribute is true and later false

### Requirement: Multi-processing gripper position
For `MultiProcessing01`, a true value SHALL set `gripperPosition`: `...SensVacuumGripperAtOven` to OVEN, `...SensVacuumGripperAtTurntable` to TURNTABLE, `...ActGripperToOven` or `...ActGripperToTurntable` to MOVING. A false value SHALL leave it unchanged.

#### Scenario: Gripper moves
- **WHEN** `multiProcessingActGripperToOven` is true, then false, then `multiProcessingSensVacuumGripperAtOven` is true
- **THEN** `gripperPosition` is MOVING, stays MOVING, then is OVEN

### Requirement: High bay attributes
For `HighBay01`, the booleans `cantileverForward`, `cantileverBackward`, `cantileverUp`, `cantileverDown`, `conveyorForward` and `conveyorBackward` SHALL follow their Table 3.1 source signals, and `horizontal` and `height` SHALL hold the raw counts of the horizontal and vertical encoders.

#### Scenario: Raw counts
- **WHEN** `highbaySensHorizontalEncoderCounter` is 1234
- **THEN** `horizontal` is 1234

### Requirement: Change notification
The system SHALL notify registered listeners, in arrival order, whenever a twin's state or an attribute value changes, and not for a message that only changes the timestamp. A failing listener SHALL NOT affect processing or other listeners.

#### Scenario: Only changes are announced
- **WHEN** the same `isExecuting` true message is processed twice
- **THEN** listeners are notified once

### Requirement: Recording M-1 result
One complete pass of recording M-1 in file order, starting from the initial twins, SHALL end with the values of SRS Table 7.1, and `state` SHALL change 2, 4, 2, 14, 2 and 4 times in process order (AC-1).

#### Scenario: One pass of M-1
- **WHEN** all 31,911 messages of M-1 are processed in file order
- **THEN** the twins match Table 7.1, rotations compared to one decimal, and the six state change counts are 2, 4, 2, 14, 2 and 4
