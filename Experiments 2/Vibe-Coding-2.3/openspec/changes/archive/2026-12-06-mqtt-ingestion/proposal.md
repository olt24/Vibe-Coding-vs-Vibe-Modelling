# Proposal

## Why

The registered machines (step 04) never change. DTPS must listen to the MQTT broker, turn each production-line message into machine state following SRS Table 3.1, and survive broker outages and bad messages, so that monitoring, metrics and the UI see the live line.

## What Changes

- Add an MQTT client (Eclipse Paho) in the backend that connects to a configurable broker, subscribes to a configurable topic filter, and reconnects with a configurable interval and attempt limit. The backend never publishes.
- Add configuration properties `dtps.mqtt.*` with the SRS defaults; startup succeeds without a broker.
- Put arriving messages in a FIFO queue processed in order by one ingest thread that never dies.
- Parse topics and payloads (ING-4, ING-5) and ignore island-level, unregistered, oversized or malformed messages, logging them without effect on later messages.
- Apply every rule of Table 3.1 per machine type, including the special cases for rotation, height, forward, conveyor running and invalid `isExecuting`.
- Define which messages count as accepted and expose a hook per accepted message for later counting.
- Persist each changed machine; make machine fields visible across threads.
- Test configuration: the Gradle `test` task disables MQTT by default.

## Capabilities

### New Capabilities
- `mqtt-connection`: broker connection, configuration, subscription, reconnection and the rule that the backend never publishes.
- `message-ingestion`: topic and payload acceptance rules, ordering, robustness and the accepted-message definition.
- `machine-state-rules`: how each signal changes each machine type's attributes (Table 3.1).

### Modified Capabilities

## Impact

- Backend: new package `ingestion`; Paho dependency; `application.properties` gets `dtps.mqtt.*`; `build.gradle` test task system property; machine entities get volatile fields.
- Tests: parsing, rules, supervisor, and a full pass of `material/simple_process.csv` against Table 7.1.
- Covers ING-3 to ING-7, REL-1, REL-2, MAI-1, CON-3, AS-1, AC-1, AC-3.
