# message-processing Specification

## Purpose
Defines how a single MQTT message updates the in-memory state of the six live twins, which messages are ignored and why, and the guarantee that no message can disturb the processing of later messages.

## Requirements

### Requirement: Topic structure
The system SHALL split a message topic at "/" and take the machine name from segment 4 and the signal name from segment 7, counted from 1; a topic with fewer than 7 segments SHALL be ignored.

#### Scenario: Topic with a space in segment 2
- **WHEN** a message arrives on `PLC/Island 1/SortingLine/SortingLine01/measurements/output/sortingLineActMotorConveyor` with value true
- **THEN** the machine is `SortingLine01`, the signal is `sortingLineActMotorConveyor` and `conveyorRunning` becomes true

#### Scenario: Short topic
- **WHEN** a message arrives on a topic with 6 segments
- **THEN** no twin changes

### Requirement: Payload format
The system SHALL parse the payload as a JSON object and use its field `value` when that is a boolean, a number or a string; any other payload SHALL be ignored.

#### Scenario: Payload is not JSON
- **WHEN** a message with the payload `not json` arrives for a known machine and signal
- **THEN** no twin changes

#### Scenario: Payload without value
- **WHEN** the payload is `{"timestamp": "2025-05-12T11:59:13Z"}`
- **THEN** no twin changes

#### Scenario: Value of an unusable kind
- **WHEN** the payload is `{"value": null}`, `{"value": [1]}` or `{"value": {"a": 1}}`
- **THEN** no twin changes

### Requirement: Unknown machines, signals and wrong types
The system SHALL ignore and log a message whose machine is not one of the six machines, whose signal is not listed in Table 3.1 for the type of that machine, or whose value has the wrong type for the signal.

#### Scenario: Unknown machine
- **WHEN** a message arrives for `PunchingMachine01`
- **THEN** no twin changes and a log entry is written

#### Scenario: Signal of another machine type
- **WHEN** `vacuumSensRotEncoderCounter` arrives for `HighBay01`
- **THEN** no twin changes and a log entry is written

#### Scenario: Wrong value type
- **WHEN** `isExecuting` arrives with the value `"yes"`
- **THEN** no twin changes and a log entry is written

### Requirement: Arrival order and timestamp
The system SHALL apply accepted messages to the live twin in arrival order and set the `timestamp` of the twin to the arrival time of each accepted message.

#### Scenario: Later message wins
- **WHEN** `isExecuting` true and then `isExecuting` false arrive for a machine
- **THEN** its `state` is IDLE and its `timestamp` is the arrival time of the second message

### Requirement: Machine state from isExecuting
The system SHALL set `state` of a machine to RUNNING when `isExecuting` is true and to IDLE when it is false, for all six machines; OVERHEATED SHALL never result from a message.

#### Scenario: Execution starts and stops
- **WHEN** `isExecuting` true arrives for `HighBay01` and later `isExecuting` false
- **THEN** its `state` is RUNNING and then IDLE

### Requirement: Sorting line conveyor
The system SHALL set `conveyorRunning` of `SortingLine01` from the boolean `sortingLineActMotorConveyor`, as received.

#### Scenario: Motor on
- **WHEN** `sortingLineActMotorConveyor` arrives with true
- **THEN** `conveyorRunning` is true

### Requirement: Sorting line colour
The system SHALL set `colorPresent` of `SortingLine01` to RED, BLUE or WHITE when the string value of `command` contains `<Color.RED:`, `<Color.BLUE:` or `<Color.WHITE:`, and SHALL leave it unchanged for any other command.

#### Scenario: Eject command for red
- **WHEN** `command` arrives with the value `COMMAND SORTING 4 EJECT [<Color.RED: 1>]`
- **THEN** `colorPresent` is RED

#### Scenario: Command without colour
- **WHEN** `command` arrives with a value that contains no `<Color.` marker
- **THEN** `colorPresent` is unchanged

### Requirement: Sorting line ejection
The system SHALL set `ejectedToBranch` of `SortingLine01` from the current `colorPresent` when `sortingLineActRedEjector`, `sortingLineActBlueEjector` or `sortingLineActWhiteEjector` arrives with the value true (BLUE gives LEFT, RED gives MIDDLE, WHITE gives RIGHT), SHALL ignore the message while `colorPresent` is NONE, and SHALL leave `ejectedToBranch` unchanged for the value false.

#### Scenario: Colour then ejection
- **WHEN** `colorPresent` is RED and `sortingLineActRedEjector` arrives with true
- **THEN** `ejectedToBranch` is MIDDLE

#### Scenario: Ejector without colour
- **WHEN** an ejector signal with value true arrives while `colorPresent` is NONE
- **THEN** `ejectedToBranch` stays NONE

#### Scenario: Ejector value false
- **WHEN** an ejector signal arrives with the value false
- **THEN** `ejectedToBranch` is unchanged

