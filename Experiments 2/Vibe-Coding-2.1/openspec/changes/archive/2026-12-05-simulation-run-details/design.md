# Design

## Context

`LiveDataService` keeps the runs current without logs. `GET /api/simulations/{id}` returns a run with logs; `simulationLog` pushes carry a slot's whole window, which the backend sends again whenever it has new lines. The backend offers stop (answers with the ended run) and restart (answers with the new one), both 409 in the wrong state. Machine details are a Material dialog.

## Goals / Non-Goals

**Goals:**
- Constant work per message, however much a run logs.

**Non-Goals:**
- Results of the slots, comparison, export (later changes).

## Decisions

**Dialog.** Details open as a Material dialog from a button in each row, like machine details. A route was rejected: GEN-1 names seven views.

**Two sources.** The summary and slots come from `LiveDataService.runs$`. The logs are held by the dialog: `GET /api/simulations/{id}` on opening and after every reconnect, and `simulationLog` messages. `LiveDataService` offers `logs$` for the messages and `loaded$`, which emits after each successful load.

**Order of logs.** A slot that received a push since the request was sent keeps it. This cannot lose lines: anything the answer has beyond a pushed window is pushed again by the backend.

**Same run.** A run is identified by `simulationId` and start time, because a restarted backend counts from 1 again.

**Rendering.** A closed log renders nothing but its button. An open one tracks lines by position, so a new window only changes texts, and keeps to the newest line if the user was at the end.

**Texts.** A pure function gives the summary; d is written `5 s`.

**Actions.** Stop and Restart call the backend; the buttons are disabled meanwhile. A stop's answer updates the run and its logs even if the connection is down. Restart puts the new run into the live data and switches the dialog to it.

## Risks / Trade-offs

- [A pushed window of 400 lines per slot arrives every second] -> Bounded by the window; checked with the verbose fast run.
