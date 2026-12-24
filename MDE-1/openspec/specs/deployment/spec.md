# deployment Specification

## Purpose

Defines the one-command deployment of the digital twin with its broker, database, replay source and web frontend.

## Requirements

### Requirement: One command
The system SHALL start with `docker compose up --build` from a clean checkout, the same command on Linux, macOS and Windows, with the services mosquitto, postgres, backend, frontend and replay.

#### Scenario: Clean checkout
- **WHEN** the command is run on a clean checkout
- **THEN** all five services start and the user interface is reachable at the URL named in the README

### Requirement: Backend and database
The backend SHALL connect to the PostgreSQL service and to the broker service through environment variables; the data SHALL be kept in a named volume, so that it survives `docker compose down` and `docker compose up`, and SHALL be reset by `docker compose down -v`.

#### Scenario: Restart
- **WHEN** the services are stopped with `docker compose down` and started again
- **THEN** the stored twins, snapshots and runs are still there

#### Scenario: No schema errors
- **WHEN** the backend has started on a fresh database
- **THEN** its log contains no "already exists" and no "does not exist" message

### Requirement: Frontend
The frontend service SHALL serve the web application and SHALL forward `/umlp/api/*`, including the WebSocket, to the backend, so that the application works through one address.

#### Scenario: Application through one address
- **WHEN** the user opens the application URL
- **THEN** the Monitoring page loads and its data comes from the backend through the same address

### Requirement: Replay source
The replay service SHALL publish the recording to the broker, started from the backend image; with `REPLAY_ENABLED=false` it SHALL exit with code 0 without publishing. Only the replay and external sources SHALL publish messages: the backend services only subscribe.

#### Scenario: Replay disabled
- **WHEN** `REPLAY_ENABLED=false` is set
- **THEN** the replay container exits with code 0 and the user interface shows no changes

#### Scenario: Backend does not publish
- **WHEN** the sources of the backend service and ingest packages are searched for `publish(`
- **THEN** nothing is found

### Requirement: Documented configuration
Every variable that configures the deployment SHALL be listed in `.env.example` with its meaning, and the README SHALL give the one command, the URL, the variables, `REPLAY_ENABLED=false` for a real production line and `docker compose down -v` to reset the data.

#### Scenario: Variables
- **WHEN** an operator reads `.env.example`
- **THEN** every variable that the compose file reads from the environment is listed there
