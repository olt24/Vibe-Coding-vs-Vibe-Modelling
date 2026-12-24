# Tasks

## 1. Test dependency spike

- [x] 1.1 Add `testImplementation 'org.testcontainers:testcontainers:2.0.5'` to `backend/build.gradle` and write a tiny `slow` spike test that starts `GenericContainer("eclipse-mosquitto:2")` with the command `mosquitto -c /mosquitto-no-auth.conf`, waits for port 1883 and reads the mapped port; verify `gradle :backend:test -PincludeSlow=true --tests "*Spike*"` passes (if it fails on slf4j or the Docker API, fix the dependency setup before continuing, then delete the spike test)

## 2. Shared state and scheduling

- [x] 2.1 Add `ftdt.service.MessageIngest` (`@Component`, owns one `TwinState` and one `MessageProcessor`, getters) and `ftdt.service.SchedulingConfig` (`@Configuration @EnableScheduling`); verify with `MessageIngestTest` that both getters always return the same instances and the processor works on the state, and that `gradle :backend:build -x test` compiles

## 3. Subscriber

- [x] 3.1 Add `ftdt.service.MqttSubscriber` (`@Component`, Paho `MqttAsyncClient`, MQTT 3.1.1, client id `ftdt-backend`, `cleanSession=false`, automatic reconnect, `MemoryPersistence`; `@Value` for `MQTT_BROKER_URL`; start on `ApplicationReadyEvent` in a daemon thread with an initial connect retried every 5 s; subscribe to `PLC/#` QoS 1 in `connectComplete` on every connection; `messageArrived` calling a package-visible `handleMessage(topic, bytes)` with a catch-all; connection logging; `@PreDestroy` stop and disconnect); verify with `MqttSubscriberTest` (no Docker): UTF-8 payload reaches the processor with the arrival time, invalid bytes do not throw, order of two messages, a failing processor is swallowed and counted, `start` against `tcp://localhost:1` returns at once and the subscriber is not connected, `stop` ends the thread
- [x] 3.2 Add the statistics line: `statsLine()` with processed, ignored, errors, total and connection state, and a `@Scheduled(fixedRate = 10_000)` method that logs it inside try/catch with a visible failure line; verify with tests for the line text and for a failure that is logged and does not stop later calls

## 4. Container tests (slow)

- [x] 4.1 Add `MqttSubscriberContainerTest` (tag `slow`): start the Mosquitto container, connect the subscriber, publish a few valid messages with a plain Paho client and assert the shared twin state, then stop and start the container and assert that the subscriber logs the loss, reconnects, resubscribes and processes later messages; verify with `gradle :backend:test -PincludeSlow=true --tests "*MqttSubscriberContainerTest"`
- [x] 4.2 Add `MqttSubscriberThroughputTest` (tag `slow`, PER-1): publish 300,000 valid messages at 500 per second scheduled against absolute time for 10 minutes, wait for the subscriber to drain, assert `processed == 300000`, `ignored == 0`, `errors == 0`; run it once in the background and verify it passes

## 5. Manual run

- [x] 5.1 Start the backend without a broker and verify it starts, logs failed connection attempts about every 5 s, then start Mosquitto and verify it connects within about 5 s; then start the replay source (step 04) and verify the count line every 10 s shows a growing processed count with separate ignored and total counts, and that stopping and starting the broker produces "connection lost" and "reconnected" lines and ingestion continues

## 6. Final checks

- [x] 6.1 Run `gradle build -x testApp`, `grep -rn "publish(" backend/src/main/java/ftdt/service backend/src/main/java/ftdt/ingest` (must print nothing), the SEC-2 grep (`grep -rniE "jdbc|prepareStatement|createStatement" backend/src/main/java`), `grep -ri carrental backend/src frontend/src models`, and check that the frontend sync prints no transpiler warnings for `ftdt/service`; verify all print nothing and the build passes without Docker

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code, then verify (`openspec-verify-change`) and archive (`openspec-archive-change`) the change.
