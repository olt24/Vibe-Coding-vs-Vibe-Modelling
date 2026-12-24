# mqtt-ingestion Specification

## Purpose

Defines how FT-DT receives the line's messages from an MQTT broker: connecting, staying subscribed, never publishing and taking its connection settings from configuration.

## Requirements

### Requirement: Subscription to the line topics
When MQTT is enabled, the backend SHALL connect to the configured broker with MQTT 3.1.1, subscribe to `PLC/#` with QoS 1 and pass every message it receives, with its arrival time, to message processing, in the order received (ING-1).

#### Scenario: Message from the line
- **WHEN** the broker delivers `{"value": true}` on the `isExecuting` topic of `SortingLine01`
- **THEN** the live twin of `SortingLine01` is RUNNING and its `timestamp` is the arrival time

#### Scenario: Connection settings on the wire
- **WHEN** the backend connects
- **THEN** it asks for protocol version 3.1.1, a clean session and no last-will message, with a random client identifier starting `ftdt-`, and subscribes to `PLC/#` with QoS 1

### Requirement: Independence from the broker
The backend SHALL start and serve requests while the broker cannot be reached, and SHALL keep trying to connect until it succeeds.

#### Scenario: Broker absent at start
- **WHEN** the backend starts with no broker at the configured address
- **THEN** it starts, the API answers, and the connection is reported as not established

#### Scenario: Broker appears later
- **WHEN** a broker becomes reachable after the backend has started
- **THEN** the backend connects and receives messages without a restart

### Requirement: Recovery after a lost connection
After losing the connection the backend SHALL reconnect by itself and subscribe again.

#### Scenario: Broker restart
- **WHEN** the broker goes away and comes back
- **THEN** the connection is reported lost and then established, the subscription is made again, and later messages are processed

### Requirement: Continuous ingestion
Ingestion SHALL start with the backend and run whether or not any UI or API client is connected (ING-9).

#### Scenario: No client
- **WHEN** messages arrive while no UI or API client has made any request
- **THEN** the live twins are updated

### Requirement: Failures stay inside message handling
Neither the content of a message nor an error while processing it SHALL disconnect the client or affect later messages (REL-1).

#### Scenario: Malformed message
- **WHEN** a message with a payload that is not text arrives, followed by a valid one
- **THEN** the connection stays up and the valid message is applied

#### Scenario: Processing error
- **WHEN** processing a message fails with any error, including a serious Java error
- **THEN** the error is logged, the connection stays up and the next message is delivered

### Requirement: Read-only towards the line
The backend SHALL never publish an MQTT message and SHALL set no last-will message (CON-3).

#### Scenario: Traffic to the broker
- **WHEN** the backend connects, receives messages, reconnects and shuts down
- **THEN** it sends the broker no publish message and no will

#### Scenario: Guard against publishing code
- **WHEN** production source code uses an MQTT publish or last-will API
- **THEN** the build fails

### Requirement: Connection settings from configuration
Broker address, user name and password SHALL come only from configuration (SEC-3): `ftdt.mqtt.url` (default `tcp://localhost:1883`), `ftdt.mqtt.username` and `ftdt.mqtt.password` (default empty), each overridable by environment variable, such as `FTDT_MQTT_URL`. The password SHALL NOT be logged.

#### Scenario: Another broker
- **WHEN** `FTDT_MQTT_URL` names another broker
- **THEN** the backend connects to that broker

#### Scenario: Credentials
- **WHEN** a user name and password are configured
- **THEN** the backend presents them when it connects, and neither the password nor credentials inside the address appear in the log

#### Scenario: No credentials
- **WHEN** the user name is empty
- **THEN** the backend connects without credentials

#### Scenario: Malformed address
- **WHEN** the configured address is no usable broker address, for example without a scheme, with a non-numeric port or with an underscore in the host name
- **THEN** the backend does not start, and the error names `ftdt.mqtt.url` without revealing credentials

### Requirement: Switching MQTT off
With `ftdt.mqtt.enabled=false` the backend SHALL make no connection attempt. The default SHALL be enabled.

#### Scenario: Disabled
- **WHEN** the backend runs with MQTT disabled
- **THEN** it contacts no broker and reports the connection as not established

### Requirement: Clean shutdown
Stopping the backend SHALL end the connection and all connection attempts promptly, whether or not a broker is reachable.

#### Scenario: Shutdown while retrying
- **WHEN** the backend is stopped while no broker can be reached
- **THEN** it stops within a few seconds and makes no further attempt

### Requirement: Sustained load
On one host with 4 CPU cores and 8 GB of memory that runs the whole system, the backend SHALL process at least 500 line messages per second for 10 minutes without losing one (PER-1).

#### Scenario: Ten minutes at 500 per second
- **WHEN** 300,000 line messages are published at 500 per second to the bundled broker, with the replay off and up to 5 monitoring views open
- **THEN** the backend's count of received messages rises by exactly 300,000
