# Proposal

## Why

DTPS only ever sees the production line through MQTT, and the physical line is not available: its behaviour exists as the recording M-1 (`material/simple_process.csv`). Before the backend can ingest anything (step 04 onwards), a broker and a faithful replay of M-1 are needed.

## What Changes

- Add an Eclipse Mosquitto broker on port 1883 with anonymous access and no persistence (`docker-compose.yml`, `broker/mosquitto.conf`).
- Add the replay source as the Gradle subproject `replay/`: a plain Java program that publishes all 31,911 messages of M-1 with the recorded topic, payload bytes, QoS, retain flag, order and spacing, and repeats the recording endlessly. `REPLAY_LOOP=false` ends after one pass and logs the number published.
- The replay source waits for a broker that is not yet reachable.
- Package it with a Dockerfile; `docker compose up --build` starts broker and replay together.
- Document in `README.md` how to start both, start only the broker, run one pass and clear retained messages.

## Capabilities

### New Capabilities

- `line-replay`: How the production line is stood in for: the local MQTT broker, the faithful and repeating replay of the recording, and how both are started.

### Modified Capabilities

None. `app-shell` and `domain-data` are not affected.

## Impact

- New: `docker-compose.yml`, `broker/`, `replay/` (sources, tests, `build.gradle`, `settings.gradle`, `Dockerfile`).
- Changed: root `settings.gradle` includes `replay`; `README.md`; project notes in `AGENTS.md`.
- New dependency, in `replay/` only: HiveMQ MQTT client 1.3.3.
- Running broker and replay needs Docker with Docker Compose; building and testing the project does not.
- Backend and UI do not change and do not connect to the broker yet.
- Requirements covered: ING-1, DEP-1, AS-1.
