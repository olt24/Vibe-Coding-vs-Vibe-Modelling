# line-replay Specification

## Purpose

Publishes the recording M-1 to the broker so that DTPS can be run and accepted without the physical line.

## Requirements

### Requirement: Recorded messages are published unchanged
The replay source SHALL publish every line of the recording, in file order, with the recorded topic, payload bytes, QoS and retain flag. It SHALL NOT interpret or rewrite payload content, including timestamps.

#### Scenario: One pass of M-1
- **WHEN** the replay source publishes one pass of M-1
- **THEN** 31,911 messages are published, 118 of them retained

#### Scenario: Topic with a space and quoted payload
- **WHEN** a line has the topic `PLC/Island 1/...` and a quoted payload with doubled quotes
- **THEN** the topic keeps its space and the payload is the JSON text with single quotes restored, byte for byte

### Requirement: Recorded spacing is kept
Within a pass, each message SHALL be published at the pass start plus the difference between its receive time and that of the first line, without accumulating drift.

#### Scenario: Pass duration
- **WHEN** one pass of M-1 is published
- **THEN** it ends after about 226 s

#### Scenario: A late message
- **WHEN** one message is published late
- **THEN** later messages are still due at their original times

### Requirement: The recording repeats endlessly
By default the replay source SHALL repeat the recording endlessly, waiting the first line's "seconds since the previous message" before each further pass.

#### Scenario: Second pass
- **WHEN** the last message of a pass has been published
- **THEN** the first message is published again after the first line's recorded gap

### Requirement: Single pass on request
With `REPLAY_LOOP=false` the replay source SHALL publish exactly one pass, log the number of published messages and end successfully.

#### Scenario: Single pass
- **WHEN** the replay source runs with `REPLAY_LOOP=false`
- **THEN** it logs 31911 published messages and exits with status 0

### Requirement: Broker availability
The replay source SHALL retry while the broker is not reachable. If the connection is lost during a pass, it SHALL reconnect and continue with the first unpublished message, keeping the recorded spacing from there on.

#### Scenario: Broker starts later
- **WHEN** the replay source starts before the broker accepts connections
- **THEN** it keeps retrying and starts the first pass once connected

#### Scenario: Connection lost during a pass
- **WHEN** publishing fails because the broker is gone
- **THEN** the same message is retried until it succeeds and the following messages keep their recorded distances, without a catch-up burst

### Requirement: Unreadable recording
If the recording cannot be read or a line does not have the six expected fields, the replay source SHALL publish nothing, report the file and line, and exit with a non-zero status.

#### Scenario: Malformed line
- **WHEN** a line of the recording has fewer than six fields
- **THEN** the replay source names that line number and exits with a non-zero status without publishing
