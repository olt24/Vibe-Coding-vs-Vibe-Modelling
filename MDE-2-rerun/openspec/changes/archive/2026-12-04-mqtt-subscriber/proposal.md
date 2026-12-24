# Proposal

## Why

Messages can be interpreted and replayed, but the running backend receives nothing. It must subscribe to the broker and feed the processor continuously (PLAN.md step 05).

## What Changes

- The backend connects to a configurable MQTT broker, subscribes to `PLC/#` with QoS 1 and applies every message to the shared in-memory state, in arrival order.
- It starts with the application, tolerates an unreachable broker and connection losses, and never publishes.
- It logs broker connection changes and a message count line every 10 seconds.
- Scheduling is enabled for the backend.
- Testcontainers is added as a test dependency for a 10-minute load test tagged `slow`.

Not included: writing live twins or snapshots (step 06).

## Capabilities

### New Capabilities

- `mqtt-ingestion`: how the backend receives messages from the broker, behaves on connection problems, reports its counts and performs under load.

### Modified Capabilities

None. `message-processing` defines what happens to a received message.

## Impact

- Backend: new Spring beans in `ftdt.service`, `backend/build.gradle` (test dependency), tests.
- Runtime: the backend now opens a connection to `MQTT_BROKER_URL`.
- SRS coverage: ING-1, ING-7, ING-9, REL-1, CON-3, MAI-1 (part 1), PER-1, SEC-3.
