# live-twins Specification

## Purpose

Defines the six live twins of Island 1: what each one holds, how each signal changes it, and how its current values are read.

## Requirements

### Requirement: Six live twins
FT-DT SHALL hold one live twin for each machine, in the process order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`. Each has `machineName`, `state` (IDLE, RUNNING or OVERHEATED; initially IDLE), `timestamp` (initially none) and the attributes of its type with the initial values of SRS Table 3.1: booleans false, numbers 0, enumerations unset.

#### Scenario: Before any message
- **WHEN** the application has processed no message and no snapshot is stored
- **THEN** all six twins are IDLE, have no timestamp and hold their initial values

### Requirement: Execution state
`isExecuting` SHALL set the state of each of the six machines: true sets RUNNING and false sets IDLE. For `ConveyorBelt01` it MUST also set `conveyorRunning` to the received value.

#### Scenario: Conveyor belt executes
- **WHEN** `ConveyorBelt01` receives `isExecuting` true and later false
- **THEN** it is RUNNING with `conveyorRunning` true, then IDLE with `conveyorRunning` false

### Requirement: Sorting line conveyor and colour
For `SortingLine01`, `sortingLineActMotorConveyor` SHALL set `conveyorRunning`. A `command` string containing `<Color.RED:`, `<Color.BLUE:` or `<Color.WHITE:` SHALL set `colorPresent` to that colour; any other string leaves it unchanged.

#### Scenario: Recorded eject command
- **WHEN** the value is the recorded string `"COMMAND SORTING 4 EJECT [<Color.RED: 1>]"`, including its quote characters
- **THEN** `colorPresent` is RED

### Requirement: Sorting line ejection
`ejectedToBranch` SHALL change only when `sortingLineActRedEjector`, `sortingLineActBlueEjector` or `sortingLineActWhiteEjector` is true while `colorPresent` is set. The branch follows `colorPresent`, whichever ejector fired: BLUE gives LEFT, RED gives MIDDLE, WHITE gives RIGHT.

#### Scenario: Colour decides the branch
- **WHEN** `colorPresent` is BLUE and the red ejector sends true
- **THEN** `ejectedToBranch` is LEFT

#### Scenario: No colour
- **WHEN** an ejector sends true while `colorPresent` is unset
- **THEN** `ejectedToBranch` stays unset

#### Scenario: Ejector switches off
- **WHEN** an ejector sends false
- **THEN** `ejectedToBranch` keeps its value

### Requirement: Vacuum gripper pose
For `VacuumGripper01` and `VacuumGripper02`, a count `c` SHALL set `rotation` to `(c ÷ 61.2 × 360) mod 360` degrees in [0, 360), unrounded, from `vacuumSensRotEncoderCounter`; `height` to `round(c × 5 ÷ 75)` mm from `vacuumSensVerticalEncoderCounter`; and `forward` to `round(c × 5 ÷ 75)` mm from `vacuumSensArmEncoderCounter`.

#### Scenario: Conversion
- **WHEN** the rotation counter sends 2690 and the vertical counter sends 1770
- **THEN** `rotation` is (2690 ÷ 61.2 × 360) mod 360, unrounded, and `height` is 118

#### Scenario: Negative count
- **WHEN** the rotation counter sends a negative count
- **THEN** `rotation` is still at least 0 and below 360

### Requirement: Conveyor belt direction
For `ConveyorBelt01`, `conveyorActForward` SHALL set `forward` to the received value.

#### Scenario: Forward
- **WHEN** `conveyorActForward` sends true
- **THEN** `forward` is true

### Requirement: Multi-processing gripper position
For `MultiProcessing01`, `gripperPosition` SHALL change only on a true value: `multiProcessingSensVacuumGripperAtOven` sets OVEN, `multiProcessingSensVacuumGripperAtTurntable` sets TURNTABLE, and `multiProcessingActGripperToOven` or `multiProcessingActGripperToTurntable` sets MOVING.

#### Scenario: Move and arrive
- **WHEN** `multiProcessingActGripperToOven` sends true, then false, and then the at-oven sensor sends true
- **THEN** the position is MOVING, stays MOVING and becomes OVEN

### Requirement: Multi-processing booleans
For `MultiProcessing01`, each signal SHALL set one attribute to the received value: `multiProcessingSensTurntablePosVacuum`, `...PosBelt` and `...PosSaw` set `turntablePosVacuum`, `turntablePosBelt` and `turntablePosSaw`; `multiProcessingSensOven` sets `sensOven`; `multiProcessingOvenLight` sets `ovenLight`; `multiProcessingCompressor` sets `compressorOn`.

#### Scenario: Each boolean
- **WHEN** one of these signals sends true and later false
- **THEN** its attribute becomes true and later false, and no other attribute changes

### Requirement: High bay attributes
For `HighBay01`, `highbayActCantileverForward`, `...CantileverBackward`, `...Up`, `...Down`, `...ConveyorForward` and `...ConveyorBackward` SHALL set the booleans `cantileverForward`, `cantileverBackward`, `cantileverUp`, `cantileverDown`, `conveyorForward` and `conveyorBackward`. `highbaySensHorizontalEncoderCounter` and `highbaySensVerticalEncoderCounter` SHALL set `horizontal` and `height` to the raw count.

#### Scenario: Raw counts
- **WHEN** the horizontal counter sends 780
- **THEN** `horizontal` is 780

### Requirement: Reading the twins
`GET /api/twins` SHALL return the six twins in process order, each as `{machineName, state, timestamp, attributes}`, with exactly the attribute names of SRS Table 3.1. `timestamp` is an ISO-8601 UTC string; a missing timestamp and an unset enumeration are null.

#### Scenario: Initial response
- **WHEN** a client requests the twins before any message and no snapshot is stored
- **THEN** it receives six IDLE twins in process order with null timestamps and their initial attribute values

### Requirement: Result of one pass of the recording
Processing the recording M-1 once, in file order, on fresh twins SHALL end with the values of SRS Table 7.1, and the state of the machines MUST change 2, 4, 2, 14, 2 and 4 times in process order. (AC-1)

#### Scenario: One pass of M-1
- **WHEN** all 31,911 messages of M-1 have been processed
- **THEN** the twins match Table 7.1, with rotations compared to one decimal, and the state change counts match
