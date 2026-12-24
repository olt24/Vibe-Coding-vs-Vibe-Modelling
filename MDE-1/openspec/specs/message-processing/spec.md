# message-processing Specification

## Purpose
Defines how one MQTT message is validated and applied to the in-memory state of the six machines according to SRS Table 3.1, and how invalid messages are handled.

## Requirements

### Requirement: Topic parsing
The system SHALL split the topic at "/", take the machine name from segment 4 and the signal name from segment 7, counting from 1, and SHALL ignore topics with fewer than 7 segments.

#### Scenario: Valid topic
- **WHEN** a message arrives on `PLC/Island 1/SortingLine/SortingLine01/measurements/output/sortingLineActMotorConveyor`
- **THEN** machine `SortingLine01` and signal `sortingLineActMotorConveyor` are used

#### Scenario: Short topic
- **WHEN** a message arrives on a topic with only 5 segments
- **THEN** it is ignored and no machine changes

### Requirement: Payload parsing
The system SHALL parse the payload as a JSON object and use its field `value`, which MUST be a boolean, a number or a string; any other payload SHALL be ignored.

#### Scenario: Non-JSON payload
- **WHEN** the payload is not valid JSON
- **THEN** the message is ignored and no machine changes

#### Scenario: Missing value
- **WHEN** the payload is a JSON object without a `value` field
- **THEN** the message is ignored and no machine changes

#### Scenario: Unsupported value
- **WHEN** `value` is an object, an array or null
- **THEN** the message is ignored and no machine changes

### Requirement: Unknown machines, unknown signals and wrong types
A message SHALL be ignored when its machine is not in SRS Table 1.2, when its signal is not listed in Table 3.1 for the machine type, or when its value has the wrong type for the signal. Wrong value types SHALL be logged; ignored messages SHALL be counted.

#### Scenario: Unknown machine
- **WHEN** a message names the machine `PunchingMachine01`
- **THEN** it is ignored

#### Scenario: Signal of another machine type
- **WHEN** a message for a VacuumGripper carries a HighBay signal name
- **THEN** it is ignored

#### Scenario: Wrong value type
- **WHEN** `isExecuting` carries a string value
- **THEN** it is ignored and a type error is logged and counted

### Requirement: Accepted messages update the machine
Every accepted message SHALL update the state of its machine in arrival order and set the machine `timestamp` to the arrival time of the message.

#### Scenario: Timestamp follows arrival
- **WHEN** an accepted message arrives at a given time
- **THEN** the machine `timestamp` equals that arrival time

#### Scenario: Order of arrival
- **WHEN** two accepted messages for the same attribute arrive one after the other
- **THEN** the attribute holds the value of the later message

### Requirement: Machine state
The signal `isExecuting` SHALL set `state` of every machine to RUNNING when true and IDLE when false; OVERHEATED SHALL never result from a message.

#### Scenario: Running and idle
- **WHEN** `isExecuting` is true and later false for a machine
- **THEN** its state is RUNNING and then IDLE

### Requirement: SortingLine attributes
For SortingLine machines, `sortingLineActMotorConveyor` SHALL set `conveyorRunning`, and `command` SHALL set `colorPresent` to RED, BLUE or WHITE when its string value contains `<Color.RED:`, `<Color.BLUE:` or `<Color.WHITE:`. A true value of the red, blue or white ejector signal SHALL set `ejectedToBranch` to MIDDLE, LEFT or RIGHT according to the current `colorPresent` (RED, BLUE, WHITE) and SHALL be ignored while `colorPresent` is NONE.

#### Scenario: Colour from command
- **WHEN** `command` carries `COMMAND SORTING 4 EJECT [<Color.RED: 1>]`
- **THEN** `colorPresent` is RED

#### Scenario: Eject follows colour
- **WHEN** `colorPresent` is RED and the red ejector signal is true
- **THEN** `ejectedToBranch` is MIDDLE

#### Scenario: Eject without colour
- **WHEN** `colorPresent` is NONE and an ejector signal is true
- **THEN** `ejectedToBranch` is unchanged

#### Scenario: False ejector value
- **WHEN** an ejector signal carries false
- **THEN** `ejectedToBranch` is unchanged

