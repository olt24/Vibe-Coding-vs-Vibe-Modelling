# replay-source Specification

## Purpose

Stands in for the production line by publishing the recording M-1 to the bundled broker as it was recorded.

## Requirements

### Requirement: Reading the recording
The replay SHALL read M-1 as a CSV file without header whose records have six fields: topic, payload, QoS, retain flag (`True` or `False`), receive time in Unix seconds and seconds since the previous message. Quoted fields with doubled inner quotes SHALL be decoded. A file that cannot be read this way SHALL stop the replay with a message naming the record.

#### Scenario: Recorded line
- **WHEN** a record has the payload field `"{""value"": 2690, ""timestamp"": ""2025-05-12T11:59:13.992289+00:00Z""}"`
- **THEN** the payload is the text `{"value": 2690, "timestamp": "2025-05-12T11:59:13.992289+00:00Z"}`

#### Scenario: Retain flag
- **WHEN** the fourth field of a record is `True` or `False`
- **THEN** the message is published retained or not retained accordingly

#### Scenario: Broken record
- **WHEN** a record does not have six valid fields
- **THEN** the replay stops and names the record number

### Requirement: Faithful publication
The replay SHALL publish every message of M-1, including those of the punching machine and island-level events, with the recorded topic, unchanged payload, QoS, retain flag and in recorded order (ING-1, AS-1).

#### Scenario: One complete pass
- **WHEN** one pass is published
- **THEN** a subscriber receives all 31,911 messages in recorded order with unchanged topics and payloads

### Requirement: Recorded spacing
Each message SHALL be published at the time of the pass start plus the difference between its receive time and the first receive time, so that delays do not accumulate within a pass.

#### Scenario: Pass duration
- **WHEN** one pass of M-1 is published to a responsive broker
- **THEN** it takes about 226 s

#### Scenario: Late message
- **WHEN** one message is published late
- **THEN** the following messages are still due at their own times from the pass start

### Requirement: Endless repetition with a pass limit
The replay SHALL repeat the file endlessly by default, waiting between passes for the number of seconds in the sixth field of the first record. When `REPLAY_PASSES` is a positive number, it SHALL publish exactly that many passes, log the number of published messages and exit successfully.

#### Scenario: Endless default
- **WHEN** the replay runs without `REPLAY_PASSES` for longer than one pass
- **THEN** messages keep arriving from the next pass

#### Scenario: Single pass
- **WHEN** `docker compose run --rm --build -e REPLAY_PASSES=1 replay` is run
- **THEN** 31,911 messages are published, that number is logged and the replay exits

### Requirement: Waiting for the broker
The replay SHALL retry every second until it reaches the broker. When the connection is lost during a pass, it SHALL reconnect the same way and continue with the message not yet published, keeping the recorded spacing from there on.

#### Scenario: Broker not ready
- **WHEN** the replay starts before the broker accepts connections
- **THEN** it connects once the broker is available and then starts the first pass

#### Scenario: Broker restart during a pass
- **WHEN** the broker is restarted while a pass is running
- **THEN** the replay reconnects and continues the pass without exiting or starting it over

### Requirement: Publishing only in the replay
Publishing code SHALL exist only in the replay source; the backend and the UI SHALL NOT publish (CON-3).

#### Scenario: Backend dependencies
- **WHEN** the backend's runtime classpath and sources are inspected
- **THEN** they contain no MQTT publishing code
