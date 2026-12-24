# mqtt-connection Specification

## Purpose

Connects FT-DT to the MQTT broker of the production line as a read-only subscriber, so that every message from the line reaches the live twins for as long as the backend runs.

## Requirements

### Requirement: Subscription to the line's topics
The backend SHALL connect to the configured broker with MQTT 3.1.1 and subscribe to the topic filter `PLC/#` with QoS 1 (ING-1). It SHALL use a clean session and a random client ID starting with `ftdt-`.

#### Scenario: Connect and subscribe
- **WHEN** the broker accepts the connection
- **THEN** the backend has connected with protocol level 3.1.1, a clean session and a client ID starting with `ftdt-`, and has subscribed to `PLC/#` with QoS 1

### Requirement: Every message is processed
The backend SHALL pass every message it receives to the message processor with its topic, payload bytes and arrival time, one at a time in the order received (ING-1, ING-5).

#### Scenario: Messages in order
- **WHEN** the broker delivers several messages
- **THEN** the processor gets each of them once, in delivery order, with unchanged topic and payload bytes

### Requirement: Bad messages never break the subscription
Neither the content of a message nor a failure while processing it SHALL disconnect the client or stop later messages from being processed (REL-1). The message SHALL still be acknowledged.

#### Scenario: Malformed bytes
- **WHEN** a message with bytes that are not text or JSON is followed by a valid message
- **THEN** the connection stays up, both are acknowledged and the valid message is applied

#### Scenario: Processing fails
- **WHEN** processing a message throws any error
- **THEN** the error does not leave the message callback and the next message is processed

### Requirement: Broker absent at start
The backend SHALL start and serve requests while the broker is unreachable or refuses the connection, and SHALL keep trying until it connects. It SHALL log the failure once for each outage, not once for each attempt.

#### Scenario: No broker
- **WHEN** the backend starts and nothing listens at the broker address
- **THEN** `/api/status` and `/api/twins` answer, and `mqtt.connected` is false

#### Scenario: Broker appears later
- **WHEN** the broker becomes reachable after failed attempts
- **THEN** the backend connects and subscribes without a restart

### Requirement: Unanswered connection attempts end
The backend SHALL give up a connection attempt that the broker has not answered within about 10 seconds, at start and while reconnecting, and SHALL then keep trying.

#### Scenario: Hung broker
- **WHEN** a broker accepts the network connection but does not answer the connect request, and a later attempt would be answered
- **THEN** the backend gives up the unanswered attempt, connects and subscribes without a restart

### Requirement: Reconnect and resubscribe
After a lost connection the backend SHALL reconnect by itself and subscribe to `PLC/#` again after every reconnect, without a restart. Once the broker is reachable again, it SHALL be connected within 15 seconds.

#### Scenario: Broker restart
- **WHEN** the broker stops and later starts again
- **THEN** `mqtt.connected` turns false and then true, and messages published afterwards are processed

### Requirement: Ingestion runs with the backend
Ingestion SHALL start with the backend, SHALL NOT depend on a UI or any other client being connected, and SHALL stop when the backend stops (ING-9). Stopping SHALL complete whether or not the broker is reachable.

#### Scenario: No UI
- **WHEN** no UI or API client has contacted the backend
- **THEN** messages from the broker still update the live twins

#### Scenario: Shutdown without a broker
- **WHEN** the backend stops while it is trying to connect or reconnect
- **THEN** it stops and leaves no MQTT thread running

### Requirement: Read-only toward the line
The backend SHALL never publish an MQTT message or set a will message (CON-3). The build SHALL fail if the backend's main sources use a publish or will API.

#### Scenario: On the wire
- **WHEN** the backend connects, receives messages, reconnects and stops
- **THEN** it sends the broker no PUBLISH packet and its CONNECT packet carries no will

#### Scenario: A publish call is added
- **WHEN** a publish or will API is used in the backend's main sources
- **THEN** a test of the build fails and names the place

### Requirement: Connection settings from configuration
Broker address and credentials SHALL come only from configuration, never from source code (SEC-3): `ftdt.mqtt.url` (environment variable `FTDT_MQTT_URL`, default `tcp://localhost:1883`), `ftdt.mqtt.username` and `ftdt.mqtt.password` (default empty). Each SHALL be overridable by an environment variable. Credentials SHALL NOT be logged.

#### Scenario: Credentials configured
- **WHEN** a user name and password are configured
- **THEN** the backend sends them when it connects, and neither the password nor credentials inside the broker URL appear in the log

#### Scenario: No credentials
- **WHEN** no user name is configured
- **THEN** the backend connects without user name and password

#### Scenario: Unusable broker URL
- **WHEN** the configured broker URL is not a valid broker address
- **THEN** the backend fails to start with a message that names the setting and does not repeat credentials

### Requirement: MQTT can be switched off
With `ftdt.mqtt.enabled=false` the backend SHALL make no MQTT connection. It SHALL be enabled by default.

#### Scenario: Disabled
- **WHEN** the backend starts with `ftdt.mqtt.enabled=false` while a broker is reachable
- **THEN** it does not connect, and `mqtt.connected` is false

### Requirement: Sustained load without loss
On a host with 4 CPU cores and 8 GB of memory that runs the system, the backend SHALL process at least 500 MQTT messages per second for 10 minutes without losing one (PER-1).

#### Scenario: Ten minutes at 500 per second
- **WHEN** the broker receives 300,000 messages at 500 per second while nothing else publishes
- **THEN** the backend's received count rises by exactly 300,000
