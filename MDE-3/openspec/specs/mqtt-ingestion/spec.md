# mqtt-ingestion Specification

## Purpose
Defines how the backend continuously receives the production line's MQTT messages, keeps up with the required rate, survives broker outages and never writes to the broker, so that live and replayed data drive the live twins in the same way.

## Requirements

### Requirement: Subscription to the line topics
The backend SHALL connect to the MQTT broker at `MQTT_BROKER_URL` (default `tcp://localhost:1883`) as an MQTT 3.1.1 client with the id `ftdt-backend` and a persistent session, and SHALL subscribe to the topic filter `PLC/#` with QoS 1.

#### Scenario: Messages reach the processor
- **WHEN** a message is published on a topic below `PLC/`
- **THEN** the backend passes its topic, payload text and arrival time to the message processor

#### Scenario: Default broker address
- **WHEN** `MQTT_BROKER_URL` is not set
- **THEN** the backend connects to `tcp://localhost:1883`

### Requirement: Processing in arrival order
The backend SHALL process messages one at a time in the order in which the broker delivers them, using the arrival time at the backend as the time of each message.

#### Scenario: Order is kept
- **WHEN** messages 1 to 1,000 arrive in this order
- **THEN** the message processor sees them in this order

### Requirement: Same path for live and replayed messages
The backend SHALL treat messages from the physical line and from the replay source identically and SHALL NOT distinguish them.

#### Scenario: Replay as source
- **WHEN** the replay source publishes M-1
- **THEN** the live twins are updated exactly as for live data

### Requirement: Continuous operation
The subscriber SHALL start with the backend and run for its whole lifetime, independent of connected UIs and of active simulation runs.

#### Scenario: No UI connected
- **WHEN** no browser is connected and no run is active
- **THEN** messages are still received and processed

### Requirement: Resilience to broker outages
The backend SHALL start even when the broker is unreachable, SHALL retry the first connection every 5 seconds, SHALL reconnect automatically after a connection loss and SHALL re-subscribe to `PLC/#` after every reconnect.

#### Scenario: Broker down at start
- **WHEN** the backend starts while the broker is not running and the broker starts later
- **THEN** the backend is running meanwhile and starts receiving messages after the broker is available

#### Scenario: Broker restart
- **WHEN** the broker is stopped and started again while the backend runs
- **THEN** the backend reconnects and receives messages published afterwards

### Requirement: Read-only towards the broker
The backend SHALL never publish MQTT messages and SHALL never send commands to the line.

#### Scenario: No publishing code
- **WHEN** `backend/src/main/java/ftdt/service` and `backend/src/main/java/ftdt/ingest` are searched for `publish(`
- **THEN** nothing is found

#### Scenario: Silent client
- **WHEN** the backend runs against a broker with a monitoring subscriber on `#`
- **THEN** the monitor sees no message from client `ftdt-backend`

### Requirement: A bad message does not stop ingestion
An error while processing one message SHALL be logged and the next message SHALL be processed normally.

#### Scenario: Invalid message between valid ones
- **WHEN** an invalid message is received between two valid messages
- **THEN** both valid messages are applied

### Requirement: Bounded logging of ignored messages
The backend SHALL log each distinct cause of ignored messages (unknown machine, signal not in Table 3.1 for the machine, wrong value type) once at WARNING level and repeats at a lower level, while every ignored message is still counted.

#### Scenario: Recording with unsupported signals
- **WHEN** the same unsupported signal arrives thousands of times
- **THEN** one WARNING line names it and the ignored count grows by one per message

### Requirement: Connection logging
The backend SHALL log every change of the broker connection: connected, connection lost and reconnected.

#### Scenario: Outage in the log
- **WHEN** the broker is stopped and started again
- **THEN** the log contains a connection-lost line and a reconnected line

### Requirement: Periodic message counts
The backend SHALL log, every 10 seconds, one line with the number of processed, ignored and total messages since the start.

#### Scenario: Counts grow
- **WHEN** messages keep arriving
- **THEN** each count line shows a larger total than the previous one and total equals processed plus ignored

### Requirement: Throughput without loss
The backend SHALL process at least 500 messages per second for 10 minutes without losing a message.

#### Scenario: Sustained load
- **WHEN** 300,000 valid messages are sent at 500 per second
- **THEN** the number of processed messages is 300,000

### Requirement: Shared twin state
The backend SHALL provide the message processor and its twin state as one shared instance for all later consumers.

#### Scenario: One instance
- **WHEN** two components ask for the message processor
- **THEN** they receive the same instance
