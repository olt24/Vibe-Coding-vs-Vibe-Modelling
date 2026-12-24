# broker-connection Specification

## Purpose

Defines how the backend connects to the MQTT broker of the production line, keeps that connection alive and never writes to it.

## Requirements

### Requirement: Configurable subscription
The backend SHALL connect to a broker and subscribe with QoS 0 to a topic filter. Broker URL, client ID and topic filter SHALL be configurable without code changes, with the defaults `tcp://127.0.0.1:1883`, `digitaltwin-monitoring` and `PLC/#` (ING-3, MAI-1). The connection SHALL be switchable off with `dtps.mqtt.enabled=false`.

#### Scenario: Default connection
- **WHEN** the backend starts with a local broker and default settings
- **THEN** it connects as `digitaltwin-monitoring` and receives the messages under `PLC/#`

#### Scenario: Switched off
- **WHEN** the backend starts with `dtps.mqtt.enabled=false`
- **THEN** it makes no connection attempt

### Requirement: Backend runs without a broker
The backend SHALL start and answer requests whether or not the broker is reachable.

#### Scenario: No broker
- **WHEN** the backend starts while no broker runs
- **THEN** it starts successfully and `GET /api/machines` answers

### Requirement: Limited reconnection
After a failed or lost connection the backend SHALL retry after a configurable interval (default 5,000 ms), up to a configurable number of consecutive retries (default 5), and subscribe again after every successful connect (REL-2). A successful connection SHALL reset the count. The first connect attempt does not count as a retry. After the last retry the backend SHALL log that it gives up and keep running.

#### Scenario: Broker never there
- **WHEN** the broker is not reachable at start
- **THEN** the backend makes 5 retries 5 s apart, logs that it gives up and keeps answering requests

#### Scenario: Broker restarted
- **WHEN** a connected broker is stopped and started again within 20 s
- **THEN** the backend reconnects, subscribes again and receives messages

#### Scenario: Count reset
- **WHEN** a connection is established after some failed retries and is lost later
- **THEN** the full number of retries is available again

### Requirement: Read-only connection
The backend SHALL never publish MQTT messages (CON-3).

#### Scenario: No publication
- **WHEN** the backend is connected and processes messages
- **THEN** it publishes nothing
