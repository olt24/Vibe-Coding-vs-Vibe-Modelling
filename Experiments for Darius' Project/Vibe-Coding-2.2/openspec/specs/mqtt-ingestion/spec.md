# mqtt-ingestion Specification

## Purpose
Defines how the backend connects to the MQTT broker with reconnects, queues incoming messages, parses topics and payloads, and applies the Table 3.1 rules to the monitored machines in arrival order.

## Requirements

### Requirement: Configurable broker connection
The backend SHALL connect to the broker at `dtps.mqtt.broker-url` (default `tcp://127.0.0.1:1883`) with client ID `dtps.mqtt.client-id` (default `digitaltwin-monitoring`) and subscribe with QoS 0 to `dtps.mqtt.topic-filter` (default `PLC/#`), unless `dtps.mqtt.enabled` is false. The settings SHALL be changeable in `config/application.properties` without code changes. The backend SHALL never publish.

#### Scenario: Start without a broker
- **WHEN** the backend starts and no broker answers
- **THEN** startup succeeds and the API answers

### Requirement: Reconnect
After a failed or lost connection the backend SHALL retry every `dtps.mqtt.reconnect-interval-ms` (default 5,000) up to `dtps.mqtt.max-reconnect-attempts` (default 5) consecutive retries, then log that it gives up and keep running. The initial attempt is not counted as a retry. A successful connection SHALL reset the count, and the backend SHALL subscribe again after every successful connection.

#### Scenario: Broker never available
- **WHEN** the backend starts without a broker
- **THEN** it logs the initial failure, then 5 retries 5 s apart, then that it gives up

#### Scenario: Broker restarts
- **WHEN** the broker is stopped and started again within 20 s while the backend is connected
- **THEN** the backend reconnects, subscribes again and receives messages

### Requirement: Ordered processing
Incoming messages SHALL be put into an unbounded FIFO queue by the MQTT callback and processed by one ingest thread in arrival order, whether or not a UI is open.

#### Scenario: Order
- **WHEN** two messages for one signal arrive in sequence
- **THEN** the later value is the one the machine ends with

### Requirement: Topic rules
The backend SHALL split each topic at "/" and ignore it if segment 3 is `events`, if it has fewer than 5 segments, or if segment 5 is neither `events` nor `measurements`. Otherwise segments 1 to 4 identify the machine and the last segment names the signal. Messages for unregistered machines SHALL be ignored.

#### Scenario: Unregistered machine
- **WHEN** a message arrives for `PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting`
- **THEN** no machine changes

#### Scenario: Island-level event
- **WHEN** a message arrives on `PLC/Island 1/events/received/message`
- **THEN** it is ignored

### Requirement: Payload rules
The backend SHALL read the payload as a JSON object and use its field `value`. Payloads over 102,400 bytes SHALL be dropped. A payload without `timestamp` SHALL be valid.

#### Scenario: Oversized payload
- **WHEN** a payload of 102,401 bytes arrives
- **THEN** it is dropped and changes nothing

### Requirement: State rules
For every machine `isExecuting` true SHALL set RUNNING and false STOPPED; an empty or unreadable payload (not an object, no `value`, or a non-boolean `value`) SHALL set ERROR and change no other attribute. `machine_feedback` SHALL carry in `value` a JSON string with `jsonType`, `status` and `info`; a `status` equal to a state name (case-sensitive) SHALL set that state, except UNINITIALIZED_ACTIVE and INITIALIZED_ACTIVE, which are ignored.

#### Scenario: AC-3 sequence
- **WHEN** `not json` and then `{"value": true}` are published to the ConveyorBelt `isExecuting` topic, then `{"value": true}` to the PunchingMachine topic
- **THEN** ConveyorBelt #1 becomes ERROR, then RUNNING, the last message changes nothing and no other machine changes

#### Scenario: Ignored status
- **WHEN** `machine_feedback` carries status INITIALIZED_ACTIVE
- **THEN** the state does not change

### Requirement: Attribute rules
Each signal SHALL update the attribute Table 3.1 assigns to it for the machine's type, each on its own. Signals Table 3.1 does not list for the machine's type SHALL change nothing. MultiProcessing `conveyorRunning` SHALL follow `isExecuting`, and SortingLine `conveyorRunning` SHALL also become false on `isExecuting` false.

#### Scenario: Unlisted signal
- **WHEN** a signal of another machine type arrives for a HighBay
- **THEN** no attribute changes

### Requirement: Gripper encoder rules
Gripper `rotation` SHALL be (c ÷ 61.2 × 360) mod 360 kept in [0, 360), also for negative counts. Gripper `height` and `forward` SHALL be round(c × 5 ÷ 75) from the vertical and the arm encoder counters.

#### Scenario: Negative encoder count
- **WHEN** a gripper receives a rotation count of -61.2
- **THEN** its rotation is 0.0 and, for -30.6, 180.0

### Requirement: Conveyor belt running
ConveyorBelt `conveyorRunning` SHALL be the latest `conveyorActForward` value OR the latest `conveyorActBackward` value (both starting false), recomputed on each of these two signals, and false after `isExecuting` false until the next of them.

#### Scenario: Conveyor running
- **WHEN** `conveyorActForward` true and then `conveyorActBackward` false arrive
- **THEN** `conveyorRunning` is true

### Requirement: Accepted messages
A message SHALL count as accepted if it passes the topic rules, is for a registered machine, is at most 102,400 bytes, and its payload is a JSON object whose `value` has the type its signal needs: a boolean for boolean attributes, a number for encoder counters, a string with a JSON object for `machine_feedback`. Signals Table 3.1 does not list for the machine SHALL accept any non-null `value`.

#### Scenario: Wrong type
- **WHEN** a boolean signal arrives with the value `"yes"`
- **THEN** the message is logged, changes nothing and is not accepted

### Requirement: Invalid messages and hooks
Invalid `isExecuting` payloads SHALL count and set ERROR. Other invalid messages SHALL be logged, change nothing and not count. The ingest service SHALL persist each changed machine and call every registered accepted-message listener per accepted message.

#### Scenario: Listener
- **WHEN** an accepted message is processed
- **THEN** each registered listener is called once with the machine and the signal

### Requirement: Robustness
An invalid or unexpected message SHALL be ignored and logged and SHALL NOT affect later messages; no exception SHALL end the ingest thread. Ignored island-level and unregistered messages SHALL be logged at debug level.

#### Scenario: Bad message in a stream
- **WHEN** a malformed message is followed by a valid one
- **THEN** the valid one is applied

### Requirement: Replay of M-1 reproduces the expected machines
Processing the 31,911 messages of M-1 SHALL give 4, 22, 4, 7, 4 and 8 state changes in line order, RUNNING in 1, 7, 1, 2, 1 and 2 separate phases, and the end values of Table 7.1.

#### Scenario: AC-1
- **WHEN** all of M-1 is processed into freshly registered machines
- **THEN** the six machines match Table 7.1
