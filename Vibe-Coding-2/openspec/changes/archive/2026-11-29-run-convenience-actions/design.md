## Context

The backend sends each connected client one `runEnded` message per run after its end is stored (capability `live-push`). `LiveConnectionService` exposes them as `runEnded$`, which only the views of stored runs use so far. The app shell (`AppComponent`) is on every route and holds the connection from the start. The form of the next run lives in `SimulationFormService`, which already has `use(parameters)` to set the whole form.

## Goals / Non-Goals

**Goals:**
- One place for the notices, independent of the view shown.
- The defaults are written down once, for the new form and for restoring.

**Non-Goals:**
- Notices of runs that ended while a page was closed or without a connection; the step asks to use `runEnded`.
- Keeping notices over a reload, or removing one because its results were reached by another way.
- Any change to the backend.

## Decisions

### Defaults as one parameter set
The defaults become a constant of the form's service in the form of run parameters. The form is created from it, and restoring is `use(DEFAULTS)`. The alternative, Angular's `reset()`, would depend on the initial values given to each control.

### A component of its own in the shell
`RunEndedNoticesComponent` subscribes to `runEnded$` when the shell is created and keeps the IDs, the latest first. An ID already listed is moved to the front, not listed twice. "Open results" is a link to the run's view, so it can also be opened in another tab; a click removes the notice. The list lives only in the component.

### One notice per run, not a snack bar
A Material snack bar shows one message at a time, and a newer one replaces the older, which must stay until the user has dealt with it.

### In the page's flow, sticking to the lower edge
The notices follow the content in the document and use `position: sticky; bottom: 0`. So they are in sight on a long page, take their own room at its end, and push nothing above them when they appear. A fixed box over the page would cover what is under it; a bar at the top would push down the buttons just used, such as "Stop run". A browser test checks this on a page more than twice as high as the window, as Karma cannot. The list is limited to 40 % of the window's height and scrolls beyond that.

### Announced politely
The container is always present with `aria-live="polite"`, so added notices are read out. It gets no `role="status"`, which several views use for their own messages. Focus is not moved.

## Risks / Trade-offs

- [A notice at the lower edge covers part of a long page while it is shown] → It can be dismissed, and at the end of the page nothing is behind it.
- [Notices pile up in a page left alone] → Each must stay until used; their height is limited.
- [A run that ends while a page reconnects brings no notice there] → The run is still listed under Runs.
