# Proposal

## Why

The broker carries the messages of the line and the backend knows its machines, but nothing connects the two: every machine stays at its initial values. Ingestion makes the monitored machines mirror the line.

## What Changes

- The backend subscribes to the configured broker with Eclipse Paho and retries after a failed or lost connection; it starts without a broker.
- Messages are filtered by the topic rules, their payloads checked, and every rule of SRS Table 3.1 applied to the matching machine in arrival order.
- Changed machines are stored, so `GET /api/machines` shows the current values.
- Invalid and unexpected messages are logged and change nothing, except an unreadable `isExecuting`, which sets ERROR.
- Each accepted message is offered to later consumers (message counting).
- New properties `dtps.mqtt.*` in `application.properties`; `README.md` documents them.

## Capabilities

### New Capabilities
- `broker-connection`: how the backend connects to the MQTT broker, subscribes, reconnects and stays read-only.
- `message-ingestion`: which messages are accepted and how they change the monitored machines.

### Modified Capabilities

None. The requirements of the existing capabilities are unchanged.

## Impact

- Backend: new package `ingestion/`; the conveyor belt model remembers its last backward value; new dependency `org.eclipse.paho.client.mqttv3` 1.2.5.
- Tests run with the MQTT connection switched off.
- No API changes; `GET /api/machines` now shows live values.
- Covers SRS ING-3 to ING-7, REL-1, REL-2, MAI-1 (connection settings), CON-3, AS-1, AC-1 and AC-3.
