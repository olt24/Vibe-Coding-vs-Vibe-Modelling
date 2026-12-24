# line-replay Specification

## Purpose

Stands in for the physical production line: a local MQTT broker and a replay source that publishes the recording M-1 to it as the line did, so that DTPS can be run and tested without the line.

## Requirements

### Requirement: Local MQTT broker
DTPS SHALL include an Eclipse Mosquitto broker that listens on port 1883, accepts anonymous clients and keeps no data across a broker restart.

#### Scenario: Anonymous client
- **WHEN** a client connects to port 1883 without credentials
- **THEN** the broker accepts it and the client can subscribe and publish

#### Scenario: Restart clears retained messages
- **GIVEN** the broker holds retained messages and no publisher is running
- **WHEN** the broker is restarted
- **THEN** a new subscriber receives no retained message

### Requirement: Broker and replay start with one command
One command SHALL start the broker and the replay source together.

#### Scenario: Start both
- **WHEN** the user runs `docker compose up --build`
- **THEN** the broker starts and the replay source publishes the recording to it

### Requirement: Backend and UI start with one Gradle command each
The backend and the UI SHALL each start with one Gradle command, using JDK 21 and Gradle 8.14.

#### Scenario: Start backend and UI
- **WHEN** the user runs the backend start command and the UI start command
- **THEN** each of them starts

### Requirement: Messages are published as recorded
For each of the 31,911 messages of the recording, the replay source SHALL publish the recorded topic, payload bytes, QoS and retain flag, in the recorded order. It SHALL NOT interpret or rewrite payloads, including their timestamps. Topics follow `PLC/Island 1/...` and payloads are JSON objects with `value` and `timestamp`.

#### Scenario: One complete pass
- **WHEN** a subscriber is connected during one pass
- **THEN** it receives 31,911 messages in recorded order with unchanged topics, payload bytes, QoS and retain flags

#### Scenario: Topic with a space
- **WHEN** a message with a topic below `PLC/Island 1/` is published
- **THEN** the topic keeps its space

#### Scenario: Retained messages afterwards
- **WHEN** a new subscriber connects after one pass has ended
- **THEN** it receives 118 retained messages

### Requirement: Recorded spacing without drift
The replay source SHALL publish each message at the start of the pass plus the recorded time between the first message and that message. A delay in one message SHALL NOT delay the planned time of later messages.

#### Scenario: Duration of one pass
- **WHEN** one pass is replayed to a reachable broker
- **THEN** its messages span about 226 seconds
- **AND** each gap between messages matches the recorded gap

#### Scenario: Late message
- **WHEN** publishing one message takes longer than planned
- **THEN** the following messages keep their planned times, and overdue ones are published at once

### Requirement: Endless replay or a single pass
The replay source SHALL repeat the recording endlessly by default. Before each further pass it SHALL wait the time that the recording states before its first message. With `REPLAY_LOOP=false` it SHALL end after one pass and log the number of messages published.

#### Scenario: Default
- **WHEN** a pass ends and no loop setting is given
- **THEN** the next pass starts after the wait of the first message

#### Scenario: Single pass
- **WHEN** the replay source runs with `REPLAY_LOOP=false`
- **THEN** it ends successfully after one pass and logs that it published 31,911 messages

### Requirement: Waits for the broker and recovers it
While the broker is not reachable, the replay source SHALL keep trying to connect. After losing the connection it SHALL reconnect and continue with the message it could not publish, keeping the recorded spacing instead of publishing the missed time as a burst.

#### Scenario: Broker starts later
- **WHEN** the replay source starts before the broker is reachable
- **THEN** it keeps trying and starts publishing once the broker accepts the connection

#### Scenario: Broker restart during the replay
- **WHEN** the broker is restarted while the replay source is running
- **THEN** the replay source reconnects and continues without being restarted

### Requirement: Configurable by environment
The replay source SHALL take the broker address from `MQTT_URL` (default `tcp://broker:1883`), the recording from `REPLAY_FILE` and the loop setting from `REPLAY_LOOP` (default `true`). It SHALL stop with an error message, before publishing, when a setting or a line of the recording is invalid.

#### Scenario: Unreadable recording
- **WHEN** the recording is missing or a line does not have the six expected fields
- **THEN** the replay source publishes nothing and reports what is wrong, naming the line if there is one

#### Scenario: Invalid loop setting
- **WHEN** `REPLAY_LOOP` is neither `true` nor `false`
- **THEN** the replay source stops with an error message
