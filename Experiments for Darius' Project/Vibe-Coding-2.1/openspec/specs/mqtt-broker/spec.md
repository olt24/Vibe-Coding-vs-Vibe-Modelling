# mqtt-broker Specification

## Purpose

Provides the local MQTT broker that carries the messages of the production line, or of its replay, to DTPS.

## Requirements

### Requirement: Bundled Mosquitto broker
DTPS SHALL include an Eclipse Mosquitto broker that listens on port 1883 of the host and accepts anonymous clients (ING-1).

#### Scenario: Anonymous subscription
- **WHEN** the broker is running and a client without credentials subscribes to `PLC/#`
- **THEN** the subscription is accepted and published messages are received

#### Scenario: Broker alone
- **WHEN** `docker compose up -d broker` is run
- **THEN** only the broker starts

### Requirement: Broker keeps nothing across restarts
The broker SHALL NOT persist messages, so a restart clears all retained messages.

#### Scenario: Clear retained messages
- **WHEN** retained messages were published, publishing has stopped and `docker compose restart broker` is run
- **THEN** a new subscriber receives no retained message

### Requirement: One command starts broker and replay
Broker and replay source SHALL start together with the single command `docker compose up --build` (DEP-1).

#### Scenario: Start both
- **WHEN** `docker compose up --build` is run in the project root
- **THEN** the broker and the replay source run and messages of M-1 arrive at subscribers
