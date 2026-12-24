## 1. Setup

- [x] 1.1 Add Paho 1.2.5 to `build.gradle`, set `-Ddtps.mqtt.enabled=false` for `test`, add the `dtps.mqtt.*` defaults and `MqttProperties`

## 2. Processing

- [x] 2.1 Write `MessageProcessor` core: topic and payload parsing, machine lookup, outcomes, `ProcessResult`
- [x] 2.2 Write the state rules (`isExecuting`, `machine_feedback`) and the per-type attribute rules including ConveyorBelt and encoder maths
- [x] 2.3 Write `IngestService` (queue, ingest thread, persistence, listener hook, robustness)

## 3. Connection

- [x] 3.1 Write `MqttConnectionSupervisor` with the `Connector` interface and retry logic
- [x] 3.2 Write `PahoConnector` (subscribe, enqueue callback) and wire both under `dtps.mqtt.enabled`

## 4. Tests

- [x] 4.1 Write processor tests for topic and payload parsing and every Table 3.1 rule
- [x] 4.2 Write the AC-1 test (all of M-1) and the AC-3 sequence test
- [x] 4.3 Write ingest service tests (ordering, robustness, listener, persistence) and supervisor tests with a fake connector

## 5. Verification

- [x] 5.1 Run `gradle build`; with broker and replay, check `GET /api/machines` against Table 7.1 and AC-3 with `mosquitto_pub`
- [x] 5.2 Check start without a broker (5 retries, 5 s apart, API answers) and broker restart within 20 s; update `README.md`
