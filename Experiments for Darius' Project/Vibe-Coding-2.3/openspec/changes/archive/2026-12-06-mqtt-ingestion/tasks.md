# Tasks

## 1. Foundations

- [x] 1.1 Add the Paho dependency, `dtps.mqtt.*` defaults to `application.properties`, the test system property `dtps.mqtt.enabled=false`, `MqttProperties`, and make machine entity fields `volatile` (plus `lastForward`/`lastBackward` in the conveyor belt); verify `gradle build` still passes
- [x] 1.2 Implement `TopicParser` and `PayloadParser`; verify unit tests for island events, short topics, fifth segment, unregistered machine, size limit, empty, non-object, missing and null value, strict value types

## 2. Rules

- [x] 2.1 Implement `SignalRules` for state (`isExecuting`, `machine_feedback`, invalid payload to ERROR); verify unit tests for RUNNING/STOPPED, each status, the two ignored active states and case sensitivity
- [x] 2.2 Implement the sorting line, conveyor belt, multi-processing and high bay rules; verify a unit test per signal, the conveyor OR logic and `isExecuting` false behaviour
- [x] 2.3 Implement the vacuum gripper rules (actuators, rotation with wrap and negative counts, height, forward); verify unit tests with the SRS example counters (1770 gives 118 mm, 909 gives 61 mm; 306 gives 0 degrees, -153 gives 180 degrees)

## 3. Processing

- [x] 3.1 Implement `MessageProcessor` (registered-machine lookup by topic prefix, accepted/invalid/ignored outcomes, listener hook, persistence, exception safety); verify the AC-3 sequence test and tests that listeners see accepted messages only
- [x] 3.2 Add the AC-1 test that feeds all of `material/simple_process.csv` through the processor; verify Table 7.1 values, state changes 4, 22, 4, 7, 4, 8 and RUNNING phases 1, 7, 1, 2, 1, 2 in line order
- [x] 3.3 Implement `IngestService` (unbounded FIFO queue, one daemon thread, survives exceptions); verify order and survival tests

## 4. Connection

- [x] 4.1 Implement `ConnectionSupervisor` with injectable connector and sleeper; verify tests for 5 retries with 5000 ms gaps then give up, success after some failures, and the count reset
- [x] 4.2 Implement `MqttIngestionClient` (Paho, clean session, QoS 0 subscribe after each connect, callback only enqueues, background connect so startup never blocks, conditional on `dtps.mqtt.enabled`); verify `gradle build` passes and no `publish` call exists in `src/main`

## 5. Integration

- [x] 5.1 Against the real broker: start the broker, start the backend, run one replay pass; verify `GET /api/machines` matches Table 7.1; verify the AC-3 sequence by hand with `mosquitto_pub`
- [x] 5.2 Verify the backend starts without a broker (5 retries 5 s apart logged, API answers) and reconnects after the broker is stopped and restarted within 20 s; update `README.md`; run `gradle build`

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
