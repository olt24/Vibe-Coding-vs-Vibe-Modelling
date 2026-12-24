# Design

## Context

A message is parsed and applied on the MQTT callback thread, which does no database or WebSocket I/O. `LiveBroadcaster` hands the changed machines to one sender per client every 200 ms, and each sender sends the latest values, so intermediate values are never queued. `SnapshotWriter` stores at most one snapshot per machine per second on its own thread. Mosquitto is configured to queue up to 100,000 messages for a subscriber. `StalledClientTest` already shows that a stalled client does not hold up one other client, and a Karma test that cards are updated in place; neither does so at the target load. See proposal.md for motivation. PLAN.md Decisions "Push", "Push cadence", "MQTT broker" and "Replay source", and Interpretation I-6, are binding.

## Goals / Non-Goals

**Goals:**
- Tests that would fail if a target were missed, and that fail if they did not really produce the load.
- A measurement of the whole system, over MQTT, that can be repeated by hand.

**Non-Goals:**
- Finding the highest rate the backend can take.
- Optimising a part that meets its target.

## Decisions

### Load generator
`LoadTestMain` in `replay`, reusing `Recording`, `Link`/`PahoLink` and `Ticker`. `LoadGenerator` publishes `rate × seconds` messages; message `n` is line `n mod size` and is due `n / rate` seconds after one start, so delays do not add up and a short pause is made up. At most 1000 are unacknowledged (the same limit as the replay). After the last one it waits up to 30 s for acknowledgements. It connects once (waiting for the broker as the replay does); on a lost connection it stops, because resending could raise the backend's count above the number published. "Published" counts messages handed to the connection. Exit codes: 0 success, 1 failed run, 2 unusable settings or recording. It prints a progress line every 10 s, and at the start a reminder that the broker must not be the line's.
Alternative: a mode of the replay — rejected: the replay resends after a loss and follows the recorded spacing, both wrong here.

The Gradle task `loadTest` is a `JavaExec` that passes only the properties that were given, as `name=value`, so the defaults live in one tested place. It runs in the root directory, where `material/simple_process.csv` is.

### Latency test with WebSocket clients (`PushLatencyTest`)
A Spring Boot test with the production timing and an in-memory database, so snapshot storage runs too. Five real WebSocket clients connect; one thread feeds the processor 500 messages a second for 20 s, round robin over the six machines. Every message changes its machine: the grippers' `height` and the high bay's `horizontal` count up (the gripper counter is sent as 15 × k, which becomes k mm), and the other three toggle `isExecuting`. Each message gets an arrival time that is unique and increasing per machine; the twin carries it as `timestamp`, which identifies the change in an update. A client's latency for a change runs from just before `process` to the receipt of the first update whose twin of that machine has that time or a later one; a change that never arrives counts as late. The test also checks that each received twin has exactly the values that belong to its timestamp, that all messages were applied, and that at least 98 % of the rate was reached, and prints median, 95th percentile, maximum and share within 1 s per client.

A second method adds a client that does the handshake and then stops reading, and feeds until the server has dropped it (at least 20 s, at most 120 s). It asserts the same for the five others, plus the rate and that no `process` call took 500 ms. The socket code moves from `StalledClientTest` into a helper that both use.

### Rendering test in the browser (`RenderingUnderLoadBrowserTest`)
Five pages of one headless browser, and the same feed for 15 s, except that the high bay's `horizontal` is the arrival time in milliseconds. Each page records, with a `MutationObserver` on that value, what it showed and when (`Date.now()`, the same clock as the test's). From this the test computes the latency of every high bay change per page, requires at least 95 % within 1 s and updates until the end, and checks that the card, chart and schematic elements are still the ones marked before the load and that no chart or page error occurred. "Appeared" means the document changed; painting follows within a frame.

### Whole-system measurement
With `gradle composeUp` and the replay stopped, the default `loadTest` runs for 10 minutes with 5 tabs open, while the backend's counts are sampled to see that it keeps pace and not only catches up at the end. To come closer to the stated host, the broker and backend containers (the replay is off) are limited to 4 CPUs for this run; the load generator and the browser run outside that limit. README records the results, the machine and the commands.

### Fixes
None is planned: no bottleneck is visible in the code. If a test or the measurement misses a target, the cause is found first, and the fix and its reason are added to this document.

Result of the three tests: no target was missed, so no production code changed. At 500 messages a second the 95th percentile was about 190 ms to a WebSocket client and 200 ms to the document of an open view, which is the 200 ms push interval. As a check of the test itself, a trial run with the interval set to 1.5 s failed with 67 % within 1 s.

## Risks / Trade-offs

- [Timing tests can fail on a slow or busy CI host] → the targets have a wide margin (updates go out every 200 ms against a 1 s limit), and the output says what was reached.
- [The load generator could be pointed at the line's broker] → it must be started by hand, the default is the local broker, and it and README warn. Before measuring, check that the broker on the port is this system's.
- [Measurements come from a developer's computer, not the stated host] → README names the machine and the limits.
