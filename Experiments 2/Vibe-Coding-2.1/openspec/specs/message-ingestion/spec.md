# message-ingestion Specification

## Purpose

Defines which MQTT messages DTPS accepts and how each of them changes the monitored machines, so that they mirror the production line.

## Requirements

### Requirement: Topic rules
The backend SHALL split a topic at `/` and ignore it when segment 3 is `events`, when it has fewer than 5 segments, or when segment 5 is neither `events` nor `measurements`. Otherwise segments 1 to 4 identify the machine and the last segment names the signal. Messages for machines that are not registered SHALL be ignored (ING-4, AS-1).

#### Scenario: Machine signal
- **WHEN** a message arrives on `PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting`
- **THEN** it is the signal `isExecuting` of ConveyorBelt #1

#### Scenario: Ignored topics
- **WHEN** a message arrives for island-level events, with fewer than 5 segments, with another fifth segment, or for `PunchingMachine01`
- **THEN** no machine changes and the message is not accepted

### Requirement: Payload rules
The backend SHALL read a payload as a JSON object and use its field `value`, with or without a `timestamp`. Payloads over 102,400 bytes SHALL be dropped (ING-5). Apart from `isExecuting`, a message SHALL be accepted only when `value` has the type its signal needs: a boolean, an integer encoder count, or for `machine_feedback` a string holding a JSON object. Signals that the machine's type does not list accept any non-null `value`.

#### Scenario: Wrong type
- **WHEN** an actuator signal carries the value `"yes"`
- **THEN** the message is logged, changes nothing and is not accepted

#### Scenario: Unlisted signal
- **WHEN** a registered machine receives `command` with a string value
- **THEN** the message is accepted and changes no attribute

#### Scenario: Oversized payload
- **WHEN** a payload is longer than 102,400 bytes, also on `isExecuting`
- **THEN** it is dropped and changes nothing

### Requirement: Execution state
`isExecuting` true SHALL set the state RUNNING and false STOPPED. An empty payload, one that is not a JSON object, one without `value` or one with a non-boolean `value` SHALL set ERROR, be logged, count as accepted and change no other attribute.

#### Scenario: Error and recovery
- **WHEN** `not json` and then `{"value": true}` arrive on the `isExecuting` topic of ConveyorBelt #1, followed by `{"value": true}` for `PunchingMachine01`
- **THEN** ConveyorBelt #1 becomes ERROR and then RUNNING, and the last message changes nothing

### Requirement: Machine feedback state
A `machine_feedback` whose `status` equals a state name exactly SHALL set that state, except `UNINITIALIZED_ACTIVE` and `INITIALIZED_ACTIVE`, which change nothing but still count.

#### Scenario: Named state
- **WHEN** `machine_feedback` carries the status `INITIALIZED_IDLE`
- **THEN** the machine's state becomes INITIALIZED_IDLE

#### Scenario: Other status
- **WHEN** the status is `INITIALIZED_ACTIVE`, `initialized_idle` or missing
- **THEN** the state stays and the message is accepted

### Requirement: Boolean attributes
Each boolean attribute of SortingLine, VacuumGripper, MultiProcessingwithOven and HighBay SHALL take the value received on its source signal of Table 3.1, each signal on its own.

#### Scenario: Actuator
- **WHEN** a vacuum gripper receives `vacuumActValve` with true
- **THEN** its `valve` becomes true and no other attribute changes

### Requirement: Gripper positions
A gripper's `rotation` SHALL be (c ÷ 61.2 × 360) mod 360 in [0, 360) for the count c of `vacuumSensRotEncoderCounter`, also for negative counts. `height` and `forward` SHALL be round(c × 5 ÷ 75) for the counts of `vacuumSensVerticalEncoderCounter` and `vacuumSensArmEncoderCounter`.

#### Scenario: Negative count
- **WHEN** the rotation count is -17
- **THEN** `rotation` is 260

#### Scenario: Height
- **WHEN** the vertical count is 1770
- **THEN** `height` is 118

### Requirement: Conveyor attributes
SortingLine `conveyorRunning` SHALL follow `sortingLineActMotorConveyor`. ConveyorBelt `forward` SHALL follow `conveyorActForward`, and on each `conveyorActForward` or `conveyorActBackward` its `conveyorRunning` SHALL become the latest forward value or the latest backward value, both starting false. `isExecuting` false SHALL set `conveyorRunning` of both false. MultiProcessing `conveyorRunning` SHALL follow `isExecuting`.

#### Scenario: Backward running
- **WHEN** a belt receives `conveyorActForward` false and `conveyorActBackward` true
- **THEN** `forward` is false and `conveyorRunning` is true

#### Scenario: Stop until the next signal
- **WHEN** after that the belt receives `isExecuting` false and then `conveyorActForward` false
- **THEN** `conveyorRunning` is false after the first and true after the second

### Requirement: Order and robustness
Messages SHALL be processed one at a time in arrival order. An invalid or unexpected message SHALL be logged and SHALL NOT affect the processing of later ones (REL-1, ING-6). Ingestion SHALL run whether or not a UI is open, and replayed and live messages SHALL be treated alike (ING-7).

#### Scenario: Failure while processing
- **WHEN** processing one message fails unexpectedly
- **THEN** the following messages are still processed

#### Scenario: Deeply nested payload
- **WHEN** a payload within the size limit is nested thousands of levels deep
- **THEN** it is treated as invalid and later messages are processed

### Requirement: Changes are stored
Every change of a machine SHALL be stored, so that `GET /api/machines` shows it.

#### Scenario: Visible change
- **WHEN** a message changed a machine
- **THEN** the next `GET /api/machines` shows the new value

### Requirement: Accepted messages are observable
The ingestion SHALL report each accepted message with its machine to registered listeners, once per message, after the machine was updated, so that later features can count them.

#### Scenario: Accepted and ignored messages
- **WHEN** accepted and ignored messages arrive
- **THEN** listeners are told of the accepted ones only

### Requirement: The recording is mirrored
After processing one complete pass of M-1 from the initial values, the machines SHALL be as in SRS Table 7.1, with 4, 22, 4, 7, 4 and 8 state changes and 1, 7, 1, 2, 1 and 2 separate RUNNING phases in line order (AC-1).

#### Scenario: One pass
- **WHEN** all 31,911 messages of M-1 are processed in order
- **THEN** SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1 are INITIALIZED_IDLE; VacuumGripper #1 has rotation 296.47, height 0, forward 0; VacuumGripper #2 has rotation 124.71, height 54, forward 124; MultiProcessing `sensOven` is true; all other booleans are false; maintenance values are "Never" and "Unknown"