### Requirement: Vacuum gripper attributes
The system SHALL set for `VacuumGripper01` and `VacuumGripper02` the `rotation` in degrees as (c ÷ 61.2 × 360) mod 360 made non-negative from `vacuumSensRotEncoderCounter` c, the `height` as round(c × 5 ÷ 75) from `vacuumSensVerticalEncoderCounter` and the `forward` as round(c × 5 ÷ 75) from `vacuumSensArmEncoderCounter`; a JSON number, integer or decimal, SHALL be a valid counter.

#### Scenario: Rotation counter
- **WHEN** `vacuumSensRotEncoderCounter` arrives with the value 2690
- **THEN** `rotation` is about 343.5 degrees (2690 ÷ 61.2 × 360 = 15823.5, minus 43 × 360)

#### Scenario: Height and arm counters
- **WHEN** `vacuumSensVerticalEncoderCounter` arrives with 1770 and `vacuumSensArmEncoderCounter` with 909
- **THEN** `height` is 118 and `forward` is 61

### Requirement: Conveyor belt attributes
The system SHALL set `forward` of `ConveyorBelt01` from the boolean `conveyorActForward` and `conveyorRunning` from the boolean `isExecuting`, both as received.

#### Scenario: Belt signals
- **WHEN** `conveyorActForward` true and `isExecuting` true arrive for `ConveyorBelt01`
- **THEN** `forward` and `conveyorRunning` are true

### Requirement: Multi-processing gripper position
The system SHALL set `gripperPosition` of `MultiProcessing01` to OVEN when `multiProcessingSensVacuumGripperAtOven` is true, to TURNTABLE when `multiProcessingSensVacuumGripperAtTurntable` is true and to MOVING when `multiProcessingActGripperToOven` or `multiProcessingActGripperToTurntable` is true; a value false SHALL leave it unchanged.

#### Scenario: Gripper at turntable
- **WHEN** `multiProcessingSensVacuumGripperAtTurntable` arrives with true
- **THEN** `gripperPosition` is TURNTABLE

#### Scenario: Gripper signal false
- **WHEN** `multiProcessingSensVacuumGripperAtOven` arrives with false while `gripperPosition` is TURNTABLE
- **THEN** `gripperPosition` stays TURNTABLE

### Requirement: Multi-processing booleans
The system SHALL set `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight` and `compressorOn` of `MultiProcessing01` from `multiProcessingSensTurntablePosVacuum`, `multiProcessingSensTurntablePosBelt`, `multiProcessingSensTurntablePosSaw`, `multiProcessingSensOven`, `multiProcessingOvenLight` and `multiProcessingCompressor` respectively, as received.

#### Scenario: Oven sensor
- **WHEN** `multiProcessingSensOven` arrives with true
- **THEN** `sensOven` is true

### Requirement: High bay attributes
The system SHALL set the booleans `cantileverForward`, `cantileverBackward`, `cantileverUp`, `cantileverDown`, `conveyorForward` and `conveyorBackward` of `HighBay01` from `highbayActCantileverForward`, `highbayActCantileverBackward`, `highbayActUp`, `highbayActDown`, `highbayActConveyorForward` and `highbayActConveyorBackward` as received, and `horizontal` and `height` from `highbaySensHorizontalEncoderCounter` and `highbaySensVerticalEncoderCounter` as encoder counts.

#### Scenario: Cantilever up
- **WHEN** `highbayActUp` arrives with true
- **THEN** `cantileverUp` is true

### Requirement: Processing never fails
The system SHALL catch and log any error raised while processing a message and SHALL continue with the next message, so that an invalid message does not affect later messages.

#### Scenario: Malformed message between valid ones
- **WHEN** a valid message, then a malformed message, then a valid message are processed
- **THEN** both valid messages are applied and no error reaches the caller

#### Scenario: Missing inputs
- **WHEN** the topic, payload or arrival time is missing
- **THEN** the message is ignored and no error reaches the caller

### Requirement: Change tracking and transition count
The system SHALL keep for each machine a count of transitions of `state` and a marker that the machine changed since the marker was last cleared, and SHALL offer the machine values as immutable copies.

#### Scenario: Marker after message
- **WHEN** a message is accepted for a machine
- **THEN** the machine is marked as changed until the marker is cleared

#### Scenario: Transition counted
- **WHEN** `isExecuting` true is received twice in a row for a machine
- **THEN** the transition count of that machine is 1

### Requirement: Recording reproduces the expected twins
Applying all messages of the recording M-1 in file order SHALL end with the live twins of SRS Table 7.1, with `state` having changed 2, 4, 2, 14, 2 and 4 times for the six machines in process order.

#### Scenario: One pass of M-1
- **WHEN** the 31,911 lines of M-1 are processed in file order
- **THEN** all six states are IDLE, `VacuumGripper02` has rotation 124.7, height 54 and forward 124, `VacuumGripper01` has rotation 296.5, height 0 and forward 0, `SortingLine01` has colorPresent RED and ejectedToBranch MIDDLE, `MultiProcessing01` has gripperPosition TURNTABLE with `turntablePosBelt` and `sensOven` true and the other four booleans false, `HighBay01` has all booleans false and horizontal and height 0, and the transition counts are 2, 4, 2, 14, 2 and 4
