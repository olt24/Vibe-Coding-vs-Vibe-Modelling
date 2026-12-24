# Proposal

## Why

The backend will ingest MQTT messages (step 05), but the real production line is not available. DTPS needs a bundled broker and a source that replays the recorded line data (M-1) so the whole system can be started and tested with one command.

## What Changes

- Add `docker-compose.yml` with service `broker` (Mosquitto 2.0.20, port 1883, anonymous, no persistence) and service `replay`.
- Add `docker/mosquitto.conf`.
- Add the separate Java project `replay/`: reads `material/simple_process.csv` with a correct quoted-CSV parser and publishes all 31,911 messages with their recorded topic, payload, QoS, retain flag, order and timing, endlessly or for a set number of passes.
- Include `replay` in the root `settings.gradle` so `gradle build` compiles and tests it; it also builds standalone inside Docker.
- Document the commands in `README.md`.
- The backend gets no publishing code.

## Capabilities

### New Capabilities
- `message-broker`: the bundled local MQTT broker and the one command that starts broker and replay.
- `replay-source`: replaying the recorded M-1 data to the broker with original content and timing.

### Modified Capabilities

## Impact

- New: `replay/` (sources, tests, `build.gradle`, `settings.gradle`, `Dockerfile`), `docker-compose.yml`, `docker/mosquitto.conf`.
- Changed: `settings.gradle`, `README.md`, `.gitignore`.
- Adds Eclipse Paho 1.2.5 to the replay project only; the backend is unchanged.
- Covers ING-1, DEP-1, AS-1.
