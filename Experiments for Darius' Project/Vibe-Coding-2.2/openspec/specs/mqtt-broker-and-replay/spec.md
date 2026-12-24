# mqtt-broker-and-replay Specification

## Purpose
Defines the bundled Mosquitto broker and the replay source that publishes the recorded production run (M-1) into it, so the backend can ingest MQTT data with one command.

## Requirements

### Requirement: Bundled broker
`docker-compose.yml` SHALL define a service `broker` running `eclipse-mosquitto:2.0.20` on host port 1883 with anonymous access and no persistence, so that restarting it clears retained messages.

#### Scenario: Broker only
- **WHEN** `docker compose up -d broker` is run
- **THEN** a broker accepts anonymous connections on port 1883

### Requirement: Replay of the recorded run
A service `replay`, built from the `replay/` project, SHALL publish every record of `material/simple_process.csv` (31,911 messages, including punching-machine and island-level ones) to the broker with the recorded topic, unchanged payload, QoS and retain flag, in recorded order. Each message SHALL be published at the absolute deadline pass start + (its receive time - the first receive time).

#### Scenario: Messages unchanged
- **WHEN** `mosquitto_sub -t "PLC/#" -v` runs against the broker during a replay
- **THEN** it shows the recorded topics with their payloads unchanged

#### Scenario: One pass
- **WHEN** `docker compose run --rm --build -e REPLAY_PASSES=1 replay` is run against a fresh broker
- **THEN** the replay runs about 226 s, logs 31911 published messages and exits

### Requirement: Endless replay
With `REPLAY_PASSES` 0 or unset the replay SHALL repeat passes endlessly, waiting between two passes the sixth field of the first record.

#### Scenario: Second pass
- **WHEN** `docker compose up --build` has run for more than 230 s
- **THEN** messages are still arriving

### Requirement: Correct CSV parsing
The replay SHALL parse each record as six comma-separated fields with quoted fields whose inner quotes are doubled, reading the retain flag `True`/`False` and the receive time as Unix seconds with fraction.

#### Scenario: Quoted payload
- **WHEN** a record has a payload `"{""value"": 1770}"`
- **THEN** the published payload is `{"value": 1770}`

### Requirement: Configuration and connection
The replay SHALL read `BROKER_URL` (default `tcp://broker:1883`), `REPLAY_FILE` (default `/data/simple_process.csv`) and `REPLAY_PASSES` (default 0), use client ID `dtps-replay`, and retry the initial connection every second until the broker answers.

#### Scenario: Broker starts late
- **WHEN** the replay starts before the broker is reachable
- **THEN** it keeps retrying every second and publishes once connected

### Requirement: Replay project in the build
The `replay/` project SHALL be part of the root Gradle build so that `gradle build` compiles and tests it, without Spring dependencies, and the backend SHALL contain no publishing code.

#### Scenario: Build
- **WHEN** `gradle build` is run
- **THEN** the replay unit tests for CSV parsing and the deadline calculation run and pass
