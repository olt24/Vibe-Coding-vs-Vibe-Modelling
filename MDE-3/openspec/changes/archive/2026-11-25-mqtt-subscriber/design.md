# Design

## Context

`MessageProcessor` (step 03) is thread-safe, never throws and returns an `Outcome`. The replay source (step 04) publishes M-1 to Mosquitto with QoS 1. The backend application class runs the database initialisation and `initEntities()` in its `@PostConstruct`; `ftdt.service` is the only scanned hand-written package and is still empty; nothing enables `@Scheduled` yet. Frontend transpilation also compiles hand-written backend sources, so new classes carry `@jsweet.lang.Erased`. Docker 29.x is available; older Testcontainers clients break against it, so a current release is tried first.

## Goals / Non-Goals

**Goals:** a continuous, ordered subscription that survives broker outages; countable and observable; proven at 500 messages per second; one shared message processor.

**Non-Goals:** persisting or flushing twin values (step 06), snapshot resume, UI.

## Decisions

- **Parts:**
  - `ftdt.ingest.IngestStats`: thread-safe counters `applied` (shown as "processed"), `ignored` (ignored plus failed) and `total`, with a `line()` text.
  - `ftdt.service.IngestConfig`: `@Configuration` with `@EnableScheduling` and the singleton `MessageProcessor` bean, which step 06 injects (and reaches `TwinState` through it).
  - `ftdt.service.MqttSubscriber`: `@Component` with the Paho client and the logic; `handle(topic, payload bytes)` does the counting and calls `process(...)`, so most behaviour is testable without a broker.
- **Client:** Paho `MqttAsyncClient` (not the blocking client), MQTT 3.1.1, id `ftdt-backend`, `cleanSession=false`, automatic reconnect, keep-alive 30 s, `MqttCallbackExtended`. Subscribing from `connectComplete` must not block the callback thread, which rules out the blocking client; the subscribe call there is fire-and-forget with a listener that logs failures. `connectComplete` subscribes on the first connect and after every reconnect (a persistent session keeps the subscription at the broker, but resubscribing is cheap and makes outages with a lost session safe).
- **Start and retry:** a listener for `ApplicationReadyEvent` starts a daemon thread that tries to connect until it succeeds, waiting 5 seconds between attempts; the application never waits for it, so the backend starts without a broker. Automatic reconnect takes over once the first connection exists. Step 06 resumes twins from snapshots in an earlier-ordered `ApplicationReadyEvent` listener, so the subscriber starts after that.
- **Message path:** `messageArrived` runs on the single Paho callback thread; it decodes the payload as UTF-8, takes `LocalDateTime.now()` and calls `process`. Paho acknowledges a QoS 1 message after `messageArrived` returns, so a message is never acknowledged before it was applied, and the callback thread preserves broker delivery order.
- **Read-only:** the class has no code that sends to the broker; comments and names avoid the word that the CON-3 grep looks for.
- **Counts:** `processed` is the number of `APPLIED` outcomes, `ignored` is `IGNORED` plus `FAILED`, `total` is the number of received messages. A `@Scheduled(fixedRate = 10000)` method logs `IngestStats.line()`, wrapped in try/catch with a visible log line.
- **Logging:** `java.util.logging`; connection changes at INFO/WARNING. A first real run showed that about half of M-1 (signals outside Table 3.1, `PunchingMachine01`) was ignored and logged at WARNING per message, thousands of lines per minute, which would also threaten PER-1. `MessageProcessor` therefore logs each distinct cause (kind, machine, signal) once at WARNING and repeats at FINE; the ignored counter still counts every message.
- **Configuration:** `@Value("${MQTT_BROKER_URL:tcp://localhost:1883}")`, resolved by Spring from the environment (SEC-3).
- **Tests:**
  - Fast, no Docker: `IngestStatsTest` and `MqttSubscriberHandleTest` (counts, order, invalid message in between, payload decoding, arrival time).
  - Docker-gated (skipped when Docker is not available), using a Mosquitto container started through the Testcontainers API: connect and receive, order, bad message, broker stop and start, retained flag published by the replay's `PahoSink` (closes the open point of step 04), start with the broker down.
  - `slow` test: the same container, 300,000 messages at 500 per second for 10 minutes; messages alternate `isExecuting` true and false for one machine, so that "processed equals 300,000" and the `state` transition count of 300,000 together show that nothing was lost or reordered.
- **Silent client:** shown by the source grep and the absence of any send code; a broker-side check was rejected as brittle.

## Risks / Trade-offs

- [Testcontainers 1.20 fails against Docker 29] → Use a current release; if that fails, drive the `docker` CLI from the test (recorded as a deviation).
- [Blocking in `connectComplete` deadlocks the client] → Async client and non-blocking subscribe.
- [Test runtime of 10 minutes] → Only under `-PincludeSlow=true`.
- [`@Scheduled` not active in this MontiGem Spring context] → `@EnableScheduling` in `IngestConfig`; checked by the count line appearing in a real run.
- [Counting `FAILED` as ignored hides errors] → Failures are logged with the exception by `MessageProcessor`.
