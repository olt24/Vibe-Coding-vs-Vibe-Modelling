# Design

## Context

`ftdt.ingest.MessageProcessor` applies messages to a thread-safe `TwinState` and never throws. The generated server application scans `ftdt.service` but does not enable scheduling. Paho 1.2.5 is on the classpath; Testcontainers is not. The runtime libraries are Spring Boot 3.5.14. Initialisation of the database happens in the `@PostConstruct` of the server application.

## Goals / Non-Goals

**Goals:** a subscriber that is testable without Spring against a real broker, and the shared ingestion beans that step 06 builds on.

**Non-Goals:** persisting twin values, restoring them at start-up, UI.

## Decisions

1. **Beans:** `IngestionConfiguration` (`@Configuration`, `@EnableScheduling`) creates the single `TwinState` and `MessageProcessor`; `MqttSubscriber` (`@Component`) owns the client and the counters. Both live in `ftdt.service`.

2. **Client:** Paho `MqttAsyncClient` instead of the `MqttClient` named in PLAN.md: the subscription must be renewed from the connect callback, where a blocking call can deadlock Paho. MQTT 3.1.1, `cleanSession=false`, in-memory persistence, no last will, automatic reconnect with a maximum delay of 4 s: Paho doubles its delay while it is below the maximum, so a maximum of 5 s would allow 8 s between attempts (seen in the manual run).

3. **Keeping the connection:** one daemon task, every 5 s, connects while the first connection has not succeeded and renews a failed subscription. Later losses are handled by Paho's reconnect. The first failed attempt is logged as a warning, further ones at debug level.

4. **Start after readiness:** the subscriber starts on `ApplicationReadyEvent`, so the database and (from step 06) the restored values exist before the first message. It disconnects on shutdown.

5. **Callback thread:** each message is passed directly to the processor with `LocalDateTime.now()`; Paho calls back on one thread, which preserves order and slows the broker down instead of queueing without bound. Any exception is caught there, because Paho drops the connection if the callback throws.

6. **Counting:** processed counts accepted messages, ignored all others including failures; total is their sum, read consistently. The line is written by a `@Scheduled` method with a fixed 10 s rate, wrapped in try/catch.

7. **Testability:** the subscriber depends on a small handler function and the broker URL; the Spring constructor passes `MessageProcessor::process`. Tests use a Testcontainers Mosquitto broker. The broker tests are tagged `slow`, so the default build needs no Docker; the load test publishes 600 s at 500 messages per second.

## Risks / Trade-offs

- [With a persistent session the broker queues QoS 1 messages while the backend is down and delivers them late, stamped with the new arrival time] → required by `cleanSession=false`; the queue is bounded by the broker.
- [Retained messages are delivered again on every subscription and may repeat old values until live data arrives] → the PT's retained values are its last published ones.
- [A broker that restarts without persistence loses what is published before the subscription is renewed] → the delay is at most a few seconds; enabling broker persistence is a deployment choice (step 23).
- [Two backends on one broker displace each other because of the fixed client id] → one backend per deployment.
- [The broker tests are not part of the default build] → run with `-PincludeSlow=true`.
