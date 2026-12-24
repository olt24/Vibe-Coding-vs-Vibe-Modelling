# Spec Delta

## Purpose

Defines how an operator starts, configures and stops the whole FT-DT system on one host, with the replay source or connected to the broker of the physical line.

## ADDED Requirements

### Requirement: One-command start
`gradle composeUp` SHALL build the container images for the host's CPU architecture and start the broker, the backend with the UI and, unless switched off, the replay on one host. It SHALL need only JDK 21, Gradle 8 and Docker with Compose, on Linux, macOS or Windows (DEP-1).

#### Scenario: Clean host
- **WHEN** an operator runs `gradle composeUp` and nothing else
- **THEN** broker, backend and replay run, the UI and API answer at `http://localhost:8080`, and the number of received messages rises

#### Scenario: Local images
- **WHEN** the system is started without the locally built images
- **THEN** starting fails instead of downloading an image of that name from a registry

### Requirement: Stopping the system
`docker compose down`, run with the replay setting the system was started with, SHALL stop and remove the running system. `docker compose --profile replay down` SHALL do so whatever the setting is.

#### Scenario: Stop
- **WHEN** the operator runs `docker compose down` with an unchanged replay setting
- **THEN** no container of the system keeps running

#### Scenario: Replay setting emptied while running
- **WHEN** the replay setting is emptied while the system runs and the operator runs `docker compose --profile replay down`
- **THEN** no container of the system keeps running

### Requirement: Replay switch
The deployment configuration SHALL decide whether the replay runs: the shipped `.env` starts it, and an empty `COMPOSE_PROFILES` value starts the system without it (ING-6).

#### Scenario: Replay off
- **WHEN** the system is started with `COMPOSE_PROFILES` empty
- **THEN** only broker and backend run

#### Scenario: One pass by hand
- **WHEN** the backend runs without the replay and the operator runs the replay once with `REPLAY_REPETITIONS=1`
- **THEN** after it exits the backend has received 31,911 messages and the live twins match SRS Table 7.1 (AC-1)

### Requirement: Broker of the line
The operator SHALL be able to point the backend at another broker, with credentials if needed, through deployment settings only. The replay SHALL publish only to the bundled broker, whatever the backend is connected to (PLAN.md I-1, CON-3).

#### Scenario: Line broker
- **WHEN** `FTDT_MQTT_URL` names another broker
- **THEN** the backend subscribes there

#### Scenario: Replay stays local
- **WHEN** `FTDT_MQTT_URL` names another broker while the replay is switched on
- **THEN** the replay still publishes only to the bundled broker

### Requirement: Replayed and live messages are alike
The backend SHALL process replayed messages exactly like messages from the line, with no replay-specific setting, topic or code path (ING-7).

#### Scenario: Same path
- **WHEN** the replay publishes a message
- **THEN** the backend receives it on the same subscription and processes it with the same rules as a message from the line

### Requirement: Bundled broker
The bundled broker SHALL accept connections without a login on port 1883 and SHALL allow enough queued and unacknowledged messages that none is lost under the replay's load.

#### Scenario: Full pass
- **WHEN** one complete pass is replayed through the bundled broker to a subscribed backend
- **THEN** the backend receives every message

### Requirement: Trusted local network
The system SHALL run without any login (AS-3). Its documentation SHALL state that it is meant for a trusted local network only.

#### Scenario: Access
- **WHEN** someone on the host opens the UI of the started system
- **THEN** no login is requested
