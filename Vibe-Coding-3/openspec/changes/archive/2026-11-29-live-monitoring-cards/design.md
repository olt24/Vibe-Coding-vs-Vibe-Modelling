# Design

## Context

`TwinRegistry` holds immutable twins; `MessageProcessor` notifies `TwinListener`s on the MQTT callback thread, which must not do I/O. `GET /api/twins` has the JSON shape to reuse. The UI is an Angular 17.3 shell with a placeholder page. PLAN.md I-6, I-7 and the Decisions "Push", "Push cadence", "Charts and icons" and "Frontend style" are binding.

Spring 5.3's `ConcurrentWebSocketSessionDecorator` checks its send-time and buffer limits only when a second thread calls `sendMessage` while another is stuck sending. With a single sending thread the limits would never apply, and one stalled client would delay all others. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:** a push that later steps extend with further message types (run state, simulated twins, package tracking); bounded memory per client.

**Non-Goals:** client-to-server messages, subscriptions, authentication, the performance proof of step 08.

## Decisions

### Backend (`live/`)
- `LiveTwinView` (the record now nested in `TwinController`) moves to `live/` and serves both the API and the push.
- `ActivityHistory` holds the last 60 samples per machine; a method samples the registry once. It is independent of clients and of time, so simulated twins can later have a second instance.
- `ClientChannel` is one client: the decorated session (send time limit 5 s, buffer 1 MB) plus what is due for it — a set of changed machines and an "activity due" flag. `offer…` methods only mark and, if no sender is running for this client, submit one to a shared cached thread pool. The sender takes what is due, reads the values at that moment, serialises and sends, and repeats until nothing is due. So there is at most one sender per client, messages keep their order, a stalled client holds up only its own thread, and what it has not taken collapses into the latest values: nothing queues up.
- `LiveBroadcaster` is the `TwinListener` and owns one scheduler thread. The listener only adds the machine to a set. Every 200 ms the scheduler hands the changed set to each channel; every second it takes a sample and offers the activity. On the same ticks it closes any channel whose current send has run longer than 5 s (`getTimeSinceSendStarted`); it drops the channel at once and closes the session on a pool thread, since closing may block too. The scheduler itself never sends.
- A new channel gets all six machines and the activity marked before it is added, so its first messages are the full twins and then the activity.
- `LiveWebSocketHandler` is registered at `/ws` with Spring's default same-origin check; it ignores incoming messages and removes channels on close or error.
Alternative: one thread sending to all clients — rejected, see Context. Alternative: a queue per client — rejected, it grows with a slow client and delivers stale values (I-6 allows skipping). Alternative: virtual threads — rejected, blocking writes inside Tomcat's synchronised code could pin the carrier threads that other clients need.

### The operating system's send buffer
The 5 s limit only starts once a send blocks, that is, once the kernel's send buffer is full. A test with a real client that stops reading passed on Windows but failed on Linux in the CI image: after 120 s the client was still connected, because Linux grows that buffer to megabytes. That would also have let a slow client receive minutes of outdated updates from it, against "latest values". The Tomcat connector therefore sets `socket.txBufSize` to 64 KB; with it the same test passes on both systems. It applies to HTTP responses too, which does not matter in a local network.
Alternative: only widening the test's patience — rejected: it would hide the behaviour on the deployment's operating system.

### Frontend
- `LiveConnection` (root service) owns the WebSocket, made through an injectable factory so tests need no server. It exposes `twins$` (the latest twin per machine, merged, in process order), `activity$` and `status$` (`connecting`, `open`, `lost`). On close or error it reconnects after 1 s. Because activity arrives every second, 5 s without any message means the connection is dead: it is closed and reopened. Unknown message types and unreadable messages are ignored.
- `PlotlyChartComponent` is the one chart component: inputs `data`, `layout`, `config`; it draws with `Plotly.react` and purges on destroy. Plotly comes from an injectable loader that imports `plotly.js-dist-min` on first use, which keeps it out of the initial bundle; calls run outside Angular's zone. A hand-written `plotly.d.ts` declares what is used; `angular.json` allows the CommonJS module.
- `MonitoringComponent` renders the cards with `@for … track machineName`, so a card and its chart are updated, never re-created. `MachineCardComponent` shows name, state (text and a coloured marker: grey IDLE, green RUNNING, red OVERHEATED), the summary from a pure function per machine type, and the activity as a step chart over a fixed range of 60 samples with a text alternative.
- The placeholder page is removed. Routes stay `''` and `**` to the monitoring view.

### Tests
Backend: unit tests for `ActivityHistory`, `ClientChannel` and the broadcaster with fake sessions (including one that blocks), a real-port test with Spring's WebSocket client, and one with a raw socket that completes the handshake and stops reading. Karma: the connection service with a fake socket and clock, the summaries, the cards and the connection notice, with a fake Plotly loader, plus one test that draws with the real library. Browser: a processed message changes a card while a marker set on `window` survives, which shows there was no reload; the charts render; no request leaves the origin.

## Risks / Trade-offs

- [Plotly is about 3.5 MB] → loaded lazily; cards are usable before the charts appear.
- [Redrawing six charts every second costs CPU in the browser] → `Plotly.react` updates in place, static charts without a mode bar; step 08 checks rendering under load.
- [A one-second sample can miss a shorter RUNNING phase] → that is I-7's definition.
- [A blocked send is only noticed on the next tick] → ticks are 200 ms.