### Requirement: VacuumGripper attributes
For VacuumGripper machines the encoder counters SHALL set `rotation` to (count / 61.2 x 360) mod 360 degrees, non-negative and not rounded, and `height` and `forward` to round(count x 5 / 75). A JSON number, integer or decimal, SHALL be accepted as a count.

#### Scenario: Rotation conversion
- **WHEN** `vacuumSensRotEncoderCounter` is 1000
- **THEN** `rotation` is approximately 122.4 degrees

#### Scenario: Height conversion
- **WHEN** `vacuumSensVerticalEncoderCounter` is 810
- **THEN** `height` is 54

### Requirement: ConveyorBelt attributes
For ConveyorBelt machines `conveyorActForward` SHALL set `forward`, and `isExecuting` SHALL also set `conveyorRunning`, both with the value as received.

#### Scenario: Conveyor running
- **WHEN** `isExecuting` is true for `ConveyorBelt01`
- **THEN** `conveyorRunning` is true and `state` is RUNNING

### Requirement: MultiProcessing attributes
For MultiProcessing machines, a true value of `multiProcessingSensVacuumGripperAtOven` SHALL set `gripperPosition` to OVEN, of `multiProcessingSensVacuumGripperAtTurntable` to TURNTABLE, and of `multiProcessingActGripperToOven` or `multiProcessingActGripperToTurntable` to MOVING; false values SHALL leave it unchanged. The six booleans `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight` and `compressorOn` SHALL take their values from the signals named in Table 3.1.

#### Scenario: Gripper position
- **WHEN** `multiProcessingSensVacuumGripperAtTurntable` is true
- **THEN** `gripperPosition` is TURNTABLE

#### Scenario: Boolean sensor
- **WHEN** `multiProcessingSensOven` is true
- **THEN** `sensOven` is true

### Requirement: HighBay attributes
For HighBay machines the six booleans SHALL take their values from `highbayActCantileverForward`, `highbayActCantileverBackward`, `highbayActUp`, `highbayActDown`, `highbayActConveyorForward` and `highbayActConveyorBackward`, and `horizontal` and `height` SHALL take the two encoder counters as whole numbers.

#### Scenario: Up and down
- **WHEN** `highbayActUp` is true and `highbayActDown` is true
- **THEN** `cantileverUp` and `cantileverDown` are true

#### Scenario: Encoder counts
- **WHEN** `highbaySensHorizontalEncoderCounter` is 1500
- **THEN** `horizontal` is 1500

### Requirement: Invalid messages do not affect later messages
The system SHALL never fail on a message: whatever its content, it SHALL be handled without an exception and the next message SHALL be processed normally.

#### Scenario: Malformed then valid
- **WHEN** a malformed message is followed by a valid one
- **THEN** the valid one is applied as if the malformed one had not occurred

### Requirement: State transitions and change marker
The system SHALL count, per machine, how often `state` changes value, and SHALL mark a machine as changed whenever an accepted message updated it, so that a consumer can read and clear the marker.

#### Scenario: Transition count
- **WHEN** a machine receives `isExecuting` true, true, false
- **THEN** its state-transition count is 2

#### Scenario: Marker is cleared when read
- **WHEN** a consumer reads and clears the changed machines
- **THEN** no machine is marked until the next accepted message

### Requirement: Message counters
The system SHALL count processed, ignored and erroneous messages so that totals can be reported.

#### Scenario: Counters
- **WHEN** one valid, one ignored and one type-error message are processed
- **THEN** the counters read 1 processed, 1 ignored and 1 error

### Requirement: Recording M-1 reproduces the expected twins
Processing all messages of recording M-1 in file order SHALL produce the live-twin values of SRS Table 7.1 and, per machine in process order, 2, 4, 2, 14, 2 and 4 state changes (AC-1).

#### Scenario: Final values
- **WHEN** all 31,911 messages of M-1 have been processed
- **THEN** `VacuumGripper02` has rotation 124.7 and height 54, `VacuumGripper01` has rotation 296.5, `SortingLine01` has colour RED and branch MIDDLE, `MultiProcessing01` has `gripperPosition` TURNTABLE with `turntablePosBelt` and `sensOven` true, and all six machines are IDLE

#### Scenario: State changes
- **WHEN** all messages of M-1 have been processed
- **THEN** the state-change counts in process order are 2, 4, 2, 14, 2, 4
