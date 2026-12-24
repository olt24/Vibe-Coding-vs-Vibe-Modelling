# Design

## Context

The ingestion tests so far feed M-1 to the processor and to the ingest service directly (AC-1, AC-2). The backend never publishes (CON-3, I-7); test code may publish to a test broker.

## Goals / Non-Goals

- Goals: a real end-to-end path (broker, Paho, ingest queue, processor, monitoring), a clear failure without a broker, no effect on `gradle build`.
- Non-Goals: starting the broker from Gradle, testing the replay container, UI tests against the broker.

## Decisions

1. **Tag and task.** Tests are annotated `@Tag("broker")`. `test` excludes the tag; `brokerTest` is a `Test` task over the same classes that includes only it, is never up to date, and is not part of `check` or `build`. The broker URL is `tcp://127.0.0.1:1883` or `-Ddtps.test.broker=...`.
2. **Missing broker.** Before the tests start, `brokerTest` tries a socket connection to the broker and otherwise stops with: "No MQTT broker is reachable at ... Start it with: docker compose up -d broker ... then run gradle brokerTest again." The tests also fail (not skip) with the same advice if the broker refuses an MQTT connection.
3. **Clean broker guard.** Before a test class starts its backend, a test client subscribes to `PLC/#` for 1.5 s. A retained message or live traffic (a running replay) fails the test with advice to restart the broker or stop the replay, because both would change the counts the assertions rely on.
4. **Backend under test.** Each class has its own Spring context with MQTT enabled, a unique client ID (`dtps-test-...`), a unique in-memory database and the broker URL. The tests wait until `MqttLifecycle.isConnected()` (connected and subscribed), a read-only accessor added for this. A state-change listener bean records every state change.
5. **AC-3 test.** The publisher sends `not json` to ConveyorBelt #1's `isExecuting` topic, then `{"value": true}` to it, then `{"value": true}` to the PunchingMachine topic, then a closing `{"value": false}` as a marker (the ingest queue is ordered). It asserts the recorded state changes are exactly ConveyorBelt ERROR, RUNNING, STOPPED, so the unregistered machine changed nothing and no other machine changed.
6. **M-1 test.** In a fresh context the publisher sends all 31,911 records of M-1 in order, without the recorded delays, with retain off, QoS 1, paced at 2,000 messages per second (500 microseconds apart). The test waits until the six machines have accepted 31,884 messages (31,911 minus 27 ignored), then asserts the state changes (4, 22, 4, 7, 4, 8), the RUNNING phases (1, 7, 1, 2, 1, 2), Table 7.1, the totals 41,000.00 g and 109.21 kWh and the health score N/A.
7. **Coverage audit.** Topic and payload parsing (`MessageProcessorTest`), the machine registry (`MachineRegistryTest`), the error model with recoverable, retry-limit and non-recoverable cases (`SlotProcessorTest`) and seeds (`ModelRunnerTest`) already exist. Added: a test that runs each of the six processes through the processor and asserts its cycle time (plus the documented extra times). The README lists which test covers which MAI-2 item.

## Risks / Trade-offs

- The M-1 test takes about 16 s because of the pacing; it only runs in `brokerTest`.
- Broker tests share one broker; running two at once would see each other's traffic, so the guard may fail the second; they are meant to run alone.
