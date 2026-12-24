# Design

## Context

`SimulationService` does everything on its own run thread and keeps an immutable `RunStatus` that any thread can read without waiting. It tells nobody when a run ends. `LivePush` runs a single 200 ms timer; each client has a `ClientOutbox` that keeps no messages, only what the client is missing, and builds messages from the latest values when it sends. The frontend's `LiveConnectionService` reads only messages whose data is an array. The app uses no `HttpClient` yet; `@angular/forms` and the Material form, input and progress bar modules are already installed.

## Goals / Non-Goals

**Goals:**
- `run` and `runEnded` fit the existing push: no work for a client on the run thread, bounded memory per client, order kept.
- One source of truth for "is a run active" in the browser: the `run` message.

**Non-Goals:**
- Simulated twins, tracking, stored runs and result offers (steps 13 to 17).
- Keeping form values across a reload of the page.

## Decisions

### The run service offers a feed; the push timer collects the ends
`simulation.run` gets a small interface `RunFeed` with `status()` and `addEndListener(LongConsumer)`; `SimulationService` implements it, so `LivePush` depends only on what it reads. The listener is called on the run thread after the end is stored and the status no longer says running. It only puts the ID into a queue; a listener that throws is logged and does not disturb the run thread.

Each 200 ms tick of the push timer then does, in one place:
1. drain the ended IDs,
2. read the status,
3. if it is running or IDs were drained, mark the run as missing for every client, and hand every client the drained IDs.

Polling alone is not enough: a run with T = 1 at s = 500 lasts 120 ms and can start and end between two polls. Sending from the listener itself was rejected because the timer and the listener could then both announce one end, and `run` messages could come closer together than 200 ms.

### The outbox keeps a flag for `run` and a list of ended IDs
`ClientOutbox` gets `missingRun` and `missingEnded`. A client's send loop sends twins, activity, run, then one `runEnded` per ID. Flag and IDs are taken in one step under the lock, so the `run` message that is built afterwards is at least as new as every end announced after it. The `run` message is built from the latest status, so a slow client skips values, as I-6 allows. IDs are never merged away; each needs a few bytes, and one only appears when a run ends. If a new run has already started, a late client sees `run` of the new one and then `runEnded` of the old one, so the frontend treats `runEnded` as news about that ID only and takes "active" from `run` alone.

A message that a tick marked just before the end can be built after it, and the next tick then sends the end again. Two `run` messages showing the same end are harmless and are not guarded against.

### Message data
`run` carries the `RunStatus` record, serialised by the same `ObjectMapper` as `GET /api/simulation`. `runEnded` carries `{"runId": n}`. On connect, `run` is part of "everything missing".

### Frontend structure
- `live/`: `LiveConnectionService` adds `run$` (the latest status, null until the first one) and `runEnded$` (events; no screen uses them yet, but the message is part of this step's contract and steps 15 to 17 need it). It checks the shape of each message type separately.
- `simulation/simulation-form.service.ts`: a root service that owns the typed reactive `FormGroup` with defaults and validators, so values and their invalid state survive navigation without a state library.
- `simulation/simulation-api.service.ts`: start and stop with `HttpClient`; turns a failure into the text to show: the body's `message`, otherwise that the backend could not be reached.
- `simulation/simulation.component`: form, derived T and real duration, buttons, progress.
- The app shell shows the indicator from `run$` and `state$`.

### Validation in the browser
Number inputs bound to the form give `number | null`; text a browser cannot read as a number gives null and shows as missing. "At most one decimal" is checked on the number's text form (`^\d+(\.\d)?$`), which avoids floating-point arithmetic. Errors show as soon as a value is invalid, not only after the field is left. The backend still validates everything; its message is shown if it ever disagrees.

### Buttons
Start is disabled only while the form is invalid or a request is pending, never merely because a run is active: the status a page shows can be up to 200 ms old or, without a connection, much older, and the step asks that a second start show the backend's refusal. Stop is enabled while `run$` says a run is active and no request is pending. A message from a refused request stays until the next start or stop.

### Real duration
`round(T × 60 ÷ s)` seconds as h:mm:ss, hours unbounded. T = 1 at s = 500 shows 0:00:00, which is the true value to the second.

## Risks / Trade-offs

- [The status read for a message is up to 100 ms old, plus up to 200 ms until the next message] → Within the "every 200 ms" of the step; stored results are not affected.
- [A refused start logs a failed request in the browser console] → Browser behaviour; the browser test ignores exactly that line for the 409 it provokes.
- [Pressing start and then leaving the view loses the refusal text] → The indicator still shows the real state.
