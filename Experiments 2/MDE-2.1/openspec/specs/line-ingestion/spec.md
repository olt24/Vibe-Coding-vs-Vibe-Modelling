# line-ingestion Specification

## Purpose

Defines how the backend receives the messages of the production line: the connection to the broker and its recovery, which messages and payloads become signal events, their delivery in order, and that DTPS only ever reads.

## Requirements

### Requirement: Configurable broker connection
The backend SHALL connect to a broker with a configurable URL (default `tcp://127.0.0.1:1883`) and client ID (default `digitaltwin-monitoring`) and subscribe to a configurable topic filter (default `PLC/#`). URL, client ID, topic filter, retry interval and attempt limit SHALL be changeable without code changes.

#### Scenario: Defaults
- **WHEN** the backend starts without connection settings of its own and the broker is running
- **THEN** it connects to `tcp://127.0.0.1:1883` as `digitaltwin-monitoring` and subscribes to `PLC/#`

#### Scenario: Overridden setting
- **WHEN** a setting is overridden at start
- **THEN** the backend uses the new value

#### Scenario: Invalid setting
- **WHEN** a setting is invalid, such as a URL that is not `tcp://host:port` or a retry interval that is not positive
- **THEN** the backend does not start and says which setting is wrong

### Requirement: Running without a broker
The backend SHALL start and stay usable when no broker is reachable. Building and testing SHALL NOT require a broker.

#### Scenario: No broker at start
- **WHEN** the backend starts while no broker is reachable
- **THEN** the start completes and the application stays up

### Requirement: Limited retries and renewed subscription
After a failed or lost connection the backend SHALL retry after the retry interval (default 5,000 ms), up to the configured number of consecutive attempts (default 5). The count SHALL start anew after each successful connection, and the backend SHALL subscribe again after each. After the last failed attempt it SHALL log an error and keep running without a broker.

#### Scenario: Broker stays away
- **WHEN** no broker becomes reachable with the default settings
- **THEN** after the first attempt the backend makes 5 further attempts about 5 s apart, logs an error and stays up

#### Scenario: Connection lost and restored
- **WHEN** the connection is lost and the broker is reachable again within the attempts
- **THEN** the backend reconnects, subscribes again and receives each later message exactly once

#### Scenario: Count starts anew
- **WHEN** the connection is lost a second time after a successful reconnect
- **THEN** the full number of attempts is available again

### Requirement: Which topics belong to a machine
The backend SHALL split a topic at `/` and ignore the message if segment 3 is `events`, if there are fewer than 5 segments, if segment 5 is neither `events` nor `measurements`, or if segments 1 to 4 are not the topic of a registered machine. Otherwise those four segments identify the machine and the last segment names the signal. Ignored messages SHALL be logged at debug level only.

#### Scenario: Accepted topic
- **WHEN** a valid message arrives on `PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/input/conveyorActForward`
- **THEN** it is an event of the signal `conveyorActForward` of the machine `PLC/Island 1/ConveyorBelt/ConveyorBelt01`

#### Scenario: Foreign traffic
- **WHEN** a message is an island-level event, has fewer than 5 segments, has another fifth segment, or belongs to an unregistered machine such as `PunchingMachine01`
- **THEN** it produces no event

### Requirement: Payload values are typed
The backend SHALL read a payload as a UTF-8 JSON object and use its field `value`. Signals of SRS Table 3.1 need their type: a boolean, or an integer for the encoder counters, and for `machine_feedback` a JSON string holding an object with the texts `jsonType`, `status` and `info`. A signal not listed there SHALL be accepted with a boolean, integer or text value.

#### Scenario: Typed values
- **WHEN** valid payloads of a boolean signal, an encoder counter and `machine_feedback` arrive
- **THEN** the events carry a boolean, an integer, and the three feedback texts

#### Scenario: Signal without a rule
- **WHEN** a message such as `command_feedback` with a text value arrives
- **THEN** it is accepted as an event

#### Scenario: The recording
- **WHEN** the messages of M-1 are processed
- **THEN** the accepted events number 374, 11,368, 117, 6,080, 538 and 13,407 for the six machines in line order

### Requirement: Unreadable payload of isExecuting
For the signal `isExecuting`, an empty payload, a payload that is not a JSON object, or a missing or non-boolean `value` SHALL be logged as a warning and SHALL still produce an event, marked unreadable.

#### Scenario: Not JSON
- **WHEN** `not json` arrives on a machine's `isExecuting` topic
- **THEN** the machine gets an `isExecuting` event marked unreadable

### Requirement: Invalid and oversized messages are dropped
An unreadable or wrongly typed payload on any other signal SHALL be logged as a warning and produce no event. A payload over 102,400 bytes SHALL be dropped for every signal. No message SHALL stop the processing of later ones.

#### Scenario: Invalid payload
- **WHEN** a payload that is not UTF-8, not a JSON object, without `value` or of the wrong type arrives for a signal other than `isExecuting`
- **THEN** it produces no event

#### Scenario: Size limit
- **WHEN** payloads of 102,400 and of 102,401 bytes arrive
- **THEN** only the first can be accepted, also for `isExecuting`

#### Scenario: Later messages
- **WHEN** invalid messages, or an error while one event is consumed, are followed by valid messages
- **THEN** the valid messages are processed

### Requirement: Events are consumed in arrival order
Accepted events SHALL be handed, in arrival order and with their time of arrival, to a single consumer through a queue without a size limit, so that a slow consumer neither loses events nor holds up receiving.

#### Scenario: Slow consumer
- **WHEN** many events arrive while the consumer is busy
- **THEN** all of them are consumed afterwards, one at a time, in arrival order

### Requirement: DTPS only reads from the line
The backend and the UI SHALL NOT publish MQTT messages or send commands to the line, SHALL NOT turn received messages into backend commands, and SHALL offer no connection setting in the UI.

#### Scenario: Backend sources
- **WHEN** the backend's main sources are searched
- **THEN** they contain no MQTT publish call

#### Scenario: While connected
- **WHEN** the backend is connected and receives messages
- **THEN** it publishes nothing
