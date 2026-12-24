# Design

## Context

`RunService` sets an immutable `RunStatus` on its own thread at the start, at every 100 ms tick and at the end, the last time with `running` false only after the results are stored. `LiveBroadcaster` hands what is due to one `ClientChannel` per client every 200 ms; a channel collapses what a slow client has not taken into the latest values, reading them when it sends. The UI has one `LiveConnection`, which accepts only messages whose `data` is a list, an application shell with one navigation link, and one view. `@angular/forms` and Angular Material are already dependencies. PLAN.md Decisions "Push", "Push cadence", "UI routes", "Frontend style" and Interpretation I-12 are binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- No run's end is ever missed, however short the run or slow the client.
- A form whose rules are the backend's, narrowed as I-12 says, and that never blocks the backend's own answer.

**Non-Goals:**
- Simulated twins and tracking (steps 13 and 14), results and SIM-10, restoring defaults (SIM-2).

## Decisions

### Telling the broadcaster about runs
`simulation.run` gets a `RunListener`, called on the run thread with every status `RunService` sets, in order; `LiveBroadcaster` implements it and only takes note under its lock: it keeps the latest status, and appends each status with `running` false to a list of ends. So the dependency goes from `live` to `simulation.run`, and a run never waits for a client.
Alternative: reading the status every 200 ms — rejected: a run of one simulated minute at speed 500 lasts 0.12 s and would be missed.

Every 200 ms the broadcaster hands each channel the ends collected since the last time and, if the latest status says running, that status. A channel keeps the ends in order, none replaced, and at most the latest running status; adding an end discards a running status waiting before it, which is older. Its sender sends each end as `run` followed by `runEnded`, then the waiting status. The channel gets the status values themselves rather than reading them when it sends, so the order cannot be disturbed by what happens in between. A new client is offered the current status, running or not; if the end of a run is still waiting for the next push, it is offered none, and that push brings it the end and then the status of a run active by then, so nothing arrives out of order. Ends cannot pile up without bound: a client that accepts nothing for 5 s is disconnected.

### Connection service
`LiveConnection` also accepts `run` and `runEnded`, whose `data` is an object, and offers `run$` (the latest status, null before the first) and `runEnded$`. On a lost connection the last status stays, and the views mark it with the connection status.

### Simulation view
- `simulation/simulation-form.service.ts` (root service) owns a reactive `FormGroup` of nullable numbers with the defaults; being a service, it keeps the values while the view is destroyed. Validators: required, range, whole number or one decimal (`Number(v.toFixed(1)) === v`, so that 1.25 and 1.00000000001 fail), and on the group the total T. A function turns the valid form into the request body.
- `simulation/durations.ts`: pure functions for T and h:mm:ss.
- `SimulationComponent`: Material form fields in three groups (duration, speed and interval, six multipliers), errors shown as soon as a value is invalid, not only after the field is left; the two durations; Start and Stop; the progress panel with a progress bar; the outcome of the last request, which is removed when a run ends (`runEnded`), except the one reporting that this run was stopped, so that no message such as "Run 1 is active" outlives its run; the answer to a stop and the end of the run may arrive in either order. Start is disabled only while invalid or while its own request is under way — not during a run, so that the backend's refusal can be seen. Stop is enabled while the status says running.
- `simulation/simulation-api.service.ts`: `HttpClient` calls; an error becomes the response's `message`, or a text saying the backend could not be reached.
- Simulated times are shown as h:mm:ss; the percentage is rounded down to one decimal, so 100 % appears only at the end.
- The route is loaded lazily, so the monitoring view's first load does not grow with the form.

### Application shell
The shell subscribes to `run$`, which also means every view has the connection. While running it shows "Run N active · 42 %" as a link to `/simulation`, dimmed and marked while the connection is lost. Only the appearance and disappearance of the notice is announced to screen readers, not each change of the percentage.

### Tests
Backend: the broadcaster and channel with fake clients (cadence, one end per run, short run, order with the next run, a slow client), and a test over the real WebSocket that receives a run started through the API and `runEnded` only once the database has it. Karma: validators, durations, the service keeping values, the view with a fake API and socket, the shell. Browser (`testApp`): the flow of "Done when" with two pages; the expected 409 is the only failed request allowed.

## Risks / Trade-offs

- [Several backend tests expect exactly two messages on connect] → they are adjusted to the third where needed.
- [The form repeats the backend's limits] → the backend remains the authority and its message is shown if they ever differ.
