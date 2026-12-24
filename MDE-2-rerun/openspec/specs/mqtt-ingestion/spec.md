# mqtt-ingestion Specification

## Purpose

Receives the MQTT messages of the line, or of the replay source, in the running backend and hands them to message processing without ever sending anything back.

## Requirements

### Requirement: Subscription
The backend SHALL subscribe to `PLC/#` with QoS 1 over MQTT 3.1.1 as client `ftdt-backend` with a persistent session, on the broker named by `MQTT_BROKER_URL`, by default `tcp://localhost:1883`.

#### Scenario: Configured broker
- **WHEN** the backend starts with `MQTT_BROKER_URL` set
- **THEN** it subscribes on that broker

### Requirement: Continuous processing
The backend SHALL apply every received message to its machine state in arrival order, from start-up on, whether or not a UI is connected or a run is active, treating replayed and live messages alike.

#### Scenario: Message received
- **WHEN** `isExecuting` true is received for a machine and no UI is open
- **THEN** the in-memory state of that machine is `RUNNING`

#### Scenario: Retained message
- **WHEN** the broker delivers a retained message on subscribing
- **THEN** it is processed like any other

### Requirement: Failure isolation
A failure while processing one message SHALL be logged and SHALL NOT stop the processing of later messages or the connection.

#### Scenario: Processing fails
- **WHEN** processing a message raises an error
- **THEN** the error is logged and the next message is processed

### Requirement: Receive only
The backend SHALL NOT publish any MQTT message (CON-3).

#### Scenario: Running backend
- **WHEN** the backend is connected
- **THEN** it sends no message to the broker's topics, including no last will

### Requirement: Broker availability
The backend SHALL start although the broker is unreachable, try again every 5 seconds, and after a connection loss reconnect and subscribe again.

#### Scenario: Broker started late
- **WHEN** the broker becomes reachable after the backend started
- **THEN** the backend connects and receives messages

#### Scenario: Broker restart
- **WHEN** the broker is restarted without keeping sessions
- **THEN** the backend reconnects, subscribes again and receives messages

#### Scenario: Long outage
- **WHEN** the broker returns after a long outage
- **THEN** the backend is subscribed again within about 5 seconds

### Requirement: Ingestion log
The backend SHALL log when it connects, loses the connection and reconnects, and every 10 seconds the numbers of processed, ignored and total messages.

#### Scenario: Count line
- **WHEN** 10 seconds pass
- **THEN** a log line states processed, ignored and total, with total their sum

### Requirement: Throughput
The backend SHALL process 500 messages per second for 10 minutes without losing one (PER-1).

#### Scenario: Load test
- **WHEN** 300,000 messages are published at 500 per second
- **THEN** the processed count is 300,000
