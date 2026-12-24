# Proposal

## Why

The backend can turn line messages into live twins but receives none: it is not connected to a broker. PLAN.md step 03 (`mqtt-subscription`) adds the subscription, so that the twins follow the real line.

Covers: ING-1, ING-9, CON-3, SEC-3, REL-1. Depends on: step 02.

## What Changes

- The backend connects to a configurable MQTT 3.1.1 broker, subscribes to `PLC/#` with QoS 1 and gives every message, with its arrival time, to the step 02 message processor.
- It starts and serves requests while the broker is absent, keeps retrying, and resubscribes after every reconnect. Ingestion runs without any UI.
- No message, and no failure while processing one, can disconnect the client.
- FT-DT stays read-only: it publishes nothing and sets no last-will message. A test guards the sources against publish and will APIs.
- Broker address and credentials come only from configuration (`ftdt.mqtt.*`, overridable by environment variables).
- `GET /api/status` additionally reports `mqtt: {connected, received, applied, ignored}`.
- Addition to the stack (PLAN.md Decision "MQTT client"): `org.eclipse.paho:org.eclipse.paho.client.mqttv3:1.2.5`.

Out of scope: the replay source, the bundled broker and Compose (step 04), logging of connection changes as required by MAI-1 (step 20, although basic connection messages are logged now), database and push.

## Capabilities

### New Capabilities

- `mqtt-ingestion`: how FT-DT connects to the line's MQTT broker, stays connected, receives messages without ever publishing, and is configured.

### Modified Capabilities

- `backend-api`: the status endpoint also reports the broker connection and the message counts.

## Impact

- New code in `ingestion/` and `config/`; `web/StatusController` changes.
- **API change:** the body of `GET /api/status` gains the field `mqtt`; `status` is unchanged.
- `build.gradle`: the Paho dependency.
- By default `gradle bootRun` now tries to reach a broker at `tcp://localhost:1883`.
- Tests run with MQTT switched off unless a test connects to its own in-process stand-in broker. `gradle build` needs no broker and no Docker.
