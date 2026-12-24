# replay-source Specification

## Purpose

Defines the replay source, a separate program that stands in for the production line by publishing the recording M-1 to an MQTT broker.

## Requirements

### Requirement: Recorded content and order
The replay SHALL publish every line of the recording in file order, through one connection, with the recorded topic and the recorded payload bytes, of which only the CSV quoting is removed. It MUST publish with QoS 1 and without the retain flag. (ING-6, I-2)

#### Scenario: One pass
- **WHEN** the replay publishes one pass of M-1
- **THEN** the broker receives 31,911 messages whose topics and payloads equal the recorded ones, in file order

### Requirement: Recorded spacing
Each message SHALL be due at the start of its pass plus the difference between its recorded receive time and that of the first line. All due times MUST be measured from one start, so that delays do not add up. The gap before each repeated pass is the sixth field of the first line. (ING-6, I-2)

#### Scenario: Due times
- **WHEN** the replay schedules two passes
- **THEN** each message of the second pass is due one pass duration plus the gap after the same message of the first pass

#### Scenario: Late message
- **WHEN** one message goes out late
- **THEN** later messages keep their original due times

### Requirement: No dropped messages
The replay SHALL keep at most 1000 messages unacknowledged and wait while that limit is reached, never dropping a message. If the connection is lost, it MUST reconnect, resend from the oldest unacknowledged message in file order, and continue with the recorded spacing from there without a burst.

#### Scenario: Slow broker
- **WHEN** the broker stops acknowledging
- **THEN** the replay publishes no more than 1000 unacknowledged messages and continues when acknowledgements arrive

#### Scenario: Lost connection
- **WHEN** the connection drops during a pass
- **THEN** after reconnecting, every message from the oldest unacknowledged one is published in order, so none is missing; some may arrive twice

### Requirement: Repetition and end
The replay SHALL publish the recording as many times as configured, 1,000,000 by default. After the broker has acknowledged the last message it SHALL disconnect and exit with code 0. (ING-6)

#### Scenario: One repetition
- **WHEN** the replay is started with one repetition
- **THEN** it publishes the recording once and exits with code 0

### Requirement: Replay settings
The broker URL, the recording file and the number of repetitions SHALL come from the environment variables `REPLAY_BROKER_URL`, `REPLAY_FILE` and `REPLAY_REPETITIONS`. An unusable value or an unreadable or malformed recording MUST end the replay with a non-zero exit code and a message that names the cause.

#### Scenario: Bad settings
- **WHEN** the repetitions are not a positive whole number, the URL is not a broker URL, or the file is missing
- **THEN** the replay exits with a non-zero code and says what is wrong

### Requirement: Waiting for the broker
The replay SHALL keep trying to connect while the broker is unreachable.

#### Scenario: Broker starts later
- **WHEN** the replay starts before the broker
- **THEN** it starts publishing once the broker is reachable
