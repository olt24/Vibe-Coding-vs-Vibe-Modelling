# Design

## Context

`RunService` keeps a `RunStatus` that its run thread renews every 100 ms and that anyone may read without waiting. `LivePush` marks on its 200 ms timer what each client is due, and each `ClientOutbox` builds the messages from current data when it sends them. The frontend has one `LiveConnectionService`; `/simulation` is a placeholder, and the frontend makes no HTTP requests yet.

## Goals / Non-Goals

**Goals:** the two messages without changing how twins and activity are delivered; nothing that can slow or stop the run thread.

**Non-Goals:** any change to the HTTP API or the engine; showing stored runs; using `runEnded` in the frontend (step 19).

## Decisions

**Progress by reading, the end by listener.** The push timer reads `RunService.status()` every 200 ms and, while it says running, marks `run` due for every client. This gives PLAN.md's cadence without the run thread knowing about clients. The end needs a listener, because only the run service knows whether storing worked: `runOver(runId, stored)`, called on the run thread once per accepted run, after the status has become idle and the slot is free, on every way out (stored, storing failed, the run failed). The push then marks `run` due and, if stored, queues `runEnded`. An exception from a listener is caught and logged. Alternative: detecting the end by comparing statuses on the timer. It cannot tell whether the run was stored and misses a run shorter than 200 ms.

**The end is told once.** The timer may find a run active just before it ends, and mark `run` due after the end has already been sent. So `ClientOutbox` keeps two flags: one for progress, whose message is dropped if the status is no longer that of an active run when it is built, and one for the status as it is, set for a new client and by the listener. Verification found that with a single flag a client could be told of an end twice.

**Order within one client.** `ClientOutbox` holds those flags for `run` (merged: the message is built from the current status) and a queue of ended run IDs (events, not merged). It takes both in one step and sends `run` before `runEnded`. Because the status is idle before the listener is called, a `run` message built after an ID was taken cannot show that run as active, and no later one can either. The queue grows by one per stored run, and a client whose send stalls is disconnected, so it needs no limit of its own.

**`run` carries the `RunStatus` record**, so push and `GET /api/simulation` cannot differ. The final message is therefore the idle status; the final figures belong to the stored run.

**Frontend run state** comes only from the push. `LiveConnectionService.run$` holds the latest status, or null before the first. A start or stop does not change the view by itself, so tabs that made the request and tabs that did not behave alike. `runEnded` is ignored until something uses it.

**The form lives in a service.** A root service owns the reactive `FormGroup`, so values, also invalid ones, stay across navigation without copying. Alternative: saving values on destroy, which needs a second model for invalid input.

**Validation** is done by validator functions that are plain functions and tested as such. "At most one decimal" is checked on the number written out (`String(value)`), which needs no tolerance. The total duration is a group validator, as the per-part limits still allow more than 525,600 min. Messages show as soon as an input is invalid, not only after it has been left: the form starts valid, so an invalid value is always the user's. The backend stays the authority; its message is shown if it ever disagrees.

**Requests** go through a small service on `HttpClient`. It turns an error into text: the `message` of the body; "The backend cannot be reached." without an answer; otherwise the status code.

**Never early at 100 %.** Elapsed seconds and the percentage (one decimal) are rounded down. The real duration is rounded to the nearest second, so very short runs can show 0:00:00.

**Indicator** in the toolbar of the shell, a link to `/simulation`. The shell therefore opens the live connection on every route.

## Risks / Trade-offs

- [A run shorter than 200 ms may never be seen as active] → clients still get the final `run` and `runEnded`.
- [`runEnded` is lost for a client that is not connected then] → stored runs can be read later; step 19 must not rely on it for anything else.
- [Start stays enabled during a run, so a user can select it in vain] → the plan asks for the rejection message to be shown.
- [Entered values are lost on reload] → the plan only asks to keep them while navigating.
