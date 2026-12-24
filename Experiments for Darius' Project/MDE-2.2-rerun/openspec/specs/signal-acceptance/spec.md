# signal-acceptance Specification

## Purpose

Defines which broker messages count as signals of a monitored machine, how their values are read and how accepted signals are handed on for processing.

## Requirements

### Requirement: Topic selection
The backend SHALL split a topic at `/` and ignore it if segment 3 is `events`, if it has fewer than 5 segments or if segment 5 is neither `events` nor `measurements`. Otherwise segments 1–4 identify the machine and the last segment names the signal.

#### Scenario: Machine signal
- **WHEN** a message arrives on `PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting`
- **THEN** it is a signal `isExecuting` of the machine `PLC/Island 1/ConveyorBelt/ConveyorBelt01`

#### Scenario: Ignored topics
- **WHEN** a message arrives on an island-level `events` topic, on a topic with four segments or with another fifth segment
- **THEN** no signal is produced and the topic is logged at debug level

#### Scenario: Unregistered machine
- **WHEN** a message arrives for `PunchingMachine01`
- **THEN** it is ignored and logged at debug level

### Requirement: Value reading
The backend SHALL read a payload as a UTF-8 JSON object and use its field `value`: a boolean for state and actuator signals, an integer for encoder counters, and for `machine_feedback` a string holding a JSON object with `jsonType`, `status` and `info`.

#### Scenario: Typed values
- **WHEN** valid payloads arrive for an actuator signal, an encoder counter and `machine_feedback`
- **THEN** signals with a boolean, an integer and the three feedback fields are produced

#### Scenario: Signal without a processing rule
- **WHEN** a message of a signal that the monitored attributes do not use has a boolean, integer or string `value`
- **THEN** it is accepted

#### Scenario: Whole recording
- **WHEN** all of M-1 is checked against the six registered machines
- **THEN** 31,884 messages are accepted: 374, 11,368, 117, 6,080, 538 and 13,407 for the machines in line order

### Requirement: Oversized payloads
The backend SHALL drop a payload of more than 102,400 bytes for every signal, changing and counting nothing.

#### Scenario: Size limit
- **WHEN** payloads of 102,400 and 102,401 bytes arrive
- **THEN** the first is read and the second is dropped with a warning

### Requirement: Unreadable execution signal
For `isExecuting`, an empty payload, a payload that is not a JSON object and a missing or non-boolean `value` SHALL produce an accepted signal marked unreadable, which sets the machine to ERROR, and SHALL be logged as a warning.

#### Scenario: Not JSON
- **WHEN** `not json` arrives on an `isExecuting` topic
- **THEN** an unreadable `isExecuting` signal is produced and a warning is logged

### Requirement: Other invalid payloads
An unreadable or wrongly typed payload on any other signal SHALL be logged as a warning and SHALL produce no signal.

#### Scenario: Wrong type
- **WHEN** an encoder counter arrives with a boolean value, or `machine_feedback` with a string that is not the expected JSON object
- **THEN** no signal is produced and a warning is logged

### Requirement: Ordered hand-over that survives faults
Accepted signals SHALL be processed one at a time in arrival order, without limit on the number waiting. No message and no processing failure SHALL stop the processing of later ones.

#### Scenario: Fault between valid messages
- **WHEN** an invalid message or a failing processing step lies between valid messages
- **THEN** the later valid messages are processed in order
