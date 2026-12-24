# Proposal

## Why

The pure message processing of step 03 does nothing until messages reach it. SRS ING-1 requires the backend to subscribe to the broker topic `PLC/#` with QoS 1, ING-7 and ING-9 require replayed and live messages to take the same path and ingestion to run continuously, and PER-1 requires at least 500 messages per second for 10 minutes without losing one. Steps 06 and 07 (twin synchronisation, monitoring) need the processed state to exist inside the running backend.

## What Changes

- Add a Spring component `MessageIngest` in `ftdt.service` that owns the single shared `TwinState` and the single `MessageProcessor`, for the subscriber and for later steps.
- Add a Spring component `MqttSubscriber` in `ftdt.service`: it connects to the broker (`MQTT_BROKER_URL`, default `tcp://localhost:1883`) as MQTT 3.1.1 client `ftdt-backend` with a persistent session, subscribes to `PLC/#` with QoS 1 on every connect and reconnect, and hands every message (topic, payload text, arrival time) to the shared processor in arrival order.
- It starts when the application is ready, runs for as long as the backend runs and never publishes anything.
- The backend starts and keeps running when the broker is unreachable; the first connection is retried every 5 seconds, later outages are handled by automatic reconnect.
- Connection changes (connected, connection lost, reconnected) are logged, and every 10 seconds a line with the processed, ignored, error and total message counts is logged.
- Add a small configuration class that enables scheduling in `ftdt.service` (needed here for the count line and by step 06).
- Add tests: Docker-free unit tests for message handling, the statistics line and start/stop without a broker; tagged `slow` tests with a Mosquitto container for subscription, reconnect and the PER-1 throughput (300,000 messages at 500 per second for 10 minutes).
- Add the Testcontainers dependency for tests.

## Capabilities

### New Capabilities
- `mqtt-subscriber`: continuous subscription of the backend to the broker, delivery of every message to the shared processor, resilience against broker outages, logging and throughput.

### Modified Capabilities

None.

## Impact

- `backend/build.gradle`: `testImplementation 'org.testcontainers:testcontainers:2.0.5'` (Paho is already present from step 04).
- `backend/src/main/java/ftdt/service`: `MessageIngest`, `MqttSubscriber`, `SchedulingConfig`.
- `backend/src/test/java/ftdt/service`: unit tests and `slow` integration tests.
- No model, schema, GUI or frontend change. Default builds need no Docker.
