# Proposal

## Why

The SRS sets two performance targets that nothing yet shows FT-DT meets: processing 500 line messages per second for 10 minutes without losing one (PER-1), and showing a live twin change in every one of up to 5 open UIs within 1 s in at least 95 % of cases (PER-2). Both are Must requirements, and the later steps build on this ingestion and push path.

## What Changes

- A load generator in the `replay` subproject, run as `gradle :replay:loadTest`, publishes the lines of recording M-1 cyclically at a fixed rate and reports how many it published and how many the broker acknowledged.
- A test measures, for 5 WebSocket clients at 500 messages per second, how long each twin change takes from the message's arrival to each client.
- A test shows that a client that has stopped reading delays neither the other clients nor ingestion.
- A browser test with 5 open tabs measures the time until a change is on the page, and checks that cards, charts and the schematic are updated in place.
- Whatever these measurements show to miss a target is fixed.
- The README records the measured results and how to repeat them, for one host with 4 CPU cores and 8 GB of memory.

## Capabilities

### New Capabilities

- `load-generator`: a program separate from FT-DT that puts a fixed rate of line messages on a test broker.

### Modified Capabilities

- `mqtt-ingestion`: adds the sustained message rate that ingestion has to handle (PER-1).
- `live-push`: adds the delivery time with several clients (PER-2).
- `monitoring-view`: adds that the view keeps up with a busy line (PER-2).

## Impact

- `replay/`: new load generator, its Gradle task and tests; the publisher also counts acknowledgements.
- `src/test/` and `src/testApp/`: new performance tests.
- Application code changes only if a measurement misses its target.
- README. No new libraries, no change to the API, to `/ws` or to stored data.
