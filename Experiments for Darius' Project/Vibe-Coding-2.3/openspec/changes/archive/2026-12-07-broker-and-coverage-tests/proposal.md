# Proposal

## Why

All ingestion tests hand messages straight to the processing code; none proves that the application works through a real MQTT broker. MAI-2 asks for automated tests of the core behaviour.

## What Changes

- New Gradle task `brokerTest`: JUnit tests tagged `broker` run the backend against a real Mosquitto and check AC-3, AC-1 and AC-2 with a test publisher.
- The tag is excluded from `test` and `build`; without a broker `brokerTest` fails and says how to start one.
- The ingestion client reports whether it has subscribed, so a test knows when publishing is safe.
- README documents the test commands.
- Coverage check of the MAI-2 list: topic parsing, payload parsing, machine registry, all six cycle times, the recoverable, retry-limit and non-recoverable error cases and seeds already have tests; nothing is added there.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `build-and-test-pipeline`: broker tests exist as a separate task outside the normal build.

## Impact

- `build.gradle`, test code, a read-only flag in `MqttIngestionClient`, README. The product code still publishes nothing (CON-3).
