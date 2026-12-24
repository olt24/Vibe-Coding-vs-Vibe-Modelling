# message-ingestion Specification

## Purpose

Defines which incoming line messages FT-DT accepts, ignores or logs, how it counts them, and how it stays unaffected by invalid input.

## Requirements

### Requirement: Topic parsing
The system SHALL split a topic at `/`, take the machine name from segment 4 and the signal name from segment 7, counted from 1, and ignore topics with fewer than 7 segments (ING-2). Segments may contain spaces. Machine names carry no island prefix (AS-1).

#### Scenario: Line topic
- **WHEN** a message arrives on `PLC/Island 1/SortingLine/SortingLine01/measurements/output/sortingLineActMotorConveyor`
- **THEN** it is handled as signal `sortingLineActMotorConveyor` of machine `SortingLine01`

#### Scenario: Short topic
- **WHEN** a message arrives on a topic with fewer than 7 segments
- **THEN** it is ignored

#### Scenario: Empty last segment
- **WHEN** a topic has seven segments of which the last is empty
- **THEN** it is not treated as short, and is ignored because the empty signal name is not listed

### Requirement: Payload parsing
The system SHALL use the field `value` of a payload only if the whole payload is one JSON object and `value` is a boolean, a number or a string. Every other payload SHALL be ignored (ING-3).

#### Scenario: Not a JSON object
- **WHEN** a payload is empty, not JSON, a JSON array or scalar, or a JSON object followed by further content
- **THEN** the message is ignored and no twin changes

#### Scenario: Unusable value
- **WHEN** `value` is missing, null, an object or an array
- **THEN** the message is ignored and no twin changes

### Requirement: Signal filtering
The system SHALL silently ignore a message whose machine is not one of the six, or whose signal Table 3.1 does not list for that machine (ING-4, PLAN.md I-4). `isExecuting` is listed for all six.

#### Scenario: Unknown machine
- **WHEN** a message arrives for `PunchingMachine01`
- **THEN** it is ignored without a log entry

#### Scenario: Signal of another machine
- **WHEN** a `command` message arrives for `VacuumGripper01`
- **THEN** it is ignored without a log entry

### Requirement: Value type errors
The system SHALL ignore and log a message whose listed signal has a value of the wrong type (ING-4). A numeric encoder value may be any JSON number that can be represented as a finite number. The log entry SHALL name machine and signal and SHALL NOT repeat the payload.

#### Scenario: Wrong type
- **WHEN** `isExecuting` arrives with the string `"true"`
- **THEN** the message is ignored, a warning naming the machine and `isExecuting` is logged, and the twin is unchanged

#### Scenario: Number too large to represent
- **WHEN** an encoder signal arrives with the value `1e400`
- **THEN** the message is ignored and logged as a type error

#### Scenario: Command without a colour
- **WHEN** a string `command` without `<Color.RED:`, `<Color.BLUE:` or `<Color.WHITE:` arrives for `SortingLine01`
- **THEN** no attribute changes and nothing is logged

### Requirement: Message counting
The system SHALL count every received message, and each as either applied or ignored. A message is applied if it passes the topic, payload, signal and type filters, even if it changes no value.

#### Scenario: Mixed messages
- **WHEN** one valid and one invalid message are processed
- **THEN** received rises by 2, applied by 1 and ignored by 1

### Requirement: Invalid input has no effect on later messages
Processing SHALL never fail with an error to its caller, whatever the topic and payload, and an invalid message SHALL NOT affect the processing of later messages (REL-1).

#### Scenario: Valid message after invalid ones
- **WHEN** invalid messages of every kind, including a deeply nested payload and bytes that are not text, are followed by a valid message
- **THEN** no error reaches the caller and the valid message is applied
