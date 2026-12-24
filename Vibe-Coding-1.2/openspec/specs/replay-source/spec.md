# replay-source Specification

## Purpose

Defines the replay source, a program separate from FT-DT that publishes recording M-1 to an MQTT broker so that FT-DT can be run and tested without the physical line.

## Requirements

### Requirement: Recorded messages
The replay SHALL publish every message of M-1 with the recorded topic and the recorded payload bytes, with the CSV quoting removed, through one connection in file order (ING-6).

#### Scenario: Reading the recording
- **WHEN** the replay reads M-1
- **THEN** it obtains all 31,911 messages with their topics and unquoted payloads

#### Scenario: One pass
- **WHEN** the replay publishes one pass
- **THEN** the broker receives the 31,911 messages in file order with identical topics and payload bytes

#### Scenario: Unreadable line
- **WHEN** the file has a line that does not have the six fields of M-1
- **THEN** the replay stops with an error naming the line number, without publishing

### Requirement: Publication settings
The replay SHALL publish every message with QoS 1 and without the retain flag, whatever the recording shows (PLAN.md I-2).

#### Scenario: Recorded retain flag
- **WHEN** a message recorded with QoS 0 and retain true is replayed
- **THEN** it is published with QoS 1 and retain false

### Requirement: Recorded spacing
The replay SHALL publish each message at a fixed start time plus its recorded receive time since the first message, so that delays do not accumulate. Before each repeated pass it SHALL wait the sixth field of the first line (PLAN.md I-2).

#### Scenario: A delayed message
- **WHEN** publishing one message takes longer than the gap to the next
- **THEN** the next messages are published as soon as possible and later ones are again on the original timetable

#### Scenario: Repeated pass
- **WHEN** a second pass begins
- **THEN** its first message is due one gap, about 0.041 s, after the last message of the first pass was due

### Requirement: No message dropped
The replay SHALL have at most 1,000 unacknowledged messages at a time, and SHALL wait while that limit is reached instead of discarding a message.

#### Scenario: Slow broker
- **WHEN** the broker delays its acknowledgements
- **THEN** the replay waits at the limit and all messages arrive in order

### Requirement: Waiting for the broker
The replay SHALL retry until the broker is reachable. If it loses the connection, it SHALL reconnect, send unacknowledged messages again, and continue the timetable from where it stopped instead of sending the backlog at once.

#### Scenario: Broker not yet there
- **WHEN** the replay starts before the broker
- **THEN** it publishes the whole recording once the broker is reachable, and its timetable starts then

#### Scenario: Connection lost during a pass
- **WHEN** the connection is lost and later restored
- **THEN** every message still arrives at least once, new messages keep their recorded order and spacing, and there is no burst of overdue messages

### Requirement: Repetition and end
The replay SHALL publish the file `REPLAY_REPETITIONS` times (default 1,000,000), wait until the broker has acknowledged every message, and then exit with code 0.

#### Scenario: One repetition
- **WHEN** the replay runs with `REPLAY_REPETITIONS=1`
- **THEN** after about 226 seconds all messages are acknowledged and it exits with code 0

### Requirement: Replay settings
The replay SHALL take the broker address from `REPLAY_BROKER_URL`, the recording from `REPLAY_FILE` and the number of passes from `REPLAY_REPETITIONS`. An unusable setting or file SHALL end it with a non-zero exit code and a message.

#### Scenario: Invalid repetitions
- **WHEN** `REPLAY_REPETITIONS` is not a positive whole number
- **THEN** the replay exits with a non-zero code, naming the setting

#### Scenario: Missing recording
- **WHEN** `REPLAY_FILE` names no readable file
- **THEN** the replay exits with a non-zero code, naming the file
