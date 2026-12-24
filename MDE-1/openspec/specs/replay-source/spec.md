# replay-source Specification

## Purpose
Defines the replay source: a standalone program that publishes the recording M-1 to the MQTT broker with the recorded topics, payloads, order, spacing and retain flags, and repeats it, so that replayed messages travel the same path as messages from the production line.

## Requirements

### Requirement: Reading the recording
The replay source SHALL read the recording as lines of six comma-separated fields without a header (topic, payload, QoS, retain flag, receive time, seconds since the previous message), where the payload is a quoted field in which a double quote is written as two double quotes.

#### Scenario: Quoted payload
- **WHEN** a line contains the payload `"{""value"": 1770, ""timestamp"": ""x""}"`
- **THEN** the message payload is `{"value": 1770, "timestamp": "x"}`

#### Scenario: Whole recording
- **WHEN** the recording M-1 is read
- **THEN** 31,911 messages are read, the first with topic `PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter` and payload value 1770

### Requirement: Unreadable recording
If the recording is missing or a line does not have six fields or has an unreadable retain flag or gap, the replay source SHALL not publish anything, SHALL report the file and line number, and SHALL end with a non-zero exit code.

#### Scenario: Missing file
- **WHEN** the configured file does not exist
- **THEN** the program logs the missing file and exits with a non-zero code without connecting

#### Scenario: Malformed line
- **WHEN** line 7 of the file has only four fields
- **THEN** the program reports line 7 and exits with a non-zero code before publishing

### Requirement: Publishing messages
The replay source SHALL publish every message to the broker with the recorded topic, the payload unchanged, QoS 1 and the recorded retain flag, in file order.

#### Scenario: Recorded values
- **WHEN** a message with retain flag True is published
- **THEN** the broker receives it with the recorded topic and payload, QoS 1 and the retain flag set

#### Scenario: Order
- **WHEN** a pass is replayed
- **THEN** the messages arrive at the broker in the order of the file

### Requirement: Recorded spacing
The replay source SHALL wait between two messages the recorded number of seconds since the previous message, scheduled against an absolute time so that the time spent publishing does not accumulate as drift. The first message of a pass SHALL be published without waiting.

#### Scenario: No drift
- **WHEN** publishing each message takes a few milliseconds and the recorded gaps sum to 226 s
- **THEN** the last message of the pass is published about 226 s after the first

#### Scenario: Bursts
- **WHEN** many messages have a recorded gap of nearly zero
- **THEN** they are published back to back without a pause for each of them

#### Scenario: Late message catches up
- **WHEN** a message is published later than its scheduled time
- **THEN** the following messages are not delayed further beyond the lateness already incurred, and the schedule catches up as soon as the recorded gaps allow

### Requirement: Repetition
The replay source SHALL repeat the recording `REPLAY_REPETITIONS` times, default 1,000,000, and SHALL start each further pass without a gap after the last message of the previous pass.

#### Scenario: Passes
- **WHEN** `REPLAY_REPETITIONS` is 3
- **THEN** the recording is published three times and the program then ends normally

#### Scenario: Pass boundary
- **WHEN** a pass ends
- **THEN** the first message of the next pass is published immediately

### Requirement: Configuration
The replay source SHALL take the broker address from `MQTT_BROKER_URL` (default `tcp://localhost:1883`), the recording from `REPLAY_FILE` (default `material/simple_process.csv`), the switch from `REPLAY_ENABLED` (default true) and the number of passes from `REPLAY_REPETITIONS`.

#### Scenario: Defaults
- **WHEN** none of the variables is set
- **THEN** the program uses `tcp://localhost:1883`, `material/simple_process.csv`, enabled, 1,000,000 passes

#### Scenario: Disabled
- **WHEN** `REPLAY_ENABLED` is false
- **THEN** the program logs that it is disabled, does not connect to the broker and exits with code 0

### Requirement: Surviving broker outages
The replay source SHALL reconnect to the broker automatically after a connection loss. A message that could not be published SHALL be published again after reconnection and SHALL never be dropped; the schedule SHALL continue from that message without a burst to make up for the outage.

#### Scenario: Broker restart
- **WHEN** the broker is stopped and started again during a pass
- **THEN** the program reconnects and continues with the message that failed

#### Scenario: Long outage
- **WHEN** the broker is unavailable for 60 s
- **THEN** after reconnection the recorded gaps are applied again from the retried message, not skipped

### Requirement: Logging
The replay source SHALL log through `java.util.logging` its start with the configuration, the number of every pass, every connection loss and every reconnect.

#### Scenario: Pass log
- **WHEN** a pass starts
- **THEN** a log line names the pass number

#### Scenario: Connection log
- **WHEN** the connection to the broker is lost and restored
- **THEN** one line is logged for the loss and one for the reconnect

### Requirement: Independent program
The replay source SHALL run as its own program that is not started by the backend, uses no Spring components and can be started from the backend jar by naming its main class.

#### Scenario: Backend start
- **WHEN** the backend starts
- **THEN** no replay messages are published by it

#### Scenario: Start from the jar
- **WHEN** the replay main class is named on the command line of the backend jar's launcher
- **THEN** the replay program runs instead of the backend
