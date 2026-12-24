# Design

## Context

`LiveTwinStore` notifies listeners, under its lock, of changes of state or attributes; listeners must not do I/O. The UI is a standalone-component Angular app whose start page is a placeholder. Plotly 2.18.1 is installed and unused.

PLAN.md I-6, I-7 and the Decisions "Push", "Push cadence", "Charts and icons" and "Frontend style" are binding and not repeated.

In Spring 5.3 `ConcurrentWebSocketSessionDecorator.sendMessage` adds to a buffer and, if no other thread is sending, sends on the calling thread, blocking. Its time and buffer limits are checked only when a second thread calls while the first is blocked.

## Goals / Non-Goals

**Goals:**
- A push path whose cost to ingestion is marking a machine, nothing more.
- Seams for later steps: more message types, and simulated twins and samples (step 13).

**Non-Goals:**
- Schematic and details (07), load measurements (08), run messages (12), tracking (14).
- Client-to-server messages of any kind.

## Decisions

### Backend classes (package `live`)
- `ActivityHistory`: for each machine a ring of the last 60 booleans.
- `ClientOutbox`: what one client is missing, and its sending.
- `LivePush`: the registry of outboxes, the 200 ms and 1 s timers, and the store listener.
- `LiveSocketHandler` and `LiveSocketConfig`: the endpoint.

### Never block, never reorder, stay bounded
A shared sending thread would let one stalled client block all others, because the first sender blocks. Handing finished messages to a pool would let a newer one overtake an older one.
Each client therefore has an outbox that records only what it is missing: a set of changed machines and whether new activity is due. At most one task per client sends at a time, on a cached thread pool. It takes what is missing, builds each message from the latest values at that moment, and repeats until nothing is missing. So order holds, memory per client is bounded by six flags and one, intermediate values are skipped (I-6), and a stalled client occupies one thread of its own.
*Alternative:* queue finished messages per client. Rejected: the queue grows while a client is slow, and old values are delivered late.

The store listener only adds the machine to a concurrent set. Every 200 ms a timer moves that set into each outbox. A new connection is registered first and then marked as missing everything, so no change between the two can be lost. Both happen in one step under the outbox's lock; otherwise the timer could come between them, and the first `liveTwins` message would hold only the twins that had just changed.

### The two send limits
Each session is wrapped in `ConcurrentWebSocketSessionDecorator` with 5 s and 1 MB, as decided. With one sender per client its own check never runs, so the 200 ms timer reads the decorator's `getTimeSinceSendStarted()` and ends a connection whose send has taken more than 5 s. Closing runs on the pool, not on the timer, because closing can block too. Tomcat's blocking send timeout is set to 5 s for the session as well, which releases the blocked thread. Only one message is ever buffered, far below 1 MB.

### Sampling
The 1 s timer reads the six twins, appends one sample each and marks activity as missing for every client. It runs whether or not there are clients.

### Messages
`liveTwins` data is a list of `LiveTwin` written by Spring's `ObjectMapper`, so it has the form of `GET /api/twins`. `activity` data is a list of `{machineName, samples}` in process order.

### Origin
Spring's default of same-origin only is kept: without login, it stops a foreign web page in an analyst's browser from reading the line. Clients that send no origin are accepted.

### Frontend
- `LiveConnectionService` (provided in root) opens `ws(s)://<host>/ws`, exposes connection state, twins and activity as RxJS `BehaviorSubject`s, merges partial `liveTwins` messages by machine name, and reconnects 1 s after a loss. On a new connection the server sends everything again. The WebSocket constructor comes from an injection token, so tests use a fake. A message that cannot be parsed is ignored. It counts as connected only from the first `liveTwins` message of a connection, so the notice stays until current values are shown. The backend sends activity every second, so 5 s without any message means the connection is dead, even if the browser has not noticed, as after a network failure; the service then drops it and reconnects.
- `MonitoringComponent` renders the cards in the fixed process order of the UI, not in arrival order, and tracks them by machine name, so updates reuse the cards.
- `MachineCardComponent` builds the summary with a pure function, tested for all five types. It rebuilds the chart data only when the samples change, not on every twin update.
- `PlotlyChartComponent` is the one wrapper around Plotly: `Plotly.react` on input changes, `Plotly.purge` on destroy, and calls run one after another. Types are declared in `src/types/plotly.d.ts`. The activity chart is static (no toolbar or hover), with a text alternative.

### Tests
The backend WebSocket test uses the JDK's WebSocket client against a running server. Isolation of a stalled client is tested with fake sessions whose send blocks, which is deterministic; step 08 repeats it with real sockets. Karma tests run the real Plotly in headless Chrome. The browser test feeds the processor, as PLAN.md "Browser tests" says.

## Risks / Trade-offs

- [A thread per stalled client] → bounded by the 5 s limits, and PER-2 expects at most 5 UIs.
- [Plotly adds about 3.5 MB of script to the first load] → accepted now; step 21 may load it lazily for PER-5.
- [`plotly.js-dist-min` is CommonJS] → listed in `allowedCommonJsDependencies` so the build stays warning-free.
- [`ng serve` runs on another origin and has no backend] → the UI is developed against the built application; no dev proxy is added.
