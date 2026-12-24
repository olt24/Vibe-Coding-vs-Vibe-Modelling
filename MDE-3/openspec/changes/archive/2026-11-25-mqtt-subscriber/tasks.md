# Tasks

## 1. Counting and message handling

- [x] 1.1 Add `IngestStats` and the shared `MessageProcessor` bean (`IngestConfig`, with `@EnableScheduling`); verify `IngestStatsTest` (processed, ignored, total, thread-safe counting from several threads, line format) passes via `gradle :backend:test`
- [x] 1.2 Add `MqttSubscriber.handle(topic, payload)`; verify `MqttSubscriberHandleTest`: valid messages are applied in order, an invalid message between valid ones changes only the ignored count, counts add up (`total == processed + ignored`), the payload is decoded as UTF-8 and the arrival time is taken at the call

- [x] 1.3 Limit the log volume of ignored messages (each distinct cause once at WARNING, repeats at FINE) in `MessageProcessor`; verify the new test (50 repeats of three causes give exactly one WARNING per cause) and the existing logging test pass

## 2. Broker connection

- [x] 2.1 Add the Paho client part to `MqttSubscriber` (async client, persistent session, QoS 1 subscription to `PLC/#`, resubscribe in `connectComplete`, connection logging, retry every 5 s for the first connection, stop on shutdown) and the Testcontainers test dependency; verify `gradle :backend:build -x test` passes
- [x] 2.2 Add the Docker-gated broker tests with a Mosquitto container: connect and receive in order, bad message between valid ones, broker stop and start with reconnect, start with the broker down and start the broker later; verify they pass (and are skipped, not failed, without Docker)
- [x] 2.3 Add the retained-flag test through the replay `PahoSink` (a retained message is seen with the retain flag by a new subscriber); verify it passes

## 3. Application wiring

- [x] 3.1 Start the subscriber on `ApplicationReadyEvent`, log the count line every 10 s with `@Scheduled` (try/catch with a log line) and stop on shutdown; verify `gradle :backend:build -x test` passes
- [x] 3.2 Manual run: start the backend with no broker (it starts, retries every 5 s), start Mosquitto and the replay, and verify the log shows "connected", count lines every 10 s with a growing processed count and separate ignored and total counts, and after a broker stop and start the "connection lost" and "reconnected" lines with counts growing again; record the observed lines

## 4. Throughput

- [x] 4.1 Add the `slow` test (300,000 messages at 500 per second for 10 minutes against a Mosquitto container, one machine alternating `isExecuting`); verify with `gradle :backend:test -PincludeSlow=true` that processed equals 300,000 and the transition count equals 300,000

## 5. Integration checks

- [x] 5.1 Run `gradle build -x testApp` and the standing greps (no carrental, no jdbc, no `publish(` under `ftdt/service` and `ftdt/ingest`); verify the build passes and the greps print nothing

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
