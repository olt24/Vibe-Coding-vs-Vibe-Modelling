# Proposal

## Why

SRS PER-1 and PER-2 set what FT-DT must sustain: 500 MQTT messages per second for 10 minutes without losing one, and changes on up to 5 open UIs within 1 s in at least 95 % of cases. Nothing measures either yet, and the isolation of a client that stops reading is tested only with simulated connections. PLAN.md step 08 proves both and fixes what fails.

## What Changes

- A load generator in subproject `replay`, run as `gradle :replay:loadTest`: it publishes the lines of M-1 cyclically at a fixed rate with QoS 1, including those the backend ignores, and reports how many it published and the broker acknowledged. It is not part of `gradle build`.
- A JUnit test that measures the delay from a message's arrival to its receipt by each of 5 WebSocket clients at 500 messages per second.
- A JUnit test with real network connections in which one client stops reading.
- A Karma test that the monitoring view keeps up with frequent updates without creating cards or charts anew.
- A measured 10-minute load run of the whole system with 5 open browser tabs, and its results and how to repeat them in `README.md`.
- Fixes to FT-DT only where a measurement shows that a target is missed.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `replay-source`: gains the load generator.
- `mqtt-connection`: gains the sustained ingestion rate without loss (PER-1).
- `live-push`: gains the delay within which changes reach the clients (PER-2).
- `monitoring-view`: gains that it keeps up with frequent updates.

## Impact

- `replay`: new classes and the Gradle task `loadTest`. No new dependency.
- Tests: new JUnit tests in `replay` and the backend, one Karma test. `gradle build` takes longer by the duration of the timed tests.
- Documentation: `README.md`.
- Product code of the backend and UI: unchanged unless a measurement requires it.
