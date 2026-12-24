# message-ingestion Specification

## Purpose

Defines how each MQTT message from the production line is filtered and applied to the live twins, so that the twins mirror the physical machines and bad input does no harm.

## Requirements

### Requirement: Machine and signal from the topic
The processor SHALL split the topic at `/` and take the machine name from segment 4 and the signal name from segment 7, counted from 1 (ING-2). Empty segments SHALL count. A topic with fewer than 7 segments SHALL be ignored. Machine names carry no island prefix (AS-1).

#### Scenario: Recorded topic
- **WHEN** a valid message arrives on `PLC/Island 1/SortingLine/SortingLine01/measurements/output/sortingLineActMotorConveyor`
- **THEN** it applies to `SortingLine01` as signal `sortingLineActMotorConveyor`

#### Scenario: Short topic
- **WHEN** a message arrives on a topic with fewer than 7 segments
- **THEN** it is ignored

### Requirement: Payload value
The processor SHALL use the field `value` of a payload that is one JSON object, where `value` is a boolean, number or string (ING-3). Every other payload SHALL be ignored.

#### Scenario: Unusable payload
- **WHEN** the payload is empty, not JSON, JSON followed by other content, not an object, or lacks `value`, or `value` is null, an object or an array
- **THEN** the message is ignored and no twin changes

#### Scenario: Further fields
- **WHEN** the object has other fields beside `value`
- **THEN** only `value` is used

### Requirement: Unknown machines and signals
A message whose machine is not one of the six, or whose signal SRS Table 3.1 does not list for that machine, SHALL be ignored without a log entry at warning level or above (ING-4). `isExecuting` is listed for all six machines.

#### Scenario: Unknown machine
- **WHEN** a message arrives for `PunchingMachine01`
- **THEN** it is ignored silently

#### Scenario: Signal of another machine
- **WHEN** a `command` message with a colour arrives for `VacuumGripper01`
- **THEN** it is ignored silently

### Requirement: Value types
A listed signal SHALL accept only its type: a string for `command`, any JSON number for an encoder count, otherwise a boolean. A message with another type, or with a number too large for the twin to hold, SHALL be ignored and logged as a warning that names machine and signal but does not repeat the payload (ING-4).

#### Scenario: Wrong type
- **WHEN** `isExecuting` arrives with the string `"true"`
- **THEN** the twin is unchanged and a warning is logged

#### Scenario: Number out of range
- **WHEN** an encoder count of `1e400` arrives
- **THEN** the twin is unchanged and a warning is logged

#### Scenario: Fractional count
- **WHEN** an encoder count with a fractional part arrives
- **THEN** it is accepted

### Requirement: Accepted messages update the twin in arrival order
Every message that passes the topic, payload, machine, signal and type rules SHALL be applied to its machine's twin, in arrival order, and SHALL set that twin's `timestamp` to the arrival time, even when it changes no value (ING-5).

#### Scenario: No value change
- **WHEN** an ejector message with `false`, a gripper position message with `false` or a `command` without a colour arrives
- **THEN** no attribute changes and the twin's `timestamp` is the arrival time

#### Scenario: Later message wins
- **WHEN** two messages for one signal are processed one after the other
- **THEN** the twin shows the second value and its arrival time

### Requirement: Machine state from isExecuting
For every machine, `isExecuting` true SHALL set `state` RUNNING and false SHALL set IDLE. For `ConveyorBelt01` it SHALL also set `conveyorRunning` to the received value. No message SHALL set OVERHEATED.

#### Scenario: Start and stop
- **WHEN** `isExecuting` true and later false arrive for a machine
- **THEN** its state is RUNNING and then IDLE

#### Scenario: Conveyor belt
- **WHEN** `isExecuting` true arrives for `ConveyorBelt01`
- **THEN** its state is RUNNING and `conveyorRunning` is true

### Requirement: Sorting line rules
For `SortingLine01`, `sortingLineActMotorConveyor` SHALL set `conveyorRunning`. A `command` string containing `<Color.RED:`, `<Color.BLUE:` or `<Color.WHITE:` SHALL set `colorPresent` to that colour; another string SHALL change no attribute and cause no warning.

#### Scenario: Recorded command
- **WHEN** `command` arrives with the value `"COMMAND SORTING 4 EJECT [<Color.RED: 1>]"`, quote characters included
- **THEN** `colorPresent` is RED

#### Scenario: Command without a colour
- **WHEN** `command` arrives with a string that names none of the three colours
- **THEN** `colorPresent` keeps its value and no warning is logged

