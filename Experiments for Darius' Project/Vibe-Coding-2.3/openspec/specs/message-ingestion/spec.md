# message-ingestion Specification

## Purpose
Defines which MQTT messages the backend accepts, in which order they are processed, and how invalid or unexpected messages are handled without disturbing later ones.

## Requirements

### Requirement: Topic rules
The backend SHALL split each topic at "/" and ignore it if segment 3 is `events`, if it has fewer than 5 segments, or if segment 5 is neither `events` nor `measurements`. Otherwise segments 1 to 4 identify the machine and the last segment names the signal. Messages for machines that are not registered SHALL be ignored.

#### Scenario: Island-level event
- **WHEN** a message arrives on `PLC/Island 1/events/received/message`
- **THEN** it is ignored

#### Scenario: Unregistered machine
- **WHEN** a message arrives for `PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting`
- **THEN** it is ignored and no machine changes

#### Scenario: Short topic or other fifth segment
- **WHEN** a topic has fewer than 5 segments or its fifth segment is neither `events` nor `measurements`
- **THEN** it is ignored

### Requirement: Payload rules
The backend SHALL read each payload as a JSON object and use its field `value`. A payload over 102,400 bytes SHALL be dropped. A payload without `timestamp` SHALL be valid.

#### Scenario: Oversized payload
- **WHEN** a payload is larger than 102,400 bytes
- **THEN** it is dropped and changes nothing

#### Scenario: No timestamp
- **WHEN** a payload `{"value": true}` arrives for a registered machine's `isExecuting`
- **THEN** it is processed normally

### Requirement: Accepted messages
A message SHALL count as accepted if it passes the topic rules, is for a registered machine, is at most 102,400 bytes, and its payload is a JSON object with a `value` of the type its signal needs: a boolean for boolean signals, an integer for counters, a string holding a JSON object for `machine_feedback`.

#### Scenario: Valid message
- **WHEN** `{"value": true}` arrives for a registered machine's boolean signal
- **THEN** it is accepted

#### Scenario: Wrong value type
- **WHEN** a counter signal arrives with a text value
- **THEN** it is logged, changes nothing and is not accepted

### Requirement: Unlisted signals
Signals that no state rule lists, including `command` and `command_feedback`, SHALL accept any non-null `value`, change no attribute and count as accepted.

#### Scenario: Unlisted signal counts
- **WHEN** a message with signal `command` and a non-null value arrives for a registered machine
- **THEN** it is accepted and changes no attribute

### Requirement: Accepted-message notification
For every accepted message the backend SHALL notify the registered listeners with the machine and the signal. Messages that are not accepted SHALL NOT be notified.

#### Scenario: Notification
- **WHEN** an accepted message and an invalid message arrive for the same machine
- **THEN** listeners are notified once, for the accepted one

### Requirement: Arrival order
The backend SHALL process accepted messages in the order they arrive, one at a time, and SHALL persist each machine that a message changed.

#### Scenario: Ordering
- **WHEN** `{"value": true}` and then `{"value": false}` arrive for the same machine's `isExecuting`
- **THEN** the machine ends STOPPED

### Requirement: Robust processing
An invalid or unexpected message SHALL be logged and SHALL NOT affect the processing of later messages. No error SHALL stop the processing of messages. Ignored island-level and unregistered messages SHALL be logged only at debug level.

#### Scenario: Bad message in the stream
- **WHEN** an unreadable payload is followed by a valid one
- **THEN** the valid message is processed

### Requirement: Always on
Ingestion SHALL run whether or not a UI is open and SHALL treat replayed and live messages alike.

#### Scenario: No UI
- **WHEN** no UI is connected and messages arrive
- **THEN** machines are updated

### Requirement: Throughput without loss
The backend SHALL process messages at least as fast as the recorded line produces them at its peak, 416 messages per second, without losing any accepted message.

#### Scenario: Full recorded pass at speed
- **WHEN** all 31,911 recorded messages are submitted as fast as possible
- **THEN** every message is processed, the per-machine counters match the recorded counts, and the rate is well above 416 messages per second
