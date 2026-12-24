# message-ingestion Specification

## Purpose

Defines how FT-DT turns each received MQTT message into a live twin update, and how it treats everything it cannot use.

## Requirements

### Requirement: Machine and signal from the topic
FT-DT SHALL split the topic at `/` and take the machine name from segment 4 and the signal name from segment 7, counted from 1. Empty segments count. A topic with fewer than 7 segments MUST be ignored. Machine names carry no island prefix. (ING-2, AS-1)

#### Scenario: Topic with a space
- **WHEN** a message arrives on `PLC/Island 1/SortingLine/SortingLine01/measurements/output/sortingLineActMotorConveyor`
- **THEN** it is handled as signal `sortingLineActMotorConveyor` of `SortingLine01`

#### Scenario: Short topic
- **WHEN** a message arrives on a topic with fewer than 7 segments
- **THEN** it is ignored

### Requirement: Payload value
FT-DT SHALL parse the payload as one JSON object and use its field `value`, which MUST be a boolean, a number or a string. Every other payload MUST be ignored. (ING-3)

#### Scenario: Unusable payloads
- **WHEN** the payload is empty, is not JSON, is JSON followed by other text, is not an object, has no `value`, or has a `value` that is null, an object or an array
- **THEN** the message is ignored

### Requirement: Filtering by machine, signal and type
A message SHALL be ignored when its machine is not one of the six, when its signal is not listed for that machine in SRS Table 3.1 (`isExecuting` is listed for all six), or when its value has the wrong type. Only wrong types are logged. A numeric signal accepts any finite JSON number; the signal `command` accepts any string. (ING-4, I-4)

#### Scenario: Unknown machine or signal
- **WHEN** a message names `PunchingMachine01`, or sends `command` for `ConveyorBelt01`
- **THEN** it is ignored without a log entry

#### Scenario: Wrong type
- **WHEN** `isExecuting` arrives with the string `"true"`, or an encoder counter with a boolean or a number too large to represent
- **THEN** it is ignored and the type error is logged

#### Scenario: Command without a colour
- **WHEN** `SortingLine01` receives a `command` string that contains no colour tag
- **THEN** the message is applied, changes no attribute and logs nothing

### Requirement: Applying messages in arrival order
Every message that is not ignored SHALL update its machine's live twin as the `live-twins` capability specifies, in the order of arrival, and set the twin's `timestamp` to the arrival time, even when no value changes. An ignored message MUST NOT change any twin. (ING-5, I-3)

#### Scenario: No value changes
- **WHEN** an ejector or gripper position signal arrives with `false`
- **THEN** the twin's `timestamp` becomes the arrival time and no attribute changes

#### Scenario: Ignored message
- **WHEN** a message is ignored
- **THEN** every twin, including its `timestamp`, stays as it was

### Requirement: Invalid messages do no harm
No topic or payload SHALL make processing fail or affect the processing of later messages. (REL-1)

#### Scenario: Valid message after invalid ones
- **WHEN** arbitrary, malformed or extremely nested input is followed by a valid message
- **THEN** processing the invalid input raises no error and the valid message is applied

### Requirement: Message counts
FT-DT SHALL count the messages received, applied and ignored. Each received message is counted as exactly one of applied or ignored.

#### Scenario: Counting
- **WHEN** one usable and two unusable messages are processed
- **THEN** the counts are 3 received, 1 applied and 2 ignored

### Requirement: Change notification
FT-DT SHALL notify its internal listeners, in arrival order, when a message changes a twin's state or an attribute value. A new `timestamp` alone is not a change. A failing listener MUST NOT stop processing or other listeners.

#### Scenario: Repeated value
- **WHEN** `isExecuting` arrives with `true` twice in a row for an idle machine
- **THEN** listeners are notified once

#### Scenario: Failing listener
- **WHEN** one listener raises an error
- **THEN** the message stays applied, the other listeners are notified and later messages are processed
