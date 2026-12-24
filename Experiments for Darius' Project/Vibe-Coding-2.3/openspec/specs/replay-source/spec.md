# replay-source Specification

## Purpose
Defines how the recorded production-line data (M-1) is replayed to the broker, so that the system sees the same messages and timing as the recorded run.

## Requirements

### Requirement: Read recorded messages
The replay source SHALL read the recorded file with six comma-separated fields per record (topic, JSON payload in double quotes with doubled inner quotes, QoS, retain flag `True` or `False`, receive time in Unix seconds, seconds since the previous message) and SHALL handle quoted fields containing commas and quotes correctly.

#### Scenario: Example record
- **WHEN** the record `PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter,"{""value"": 1770, ""timestamp"": ""2025-05-12T11:59:13.992112+00:00Z""}",0,True,1747051334.0426989,0.04095125198364258` is read
- **THEN** the topic, the payload `{"value": 1770, "timestamp": "2025-05-12T11:59:13.992112+00:00Z"}`, QoS 0, retain true, receive time 1747051334.0426989 and gap 0.04095125198364258 are obtained

#### Scenario: Retain false
- **WHEN** a record has the retain field `False`
- **THEN** the message is published without the retain flag

### Requirement: Faithful publishing
The replay source SHALL publish every message of the file, including those of punching-machine and island level, with the recorded topic, unchanged payload, QoS, retain flag and order.

#### Scenario: One full pass
- **WHEN** one pass is replayed
- **THEN** 31,911 messages are published

### Requirement: Recorded timing
The replay source SHALL publish each message at pass start plus the difference between its receive time and the first receive time, so that delays do not accumulate, and one pass SHALL take about 226 seconds.

#### Scenario: Deadline of a message
- **WHEN** a message was received 10.5 s after the first message
- **THEN** it is published 10.5 s after its pass started

### Requirement: Endless or counted passes
The replay source SHALL repeat the file endlessly by default, waiting between two passes the time given in the sixth field of the first record; when the environment variable `REPLAY_PASSES` is a positive number it SHALL publish exactly that many passes, log the number of published messages and exit.

#### Scenario: Single pass
- **WHEN** the replay source starts with `REPLAY_PASSES=1`
- **THEN** it publishes one pass, logs 31911 published messages and exits

#### Scenario: Endless replay
- **WHEN** the replay source runs with default settings for more than 230 seconds
- **THEN** messages still arrive, from a second pass

### Requirement: Configurable and resilient connection
The replay source SHALL take the broker address, file path and pass count from the environment variables `BROKER_URL`, `REPLAY_FILE` and `REPLAY_PASSES`, and SHALL retry the first connection every second until the broker is reachable.

#### Scenario: Broker not yet up
- **WHEN** the replay source starts before the broker accepts connections
- **THEN** it keeps retrying every second and starts publishing once connected

### Requirement: Publishing only by the replay source
The backend and the UI SHALL NOT publish MQTT messages; only the replay source publishes to the bundled broker.

#### Scenario: Backend code
- **WHEN** the backend sources are searched for MQTT publishing
- **THEN** none is found
