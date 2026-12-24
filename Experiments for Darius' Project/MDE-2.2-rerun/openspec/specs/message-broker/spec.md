# message-broker Specification

## Purpose

Provides the local MQTT broker that carries the line's messages to DTPS, started together with the replay source.

## Requirements

### Requirement: Anonymous MQTT broker
DTPS SHALL include an Eclipse Mosquitto broker that listens on port 1883 and accepts anonymous clients.

#### Scenario: Anonymous subscriber
- **WHEN** a client connects to port 1883 without credentials and subscribes to `PLC/#`
- **THEN** it is accepted and receives the published messages

### Requirement: Restart clears retained messages
The broker SHALL keep no data across restarts, so that restarting it clears all retained messages.

#### Scenario: Restart with the replay source stopped
- **WHEN** the replay source is stopped and the broker is restarted
- **THEN** a new subscriber receives no retained message

### Requirement: One command starts broker and replay source
Broker and replay source SHALL start together with one command, and the broker SHALL also be startable alone.

#### Scenario: Start both
- **WHEN** the user runs `docker compose up --build`
- **THEN** the broker runs and the replay source publishes to it

#### Scenario: Start the broker only
- **WHEN** the user starts only the broker service
- **THEN** no replayed message is published
