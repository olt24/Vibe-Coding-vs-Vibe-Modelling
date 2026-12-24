# Proposal

## Why

FT-DT ingests MQTT, but without the physical line there is nothing to ingest, and starting the system takes a hand-run broker. PLAN.md step 04 adds a source that replays recording M-1 and starts broker, backend and replay with one command. Covers SRS ING-6, ING-7, DEP-1, CON-3, AS-3 and AC-1.

## What Changes

- New Gradle subproject `replay`: a separate program that publishes M-1 with its recorded topics, payload bytes, order and spacing, a configured number of times.
- New `mosquitto/mosquitto.conf`, `compose.yaml` and `.env` for the services `mosquitto`, `backend` and `replay`.
- New Gradle task `composeUp`: builds the images `ftdt-backend` and `ftdt-replay` with Jib for the host's processor and starts the Compose services.
- Replay is switched on or off in `.env`. The backend's broker can be changed to the broker of the physical line.
- `README.md` documents both modes.

The backend does not change. It gets no replay flag, topic or code path, and still publishes nothing: all publishing code is in `replay`, on which the backend does not depend.

Not included: the database volume (step 05) and the load generator (step 08).

## Capabilities

### New Capabilities

- `replay-source`: what the replay source publishes, how it times it, and how it is configured.
- `deployment`: how the whole system is started and stopped on one host, with and without replay.

### Modified Capabilities

None. The behaviour of the backend does not change.

## Impact

- Build: `settings.gradle` includes `replay`; both projects use the Jib plugin 3.4.2. `gradle build` builds and tests `replay` too and still needs no Docker.
- New files: `replay/`, `mosquitto/mosquitto.conf`, `compose.yaml`, `.env`.
- Ports on the host: 8080 (UI and API) and 1883 (broker, without authentication, for a trusted network).
- Running the system needs Docker with Compose; building images needs network access for the base images.
- Not changed: `src/main`, `material/`.
