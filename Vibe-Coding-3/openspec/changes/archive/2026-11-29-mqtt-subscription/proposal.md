# Proposal

## Why

The message processor from step 02 works, but nothing delivers messages to it, so the live twins never change in the running application. This change connects FT-DT to the broker of the production line, read-only (PLAN.md step 03).

## What Changes

- Subscribe to `PLC/#` on a configurable MQTT broker (MQTT 3.1.1, QoS 1) and pass every message with its arrival time to the message processor.
- Start and keep serving when the broker is absent, keep retrying, and subscribe again after every reconnect. Ingestion runs from backend start, with or without a UI.
- Never publish and set no last-will message; a test guards this in the sources.
- Add the configuration keys `ftdt.mqtt.enabled`, `ftdt.mqtt.url`, `ftdt.mqtt.username` and `ftdt.mqtt.password`, each overridable by environment variable.
- Extend `GET /api/status` with `mqtt: {connected, received, applied, ignored}`.
- Switch MQTT off for tests, so `gradle build` needs no broker and is not affected by one that happens to run.

Out of scope: replay and Compose (step 04), the database keys and persistence (step 05), push and UI.

## Capabilities

### New Capabilities

- `mqtt-connection`: how FT-DT connects to the broker, what it subscribes to, how it behaves when the broker is missing or lost, and that it only reads.

### Modified Capabilities

- `web-delivery`: the requirement "Status endpoint" gains the `mqtt` object.

## Impact

- Code: `ingestion/` gains the MQTT client, `config/` the MQTT settings, `web/` extends the status controller. Existing status tests change.
- API: **BREAKING** for exact-match consumers: `GET /api/status` no longer returns only `{"status":"UP"}`.
- Dependencies: `org.eclipse.paho:org.eclipse.paho.client.mqttv3:1.2.5` (PLAN.md Decision "MQTT client").
- Covers: ING-1, ING-9, CON-3, SEC-3, REL-1.
