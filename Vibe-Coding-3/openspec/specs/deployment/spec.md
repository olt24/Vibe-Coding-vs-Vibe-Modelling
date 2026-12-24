# deployment Specification

## Purpose

Defines how the whole FT-DT system, with broker, backend and replay source, is run on one host.

## Requirements

### Requirement: One command starts the system
`gradle composeUp` SHALL build the backend and replay images for the host's CPU architecture and start broker, backend and replay on one host. It MUST need only JDK 21, Gradle 8 and Docker with Compose, and work on Linux, macOS and Windows. (DEP-1)

#### Scenario: Start
- **WHEN** a user runs `gradle composeUp`
- **THEN** broker, backend and replay run, the UI and API answer on port 8080, and the count of received messages rises

### Requirement: Replay chosen by configuration
Whether the replay runs SHALL be set in the deployment configuration: the Compose profile `replay`, enabled by default. (ING-6)

#### Scenario: Replay switched off
- **WHEN** the profile setting is empty and the system is started
- **THEN** broker and backend run and no replay container exists

### Requirement: Replay stays on the bundled broker
In the deployment the replay SHALL publish only to the bundled broker, whatever broker the backend uses. (I-1, CON-3)

#### Scenario: Backend on the line's broker
- **WHEN** the backend is configured with another broker URL
- **THEN** the replay's broker setting is unchanged

### Requirement: Broker of the backend is configurable
The backend SHALL use the bundled broker by default, and another broker URL and credentials when they are configured.

#### Scenario: Override
- **WHEN** a broker URL is configured for the deployment
- **THEN** the backend connects to that broker

### Requirement: Replayed messages are treated like live ones
The backend MUST NOT have any replay mode, replay topic or replay code path, and MUST NOT contain the replay program. (ING-7, CON-3)

#### Scenario: One complete pass
- **WHEN** the system starts on an empty state without replay and the replay is then run once
- **THEN** the backend has received 31,911 messages and the live twins match SRS Table 7.1 (AC-1)

### Requirement: Trusted local network
The deployed system SHALL need no login. The bundled broker accepts anonymous clients and queues enough messages that a burst loses none. The documentation MUST say that the system is for a trusted local network. (AS-3)

#### Scenario: Anonymous use
- **WHEN** a client on the host opens the UI or connects to the bundled broker without credentials
- **THEN** it is accepted

### Requirement: Build without Docker
`gradle build` SHALL need no Docker. The deployment's image names MUST NOT replace images that carry only the same name without the project's tag.

#### Scenario: Build host without Docker
- **WHEN** `gradle build` runs on a host without Docker
- **THEN** it builds and tests backend, UI and replay and succeeds

### Requirement: Stored data survives a restart
In the deployment the backend's database SHALL live in a Docker volume mounted at `/data`. Stored data MUST survive stopping, removing and recreating the containers, until the user removes the volumes. (DAT-1)

#### Scenario: Down and up
- **WHEN** the system is stopped with `docker compose down` and started again without the replay
- **THEN** the live twins have the state and attribute values they had before

#### Scenario: Volumes removed
- **WHEN** the system is stopped with `docker compose down -v` and started again without the replay
- **THEN** the live twins have their initial values