### Requirement: Ejection branch
`true` on `sortingLineActRedEjector`, `sortingLineActBlueEjector` or `sortingLineActWhiteEjector` SHALL set `ejectedToBranch` from the current `colorPresent`, whichever ejector sent it: BLUE gives LEFT, RED gives MIDDLE, WHITE gives RIGHT. While `colorPresent` is unset, or for `false`, `ejectedToBranch` SHALL NOT change.

#### Scenario: Branch follows the colour
- **WHEN** `colorPresent` is BLUE and the red ejector sends `true`
- **THEN** `ejectedToBranch` is LEFT

#### Scenario: No colour yet
- **WHEN** an ejector sends `true` while `colorPresent` is unset
- **THEN** `ejectedToBranch` stays unset

### Requirement: Vacuum gripper positions
For both vacuum grippers and an encoder count c: `vacuumSensRotEncoderCounter` SHALL set `rotation` to (c ÷ 61.2 × 360) mod 360 degrees, in [0, 360) and unrounded. `vacuumSensVerticalEncoderCounter` SHALL set `height` and `vacuumSensArmEncoderCounter` SHALL set `forward`, each to round(c × 5 ÷ 75) millimetres.

#### Scenario: Positive count
- **WHEN** a rotation count of 2690 and a vertical count of 1400 arrive
- **THEN** `rotation` is (2690 ÷ 61.2 × 360) mod 360 and `height` is 93

#### Scenario: Negative count
- **WHEN** a negative rotation count arrives
- **THEN** `rotation` is not negative and is below 360

### Requirement: Conveyor belt direction
For `ConveyorBelt01`, `conveyorActForward` SHALL set `forward` to the received value.

#### Scenario: Forward
- **WHEN** `conveyorActForward` true arrives
- **THEN** `forward` is true

### Requirement: Multi-processing station rules
For `MultiProcessing01`, `true` SHALL set `gripperPosition`: `multiProcessingSensVacuumGripperAtOven` gives OVEN, `...AtTurntable` gives TURNTABLE, and `multiProcessingActGripperToOven` or `...ToTurntable` gives MOVING; `false` SHALL NOT change it. Each of the six boolean attributes SHALL take the value of its Table 3.1 signal.

#### Scenario: Gripper positions
- **WHEN** `true` arrives from the move-to-oven actuator and then from the at-oven sensor
- **THEN** `gripperPosition` is MOVING and then OVEN

#### Scenario: Signal turns off
- **WHEN** the signal that set `gripperPosition` sends `false`
- **THEN** `gripperPosition` keeps its value

#### Scenario: Boolean attributes
- **WHEN** `multiProcessingSensTurntablePosVacuum`, `...PosBelt`, `...PosSaw`, `multiProcessingSensOven`, `multiProcessingOvenLight` or `multiProcessingCompressor` arrives
- **THEN** `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight` or `compressorOn` takes its value

### Requirement: High-bay warehouse rules
For `HighBay01`, each of the six boolean attributes SHALL take the value of its Table 3.1 signal. `highbaySensHorizontalEncoderCounter` SHALL set `horizontal` and `highbaySensVerticalEncoderCounter` SHALL set `height` to the count as received.

#### Scenario: Boolean attributes
- **WHEN** `highbayActCantileverForward`, `highbayActCantileverBackward`, `highbayActUp`, `highbayActDown`, `highbayActConveyorForward` or `highbayActConveyorBackward` arrives
- **THEN** `cantileverForward`, `cantileverBackward`, `cantileverUp`, `cantileverDown`, `conveyorForward` or `conveyorBackward` takes its value

#### Scenario: Encoder counts
- **WHEN** a horizontal and a vertical count arrive
- **THEN** `horizontal` and `height` are those counts, unconverted

### Requirement: Invalid input is harmless
Processing any topic and any payload bytes SHALL complete without an error reaching the caller, and an invalid message SHALL NOT affect the processing of later messages (REL-1).

#### Scenario: Valid message after invalid ones
- **WHEN** invalid messages of every kind, including deeply nested JSON and arbitrary bytes, are followed by a valid message
- **THEN** no error reaches the caller and the valid message is applied

### Requirement: Message counts
The processor SHALL count the messages it received, applied and ignored. Every received message SHALL count as exactly one of applied or ignored.

#### Scenario: Mixed messages
- **WHEN** one valid and two ignored messages are processed
- **THEN** the counts are 3 received, 1 applied and 2 ignored

### Requirement: Recording M-1
Processing one complete pass of M-1 in file order, starting from the initial twins, SHALL leave the twins as in SRS Table 7.1, with rotations compared to one decimal. During the pass, `state` SHALL change 2, 4, 2, 14, 2 and 4 times for the six machines in process order (AC-1).

#### Scenario: One pass
- **WHEN** all 31,911 messages of M-1 are processed in file order
- **THEN** the final twins match Table 7.1 and the state change counts are 2, 4, 2, 14, 2, 4
