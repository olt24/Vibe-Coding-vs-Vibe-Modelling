# Proposal

## Why

DTPS mirrors a production line that is not available; its only input is the recording M-1. A bundled MQTT broker and a source that replays M-1 faithfully are needed before ingestion can be built or tried.

## What Changes

- `docker-compose.yml` with the services `broker` (Eclipse Mosquitto 2.0.20, port 1883, anonymous, no persistence) and `replay`; `docker compose up --build` starts both.
- New self-contained Java 21 project `replay/` with its own `build.gradle` and Dockerfile, also included in the root build.
- The replay publishes all 31,911 messages of M-1 with recorded topic, payload, QoS, retain flag, order and spacing, and repeats endlessly; `REPLAY_PASSES=1` publishes exactly one pass and exits.
- The backend and UI get no publishing code.
- `README.md` documents the broker and replay commands.

## Capabilities

### New Capabilities
- `mqtt-broker`: the bundled local MQTT broker and how it is started.
- `replay-source`: how the recording M-1 is read and published to the broker.

### Modified Capabilities

None. The requirements of the existing capabilities are unchanged.

## Impact

- Build: `settings.gradle` includes `replay`, so `gradle build` compiles and tests it.
- New files: `docker-compose.yml`, `docker/mosquitto.conf`, `replay/`.
- New dependencies of the replay only: Eclipse Paho MQTT client 1.2.5, SLF4J Simple 1.7.10, JUnit 5.
- Docker with Compose is needed to run broker and replay.
- Covers SRS ING-1, DEP-1 (broker and replay part) and AS-1.
