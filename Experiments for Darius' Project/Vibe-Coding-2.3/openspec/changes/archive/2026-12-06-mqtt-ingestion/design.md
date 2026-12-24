# Design

## Context

Registry and `/api/machines` exist (step 04); the replay source publishes M-1 to a local broker (step 03). SRS Table 3.1, ING-3..7, REL-1/2 and AC-1/AC-3 are the sources. PLAN.md fixes the connection property names and defaults, Paho 1.2.5, the single FIFO queue with one ingest thread, an own reconnect loop, and interpretations I-2 to I-5, I-8. M-1 topics are `PLC/Island 1/<Type>/<ID>/(events|measurements)/<group>/<signal>` (7 segments) plus 17 island-level messages `PLC/Island 1/events/received/message` and 10 PunchingMachine messages.

## Goals / Non-Goals

**Goals:** correct ingestion rules, resilient connection, testable pieces without a broker, exact reproduction of Table 7.1.
**Non-Goals:** counting and metrics (step 06 uses the hook), pushing updates to the UI (later), real-broker JUnit tests (step 22).

## Decisions

- **Package `ingestion`** with: `MqttProperties` (values via `@Value` with the PLAN defaults), `TopicParser`, `PayloadParser`, `SignalRules` (applies one signal to one machine), `MessageProcessor`, `AcceptedMessageListener`, `IngestService` (queue + thread), `ConnectionSupervisor` (retry policy), `MqttIngestionClient` (Paho glue).
- **TopicParser** returns `ParsedTopic(machineId, signal)` or an ignore reason: split with `topic.split("/", -1)`; ignore when `parts.length < 5`, `parts[2].equals("events")`, or `parts[4]` not `events`/`measurements`; `machineId = parts[3]`, `signal = parts[last]`. The registry is looked up by machine ID (a map built in `MachineRegistry`); unknown ID is ignored at debug level. (The SRS says segments 1-4 identify the machine; with fixed base topic the type segment and ID are both inside it, so matching on the whole `mqttTopic` prefix `String.join("/", parts[0..3])` is used instead of the bare ID: it must equal a registered machine's `mqttTopic`.)
- **PayloadParser**: size check first (`> 102400` bytes: drop); parse with Jackson; result is `Payload(JsonNode value)` or an error kind (empty, not-object, no-value, null-value). Strict types: boolean needs `isBoolean()`, counter `isIntegralNumber()`, feedback `isTextual()` whose content parses to a JSON object.
- **SignalRules**: a `switch` on the signal name per machine subtype returning an `Outcome` (`IGNORED_SIGNAL_ACCEPTED`, `CHANGED`, `UNCHANGED`, `INVALID`). Machine-level `isExecuting` and `machine_feedback` are handled before type rules. Conveyor belt keeps its latest forward/backward values in two private fields of `MonitoringConveyorBelt` (`lastForward`, `lastBackward`; not part of the JSON; `@JsonIgnore`). Rotation: `((c / 61.2 * 360) % 360 + 360) % 360`. Height/forward: `Math.round(c * 5 / 75.0)` as `long` then `int`.
- **Accepted notion**: `MessageProcessor.process(topic, payload)` returns an enum (`IGNORED`, `INVALID`, `ACCEPTED`) and calls each listener with `(machine, signal)` for `ACCEPTED`. `isExecuting` is the only signal where invalid payloads still produce `ACCEPTED` (ERROR state).
- **Persistence**: after `CHANGED` the processor calls `repository.update(machine)`. The processor catches `RuntimeException` around each message (log at ERROR/WARN) so one failure never stops later ones.
- **Thread safety**: machine fields become `volatile` (the REST thread reads while the ingest thread writes); all writes happen only on the ingest thread (tests call the processor directly).
- **IngestService**: `LinkedBlockingQueue<IngestMessage>` unbounded; a daemon thread `dtps-ingest` loops `take()` and calls the processor inside try/catch(Throwable) except `InterruptedException`; `@PreDestroy` interrupts. Enabled only with MQTT; also usable directly (`submit`) so a later test can use it without a broker.
- **ConnectionSupervisor**: takes `Connector` (`void connect() throws Exception`), `Sleeper`, interval and max retries. `connectWithRetries()` tries once, then retries up to `max` times with sleeps, logs each retry and a give-up message, returns true on success. Called on startup (in a background thread so startup never blocks) and from `connectionLost`. Count resets because each call starts fresh.
- **MqttIngestionClient**: `@Component` active when `dtps.mqtt.enabled=true` (`@ConditionalOnProperty`, default true); Paho `MqttClient` with `MemoryPersistence`, `cleanSession=true`, `automaticReconnect=false`; callback `messageArrived` enqueues `(topic, payload bytes)` only; after each successful connect `subscribe(filter, 0)`; `connectionLost` starts the supervisor in the background thread; no `publish` call exists anywhere in the backend.
- **Config**: `application.properties` gets the six `dtps.mqtt.*` defaults; `config/application.properties` (Spring's standard location) overrides without code changes. `build.gradle`: `tasks.named('test') { systemProperty 'dtps.mqtt.enabled', 'false' }`; Playwright already passes the same flag.
- **AC-1 test**: a test helper parses `material/simple_process.csv` (small quoted-CSV reader in test code), feeds each record to `MessageProcessor.process`, and compares per message the state before/after to count changes and RUNNING phases, then asserts Table 7.1 with tolerance 0.005 on degrees.

## Risks / Trade-offs

- A strict reading of "accepted" (I-2) decides what step 06 counts → implemented exactly per the interpretation and tested on M-1.
- Persisting every change costs a DB update per message (~416 msg/s) → in-memory H2 makes this cheap; step 06 verifies throughput.
- Paho callback thread must not block → it only enqueues.
- Unbounded queue could grow if processing stalls → accepted by PLAN.md Decisions (ordering over bounds); processing is fast.
