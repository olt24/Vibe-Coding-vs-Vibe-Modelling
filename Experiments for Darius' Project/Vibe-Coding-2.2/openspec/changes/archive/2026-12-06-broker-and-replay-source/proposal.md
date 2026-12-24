# Proposal

## Why

The backend must ingest MQTT data (ING-1), but there is no broker and no data source. The recorded run M-1 (`material/simple_process.csv`) has to be replayed into a bundled local broker so that later steps can develop and test ingestion with one command (DEP-1, AS-1).

## What Changes

- Add `docker-compose.yml` with service `broker` (`eclipse-mosquitto:2.0.20`, host port 1883, anonymous, no persistence) and service `replay`; add `docker/mosquitto.conf`.
- Add the self-contained Java 21 project `replay/` (own `build.gradle` and `settings.gradle`, Paho 1.2.5, multi-stage `Dockerfile`) and include it in the root `settings.gradle`; root `build` also runs `:replay:build`.
- Replay: hand-written quoted-CSV parser; publishes all 31,911 messages with recorded topic, unchanged payload, QoS, retain flag, order and spacing (absolute deadlines); endless passes by default with a pause between passes; `REPLAY_PASSES=1` runs one pass and exits logging the published count.
- Document the commands in `README.md`. The backend receives no publishing code.

## Capabilities

### New Capabilities
- `mqtt-broker-and-replay`: the bundled broker and the replay source that publishes the recorded production run.

### Modified Capabilities

## Impact

- New: `docker-compose.yml`, `docker/mosquitto.conf`, `replay/`. Changed: `settings.gradle`, root `build.gradle` (build dependency), `README.md`.
- Backend and frontend code unchanged; existing specs stay true.
- Covers SRS: ING-1, DEP-1, AS-1.
