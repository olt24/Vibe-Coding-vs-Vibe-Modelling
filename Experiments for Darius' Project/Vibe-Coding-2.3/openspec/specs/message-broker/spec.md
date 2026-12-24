# message-broker Specification

## Purpose
Defines the local MQTT broker that DTPS bundles, so that the line data can be published and consumed without an external installation.

## Requirements

### Requirement: Bundled broker
The project SHALL provide an MQTT broker that listens on port 1883 of the host, accepts anonymous connections and keeps no messages across restarts, so that retained messages are cleared when it restarts.

#### Scenario: Anonymous client connects
- **WHEN** the broker is running and a client connects to port 1883 without credentials
- **THEN** the connection is accepted

#### Scenario: Restart clears retained messages
- **WHEN** retained messages exist and the broker is restarted
- **THEN** a new subscriber to `PLC/#` receives no retained messages

### Requirement: One-command start
`docker compose up --build` SHALL start the broker and the replay source together, with only Docker and Compose installed.

#### Scenario: Start both
- **WHEN** `docker compose up --build` is run
- **THEN** the broker and the replay source run and messages arrive under `PLC/#`

### Requirement: Broker-only start
The broker SHALL be startable alone with `docker compose up -d broker`.

#### Scenario: Broker alone
- **WHEN** `docker compose up -d broker` is run
- **THEN** the broker runs and no replay messages are published
