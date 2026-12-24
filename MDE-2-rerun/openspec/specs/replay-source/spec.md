# replay-source Specification

## Purpose

Stands in for the physical line by publishing the recording M-1 to an MQTT broker the way the line published it.

## Requirements

### Requirement: Standalone program
The replay source SHALL run as its own program, separate from the backend, and the backend SHALL NOT start it.

#### Scenario: Backend start
- **WHEN** the backend starts
- **THEN** nothing is published

### Requirement: Faithful publication
The replay source SHALL publish every message of the recording over MQTT 3.1.1 with the recorded topic and payload unchanged, in file order, with QoS 1 and the recorded retain flag.

#### Scenario: Recorded message
- **WHEN** the first line of M-1 is replayed
- **THEN** its topic and payload arrive byte for byte

#### Scenario: Retained message
- **WHEN** a line with a true retain flag is replayed
- **THEN** the broker retains it

### Requirement: Recorded spacing
Between two messages of a pass the replay source SHALL wait the recorded seconds since the previous message, without accumulating delay over a pass.

#### Scenario: Slow publishing
- **WHEN** publishing a message takes longer than the gap to the next one
- **THEN** later messages are still sent at their recorded offsets from the start

#### Scenario: One pass
- **WHEN** M-1 is replayed once
- **THEN** it takes about 226 seconds

### Requirement: Repetition
The replay source SHALL repeat the recording `REPLAY_REPETITIONS` times, by default 1000000, with no pause between passes, and SHALL then exit.

#### Scenario: Two passes
- **WHEN** it runs with two repetitions
- **THEN** every message is published twice and the second pass follows immediately

### Requirement: Configuration from the environment
The recording SHALL be taken from `REPLAY_FILE` (default `material/simple_process.csv`) and the broker from `MQTT_BROKER_URL` (default `tcp://localhost:1883`).

#### Scenario: Defaults
- **WHEN** no variable is set
- **THEN** the default recording is replayed to the local broker

#### Scenario: Invalid input
- **WHEN** a setting is invalid or the recording cannot be read
- **THEN** the program logs the reason and exits with a non-zero code

### Requirement: Replay can be disabled
With `REPLAY_ENABLED=false` the program SHALL log that the replay is disabled and exit with code 0 without connecting.

#### Scenario: Disabled
- **WHEN** it starts with `REPLAY_ENABLED=false`
- **THEN** it logs this and exits successfully

### Requirement: Broker interruptions
The replay source SHALL wait for an unreachable broker, reconnect after a connection loss and continue without skipping messages, keeping the recorded spacing from the moment it resumes.

#### Scenario: Broker restart
- **WHEN** the broker is restarted during a replay
- **THEN** publishing resumes and the backlog is not sent as one burst

### Requirement: Replay log
The replay source SHALL log its start, the number of every pass, every connection loss and every reconnect.

#### Scenario: New pass
- **WHEN** a pass begins
- **THEN** the log names its number
