# Proposal

## Why

Message processing has only been tested through the processor and the ingest service, never through a real MQTT broker, and the SRS asks for exactly that (MAI-2). The other MAI-2 items (topic and payload parsing, the machine registry, the simulation model) should be checked for gaps. This is the last step of the plan.

## What Changes

- A Gradle task `brokerTest` that runs JUnit tests tagged `broker` against a real Mosquitto; the tag is excluded from `test` and `build`. Without a reachable broker it fails with a message telling to run `docker compose up -d broker`.
- Broker tests: the backend ingestion subscribes with a unique client ID; a test publisher sends the AC-3 messages, and then, on a fresh backend context, all of M-1 in order with retain off and at most 2,000 messages per second; the AC-3 states and the AC-1 and AC-2 values are asserted.
- A small read-only accessor on the MQTT lifecycle (`isConnected`) so a test can wait for the subscription. The product code gets no publishing function (CON-3).
- A coverage audit against MAI-2 with the missing tests added (the six cycle times through the processor), and the test commands in `README.md`.

## Capabilities

### New Capabilities
- `broker-tests`: the `brokerTest` task, the broker tests and the MAI-2 coverage.

### Modified Capabilities

## Impact

- `build.gradle` (task and tag exclusion), `PahoConnector` and `MqttLifecycle` (accessor), new tests in the `ingestion` and `simulation` test packages, README. Covers SRS: MAI-2.
