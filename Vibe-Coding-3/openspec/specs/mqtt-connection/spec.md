# mqtt-connection Specification

## Purpose

Defines how FT-DT connects to the MQTT broker of the production line, receives its messages and survives broker problems, while only ever reading.

## Requirements

### Requirement: Subscription to the line
FT-DT SHALL connect to the configured broker with MQTT 3.1.1, using a clean session and a random client ID that starts with `ftdt-`, and subscribe to the topic filter `PLC/#` with QoS 1. (ING-1)

#### Scenario: Connecting
- **WHEN** the broker accepts the connection
- **THEN** FT-DT has connected with protocol version 3.1.1 and a clean session, and subscribes to `PLC/#` with QoS 1

### Requirement: Every received message is processed
Every message received on the subscription SHALL be passed to the message processor with its topic, payload bytes and arrival time, one after the other in the order of arrival. (ING-1)

#### Scenario: Messages arrive
- **WHEN** the broker delivers several messages
- **THEN** each is processed once, in the delivered order

### Requirement: Ingestion without a user interface
Ingestion SHALL start with the backend and run whether or not any user interface is connected. (ING-9)

#### Scenario: No client
- **WHEN** the backend runs and nothing has made an HTTP request
- **THEN** messages from the broker change the live twins

### Requirement: Absent or lost broker
FT-DT SHALL start and serve requests while the broker is unreachable, keep trying to connect, and after a lost connection reconnect and subscribe again, without a restart.

#### Scenario: Broker absent at start
- **WHEN** the backend starts and no broker is reachable
- **THEN** it serves requests, and once a broker becomes reachable it connects and subscribes within a few seconds

#### Scenario: Broker restarts
- **WHEN** an established connection is lost and the broker becomes reachable again
- **THEN** FT-DT reconnects, subscribes to `PLC/#` again and processes new messages

### Requirement: Messages cannot break the connection
No message content, and no failure while processing a message, SHALL end the broker connection or affect later messages. (REL-1)

#### Scenario: Malformed bytes
- **WHEN** the broker delivers a payload of arbitrary bytes followed by a valid message
- **THEN** the connection stays up and the valid message is applied

#### Scenario: Processing fails
- **WHEN** processing a message raises any error
- **THEN** the error is logged, the connection stays up and later messages are processed

### Requirement: Read-only towards the line
The backend MUST NOT publish any MQTT message and MUST NOT set a last-will message. (CON-3)

#### Scenario: Connection request
- **WHEN** FT-DT connects, runs and disconnects
- **THEN** the connection request names no will and FT-DT sends no publish packet

#### Scenario: Source check
- **WHEN** a use of an MQTT publish or will API is added to the backend sources
- **THEN** the build fails

### Requirement: Broker settings from configuration
The broker URL, user name and password, and whether MQTT is used at all, SHALL come from configuration, each overridable by an environment variable. The URL defaults to `tcp://localhost:1883`; user name and password default to empty; MQTT is on by default. The password MUST NOT be logged. (SEC-3)

#### Scenario: Credentials configured
- **WHEN** a user name and password are configured
- **THEN** the connection request carries them

#### Scenario: No credentials configured
- **WHEN** no user name is configured
- **THEN** the connection request carries neither a user name nor a password

#### Scenario: MQTT switched off
- **WHEN** `ftdt.mqtt.enabled` is false
- **THEN** FT-DT makes no connection attempt and reports that it is not connected

#### Scenario: Unusable URL
- **WHEN** the configured URL is not a broker URL
- **THEN** the application fails to start and says which setting is wrong
