# Proposal

## Why

DTPS only reads from the production line, and no line is available: the recording M-1 (`material/simple_process.csv`) replayed through an MQTT broker stands in for it. Every ingestion and monitoring step of `PLAN.md` needs this source.

## What Changes

- An Eclipse Mosquitto broker on port 1883 with anonymous access and no persistence.
- A replay source that publishes M-1 with unchanged topics, payload bytes, QoS, retain flags, order and spacing, repeating endlessly or ending after one pass.
- `docker-compose.yml` that builds and starts both with `docker compose up --build`.
- New Gradle subproject `replay/` that builds inside the project build and alone in its Docker image.
- `README.md`: start both or only the broker, run one pass, clear retained messages, run the replay tests.

## Capabilities

### New Capabilities
- `message-broker`: the MQTT broker DTPS reads from and how broker and replay source are started.
- `line-replay`: how the recording is published as a stand-in for the physical line.

### Modified Capabilities

None.

## Impact

- New: `docker-compose.yml`, `broker/`, `replay/`. Changed: `settings.gradle`, `README.md`.
- New dependency of `replay/`: HiveMQ MQTT client 1.3.3. Docker with Docker Compose is needed to run broker and replay, not to build.
- Backend and frontend behaviour is unchanged.
- Covers ING-1, DEP-1, AS-1.
