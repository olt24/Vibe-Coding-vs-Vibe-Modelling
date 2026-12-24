# Design

## Context

See proposal.md. `LiveTwins` calls listeners on the processing thread (Paho's callback thread), which must not block. `GET /api/twins` serializes `TwinSnapshot` with Spring's `ObjectMapper`. The UI is a standalone-component Angular 17 app with placeholder routes. PLAN.md Decisions "Push", "Push cadence", "Charts and icons", "Frontend style" and I-6, I-7 are binding. Step 08 measures push latency and checks that rendering keeps up; step 07 adds a schematic and dialog on the same data; step 13 switches the view to simulated twins and extends the activity data.

Checked in Spring 5.3: `ConcurrentWebSocketSessionDecorator.sendMessage` sends on the calling thread, and its time limit is only checked when another thread calls it while a send is in progress. A single thread broadcasting to all sessions would therefore be blocked by one stalled client.

## Goals / Non-Goals

**Goals:** isolation between clients by construction; a push path and a connection service that later message types (`run`, `tracking`) can join.

**Non-Goals:** subscriptions or filtering per client, replaying missed messages, compression, authentication.

## Decisions

**Backend parts** (package `live`): `LiveSocketConfig` registers `LiveSocketHandler` at `/ws` with Spring's default same-origin check; `ActivityHistory` keeps 60 samples per machine; `LivePush` owns the timers and the clients; `ClientOutbox` sends to one client.

**One timer, one outbox per client.** A single timer thread ticks every 200 ms and every 1 s. A twin listener only sets a "changed" flag per machine; the 200 ms tick turns the flags into work for every outbox, the 1 s tick records a sample and does the same for activity. An outbox holds no messages, only what is due: a set of machines and an activity flag. A send thread from a cached pool serves one outbox at a time and builds each message from the current values just before sending. This gives:
- a blocked client holds up only its own send thread;
- messages to one client stay in order, as only one thread serves an outbox at a time;
- nothing piles up for a slow client, which just gets the latest values (I-6).
Alternative: queue serialized messages per client; rejected, as the queue grows with a slow client and delivers stale values.

**Send limits.** Every session is wrapped in `ConcurrentWebSocketSessionDecorator` (5 s, 1 MB) as the plan requires. Because each outbox sends from one thread, the decorator's time check never runs concurrently with a stuck send, so the same 5 s is also set as Tomcat's blocking send timeout on the underlying session. A failed send closes the session.

**Initial data.** A new outbox starts with all six machines and activity due, so a connecting client gets full current data through the normal path, in order with later changes.

**Message forms.** `liveTwins`: a list of twins in process order, serialized exactly as by `GET /api/twins`. `activity`: a list of `{machineName, running: boolean[]}` in process order.

**Frontend connection.** `LiveConnectionService` (root) opens `ws(s)://<page host>/ws` when first injected, reconnects 1 s after any close, and exposes the connection state, the six twins and the activity as RxJS `BehaviorSubject`s. It merges partial `liveTwins` messages by machine name, keeps unchanged twin objects identical so that unchanged cards are not redrawn, and ignores messages it cannot parse or does not know. The WebSocket constructor is an injection token, so tests supply a fake socket.

**Views.** `MonitoringComponent` renders the six cards with `@for` tracked by machine name. `MachineCardComponent` uses `OnPush`; its summary comes from a pure function `summarize(twin)`, tested for all five types.

**Charts.** `PlotlyChartComponent` takes traces and a layout and calls `Plotly.react`, purging on destroy. Plotly is loaded with a dynamic `import()` behind an injection token: the 3.5 MB library would break the 2 MB initial bundle budget, and tests can replace it. A local declaration file types the few functions used. Activity is drawn as a filled step line from 0 to 1, newest sample at the right edge of a fixed 60-sample window; charts are static (no hover or mode bar) to keep redraws cheap.

**Fix to the MQTT first-connect loop (step 03).** Found while building this change: the full build failed once in the step 03 test that cuts the connection right after the broker accepts it, and 1 of 150 repetitions reproduced it. Paho 1.2.5 can then report the loss and reconnect by itself while the first connect request never completes. The connector thread waited 15 s for that request, reported the broker unreachable although the client was connected, and went on calling `connect` every second for good. The loop now ends as soon as Paho reports a connection (also one made by its automatic reconnect) or the client is connected, and checks this while waiting for the request. A reported loss of connection is not used as a sign: Paho also reports one when the broker refuses the login, as the step 03 test for refused logins showed. The `mqtt-ingestion` requirements are unchanged; this makes the code meet them. It is part of this change because `gradle build` could not pass reliably without it.

## Risks / Trade-offs

- [One thread per blocked client] → bounded by the 5 s timeout, and by the few UIs of a local deployment.
- [Every client gets `activity` every second even if nothing changed] → about 2 KB per second per client; the plan fixes the cadence.
- [Samples are taken once a second, so activity shorter than a second can fall between samples] → follows from I-7.
- [A page served from another origin, such as the Angular development server, cannot connect] → accepted; the supported way to run the UI is through the backend.
