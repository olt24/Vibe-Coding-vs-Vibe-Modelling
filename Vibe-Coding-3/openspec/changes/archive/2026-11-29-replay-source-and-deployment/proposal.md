# Proposal

## Why

FT-DT can follow a live broker, but without the Fischertechnik line there is nothing to see, and the system has to be assembled by hand. This change adds a replay of the recording M-1 and starts the whole system with one command (PLAN.md step 04).

## What Changes

- Add the Gradle subproject `replay`, plain Java 21 with the Paho client: it publishes M-1 to a broker with the recorded topics, payload bytes, order and spacing, repeats it, and can be configured by environment variables.
- Add `gradle composeUp`: it builds the container images `ftdt-backend` and `ftdt-replay` and starts broker, backend and replay with Docker Compose. Add `compose.yaml`, `.env` and the broker configuration.
- The replay runs only with the Compose profile `replay`, which `.env` enables. It publishes only to the bundled broker. The backend can be pointed at the line's broker instead.
- Document both modes in `README.md`.
- The images carry the tag `vibe-coding-3`, so building them does not replace images of the same name that other projects own.

Out of scope: the load generator (step 08), a database and its volume (step 05), UI changes.

## Capabilities

### New Capabilities

- `replay-source`: what the replay publishes, in which order and timing, how it is configured and how it copes with the broker.
- `deployment`: how the whole system is started and stopped with one command, in which modes, and what that needs.

### Modified Capabilities

None. The backend does not change: it treats replayed messages like any others.

## Impact

- Build: `settings.gradle` includes `replay`; `build.gradle` gains the Jib 3.4.2 plugin and the `composeUp` task. `gradle build` still needs no Docker.
- New: `replay/`, `compose.yaml`, `.env`, `mosquitto/mosquitto.conf`.
- Running the system publishes ports 1883 and 8080 on the host without authentication; it is meant for a trusted local network.
- Covers: ING-6, ING-7, DEP-1, CON-3, AS-3, AC-1.
