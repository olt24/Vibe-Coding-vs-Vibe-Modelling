# line-replay Specification

## Purpose

Defines the local MQTT broker and the replay of the recorded line data (M-1) that stands in for the physical production line.

## Requirements

### Requirement: Local broker with anonymous access
The system SHALL include an MQTT broker (Eclipse Mosquitto) that listens on port 1883 and accepts clients without credentials. The broker MUST NOT keep messages across its own restart.

#### Scenario: Anonymous client
- **WHEN** a client connects to port 1883 without credentials
- **THEN** it can subscribe and receive messages

#### Scenario: Broker restart
- **WHEN** the broker is restarted
- **THEN** it holds no retained messages from before the restart

### Requirement: Broker and replay start with one command
Broker and replay source SHALL start together with a single command, and the broker SHALL also be startable alone.

#### Scenario: Start both
- **WHEN** the operator runs the single start command
- **THEN** the broker runs and recorded messages are being published to it

### Requirement: Messages are published as recorded
The replay source SHALL publish every one of the 31,911 messages of M-1 with its recorded topic, payload bytes, QoS and retain flag, in recorded order. It MUST NOT interpret or rewrite payload contents.

#### Scenario: Topic and payload preserved
- **WHEN** a subscriber receives a replayed message
- **THEN** topic (including its space) and payload bytes, with the original timestamp, equal the recorded ones

#### Scenario: Retain flag preserved
- **WHEN** a client subscribes after a message recorded as retained was published
- **THEN** the broker delivers that message to it as retained

### Requirement: Recorded spacing without accumulating drift
Within a pass the replay source SHALL publish each message at the pass start plus the message's recorded offset from the first message. Lateness of one message MUST NOT delay the planned times of later ones.

#### Scenario: Duration of one pass
- **WHEN** one pass is replayed
- **THEN** it takes about 226 seconds

#### Scenario: Late message
- **WHEN** a message is published later than planned
- **THEN** the following messages are still published at their original planned times

### Requirement: Endless loop or single pass
The replay source SHALL repeat the recording endlessly, waiting the first record's recorded gap between passes. When configured not to loop, it SHALL end after one pass and log the number of messages published.

#### Scenario: Loop
- **WHEN** a pass ends and looping is on
- **THEN** the next pass starts after the recorded gap of the first record

#### Scenario: Single pass
- **WHEN** looping is off and the pass ends
- **THEN** the replay source logs that it published 31,911 messages and ends successfully

### Requirement: Retry while the broker is unreachable
The replay source SHALL keep retrying while the broker cannot be reached, at start and after a lost connection, without skipping messages it could not hand over.

#### Scenario: Broker starts later
- **WHEN** the replay source starts before the broker accepts connections
- **THEN** it retries and begins publishing once the broker is reachable

#### Scenario: Connection lost during a pass
- **WHEN** the connection is lost and later restored
- **THEN** the pass continues with the message that failed, keeping the recorded spacing from there on
