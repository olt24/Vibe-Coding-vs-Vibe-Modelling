# Design

## Context

Step 03 delivered `MessageProcessor` and `TwinState`; step 04 delivered the replay source and the Paho dependency. See proposal.md for motivation. Findings from exploring the project:

- The backend has no Spring component yet; only `FtdtServerApplication` uses `@PostConstruct`. The generated server class has no `@EnableScheduling`.
- The runtime is Spring Boot 3.5.14 / Spring 6.2 (Jakarta namespace), although `gradle.properties` names 2.7.18; new code must use `jakarta.*`.
- `FtdtServerApplication` scans `ftdt.service`, so components there are picked up. `init()` (a `@PostConstruct`) creates the schema and, since step 02, the six live twins.
- The Docker engine here reports API 1.54 with minimum 1.40; Testcontainers 1.20.x speaks API 1.32 and would be refused. The `eclipse-mosquitto:2` image is local and ships `/mosquitto-no-auth.conf`.
- Mosquitto queues at most 1000 QoS 1 messages per offline persistent session.

## Goals / Non-Goals

**Goals:**
- A subscriber that never loses a message under normal operation (PER-1), survives broker outages and starts without a broker.
- One shared `TwinState` and `MessageProcessor` that step 06 can inject.

**Non-Goals:**
- Copying state to twin objects, snapshots (step 06), any UI, TLS or authentication (AS-3), publishing.

## Decisions

1. **Two beans in `ftdt.service`.** `MessageIngest` creates and exposes the single `TwinState` and `MessageProcessor`; `MqttSubscriber` and, later, the flush bean inject it. Alternative: a static singleton; rejected, it is awkward to replace in tests and hides the dependency.
2. **Paho `MqttAsyncClient`** for the subscriber: MQTT 3.1.1, client id `ftdt-backend`, `cleanSession=false`, automatic reconnect, `MemoryPersistence`, keep-alive 30 s. The asynchronous client lets the connection callback subscribe without blocking the callback thread; the synchronous client could deadlock when a message arrives before the subscription is confirmed. Alternative: `MqttClient`; kept for the replay source where only publishing happens.
3. **Subscribe on every connection.** `connectComplete(reconnect, uri)` calls `subscribe("PLC/#", 1)` each time. A persistent session would normally keep the subscription at the broker, but a restarted broker without persistence forgets it, so relying on it would silently stop ingestion.
4. **Message callback.** `messageArrived` calls `handleMessage(topic, bytes)`, which decodes with a `CharsetDecoder`-free `new String(bytes, UTF_8)` (invalid bytes become replacement characters, no exception), takes `LocalDateTime.now()` and calls `processor.process`. The whole body is wrapped in a catch-all that logs and swallows `RuntimeException`, because an exception escaping `messageArrived` makes Paho drop the connection. Paho delivers on one callback thread, which preserves arrival order (ING-5). `handleMessage` is package-visible so unit tests need no broker.
5. **Start when ready, in a daemon thread.** The subscriber starts on `ApplicationReadyEvent`, i.e. after `FtdtServerApplication.init` has created the schema and twins (and, from step 06, after the twins were resumed). It runs the initial connect in its own daemon thread: `connect(...).waitForCompletion()`, on failure log and retry every 5 s. Automatic reconnect only applies after a first successful connect, hence the loop. A `@PreDestroy` method sets a stop flag, interrupts the thread and disconnects. Alternative: `SmartLifecycle`; equivalent, but the event keeps ordering explicit and needs no phase numbers.
6. **Statistics line.** A `@Scheduled(fixedRate = 10_000)` method logs `processed`, `ignored`, `errors`, `total` and the connection state; its body is wrapped in try/catch with a visible log line (standing rule 5). `SchedulingConfig` (`@Configuration @EnableScheduling`) in `ftdt.service` enables scheduling for this and for step 06. The line text comes from a separate method `statsLine()` so it can be tested.
7. **Configuration.** `@Value("${MQTT_BROKER_URL:tcp://localhost:1883}")` (Spring reads environment variables and properties); the default is the only literal.
8. **No publishing in `ftdt.service` and `ftdt.ingest`.** The subscriber is receive-only, and comments there avoid the character sequence of a publish call so the project grep stays empty (CON-3).
9. **Logging** with `java.util.logging`; connection changes from the callback (`connectComplete` with the reconnect flag, `connectionLost`).
10. **Tests.** Docker-free unit tests cover `handleMessage` (UTF-8, invalid bytes, order, a failing processor), `statsLine`, and `start`/`stop` against an unreachable address (start returns at once, not connected, stop ends the thread). Everything that needs a container is tagged `slow`, so `gradle build` needs no Docker: a functional test with `GenericContainer("eclipse-mosquitto:2")` and the command `mosquitto -c /mosquitto-no-auth.conf` (connect, subscribe, receive, then stop and start the container and see the subscription restored), and the PER-1 test (300,000 valid messages at 500 per second scheduled against absolute time for 10 minutes, then `processed == 300000`, `ignored == 0`, `errors == 0`). Dependency: `org.testcontainers:testcontainers:2.0.5` as `testImplementation`. Spike first, because it may clash with the old `slf4j-simple:1.7.10` on the classpath.

## Risks / Trade-offs

- [PER-1 test takes 10+ minutes of wall time] It is tagged `slow` and run once in the background during apply.
- [Testcontainers 2.x vs old slf4j] A spike task loads the library and starts a container before the real tests are written; the fallback is excluding or aligning the slf4j binding for tests.
- [Backlog after backend downtime] With a persistent session Mosquitto keeps at most 1000 QoS 1 messages; older ones are dropped. Acceptable: the live twins resume from snapshots and the next messages refresh the values. To be documented in the run notes.
- [A processor failure that is swallowed hides bugs] The failure is logged at WARNING and counted as an error, and `MessageProcessor` itself already never throws.
- [Messages published before the first subscription are missed] Inherent to MQTT; retained messages (118 in M-1) restore the last values on subscribe.
