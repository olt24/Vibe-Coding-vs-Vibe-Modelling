# Proposal

## Why

The backend has the monitored machines but hears nothing from the line. DTPS needs a read-only, self-healing broker connection that turns raw MQTT messages into accepted, typed signal events for processing (step 05 of `PLAN.md`).

## What Changes

- The backend connects to a configurable broker, subscribes to the topic filter, retries a configurable number of times and subscribes again after every reconnect. It starts and keeps running without a broker.
- Topics and payloads are checked and read into typed signal events; invalid and foreign messages are logged and ignored.
- Accepted events are handed in arrival order to one consumer thread. Until step 05 the consumer only logs them.
- Five connection settings in `application.properties`; `README.md` documents them.

## Capabilities

### New Capabilities
- `broker-connection`: how the backend connects to the broker, subscribes, recovers, and stays read-only.
- `signal-acceptance`: which messages are accepted as signal events of a monitored machine, how their values are read, and how they are handed on.

### Modified Capabilities

None.

## Impact

- New package `dtps.mqtt` in the backend; `DtpsServerApplication`, `application.properties`, `backend/build.gradle`, `README.md`.
- New dependency: HiveMQ MQTT client 1.3.3 (already used by the MontiGem runtime and the replay source); the replay subproject as a test dependency to read M-1.
- No domain model or UI change.
- Covers ING-3, ING-4, ING-5, REL-1, REL-2, MAI-1 (connection settings), AS-1, CON-3.
