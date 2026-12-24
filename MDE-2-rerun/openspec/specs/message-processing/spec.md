# message-processing Specification

## Purpose

Interprets the MQTT messages of Island 1 and keeps the current values of the six machines, identically for live and replayed messages.

## Requirements

### Requirement: Topic interpretation
The system SHALL split a topic at "/" and take the machine name from segment 4 and the signal name from segment 7, counted from 1, and SHALL ignore topics with fewer than seven segments.

#### Scenario: Topic with a space
- **WHEN** a message arrives on `PLC/Island 1/SortingLine/SortingLine01/measurements/output/sortingLineActMotorConveyor`
- **THEN** it applies to the signal `sortingLineActMotorConveyor` of `SortingLine01`

#### Scenario: Short topic
- **WHEN** a topic has six segments
- **THEN** the message is ignored

### Requirement: Payload interpretation
The system SHALL read the payload as a JSON object and use its field `value` when it is a boolean, number or string, and SHALL ignore every other payload.

#### Scenario: Not JSON
- **WHEN** a payload is not valid JSON, is not an object, or has text after the object
- **THEN** the message is ignored

#### Scenario: No usable value
- **WHEN** the object has no field `value`, or the field is null, an array or an object
- **THEN** the message is ignored

### Requirement: Irrelevant and mistyped messages
The system SHALL ignore a message whose machine is not in SRS Table 1.2, whose signal Table 3.1 does not list for that machine's type, or whose value has the wrong type, and SHALL log it.

#### Scenario: Unknown machine
- **WHEN** a message names `PunchingMachine01`
- **THEN** no machine changes

#### Scenario: Wrong value type
- **WHEN** `isExecuting` carries the string "true"
- **THEN** the machine does not change and a warning is logged

#### Scenario: Repeated unknown signal
- **WHEN** the same unknown signal arrives many times
- **THEN** it is logged visibly once and not for every message

### Requirement: Accepted messages
Every accepted message SHALL update its machine in arrival order and set the machine's `timestamp` to the arrival time.

#### Scenario: Value false on a position signal
- **WHEN** `multiProcessingSensVacuumGripperAtOven` arrives with value false
- **THEN** `gripperPosition` is unchanged and `timestamp` is the arrival time

### Requirement: Machine state from execution
For every machine, `isExecuting` true SHALL set `state` to `RUNNING` and false to `IDLE`; no message SHALL set `OVERHEATED`.

#### Scenario: Execution starts and ends
- **WHEN** `isExecuting` arrives true and later false
- **THEN** `state` is `RUNNING` and then `IDLE`, counted as two transitions

#### Scenario: Conveyor belt
- **WHEN** `isExecuting` of `ConveyorBelt01` arrives
- **THEN** `conveyorRunning` also takes the received value

### Requirement: Sorting line signals
For `SortingLine01` the system SHALL set `conveyorRunning` from the conveyor motor, `colorPresent` from a `command` value containing `<Color.RED:`, `<Color.BLUE:` or `<Color.WHITE:`, and `ejectedToBranch` from an ejector with value true: BLUE gives LEFT, RED MIDDLE, WHITE RIGHT.

#### Scenario: Eject a detected colour
- **WHEN** `command` is `COMMAND SORTING 4 EJECT [<Color.RED: 1>]` and then an ejector signals true
- **THEN** `colorPresent` is `RED` and `ejectedToBranch` is `MIDDLE`

#### Scenario: Ejector without a colour
- **WHEN** an ejector signals true while `colorPresent` is `NONE`
- **THEN** the message is ignored

### Requirement: Vacuum gripper signals
For a vacuum gripper the system SHALL derive `rotation` as (c / 61.2 * 360) mod 360 degrees in [0, 360), and `height` and `forward` as round(c * 5 / 75) mm, from the respective encoder count c.

#### Scenario: Negative count
- **WHEN** the rotation encoder reports a negative count
- **THEN** `rotation` lies in [0, 360)

#### Scenario: Height from counts
- **WHEN** the vertical encoder reports 1770
- **THEN** `height` is 118

### Requirement: Conveyor, processing and high bay signals
For `ConveyorBelt01`, `MultiProcessing01` and `HighBay01` the system SHALL set the attributes from their signals as SRS Table 3.1 specifies.

#### Scenario: Gripper positions
- **WHEN** the gripper-at-oven sensor, a gripper-moving actuator and the gripper-at-turntable sensor signal true in turn
- **THEN** `gripperPosition` is `OVEN`, then `MOVING`, then `TURNTABLE`

#### Scenario: High bay values
- **WHEN** `highbayActUp` signals true and the horizontal encoder reports 1200
- **THEN** `cantileverUp` is true and `horizontal` is 1200

### Requirement: Robust processing
A message that cannot be processed SHALL NOT raise an error to the caller or affect later messages.

#### Scenario: Malformed then valid
- **WHEN** a malformed message is followed by a valid one
- **THEN** the valid one is applied

### Requirement: Change tracking
The system SHALL count the `state` transitions of each machine and SHALL report each machine as changed once after it received accepted messages.

#### Scenario: Reading changes
- **WHEN** a changed machine is read and no further message arrives
- **THEN** the next read reports no change

### Requirement: Recording acceptance
Processing all messages of M-1 in file order SHALL end with the values of SRS Table 7.1, with 2, 4, 2, 14, 2 and 4 `state` transitions in process order.

#### Scenario: One pass of M-1
- **WHEN** the 31,911 messages of M-1 are processed from the initial values
- **THEN** every machine matches Table 7.1 and the transition counts match AC-1
