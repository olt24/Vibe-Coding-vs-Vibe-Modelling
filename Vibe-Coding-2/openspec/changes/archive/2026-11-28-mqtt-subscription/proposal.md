# Proposal

## Why

The live twins and their message processor exist, but nothing delivers messages to them. PLAN.md step 03 connects the backend to the MQTT broker of the production line, so that the twins mirror the physical machines. Covers SRS ING-1, ING-9, CON-3, SEC-3 and REL-1.

## What Changes

- The backend connects to a configurable MQTT 3.1.1 broker, subscribes to `PLC/#` with QoS 1 and passes every message to the processor with its arrival time.
- It starts and serves requests without a broker, keeps trying to connect, and subscribes again after every reconnect.
- It only reads: no message is published and no will message is set. A test scans the backend sources for such use.
- New configuration keys `ftdt.mqtt.enabled`, `ftdt.mqtt.url`, `ftdt.mqtt.username` and `ftdt.mqtt.password`.
- `GET /api/status` also reports `mqtt: {connected, received, applied, ignored}`.

Not included: the replay source, the bundled broker and Compose (step 04).

## Capabilities

### New Capabilities

- `mqtt-connection`: how FT-DT connects to the broker, what it receives, how it behaves when the broker is absent or lost, how it is configured, and that it never publishes.

### Modified Capabilities

- `system-status`: the status response also reports the MQTT connection and message counts.

## Impact

- Backend: new MQTT subscriber in `ingestion`, new configuration class in `config`, `web/StatusController` extended.
- API: `GET /api/status` gains the `mqtt` object. `status` is unchanged.
- Dependency: `org.eclipse.paho:org.eclipse.paho.client.mqttv3:1.2.5` (a PLAN.md addition).
- Tests: MQTT is off by default in tests; MQTT tests use an in-process fake broker or a closed port. The build needs no broker or Docker.
- Documentation: `README.md`.
