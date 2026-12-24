# Proposal

## Why

The message core of step 03 and the replay source of step 04 exist, but nothing connects them to the running backend. The backend must continuously receive the line's MQTT messages (live or replayed) and feed them to the message processor, whatever the UI or any simulation is doing (ING-1, ING-7, ING-9), and it must prove that it keeps up with 500 messages per second (PER-1) and never publishes (CON-3).

## What Changes

- A Spring bean in `ftdt.service` connects to the broker (`MQTT_BROKER_URL`, default `tcp://localhost:1883`) as MQTT 3.1.1 client `ftdt-backend` with `cleanSession=false` and automatic reconnect, subscribes to `PLC/#` with QoS 1 (re-subscribing after every reconnect) and hands every message (topic, payload text, arrival time `LocalDateTime.now()`) to one shared `MessageProcessor` in the callback thread, in arrival order.
- The subscriber starts with the application, after the database initialisation, and runs for the whole lifetime of the backend; replayed and live messages take the same path.
- If the broker is unreachable at start the backend still starts and the subscriber retries every 5 seconds.
- The subscriber never publishes; no `publish(` text exists in `ftdt/service` or `ftdt/ingest`.
- Logging: every broker connection change (connected, connection lost, reconnected) and, every 10 seconds, a count line with processed, ignored and total messages.
- The shared `MessageProcessor` (and so the `TwinState`) is a Spring bean that step 06 injects.
- Test infrastructure: a broker test using a Mosquitto container (also covering the retained-flag check left open in step 04) and a `slow` test that sends 300,000 messages at 500 per second for 10 minutes and asserts none is lost.

## Capabilities

### New Capabilities
- `mqtt-ingestion`: the backend's continuous, order-preserving subscription to the line's MQTT topics, its resilience to broker outages, its read-only behaviour towards the broker and its operational logging.

### Modified Capabilities

(none)

## Impact

- Backend: new package content in `ftdt.service` (subscriber bean, configuration), counters in `ftdt.ingest`, `@EnableScheduling` for the count line, new tests, test dependency Testcontainers in `backend/build.gradle`.
- No model, schema or frontend change.
- Covers ING-1, ING-7, ING-9, REL-1, CON-3, MAI-1 (part 1), PER-1, SEC-3.
- Out of scope: writing twins or snapshots (step 06), run and overheating log lines (step 13).
