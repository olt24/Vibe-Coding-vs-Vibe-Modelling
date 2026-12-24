# mqtt-connection Specification

## Purpose
Defines how the backend connects to the MQTT broker, subscribes, recovers from connection problems, and stays read-only toward the broker.

## Requirements

### Requirement: Configurable connection
The backend SHALL connect to the broker at a configurable URL with a configurable client ID and subscribe to a configurable topic filter, with defaults `tcp://127.0.0.1:1883`, `digitaltwin-monitoring` and `PLC/#`. The settings SHALL be changeable without code changes, and MQTT ingestion SHALL be switchable off.

#### Scenario: Defaults
- **WHEN** no MQTT settings are configured
- **THEN** the backend connects to `tcp://127.0.0.1:1883` as `digitaltwin-monitoring` and subscribes to `PLC/#`

#### Scenario: Override
- **WHEN** a configuration file sets another broker URL
- **THEN** the backend connects to that URL

### Requirement: Start without a broker
The backend SHALL start and answer API requests when no broker is reachable.

#### Scenario: No broker
- **WHEN** the backend starts while no broker is running
- **THEN** the API answers requests

### Requirement: Reconnect with limit
After a failed first connection or a lost connection the backend SHALL retry after a configurable interval (default 5,000 ms), up to a configurable number of consecutive retries (default 5); after a successful connection it SHALL subscribe again and the retry count SHALL start from zero. When the limit is reached it SHALL log that it gives up and keep running.

#### Scenario: Broker never available
- **WHEN** the broker is unreachable
- **THEN** the backend logs 5 retries 5,000 ms apart, then a message that it gives up, and keeps running

#### Scenario: Broker restarts
- **WHEN** the broker is stopped and started again within the retry window while the backend is connected
- **THEN** the backend reconnects, subscribes again and receives messages again

#### Scenario: Count resets
- **WHEN** a connection succeeds after some failed retries and is lost later
- **THEN** the next outage again allows the full number of retries

### Requirement: Subscribe only
The backend SHALL NOT publish any MQTT message.

#### Scenario: No publishing
- **WHEN** the backend runs and processes messages
- **THEN** it publishes nothing to the broker
