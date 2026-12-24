# Design

## Context

`MachineRegistry` holds the live machines and offers them by topic; `MachineRepository` writes a machine. The replay publishes M-1 to Mosquitto. `PLAN.md` fixes Paho 1.2.5, a callback that only queues, one ingest thread, an own retry loop, the property names and the readings I-2 to I-5 and I-8. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Processing that is testable without a broker, and a reconnect policy testable without waiting.

**Non-Goals:**
- Counting, totals, health score (step 06), push to the UI, tests against a real broker (step 22).

## Decisions

**Pipeline** (`ingestion/`):
- `SignalTopic` parses the topic rules.
- `PayloadReader` checks size and JSON and returns the `value` node.
- `SignalRules` holds, per machine type, a map from signal name to a rule with its value type; each rule reports whether it changed the machine. A table keeps one line per row of Table 3.1; a switch per type was rejected as longer.
- `MessageProcessor` orders the checks (topic, registration, size, payload, rule), handles `isExecuting` and `machine_feedback` for all types, stores a changed machine and then notifies the `AcceptedMessageListener` beans. It has no thread and no MQTT types.
- `IngestService` owns the unbounded FIFO queue and the single thread. Anything a message throws, including a `StackOverflowError`, is logged and the thread continues.

**Connection.** `ReconnectLoop` implements I-8 against a small `BrokerConnection` interface (connect and subscribe, wait for loss, close) and a sleeper. `PahoBrokerConnection` implements it with a new blocking `MqttClient` per connect, `MemoryPersistence`, clean session, no automatic reconnect, connection timeout 10 s and a bounded wait per call. Its callback only offers to the queue. `MqttIngestion` runs the loop in its own thread and exists only when `dtps.mqtt.enabled` is true. Startup never waits for the broker.

**Lifecycle.** Both services are Spring `SmartLifecycle` beans: the queue starts before the connection and stops after it, so a devtools restart closes the old client.

**Latest backward value.** Kept in `MonitoringConveyorBelt` through methods that are not bean properties, so it is neither served nor stored; it is not an attribute of Table 3.1. The latest forward value is the `forward` attribute.

**Storing.** Only when a rule changed something, which avoids most of the writes of M-1.

**Values.** Booleans must be JSON booleans and counts JSON integers whose result fits the attribute.

**Settings.** Bound to `MqttSettings` from `dtps.mqtt.*`, with the defaults also listed in `application.properties`. Tests switch the connection off in `src/test/resources/config/application.properties`, which adds to the main file instead of replacing it.

**Logging.** Invalid payloads are warnings; ignored topics and unregistered machines are debug messages.

**Tests.** Unit tests for topic, payload, rules, the loop (fake connection) and the queue thread. The AC-1 test feeds the file through the real processor and database in a Spring context with its own database.

## Risks / Trade-offs

- [The queue is unbounded and grows if messages arrive faster than they are stored] -> Required by `PLAN.md`; M-1 peaks at 416 messages per second and only changes are written.
- [After 5 retries the backend stays disconnected until restarted] -> Required by REL-2; the log says so.
- [A second backend with the same client ID takes over the connection] -> The client ID is configurable.
