# Design

## Context

The ingestion path does little per message: the Paho callback parses it, updates a twin and lets listeners note the change; WebSocket and database work run on other threads. `LivePush` sends each client the latest changed twins every 200 ms. The replay has a publisher with QoS 1, an in-flight window of 1000 and absolute scheduling. `StuckSendTest` isolates a stalled client with fake sessions. PLAN.md Decisions are binding; I-6 allows skipped intermediate values.

## Goals / Non-Goals

**Goals:**
- Evidence for PER-1 and PER-2 that anyone can repeat.

**Non-Goals:**
- Optimisations that no measurement asks for.
- Load on views and queries over stored runs (PER-5, step 21).

## Decisions

### Load generator
In `replay`, it reuses `Recording`, `MqttPublisher` and `Ticker`. Message i is due at start + i / rate, counted from one start, so the average rate is exact even if the host's timer groups messages. A publication that waits on the full in-flight window makes the schedule slip; a total of more than 2 s over the asked duration means the rate was not held, and fails, so that a slow broker cannot pass unnoticed. The publisher counts acknowledgements. The Gradle task is a `JavaExec` outside `check`. It publishes to whatever broker it is given, so the README warns never to give it the line's broker (I-1); the default is the local, bundled one.

### Measuring the delay
The test feeds the processor, as the step says, so the measure runs from the arrival time of a message to the receipt by a client. Every message moves one of several counters on three machines upward: raw high-bay positions, and gripper distances through encoder counts that map to whole millimetres. So each value names its message, and "this value or a newer one" is well defined. This is a harsher load than M-1: all 500 messages per second change a twin. Each client's delays for all changes are taken from the first received message that covers them. The test prints the figures that the README records.

### Stalled client with real sockets
A plain TCP socket does the WebSocket handshake and then reads nothing, with a small receive buffer. The test sets a small send buffer on the test server's connector, because loopback otherwise buffers so much that a send would not block for a long time. All six machines change, which makes messages large. The test asserts the delays of the 4 other clients, the duration of every `process` call, that the backend drops the stalled one, and that its connection really ends — which fake sessions cannot show. Production buffer settings are not changed.

### Rendering
Karma drives the real component tree, with real Plotly charts, through many successive updates and checks that cards, schematic and chart elements stay the same and how long an update takes. The limit asserted is generous, as build machines vary; the measured time is far below it or the test shows a real problem. In the load run, each of the 5 tabs records how often its content changes and its long tasks.

### The measured run
`gradle composeUp` with replay off. For the target hardware, the broker and backend containers are restricted for the run to 4 CPU cores with `docker update --cpuset-cpus`, and the backend restarted so that the JVM sees 4; the Compose file is not changed. The load generator and browsers run beside them. The delay in the browsers is also estimated end to end, as the time from a twin's `timestamp` to the frame's receipt; it covers the newest change in each frame only, so the JUnit test remains the measure for PER-2.

## Risks / Trade-offs

- [Timed tests can fail on a very slow or busy build machine] → they assert the SRS limits (95 % within 1 s), which leave a wide margin over the 200 ms cadence.
- [They lengthen `gradle build`] → each runs for tens of seconds at most.
- [The development host is larger than the target] → the containers are limited to 4 cores for the run; the README states the host and the limits.
- [Operating systems buffer sockets differently] → the stalled-client test waits for the drop with a generous bound instead of expecting it at a fixed time.
