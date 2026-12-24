# line-ingestion Specification

## Purpose

Defines how DTPS receives the messages of the production line from an MQTT broker, which of them it accepts and what they carry, while only ever reading from the line.

## Requirements

### Requirement: Configurable broker connection
The backend SHALL connect to a broker and subscribe to a topic filter. Broker URL, client ID, topic filter, retry interval and maximum number of attempts SHALL be configurable without code changes, with defaults `tcp://127.0.0.1:1883`, `digitaltwin-monitoring`, `PLC/#`, 5,000 ms and 5. The UI SHALL NOT offer these settings.

#### Scenario: Defaults
- **WHEN** the backend starts without own settings and a broker runs locally
- **THEN** it connects to `tcp://127.0.0.1:1883` as `digitaltwin-monitoring` and subscribes to `PLC/#`

#### Scenario: Own settings
- **WHEN** a setting is overridden in the configuration or environment
- **THEN** the backend uses the overridden value

### Requirement: Retry and resubscribe
When the connection fails or is lost, the backend SHALL retry after the configured interval, up to the configured number of consecutive attempts, and SHALL subscribe again after every successful connection. The count SHALL restart after each successful connection. The backend SHALL keep running whether or not it is connected.

#### Scenario: No broker at start
- **WHEN** the backend starts without a reachable broker
- **THEN** it makes the configured number of retry attempts, logs an error when they are used up and keeps running

#### Scenario: Broker restarted
- **WHEN** the broker is restarted while the backend is connected
- **THEN** the backend reconnects, subscribes again and receives each later message exactly once

### Requirement: Topic selection
The backend SHALL ignore a message whose topic, split at "/", has `events` as third segment, has fewer than five segments, or whose fifth segment is neither `events` nor `measurements`. Otherwise the first four segments identify the machine and the last segment names the signal. Messages of unregistered machines SHALL be ignored.

#### Scenario: Machine signal
- **WHEN** a message arrives on `PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/input/conveyorActForward`
- **THEN** it belongs to ConveyorBelt01 and the signal `conveyorActForward`

#### Scenario: Foreign traffic
- **WHEN** an island-level event, a too short topic, another fifth segment or a message of `PunchingMachine01` arrives
- **THEN** it is ignored and logged at debug level

### Requirement: Typed payloads
The backend SHALL read a payload as a UTF-8 JSON object and use its field `value`. A signal listed in SRS Table 3.1 SHALL be accepted only with its type: a boolean, an integer for the encoder counters, or for `machine_feedback` a JSON string holding `jsonType`, `status` and `info`. A signal not listed SHALL be accepted with any non-null value.

#### Scenario: Listed signal with its type
- **WHEN** a boolean actuator signal, an integer counter or a complete `machine_feedback` arrives
- **THEN** an event carrying that value is accepted

#### Scenario: Unlisted signal
- **WHEN** a registered machine sends a signal not in the table with a string value
- **THEN** an event is accepted for it

#### Scenario: Wrong or unreadable payload
- **WHEN** a signal other than `isExecuting` arrives empty, not as a JSON object, without a value or with a value of the wrong type
- **THEN** it is logged as a warning, produces no event and later messages are processed normally

### Requirement: Unreadable execution state
For `isExecuting` an empty payload, a payload that is not a JSON object, or a missing or non-boolean `value` SHALL be accepted as an event that reports the execution state as unreadable, and SHALL be logged.

#### Scenario: Not JSON
- **WHEN** `not json` arrives on an `isExecuting` topic of a registered machine
- **THEN** an event with unreadable execution state is accepted

### Requirement: Oversized payloads are dropped
The backend SHALL drop a payload larger than 102,400 bytes of any signal, including `isExecuting`, without producing an event.

#### Scenario: Limit
- **WHEN** a payload of exactly 102,400 bytes and one of 102,401 bytes arrive
- **THEN** the first is handled like any payload and the second is dropped and logged

### Requirement: Processing in arrival order
Accepted events SHALL be processed one after the other in the order their messages arrived, without bound on waiting messages. A failure while handling one message SHALL NOT stop the processing of later ones.

#### Scenario: Order
- **WHEN** valid, invalid and oversized messages arrive in a sequence
- **THEN** the accepted events appear in the same order as their messages

#### Scenario: Failure while handling
- **WHEN** handling one event fails
- **THEN** the failure is logged and the following events are handled

### Requirement: DTPS only reads from the line
The backend SHALL NOT publish MQTT messages and SHALL offer no way to send commands to the line.

#### Scenario: No publishing
- **WHEN** the backend sources are searched
- **THEN** they contain no MQTT publish call
