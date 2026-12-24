# Design

## Context

Registered machines (steps 04) live in `MachineRegistry` and the `monitoring_machine` table; the replay (step 03) publishes M-1 with 7-segment topics (`PLC/Island 1/<Type>/<ID>/measurements|events/<x>/<signal>`) plus 17 island-level `PLC/Island 1/events/...` messages and PunchingMachine01 messages, which must be ignored. PLAN.md I-2 to I-5, I-8 are binding. See proposal.md for scope.

## Goals / Non-Goals

**Goals:** a faithful, ordered, robust ingestion path testable without a broker.
**Non-Goals:** counters, CO2/energy totals, health score (step 06), WebSocket push (later), real-broker test task (step 22).

## Decisions

- **Package `ingestion`**:
  - `MqttProperties` (`@ConfigurationProperties("dtps.mqtt")`, setter based).
  - `MessageProcessor` (pure, no I/O): `process(topic, byte[] payload)` returns `ProcessResult(outcome, machine, stateChanged)`; outcomes `IGNORED`, `INVALID`, `ACCEPTED`.
  - `IngestService`: unbounded `LinkedBlockingQueue`, one daemon thread, `handle(topic, payload)` (process, persist if changed, call listeners) wrapped in `try/catch Throwable` per message; synchronous `handle` is used by tests.
  - `AcceptedMessageListener` (`onAccepted(MonitoringMachine, String signal)`), Spring-injected `List` (empty now).
  - `MqttConnectionSupervisor` with a `Connector` interface and `PahoConnector`.
- **Processor**: topic split with `split("/")`; machine lookup by `segments[0..3]` joined, against a map `mqttTopic -> live machine` built from `MachineRegistry`. Per type a `Map<String, Rule>` from signal to a small rule function (`(machine, JsonNode value) -> boolean changed`) with a declared value kind (`BOOLEAN`, `NUMBER`, `FEEDBACK`). Unlisted signals: accept any non-null value, no change. The handler for `isExecuting` is common plus per-type extras. Alternative: a long `switch` on the signal - rejected for readability and testability.
- **Numeric rules**: rotation `((c / 61.2 * 360) % 360 + 360) % 360`; height/forward `Math.round(c * 5 / 75.0)`.
- **ConveyorBelt**: the processor keeps `lastForward` and `lastBackward` per ConveyorBelt machine (private state), `conveyorRunning = lastForward || lastBackward` on those signals; `isExecuting` false clears `conveyorRunning` only.
- **JSON**: Jackson `ObjectMapper.readTree`; size check on the byte array first (`> 102400` dropped); a payload with an unreadable body, no object or no `value` is `INVALID` (except `isExecuting`).
- **Persistence**: `repository.update(machine)` after a change; the live object is the one the processor mutates (single writer thread).
- **Supervisor**: a daemon thread, `Connector.connect(Runnable onLost)` returns when connected and subscribed; loop `connect -> wait for loss`; failures count `retries`; after `max` retries log "giving up" and stop; success resets; loss starts a fresh episode. `PahoConnector` creates a new `MqttClient` per connect (clean session, automatic reconnect off), sets the callback that enqueues, subscribes QoS 0. Time source is `Thread.sleep(interval)` so tests use tiny intervals with a fake connector.
- **Enabling**: the supervisor bean is `@ConditionalOnProperty("dtps.mqtt.enabled", matchIfMissing = true)`; the Gradle `test` task sets `-Ddtps.mqtt.enabled=false`; `application.properties` holds the defaults.
- **Tests**: unit tests per rule through the processor; AC-1 reads `material/simple_process.csv` with a tiny quoted-CSV reader inside the test (no dependency on `replay/`), counts state changes per machine and RUNNING phases; AC-3 through `IngestService.handle`; supervisor tests with a fake connector; an ordering test through the queue.

## Risks / Trade-offs

- [Interpretation of "accepted"] -> follows I-2; the AC-1 state-change and phase counts check it against the SRS numbers.
- [Persistence per changed message costs time] -> H2 in memory; PER-1 is checked in step 06.
- [Paho callback thread blocking] -> the callback only enqueues.
- [`Thread.sleep` based retry hard to cancel on shutdown] -> daemon thread, interrupt on `@PreDestroy`.
