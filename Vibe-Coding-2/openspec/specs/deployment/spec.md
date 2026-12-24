# deployment Specification

## Purpose

Defines how the whole system (broker, FT-DT and replay source) is started and stopped on one host with one command, with the bundled broker or the broker of the physical line.

## Requirements

### Requirement: One-command start
`gradle composeUp` SHALL build the container images and start the broker, the backend and the replay source on one host, needing only JDK 21, Gradle 8 and Docker with Compose, on Linux, macOS or Windows (DEP-1). The images SHALL be built for the host's processor architecture. UI and API SHALL be at `http://localhost:8080` without login (AS-3).

#### Scenario: Fresh start
- **WHEN** `gradle composeUp` runs with none of the project's containers present
- **THEN** broker, backend and replay run, and `received` in `GET /api/status` keeps rising

#### Scenario: Stop
- **WHEN** `docker compose down` runs
- **THEN** all containers of the system are removed

#### Scenario: No leftovers
- **WHEN** the system is started and stopped with `docker compose down` again and again
- **THEN** the number of volumes on the host does not grow

### Requirement: Bundled broker
The bundled broker SHALL be Eclipse Mosquitto 2.0.18, accept anonymous clients on port 1883, published on the host, and be configured to queue at least 100,000 messages per client with 1000 in flight.

#### Scenario: Host access
- **WHEN** the system runs
- **THEN** a client on the host can connect to port 1883 without credentials

### Requirement: Replay can be switched off
Whether the replay source runs SHALL be decided in the deployment configuration: `.env` sets `COMPOSE_PROFILES=replay`, and an empty value SHALL start the system without the replay source (ING-6).

#### Scenario: Replay off
- **WHEN** the system was stopped, `COMPOSE_PROFILES` is empty and it is started again
- **THEN** broker and backend run and no replay container does

### Requirement: Choice of broker
The backend SHALL use the bundled broker unless `FTDT_MQTT_URL` names another one, such as the broker of the physical line; `FTDT_MQTT_USERNAME` and `FTDT_MQTT_PASSWORD` SHALL be passed to it. The replay source SHALL publish only to the bundled broker, whatever `FTDT_MQTT_URL` says. The documentation SHALL say to switch replay off for the physical line (CON-3).

#### Scenario: Other broker
- **WHEN** `FTDT_MQTT_URL` names another broker
- **THEN** the backend connects to it, and the replay source's broker is unchanged

### Requirement: Acceptance through the broker
One complete pass of M-1, replayed through the bundled broker to a backend that started with an empty system, SHALL reach the backend completely and leave the live twins as in SRS Table 7.1 (AC-1).

#### Scenario: One pass
- **WHEN** after `docker compose down -v` the system runs without replay and `docker compose run --rm -e REPLAY_REPETITIONS=1 replay` has exited
- **THEN** it exited with code 0, `received` is 31911 and `GET /api/twins` matches Table 7.1

### Requirement: Documented modes
`README.md` SHALL document how to start and stop the system with replay and without it, including connecting to the broker of the physical line.

#### Scenario: Both modes
- **WHEN** a user follows `README.md` for either mode
- **THEN** the system starts in that mode

### Requirement: Stored data survives restarts
The backend of the Compose system SHALL keep its database in a named volume mounted at `/data`. `docker compose down` SHALL keep the data, so that the next start resumes from it; `docker compose down -v` SHALL delete it. `README.md` SHALL say so.

#### Scenario: Restart
- **WHEN** the system is stopped with `docker compose down` and started again without the replay source
- **THEN** `GET /api/twins` shows the state and attribute values it showed before

#### Scenario: Start from empty
- **WHEN** the system is stopped with `docker compose down -v` and started again
- **THEN** the twins start with their initial values
