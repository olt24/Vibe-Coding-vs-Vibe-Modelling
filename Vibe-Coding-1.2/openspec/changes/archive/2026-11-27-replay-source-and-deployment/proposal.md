# Proposal

## Why

FT-DT can now follow a line over MQTT, but there is no line to follow without the physical one, and running the system means installing a broker and starting the parts by hand. PLAN.md step 04 (`replay-source-and-deployment`) adds a replay of recording M-1 and starts the whole system with one command.

Covers: ING-6, ING-7, DEP-1, CON-3, AS-3, AC-1. Depends on: step 03.

## What Changes

- New Gradle subproject `replay` (plain Java 21 with Paho, no Spring): publishes M-1 with the recorded topics, payload bytes, order and spacing, repeats it a configurable number of times and then ends. PLAN.md I-2 fixes QoS, retain flag and the gap between passes.
- New `compose.yaml`, `.env` and `mosquitto/mosquitto.conf`: broker, backend and replay on one host.
- `gradle composeUp` builds the container images with Jib and starts the system. This needs Docker; `gradle build` still does not.
- The replay can be switched off, and the backend pointed at the line's broker instead, in the deployment configuration only. The backend gets no replay-specific code.
- `README.md` documents both modes and that the system is for a trusted local network.

Out of scope: the database volume of the backend (step 05), the load generator (step 08), TLS or broker authentication for the bundled broker.

## Capabilities

### New Capabilities

- `replay-source`: how recording M-1 is published to a broker: content, order, timing, repetition and configuration.
- `deployment`: starting and stopping the whole system on one host, with or without the replay, against the bundled or the line's broker.

### Modified Capabilities

None. The requirements of `build-pipeline` stay as they are: `gradle build` still covers all code and needs no Docker.

## Impact

- New: `replay/`, `compose.yaml`, `.env`, `mosquitto/mosquitto.conf`.
- `settings.gradle` includes `replay`; `build.gradle` gains the Jib 3.4.2 plugin and the task `composeUp`.
- No backend source changes. CON-3 is unaffected: the replay is a separate program that the backend does not depend on, and the deployment lets it publish only to the bundled broker (PLAN.md I-1).
- Published ports: 8080 (UI and API) and 1883 (bundled broker, without login).
- Docker images used: `eclipse-mosquitto:2.0.18` and `eclipse-temurin:21-jre`; the images `ftdt-backend` and `ftdt-replay` are built locally and never downloaded.
