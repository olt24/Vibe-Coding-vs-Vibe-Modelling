# broker-connection Specification

## Purpose

Defines the backend's read-only connection to the MQTT broker: its settings, subscription and recovery.

## Requirements

### Requirement: Configurable connection
The backend SHALL connect to a configurable broker URL with a configurable client ID and subscribe to a configurable topic filter, by default `tcp://127.0.0.1:1883`, `digitaltwin-monitoring` and `PLC/#`. Retry interval and attempts SHALL be configurable too. The UI SHALL offer none of these settings.

#### Scenario: Default settings
- **WHEN** the backend starts without overrides and the broker runs locally
- **THEN** it connects as `digitaltwin-monitoring` and subscribes to `PLC/#`

#### Scenario: Override
- **WHEN** a setting is overridden by a standard configuration mechanism such as an environment variable or a start argument
- **THEN** the backend uses the overriding value

### Requirement: Retry after failure or loss
If a connection fails or is lost, the backend SHALL retry after the configured interval (default 5,000 ms), up to the configured number of consecutive attempts (default 5). The count SHALL restart after each successful connection.

#### Scenario: No broker at start
- **WHEN** the backend starts and no broker is reachable
- **THEN** it logs 5 reconnect attempts about 5 s apart, then logs an error and keeps running without a broker connection

#### Scenario: Later loss after a recovery
- **WHEN** a connection is lost, restored and lost again
- **THEN** each loss gets the full number of attempts

### Requirement: Subscription after every connection
The backend SHALL subscribe to the topic filter after every successful connection, so that messages arrive again after a reconnect, each once.

#### Scenario: Broker restart
- **WHEN** the broker is restarted while the backend is connected
- **THEN** the backend reconnects, subscribes again and receives later messages once

### Requirement: Independence from the broker
The backend SHALL start, serve the UI and pass its tests without a broker.

#### Scenario: Build without Docker
- **WHEN** the project is built with no broker running
- **THEN** the build passes and tests that need a broker are reported as skipped

### Requirement: Read-only towards the line
DTPS SHALL never publish MQTT messages or send commands to the line, and SHALL offer no way to do so.

#### Scenario: Backend sources
- **WHEN** the backend's production sources are inspected
- **THEN** they contain no MQTT publish call
