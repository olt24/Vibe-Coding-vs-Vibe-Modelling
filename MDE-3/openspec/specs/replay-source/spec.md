# replay-source Specification

## Purpose
Provides a stand-in for the physical production line by publishing the recording M-1 to an MQTT broker with its recorded content, order and timing, so the rest of the system can be run and verified without hardware.

## Requirements

### Requirement: Recording format
The replay source SHALL read the recording as lines of six comma-separated fields (topic, payload, QoS, retain flag, receive time, seconds since the previous message) without a header, where the payload is a quoted JSON string whose quotes are doubled.

#### Scenario: First line of M-1
- **WHEN** the file `material/simple_process.csv` is read
- **THEN** 31,911 messages result and the first has the topic `PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter` and a payload starting with `{"value": 1770,`

#### Scenario: Payload with commas and quotes
- **WHEN** a line holds a quoted payload that contains commas and doubled quotes
- **THEN** the payload is the original JSON text and the other fields are not shifted

### Requirement: Publish unchanged in file order
The replay source SHALL publish every message with the recorded topic and the recorded payload unchanged, in file order, using MQTT 3.1.1 with QoS 1 and the recorded retain flag.

#### Scenario: Order and content
- **WHEN** one pass is published
- **THEN** a subscriber on `PLC/#` receives the messages in file order with the recorded topics and payloads

#### Scenario: Retain flag
- **WHEN** a message is recorded with the retain flag set
- **THEN** it is published with the retain flag set

### Requirement: Recorded spacing without drift
The replay source SHALL wait the recorded seconds since the previous message between messages, scheduled against absolute time so that the delay of earlier messages does not accumulate; the first message of a pass SHALL follow the previous pass without delay.

#### Scenario: Pass duration
- **WHEN** one pass of M-1 is replayed against a responsive broker
- **THEN** it takes about 226 seconds

#### Scenario: Slow publish does not shift later messages
- **WHEN** publishing one message takes longer than planned
- **THEN** the following messages are sent as soon as possible until the absolute schedule is met again

### Requirement: Repetition
The replay source SHALL repeat the file `REPLAY_REPETITIONS` times, default 1,000,000, with no gap between passes, and SHALL log the pass number at the start of every pass.

#### Scenario: Three passes
- **WHEN** `REPLAY_REPETITIONS` is 3
- **THEN** the file is published three times and the log shows passes 1, 2 and 3

### Requirement: Configuration from the environment
The replay source SHALL read `MQTT_BROKER_URL` (default `tcp://localhost:1883`), `REPLAY_FILE` (default `material/simple_process.csv`), `REPLAY_ENABLED` (default true) and `REPLAY_REPETITIONS` from the environment and SHALL contain no broker address as a fixed value other than the default.

#### Scenario: Defaults
- **WHEN** no variable is set
- **THEN** it uses the default broker URL, the default file and 1,000,000 repetitions

#### Scenario: Invalid repetition count
- **WHEN** `REPLAY_REPETITIONS` is not a positive integer
- **THEN** the program logs the problem and exits with a non-zero code

### Requirement: Disable switch
The replay source SHALL log that it is disabled and exit with code 0 without connecting when `REPLAY_ENABLED` is false.

#### Scenario: Disabled
- **WHEN** `REPLAY_ENABLED` is `false`
- **THEN** the log says the replay is disabled, no connection is made and the exit code is 0

### Requirement: Broker restarts
The replay source SHALL reconnect after the connection to the broker is lost, log the connection loss and the reconnect, and continue with the message that could not be published, without skipping or repeating messages.

#### Scenario: Broker restart during a pass
- **WHEN** the broker is stopped and started again during a pass
- **THEN** the log shows the connection loss and the reconnect and publishing continues with the next unpublished message

#### Scenario: Broker not yet running
- **WHEN** the replay source starts while the broker is unreachable
- **THEN** it keeps retrying and starts publishing once the broker is available

### Requirement: Separate publisher
The replay source SHALL run as its own program, SHALL NOT be started by the backend and SHALL NOT use the backend's database.

#### Scenario: Backend without replay
- **WHEN** the backend runs and no replay program is started
- **THEN** no message is published to the broker
